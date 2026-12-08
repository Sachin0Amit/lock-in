import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 2 "Processes and Threads"
 * (whole-chapter 5-of-5: CS RUN 34, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files, all green on first
 * launch). The pins engine ALL GREEN first (scripts/pins_os2.py ->
 * pins-os2.txt): the five-state census with the six named transitions
 * and the single-core law, the eight-field PCB census (task_struct, pid,
 * systemd), the fork census (the 0/child-pid/-1 return split, the /bin/ls
 * fold, the 2^n arithmetic with the wait-collapse to n+1), the own/share
 * census with the four benefits and the concurrency-versus-parallelism
 * honesty, the three libraries (Pthreads IEEE 1003.1c, Windows, Java on
 * the host) with the summation flagship (15/36/55/5,050), the three
 * models, the implicit census (thread pools, OpenMP, GCD) and the IPC
 * census (the 4-slot ring walk 0->1->2->3->0, message passing, pipes
 * half-duplex). Chapter 2 COMPLETE: 2.1, 2.2, 2.3, 2.4, 2.R = 10 lessons
 * in the book. Chapter 3 "CPU Scheduling" is next per the CS pointer.
 *
 * PROVENANCE: ground = cs-os-osc10e-ch3-4 (Silberschatz OSC 10e, the
 * banked ch.3-4 extracts osc-ch3-ref.txt + osc-ch4-ref.txt — the state
 * diagram, the PCB census, the fork/exec/wait discipline, the IPC
 * census, the thread anatomy and models) and cs-os-hlw3e-ch1-5-6 (How
 * Linux Works 3e, the banked userspace view). STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR
 * OWN, engine-pinned in scripts/pins_os2.py and closed per-lesson by the
 * Z census (verify-cs-os-ch02.ts).
 */
// ==================== seat 21 — part-os21-a.ts ====================

function os21StateDiagramSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 800 404" role="img" aria-label="The five-state process diagram: new, ready, running, waiting and terminated as circles, with running highlighted by an accent ring, and six labelled transition arrows — admitted, scheduler dispatch, interrupt, exit, I/O or event wait, and I/O or event completion — plus a note panel stating the single-core law." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os21arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#0d9488" font-weight="600" ${F}>THE FIVE-STATE PROCESS DIAGRAM</text>

  <circle cx="110" cy="150" r="52" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="110" y="155" text-anchor="middle" font-size="14" fill="#166534" font-weight="600" ${halo} ${F}>new</text>

  <circle cx="330" cy="150" r="52" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="330" y="155" text-anchor="middle" font-size="14" fill="#166534" font-weight="600" ${halo} ${F}>ready</text>

  <circle cx="450" cy="330" r="52" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="450" y="335" text-anchor="middle" font-size="14" fill="#166534" font-weight="600" ${halo} ${F}>waiting</text>

  <circle cx="700" cy="320" r="52" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="700" y="325" text-anchor="middle" font-size="13" fill="#166534" font-weight="600" ${halo} ${F}>terminated</text>

  <circle cx="570" cy="150" r="59" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="5 4"/>
  <circle cx="570" cy="150" r="52" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="570" y="155" text-anchor="middle" font-size="14" fill="#ea580c" font-weight="600" ${halo} ${F}>running</text>

  <line x1="162" y1="150" x2="276" y2="150" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>
  <line x1="382" y1="150" x2="506" y2="150" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>
  <path d="M 525.5 105.5 Q 450 42 367.5 112.5" fill="none" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>
  <line x1="607.1" y1="198.5" x2="664" y2="276" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>
  <line x1="536.2" y1="200.8" x2="477" y2="284" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>
  <line x1="420.6" y1="285.9" x2="361" y2="195.5" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21arrow)"/>

  <text x="217" y="136" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>admitted</text>
  <text x="447" y="126" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>scheduler dispatch</text>
  <text x="450" y="66" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>interrupt</text>
  <text x="672" y="224" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>exit</text>
  <text x="580" y="244" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>I/O or event</text>
  <text x="580" y="260" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>wait</text>
  <text x="295" y="240" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>I/O or event</text>
  <text x="295" y="256" text-anchor="middle" font-size="12" fill="#d97706" ${halo} ${F}>completion</text>

  <rect x="36" y="278" width="292" height="106" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="52" y="300" font-size="12" fill="#166534" ${F}><tspan fill="#ea580c" font-weight="600">The single-core law:</tspan> at any instant,</text>
  <text x="52" y="318" font-size="12" fill="#166534" ${F}>only ONE process is running on a</text>
  <text x="52" y="336" font-size="12" fill="#166534" ${F}>processor core; many processes may</text>
  <text x="52" y="354" font-size="12" fill="#166534" ${F}>be ready and waiting.</text>
</svg>`
}

function os21PcbPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const fields: [string, string][] = [
    ['process state', 'one of: new, ready, running, waiting, terminated'],
    ['process number (pid)', 'the unique integer that names this process'],
    ['program counter', 'the address of the next instruction to execute'],
    ['CPU registers', 'accumulators, index registers, stack pointers'],
    ['CPU-scheduling information', 'priority, scheduling-queue pointers'],
    ['memory-management information', 'base and limit registers, page tables'],
    ['accounting information', 'CPU time and real time used, time limits'],
    ['I/O status information', 'devices allocated, list of open files'],
  ]
  const rows = fields
    .map(([name, gloss], i) => {
      const y = 106 + i * 51
      const mid = y + 22.5
      const bar = i === 2 || i === 3 ? `<rect x="48" y="${y}" width="6" height="45" fill="#ea580c"/>` : ''
      return `${bar}<rect x="48" y="${y}" width="432" height="45" rx="8" fill="#ffedd5" stroke="#fcd34d" stroke-width="1.1"/>
    <circle cx="70" cy="${mid}" r="11" fill="#16a34a"/>
    <text x="70" y="${mid + 4}" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="600" ${F}>${i + 1}</text>
    <text x="90" y="${mid - 3}" font-size="13" fill="#166534" font-weight="600" ${F}>${name}</text>
    <text x="90" y="${mid + 14}" font-size="12" fill="#65a30d" ${F}>${gloss}</text>`
    })
    .join('\n')
  const saveNote = [
    'when an interrupt fires, the',
    'program counter and the CPU',
    'registers (fields 3 and 4) are',
    'saved into this PCB; when the',
    'process is rescheduled, the',
    'same values are restored.',
    'that save/restore is what a',
    'context switch reads.',
  ]
    .map((line, i) => `<text x="526" y="${98 + i * 16.5}" font-size="12" fill="#166534" ${F}>${line}</text>`)
    .join('\n')
  const costNote = [
    'a context switch is pure',
    'overhead: no useful work runs',
    'while the core swaps processes.',
    'a typical switch takes several',
    'microseconds; the speed varies',
    'with memory speed, the register',
    'count, and special load/store-',
    'all-register instructions.',
  ]
    .map((line, i) => `<text x="526" y="${308 + i * 16}" font-size="12" fill="#166534" ${F}>${line}</text>`)
    .join('\n')
  return `<svg viewBox="0 0 760 562" role="img" aria-label="The process control block as a stacked card of eight fields — process state, process number, program counter, CPU registers, CPU-scheduling information, memory-management information, accounting information, I/O status information — with an accent bar marking the program counter and CPU registers, and two side panels carrying the register-save note and the switch-cost honesty." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" fill="#0d9488" font-weight="600" ${F}>THE PROCESS CONTROL BLOCK — EIGHT FIELDS</text>
  <rect x="36" y="48" width="456" height="502" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="264" y="74" text-anchor="middle" font-size="14" fill="#166534" font-weight="600" ${F}>process control block (PCB)</text>
  <line x1="52" y1="90" x2="476" y2="90" stroke="#fcd34d" stroke-width="1.2"/>
  ${rows}
  <text x="264" y="524" text-anchor="middle" font-size="12" font-style="italic" fill="#0d9488" ${F}>“the repository for all the data needed</text>
  <text x="264" y="540" text-anchor="middle" font-size="12" font-style="italic" fill="#0d9488" ${F}>to start, or restart, a process”</text>

  <rect x="512" y="48" width="228" height="196" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="626" y="74" text-anchor="middle" font-size="12.5" fill="#ea580c" font-weight="600" ${F}>the register-save note</text>
  ${saveNote}

  <rect x="512" y="264" width="228" height="176" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="626" y="288" text-anchor="middle" font-size="12.5" fill="#d97706" font-weight="600" ${F}>the switch-cost honesty</text>
  ${costNote}

  <path d="M 492 253 L 502 253 L 502 146 L 512 146" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>
</svg>`
}

export const blocks21a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 1 called the operating system a manager, and promised that the manager’s job was to turn one machine into many useful machines at once. A manager, though, is only as good as its ledger — the list of things managed, with a column for what each one is doing right now. This chapter opens that ledger. The thing the operating system manages is the **process**: the program in motion. Every service we met in chapter 1 — files, memory, devices, protection — is ultimately delivered to some process, priced in processes, and accounted for per process. By the end of this lesson you will know a process’s states, its state diagram, the record the kernel keeps about it, and the queues it waits in; the rest of the chapter (and much of the rest of the book) deepens those columns one at a time.',
  },
  {
    kind: 'para',
    text: 'The census begins with a pair of words that everyday speech treats as synonyms and operating systems never do: **program** and **process**. A program is a *passive* entity — a file containing a list of instructions stored on disk, which is why we call it an executable file. It can lie on the disk for years, doing nothing, being nothing but bytes. A process is an *active* entity: a program counter specifying the next instruction to execute, plus a set of associated resources — live registers, memory sections, open files, devices it holds. The program is the recipe on the shelf; the process is the cooking. That pair, stated once here, will be used everywhere for the rest of the book, and it earns its keep immediately: the mapping between the two is many-to-many, since one program can back many processes at once, and (as section 2.2 will show) one process can trade its program for another mid-flight.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Process — the working definition',
    text: 'A process is a program in execution. The status of the current activity of a process is represented by the value of the program counter and the contents of the processor’s registers. Keep that sentence; every structure in this chapter exists to protect or exploit it.',
  },
  {
    kind: 'para',
    text: 'A program becomes a process when its executable file is loaded into memory — when you double-click the icon, or type the program’s name at the command line. From that moment the passive file has a program counter and resources, and the system’s interesting trouble begins: which instructions run, on which core, with which memory, in which order relative to every other process in the machine? One program can back many processes at once: several users may run their own copies of the mail program, and a single user may open many copies of the web browser. Each copy is a separate process. Their text sections — the executable code — are equivalent, but their data, heap, and stack sections vary, because each process has its own program counter, its own registers, and its own biography of execution. The file is shared; the motion is not.',
  },
  {
    kind: 'para',
    text: 'What exactly are “the resources it holds”? A process’s memory is typically laid out in sections: a **text section** holding the executable code; a **data section** holding global variables; a **heap** that grows when the program allocates memory at run time; and a **stack** that breathes with function calls — each call pushes an activation record of parameters, return address, and local variables, and each return pops it. Text and data are fixed in size once loaded; heap and stack are not, and the operating system must keep them from colliding as they grow toward one another. The shelf’s computer-fundamentals volume introduced this layer as system software, and COA — the machine beneath — explains why registers and stacks behave as they do; here we need only the census. The state of the current activity of a process is represented by the value of its program counter and the contents of its registers — which is exactly why those two items get their own fields in the repository of section 4.',
  },
  {
    kind: 'para',
    text: 'A process can even act as a little world for other code. Run a Java program and you type something like java Program: the command starts the Java virtual machine as an ordinary process, and the JVM interprets the loaded Java code, taking actions — via native machine instructions — on that code’s behalf. The idea is the same as simulation, except the guest is written in the Java language rather than for a different instruction set. The concurrency craft that programmers build above this line belongs to the Java Programming volume of this shelf; for us the example proves something humbler and more important. A process is a container in motion — and anything in motion has states. Time for the census.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The word that would not leave: job',
    text: 'Early computers were batch systems that executed jobs, and much of operating-system theory was coined while job processing was the machine’s whole business. The contemporary word is process, and this book prefers it — but job survives inside accepted compounds such as job scheduling and the job pool, which the queue preview later in this lesson names honestly. When you meet job in the literature, read process: the activity changed its name, not its nature.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'program',
        def: 'A passive entity — a file containing a list of instructions stored on disk; an executable file.',
      },
      {
        term: 'process',
        def: 'An active entity — a program counter specifying the next instruction to execute, plus the set of associated resources (registers, memory sections, open files, devices).',
      },
      {
        term: 'executable file',
        def: 'The on-disk form of a program; loading it into memory is what turns a program into a process.',
      },
    ],
  },
  { kind: 'heading', text: 'The State Census: Five States, Six Transitions' },
  {
    kind: 'para',
    text: 'As a process executes, it changes state, and the state of a process is defined in part by the process’s current activity. Operating systems print different labels for these states, but every general-purpose system keeps the same five of them. Here is the census, each state defined in one honest sentence:',
  },
  {
    kind: 'list',
    items: [
      '**new** — the process is being created.',
      '**running** — instructions are being executed.',
      '**waiting** — the process is waiting for some event to occur, such as an I/O completion or the reception of a signal.',
      '**ready** — the process is waiting to be assigned to a processor.',
      '**terminated** — the process has finished execution.',
    ],
  },
  {
    kind: 'para',
    text: 'The names are arbitrary labels and they vary across operating systems, and certain systems slice the states more finely — but the states themselves are found on all systems. What does not vary is the law that governs the most desirable of them: **only one process can be running on any processor core at any instant**, while many processes may be ready and waiting. On a single-core machine that means exactly one running process at a time; on a machine with several cores it means one running process per core — and whenever there are more processes than cores, the excess must wait their turn. That single sentence is the whole reason a state diagram exists. If every process could run at once, states would be a curiosity; because they cannot, states are the economy.',
  },
  {
    kind: 'figure',
    caption: 'The five-state process diagram. The five states are circles — new, ready, running (highlighted with an accent ring), waiting, terminated — joined by the six named transitions: admitted, scheduler dispatch, interrupt (the arc above), exit, I/O or event wait, and I/O or event completion. The note panel states the single-core law: only one process runs on any processor core at an instant, while many may be ready and waiting.',
    svg: os21StateDiagramSvg(),
  },
  {
    kind: 'para',
    text: 'The diagram’s arrows carry names, and the names are the real content — a state diagram is a census of legal moves. Three transitions govern getting and losing the core. **new → ready**, named *admitted*: creation is finished, and the process joins the candidates for a core. **ready → running**, named *scheduler dispatch*: the scheduler grants the core. **running → ready**, named *interrupt*: the core is taken away — classically because the timer fired and the process’s slice expired, but any interrupt that forces the switch fires this same transition.',
  },
  {
    kind: 'para',
    text: 'Three more transitions govern asking and arriving. **running → terminated**, named *exit*: the process finishes execution and asks the system to delete it. **running → waiting**, named *I/O or event wait*: the process requests something slower than itself — a disk read, a signal — and cannot usefully spin while it waits. **waiting → ready**, named *I/O or event completion*: the awaited event arrives, and the process becomes runnable again. Every legal move a process ever makes is one of these six. Notice what is absent: no arrow leaves terminated, none skips states (there is no ready → waiting), and none enters new from another state — only creation does. A diagram that looks like a subway map is really a rulebook.',
  },
  {
    kind: 'table',
    caption: 'The six-transition census, with what fires each move',
    head: ['Transition', 'From → to', 'What fires it'],
    rows: [
      ['admitted', 'new → ready', 'creation finishes; the process becomes a candidate for the core'],
      ['scheduler dispatch', 'ready → running', 'the scheduler assigns the process to a processor core'],
      ['interrupt', 'running → ready', 'the core is taken away — an interrupt, classically the timer ending the slice'],
      ['exit', 'running → terminated', 'the process finishes execution and asks the system to delete it'],
      ['I/O or event wait', 'running → waiting', 'the process requests something slower than itself, such as an I/O request'],
      ['I/O or event completion', 'waiting → ready', 'the awaited event occurs — an I/O completion or the reception of a signal'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The state machine as the kernel keeps it',
    lines: [
      { code: 'state ← new', note: 'creation begins the biography' },
      { code: 'on admission: state ← ready', note: 'new → ready, named admitted' },
      { code: 'on dispatch: state ← running', note: 'ready → running, named scheduler dispatch' },
      { code: 'on interrupt or expired slice: state ← ready', note: 'running → ready, named interrupt' },
      { code: 'on an I/O or event request: state ← waiting', note: 'running → waiting, named I/O or event wait' },
      { code: 'on I/O or event completion: state ← ready', note: 'waiting → ready, named I/O or event completion' },
      { code: 'on exit: state ← terminated', note: 'running → terminated, named exit; no arrow leaves terminated' },
    ],
    note: 'Six rules, one current state per process — and, by the single-core law, at most one process per core in the running state at any instant.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'A repeat mark: counting the arrows',
    text: 'State-transition questions are a repeat mark on the GATE CSE S8 line and a fixture of UGC NET U5, and they are all counting. Running has exactly one entrance (scheduler dispatch) and three exits (interrupt, exit, I/O or event wait). Ready has one exit (scheduler dispatch) and three entrances (admitted from new, interrupt from running, I/O or event completion from waiting). Terminated is a sink — no arrow leaves it. New is a birth — no arrow from another state enters it; only creation does. Six transitions, five states, every arrow named: learn the census and the questions audit themselves.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Ready is not waiting',
    text: 'The two states sound alike and behave oppositely. A ready process is waiting for exactly one thing — a processor core — and could run the instant the scheduler says yes. A waiting process is waiting for an event — an I/O completion or a signal — and could not run even if the scheduler handed it every core in the machine. Ready has a path straight to running; waiting must first be promoted to ready by an event completion. Examinations love this distinction, and so should you.',
  },
  { kind: 'heading', text: 'Pricing the Diagram on a Trace' },
  {
    kind: 'para',
    text: 'A diagram on a page is a price list; a trace is a receipt. Here is our own flagship trace, composed for this book and walked event by event. The process is a compiler pass that must read a source file from the disk. It is admitted, dispatched, preempted, dispatched again, waits on a read, completes, runs, and exits — eight events, eight named transitions, and the diagram prices each one as it fires.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the flagship trace, transition by transition',
    steps: [
      'Take the moment of creation. The process is in the new state, being built: memory reserved, identifiers assigned. When creation finishes, the new → ready transition fires — named *admitted* — and the process joins the candidates for the core.',
      'So, the scheduler picks it. The ready → running transition fires — named *scheduler dispatch* — and the process owns a processor core. Instructions are being executed: the census’s running.',
      'Now the timer interrupt strikes; the slice granted to our process has expired. The running → ready transition fires — named *interrupt* — and the core is handed over. The process has lost nothing but its seat: it is ready, still loaded, still live.',
      'Take the scheduler’s next choice, some time later: it dispatches our process again. Ready → running fires a second time — *scheduler dispatch*, again — and execution resumes exactly where it left off, from a saved program counter.',
      'Now the process requests a read from the disk. The running → waiting transition fires — named *I/O or event wait* — because the disk is dramatically slower than the core, and spinning would waste the machine.',
      'So the process sits in the waiting state while the disk works, and other processes use the core. When the read finishes, waiting → ready fires — named *I/O or event completion* — and the process rejoins the candidates.',
      'Now the scheduler dispatches it a third time — ready → running, *scheduler dispatch* — and the last of the reading work gets done.',
      'Hence the final instruction: the process invokes exit, the running → terminated transition fires — named *exit* — and the system removes it from all queues, deallocating its resources and its record.',
    ],
    answer:
      'Eight events, eight named transitions: admitted, scheduler dispatch, interrupt, scheduler dispatch, I/O or event wait, I/O or event completion, scheduler dispatch, exit. Along the way the process entered ready three times, running three times, and waiting once — and never once did it move except along one of the six.',
  },
  {
    kind: 'para',
    text: 'Read the receipt as a whole and two honest observations fall out. First, the core changed hands at events 3, 5 and 8: while our process waited, other processes ran, and that is the entire point of the arrangement — the single-core law is what forces it. Second, the process never restarted. Each dispatch resumed from a saved program counter, so the biography is continuous even though the running is not. What holds that continuity together is the subject of section 4 — the repository the kernel keeps for exactly this purpose. And notice the machinery underneath: the timer interrupt at event 3 is the same interrupt mechanism chapter 1 used to explain mode transitions. The core drops into kernel mode, the kernel records what was interrupted, and this lesson’s diagram is simply what the kernel sees from above.',
  },
  {
    kind: 'para',
    text: 'One trace can flatter a diagram by making waiting look like a milestone you pass once. It is not. Compose a second trace with the same discipline: a process is admitted, dispatched, and immediately asks to open a file — an I/O or event wait, because even opening requires the disk. The open completes — I/O or event completion — and the process is dispatched again. It runs a while, then reads from the disk — a second I/O or event wait, and a second visit to the waiting state. The read completes, the process is dispatched a third time, finishes, and exits. Nine events this time: waiting was entered twice, ready three times, running three times. The waiting state is not once-only — a process that does I/O shuttles between waiting and ready as often as its work demands. The exercises walk this second trace on a diagram of its own.',
  },
  {
    kind: 'para',
    text: 'One more honesty before we leave the diagram: the transitions are not all fired by the same hand. Admitted is the system’s admission decision — we will name its owner (the long-term scheduler) in the queue preview. Scheduler dispatch is the short-term scheduler’s decision, and which process it picks is a whole discipline — chapter 3’s discipline, named here and not scheduled here. Interrupt is the hardware’s hand: the timer can strike at any instant, without asking. Exit and I/O or event wait are the process’s own requests, made through system calls — the doorway of section 1.2. I/O or event completion is the device’s hand, arriving as an interrupt when the slow part finishes. Six transitions, four different hands. A diagram that looks like a subway map is really a negotiation.',
  },
]

// ==================== seat 21 — part-os21-b.ts ====================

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

// ==================== seat 21 — part-os21-c.ts ====================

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

// ==================== seat 22 — part-os22-a.ts ====================

// ---------------------------------------------------------------------------
// SVG builders for lesson 2.2 (part a): THE FORK MOMENT, THE FOLD TIMELINE
// Vivid warm palette only: structure #16a34a, primary text #166534, mid #65a30d,
// captions #0d9488, teal #0f766e, connectors #d97706, accent #ea580c, warning
// #dc2626, fills #fef3c7 / #ffedd5, separators #fcd34d, grids #5eead4.
// ---------------------------------------------------------------------------

function os22ForkMomentSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const parentY = 96
  const childY = 214
  const seamX = 250
  const rightHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 9} ${y - 4.5} L ${x - 9} ${y + 4.5} Z" fill="${c}"/>`
  const frame = [
    `<line x1="60" y1="40" x2="712" y2="40" stroke="#16a34a" stroke-width="1.5"/>`,
    rightHead(712, 40, '#16a34a'),
    `<text x="720" y="44" ${font} font-size="12" fill="#65a30d">time</text>`,
    `<line x1="70" y1="${parentY}" x2="720" y2="${parentY}" stroke="#16a34a" stroke-width="2"/>`,
    rightHead(720, parentY, '#16a34a'),
    `<text x="70" y="82" ${font} font-size="13" font-weight="bold" fill="#166534">PARENT — bash, pid 8416</text>`,
    `<line x1="${seamX + 12}" y1="${childY}" x2="720" y2="${childY}" stroke="#16a34a" stroke-width="2"/>`,
    rightHead(720, childY, '#16a34a'),
    `<text x="${seamX + 12}" y="${childY + 26}" ${font} font-size="13" font-weight="bold" fill="#166534">CHILD — pid 9298 (the copy)</text>`,
    `<line x1="${seamX}" y1="56" x2="${seamX}" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`,
    `<text x="${seamX}" y="322" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#d97706">the fork seam — one call, two returns</text>`,
  ].join('')
  const boxes = [
    { x: 300, top: 'parent’s address space', sub: 'text · data · heap · stack' },
    { x: 528, top: 'the child’s copy', sub: 'identical, but private' },
  ]
    .map(
      (b) =>
        `<rect x="${b.x}" y="128" width="175" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>` +
        `<text x="${b.x + 87}" y="146" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#166534">${b.top}</text>` +
        `<text x="${b.x + 87}" y="163" text-anchor="middle" ${font} font-size="11" fill="#0d9488">${b.sub}</text>`,
    )
    .join('')
  const copyArrow =
    `<line x1="479" y1="150" x2="517" y2="150" stroke="#d97706" stroke-width="1.8"/>` +
    `<path d="M 526 150 L 517 145.5 L 517 154.5 Z" fill="#d97706"/>` +
    `<text x="501" y="140" text-anchor="middle" ${font} font-size="11" fill="#d97706">copy</text>`
  const tags = [
    { y: 66, text: 'fork() returns 9298 · the child’s pid' },
    { y: 184, text: 'fork() returns 0 · I am the child' },
  ]
    .map(
      (t) =>
        `<rect x="300" y="${t.y}" width="232" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>` +
        `<text x="416" y="${t.y + 17}" text-anchor="middle" ${font} font-size="11.5" fill="#166534">${t.text}</text>`,
    )
    .join('')
  const err =
    `<rect x="70" y="262" width="200" height="30" rx="5" fill="#ffedd5" stroke="#dc2626" stroke-width="1.2"/>` +
    `<text x="170" y="281" text-anchor="middle" ${font} font-size="11.5" fill="#dc2626">−1 on error — no child exists</text>`
  const note = `<text x="285" y="262" ${font} font-size="12" fill="#0f766e">both continue at the SAME next instruction</text>`
  return `<svg viewBox="0 0 780 350" role="img" aria-label="The fork moment: the parent bash, pid 8416, runs along its lane; at the fork seam the child, pid 9298, begins as a copy of the parent’s address space. The parent’s fork call returns 9298, the child’s pid; the child’s call returns 0; on error the call returns −1 and no child exists. Both lanes continue at the same next instruction.">${frame}${boxes}${copyArrow}${tags}${err}${note}</svg>`
}

function os22FoldTimelineSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const parentY = 120
  const childY = 300
  const stripTop = 196
  const stripBot = 244
  const rightHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 9} ${y - 4.5} L ${x - 9} ${y + 4.5} Z" fill="${c}"/>`
  const downHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y - 9} L ${x + 4.5} ${y - 9} Z" fill="${c}"/>`
  const upHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y + 9} L ${x + 4.5} ${y + 9} Z" fill="${c}"/>`
  const lanes = [
    `<line x1="60" y1="40" x2="740" y2="40" stroke="#16a34a" stroke-width="1.5"/>`,
    rightHead(740, 40, '#16a34a'),
    `<text x="748" y="44" ${font} font-size="12" fill="#65a30d">time</text>`,
    // parent lane: solid, then dashed while waiting, then solid again
    `<line x1="60" y1="${parentY}" x2="340" y2="${parentY}" stroke="#16a34a" stroke-width="2"/>`,
    `<line x1="340" y1="${parentY}" x2="600" y2="${parentY}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/>`,
    `<line x1="600" y1="${parentY}" x2="740" y2="${parentY}" stroke="#16a34a" stroke-width="2"/>`,
    rightHead(740, parentY, '#16a34a'),
    `<text x="60" y="100" ${font} font-size="13" font-weight="bold" fill="#166534">PARENT — bash, pid 8416</text>`,
    `<text x="352" y="100" ${font} font-size="11.5" fill="#d97706">off the ready queue — waiting</text>`,
    `<text x="612" y="100" ${font} font-size="11.5" fill="#166534">resumes from wait()</text>`,
    // kernel strip
    `<rect x="60" y="${stripTop}" width="680" height="48" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>`,
    `<text x="76" y="240" ${font} font-size="12" font-weight="bold" fill="#0f766e">KERNEL</text>`,
    // child lane
    `<line x1="130" y1="${childY}" x2="575" y2="${childY}" stroke="#16a34a" stroke-width="2"/>`,
    `<line x1="575" y1="292" x2="575" y2="308" stroke="#dc2626" stroke-width="2.2"/>`,
    `<text x="588" y="305" ${font} font-size="11.5" fill="#dc2626">terminated</text>`,
    `<text x="142" y="284" ${font} font-size="12" font-weight="bold" fill="#166534">pid 9298 — the copy</text>`,
    `<text x="272" y="284" ${font} font-size="11.5" fill="#ea580c">the overlay — /bin/ls replaces the copy</text>`,
    `<path d="M 260 292 l 8 8 l -8 8 l -8 -8 z" fill="#ea580c"/>`,
    `<rect x="330" y="316" width="210" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>`,
    `<text x="435" y="332" text-anchor="middle" ${font} font-size="11.5" fill="#166534">ls prints the directory listing</text>`,
    // parent's completion print
    `<rect x="610" y="130" width="150" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>`,
    `<text x="685" y="146" text-anchor="middle" ${font} font-size="11" fill="#166534">prints “listing complete”</text>`,
  ].join('')
  // doorway ticks: user mode -> kernel -> back
  const ticks = [
    // fork: parent calls down into the kernel; the child emerges below
    `<line x1="130" y1="124" x2="130" y2="192" stroke="#d97706" stroke-width="1.6"/>`,
    downHead(130, stripTop, '#d97706'),
    `<line x1="130" y1="248" x2="130" y2="296" stroke="#d97706" stroke-width="1.6"/>`,
    downHead(130, childY, '#d97706'),
    `<text x="138" y="160" ${font} font-size="11" fill="#d97706">fork()</text>`,
    // exec: the child calls up into the kernel
    `<line x1="260" y1="296" x2="260" y2="248" stroke="#d97706" stroke-width="1.6"/>`,
    upHead(260, stripBot, '#d97706'),
    `<text x="268" y="270" ${font} font-size="11" fill="#d97706">exec()</text>`,
    // wait: the parent calls down and stays
    `<line x1="340" y1="124" x2="340" y2="192" stroke="#d97706" stroke-width="1.6"/>`,
    downHead(340, stripTop, '#d97706'),
    `<text x="348" y="160" ${font} font-size="11" fill="#d97706">wait()</text>`,
    // exit: the child calls up and never returns
    `<line x1="560" y1="296" x2="560" y2="248" stroke="#d97706" stroke-width="1.6"/>`,
    upHead(560, stripBot, '#d97706'),
    `<text x="568" y="270" ${font} font-size="11" fill="#d97706">exit()</text>`,
    // the wait returns: kernel wakes the parent
    `<line x1="600" y1="192" x2="600" y2="126" stroke="#16a34a" stroke-width="1.6"/>`,
    upHead(600, parentY, '#16a34a'),
  ].join('')
  const stripLabels = [
    { x: 130, y: 214, t: 'fork(): copy + create' },
    { x: 340, y: 214, t: 'wait(): off the ready queue' },
    { x: 560, y: 214, t: 'exit(): status stored' },
    { x: 260, y: 236, t: 'execlp(): overlay — no return' },
    { x: 600, y: 236, t: 'wait() returns — parent resumes' },
  ]
    .map(
      (l) =>
        `<text x="${l.x}" y="${l.y}" text-anchor="middle" ${font} font-size="10.5" fill="#166534">${l.t}</text>`,
    )
    .join('')
  const legend =
    `<line x1="60" y1="384" x2="60" y2="404" stroke="#d97706" stroke-width="1.6"/>` +
    `<text x="74" y="398" ${font} font-size="11.5" fill="#0d9488">a doorway tick: user mode → kernel → back</text>` +
    `<line x1="340" y1="394" x2="376" y2="394" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>` +
    `<text x="384" y="398" ${font} font-size="11.5" fill="#0d9488">the parent waits — off the ready queue</text>`
  return `<svg viewBox="0 0 800 440" role="img" aria-label="Two-lane fold timeline: the parent bash forks — the kernel copies the address space and creates the child; the child overlays itself with /bin/ls via execlp and never returns from the call; the parent calls wait and leaves the ready queue; ls prints the listing through the inherited open files; the child exits and its status is stored; the parent resumes from the wait call and prints its completion line. Amber ticks mark doorway crossings — user mode to kernel and back.">${lanes}${ticks}${stripLabels}${legend}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part a: the creation census, the fork census, the exec census (arc 1–3)
// ---------------------------------------------------------------------------

export const blocks22a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 1 introduced the manager: the operating system standing between your programs and the machine, offering its services through the doorway of system calls. Lesson 2.1 then took the first census of the things being managed — the process, a program in execution with its five states, its address space of text, data, heap and stack, and its process control block, the repository of everything the kernel needs to start or restart it. One question was deliberately left open, and it is the most basic question of all. Where do processes come from? Nothing in a running system is spontaneous: no process writes itself into being. Watch a machine boot and you will see the population grow the only way it ever grows — by descent. The kernel hands control to a single first user process, and every process you will ever see in a listing descends from that one ancestor.',
  },
  {
    kind: 'para',
    text: 'The vocabulary of descent is the creation census, and it is short. The process that creates a new process is called the **parent**; the new process is called its **child**. Each child, in turn, may create processes of its own, which may create more still — so the population does not arrange itself into a queue but grows into a tree. Every process in a UNIX-family system is identified by a process identifier, a **pid**: a unique integer that names one process in the system and serves the kernel as an index into everything it records about that process. When one process creates another, the identity of the newly created process is passed to the parent — and a parent must know its children’s names, whether to wait for them or, on some systems, to terminate them.',
  },
  {
    kind: 'para',
    text: 'On a Linux system the tree has a famous root, and chapter 1’s boot tour ended exactly here. **systemd**, the system’s initial process, always holds pid 1 and is the first user process created when the system boots; it serves as the root parent of all user processes. From it the services descend — in the book’s census, logind managing clients that log on directly, sshd managing clients that connect over the network. A user at the keyboard gets a shell: bash, pid 8416 in that census, itself a child of logind. The shell’s own children hang below it — the ps process at pid 9298, the editor at 9204 — each one created by bash at a keystroke. Two commands let you audit the society yourself: ps -el lists complete information for all active processes, and pstree prints the whole tree, recursively tracing parents until every line ends at systemd.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From init to systemd',
    text: 'Traditional UNIX systems identified a process named init as the root of all child processes: init, also known as System V init, was assigned pid 1 and was the first process created at boot. Recent Linux distributions have replaced it with systemd, which serves as the system’s initial process in the same role — but is much more flexible and provides more services. For everything in this lesson the two are interchangeable ancestors: the root of the tree is simply “the process with pid 1.”',
  },
  {
    kind: 'para',
    text: 'What does a child need in order to exist? Resources: CPU time, memory, files, I/O devices — the same inventory the process control block keeps account of. A child may obtain its resources directly from the operating system, or it may be constrained to a subset of its parent’s holdings; a parent with several children may have to partition what it has among them, or share some of it — memory, open files — across them. There is policy in this: restricting a child to a subset of the parent’s resources is what prevents any process from overloading the system by creating too many children. Beyond raw resources, a parent commonly passes initialization data — input — to a child. A child created to display a file’s contents on a terminal, for instance, needs at minimum the file’s name, handed over at creation; some systems hand the child ready-opened files instead, so that the newborn’s whole job is to move a stream between two inherited descriptors.',
  },
  {
    kind: 'para',
    text: 'Two design questions now generate everything in this lesson. First, execution: after creating a child, does the parent continue to execute concurrently with it, or does the parent wait until some or all of its children have terminated? Second, the address space: is the new process a duplicate of the parent — same program, same data — or does it have a new program loaded into it? UNIX separates the questions with a famous pair of calls: **fork()** performs the duplication, and **exec()** loads a new program over the duplicate. Windows merges the two into a single call — CreateProcess() loads a specified program into the child at creation — and we will hold that contrast open for the whole lesson. What follows walks the UNIX way call by call, assembles the calls into one working program, and ends by counting what happens when they are repeated.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'parent process', def: 'the process that creates a new process; it receives the new process’s pid as fork()’s return value.' },
      { term: 'child process', def: 'a process created by a parent; it begins as a copy of the parent and may create children of its own.' },
      { term: 'pid', def: 'the process identifier — a unique integer naming one process in the system; systemd’s is 1.' },
      { term: 'process tree', def: 'the ancestry formed as children create children; on Linux it is rooted at systemd, pid 1.' },
      { term: 'fork()', def: 'the UNIX system call that creates a child process as a copy of the caller’s address space.' },
      { term: 'exec()', def: 'the family of system calls that overlays the calling process’s address space with a new program.' },
    ],
  },
  {
    kind: 'heading',
    text: 'fork(): The Census of the Copy',
  },
  {
    kind: 'para',
    text: 'Start at the doorway from chapter 1.2. A system call is the moment a user-mode process asks the kernel — the only agent permitted to manage processes, memory and devices — to perform a favor it cannot perform for itself. Creating a process is exactly such a favor, and in the UNIX family the call is fork(). It is a strikingly small contract: fork() is passed no parameters at all. In exchange the kernel performs one drastic act of generation. It builds a new process consisting of a copy of the calling process’s address space — the text section with the code, the data section with the globals, the heap, the stack — installs that copy as the caller’s child, and returns a value to each of the two processes it has just left standing there.',
  },
  {
    kind: 'para',
    text: 'Because the child begins as a duplicate, parent and child start from a shared understanding of the world, and that is precisely what makes the pair so easy to organize: same program, same data, same open files, same idea of what to do next. And what they do next is literally the same thing. Both processes — the parent and the child — continue execution at the instruction following the fork() call. The child does not restart the program from the beginning, and it does not enter at some special child-only entry point. It wakes up exactly where the parent was about to be, with one difference only: the value returned by the call.',
  },
  {
    kind: 'table',
    caption: 'The fork() return-code census — one call, two returns, three possible values.',
    head: ['Where the return lands', 'Value', 'What it tells the caller'],
    rows: [
      ['in the child', '0', '“I am the child — the copy.”'],
      ['in the parent', 'the child’s pid (a positive integer)', '“I am the parent, and this is my child’s name.”'],
      ['on error', '−1', '“No child was created — cope.”'],
    ],
  },
  {
    kind: 'para',
    text: 'Read that table as a casting call: the single integer returned by one call assigns every process its role. The child receives 0, and that zero is the child’s entire certificate of difference — nothing else about the two processes distinguishes them at this instant. The parent receives the child’s pid, a positive integer, which is how it can name the child later, whether to wait for that child or to terminate it. And −1 is the honest failure code: no child exists, and the caller must cope. The C idiom makes the casting literal — the value is captured in a variable, the child branch is taken where it equals 0, the error branch where it came back negative, and the parent branch otherwise.',
  },
  {
    kind: 'figure',
    caption: 'The fork moment. The parent bash (pid 8416) runs along its lane; at the fork seam the child (pid 9298) begins as a copy of the address space — identical, but private. Both lanes continue at the same next instruction, parted only by the return code: 9298 in the parent, 0 in the child, and −1 only on error.',
    svg: os22ForkMomentSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One call, two returns',
    text: 'fork() is the only call in this lesson that returns twice — once in each process. Everything else about the two processes is identical at the seam: same program counter, same registers, same data, same open files. The return code is the sole difference, and it is enough to run an entire creation discipline on — the question “am I the copy?” costs one comparison against zero.',
  },
  {
    kind: 'para',
    text: 'Now the honest note, because this is where beginner intuition needs repair. Once fork() returns, the parent and the child are two independent processes, and they run concurrently. On a single core only one of them can be running at any instant — the single-core law from lesson 2.1 — so the machine interleaves them; on a multicore machine they may genuinely execute at the same time. Either way, no ordering between their subsequent actions is guaranteed. The parent does not politely finish its work before the child starts; the child does not respectfully hang back. If a program’s correctness depends on the parent’s print happening before the child’s print, the program is not correct yet — it is racing. When order genuinely matters it must be built explicitly, and the tool this chapter gives you is wait(), two sections ahead. The deeper craft of making concurrent processes agree belongs to the synchronization chapter; we name the problem here and leave its solutions there.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No ordering survives a fork',
    text: 'After a successful fork(), parent and child proceed in any interleaving. Never reason about “the parent’s next line” as if it happened before “the child’s next line.” When order matters, create it on purpose — with wait() here, or with the communication and synchronization tools of later lessons.',
  },
  {
    kind: 'para',
    text: 'There is also nothing that says the copy has to become anything else. Nothing prevents the child from skipping exec() entirely and continuing to execute as a copy of the parent: two concurrent processes running the same code, each with its own copy of any data. That is not a degenerate case or an accident of the interface — it is a legitimate design. A network server that forks one copy of itself per arriving client begins exactly this way, and so does any program that uses a plain fork as a cheap division of labor. Keep this shape in mind: it is the engine of the fork-count arithmetic later in this lesson, where every plain fork doubles the population. More often, though, the copy is only scaffolding — erected in order to be torn down. The call that tears it down and builds something new in its place is exec(), and it is the next census.',
  },
  {
    kind: 'heading',
    text: 'exec(): Replace the Body, Keep the Name',
  },
  {
    kind: 'para',
    text: 'After a fork, one of the two processes typically uses the exec() system call — and our flagship instance of it is the humblest command imaginable. The child overlays its address space with execlp(“/bin/ls”, “ls”, NULL): the directory lister. (execlp() is one member of the exec() family — a version of the same system call with a convenient shape for typing a program’s name; the family shares one semantics.) What exec() does is at once violent and precise. It loads a binary file into memory — destroying the memory image of the program that made the call — and starts the new program’s execution. The address space is not extended, not appended to, and not consulted. It is overlaid.',
  },
  {
    kind: 'para',
    text: 'Sit with the consequence for the program that made the call: it is gone. There is no “after the exec” to come back to, and that is the second census line — exec() does not return control unless an error occurs. A successful exec is a one-way door. If you write a print statement on the line after an execlp(), you have not written a message for after the listing; you have written an error handler that runs only when the load itself failed. What survives the overlay is everything the kernel keeps about the process rather than in it: the pid, the parent link, and — most usefully — the inherited open files. The process keeps its name; its body is replaced.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The unreachable line',
    text: 'execlp(“/bin/ls”, “ls”, NULL) destroys the calling program’s memory image on success, so the call never returns. Any statement placed after it executes only if exec() itself failed — for instance, when the named file cannot be loaded. Code that looks dead on the page may be the error path.',
  },
  {
    kind: 'para',
    text: 'Which brings up the census of what actually crosses the fork. The child inherits privileges and scheduling attributes from the parent, as well as certain resources — most usefully, open files. This inheritance is why the fold works at all. When bash’s child execs ls, the terminal is still among the child’s open files, so the listing prints exactly where the user is looking, without ls ever being told anything about terminals. And it is why an exec’d process keeps its place in the tree: the kernel’s records — the parent link, the pid, the file list — describe the process, not the program it happens to be running, and the overlay touches only the address space.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'privileges — what the child is allowed to do, inherited at the fork and untouched by the overlay;',
      'scheduling attributes — priority and queue placement, inherited with the same stroke (the scheduling chapter owns what happens next);',
      'open files — descriptors that survive both the fork and the overlay, which is how the listing reaches your terminal;',
      'the pid and the parent link — the child’s name and its place in the tree, unchanged by any exec().',
    ],
  },
  {
    kind: 'para',
    text: 'Why split creation into two calls when Windows does it in one? Because the gap between fork() and exec() is usable. In that gap the child is still running the parent’s code — a copy, with the parent’s privileges — and can prepare the new program’s environment before the tenant moves in: close the end of a pipe it will not use, redirect a standard file to wherever the work should appear, tidy the inherited descriptors. The two-step design buys a place to stand between “make a copy of me” and “become something else.” (The full art of that gap belongs to the interprocess-communication material; we name it here and leave it there.)',
  },
  {
    kind: 'para',
    text: 'Now stand back, because the three censuses you have collected — fork’s copy, exec’s overlay, and the parent’s option to wait — assemble into one shape, and the rest of the lesson walks it slowly. The figure below is the whole story at a glance: the parent bash forks; the child execs /bin/ls; the parent waits; the listing prints through the inherited terminal; the child exits; the parent wakes from the wait and prints its completion line. Two lanes, one program’s worth of intent — and every step across the kernel marked as what it is: a system call at the doorway.',
  },
  {
    kind: 'figure',
    caption: 'The fold timeline. fork() splits the lanes and the child begins as the copy; execlp() overlays the child with /bin/ls (no return); wait() takes the parent off the ready queue; ls prints the listing through the inherited open files; exit() stores the child’s status; the parent resumes from the wait call and prints its completion line. Every amber tick is a doorway crossing — user mode → kernel → back.',
    svg: os22FoldTimelineSvg(),
  },
  {
    kind: 'para',
    text: 'Read the timeline once more with chapter 1.2’s doorway in mind. Every vertical tick — fork, exec, wait, exit — is a system call, and each is the same motion: a process running in user mode steps through the doorway; the kernel does the privileged work (copying an address space, loading a binary, rearranging queues, storing a status); the process steps back and continues. The fold is not four magical events. It is one ordinary mechanism used four times. What the figure has not yet earned are the two calls in its middle — wait() and exit(), the handshake that lets a parent collect its child — and the next section opens that census before we walk the whole program line by line.',
  },
]

// ==================== seat 22 — part-os22-b.ts ====================

// ---------------------------------------------------------------------------
// SVG builders for lesson 2.2 (part b): THE FORK TREE, THE WAIT-COLLAPSED CHAIN
// Vivid warm palette only (blue/indigo forbidden): structure #16a34a, primary
// text #166534, mid #65a30d, captions #0d9488, teal #0f766e, connectors #d97706,
// accent #ea580c, warning #dc2626, fills #fef3c7 / #ffedd5, separators #fcd34d.
// ---------------------------------------------------------------------------

function os22ForkTreeSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  // the true 16-process tree of four plain forks: depths hold 1, 4, 6, 4, 1
  const nodes: { x: number; y: number; root?: boolean }[] = [
    { x: 490, y: 62, root: true },
    { x: 220, y: 132 }, { x: 400, y: 132 }, { x: 580, y: 132 }, { x: 760, y: 132 },
    { x: 150, y: 202 }, { x: 225, y: 202 }, { x: 300, y: 202 }, { x: 365, y: 202 }, { x: 435, y: 202 }, { x: 580, y: 202 },
    { x: 100, y: 272 }, { x: 175, y: 272 }, { x: 240, y: 272 }, { x: 365, y: 272 },
    { x: 100, y: 342 },
  ]
  const edgeEnds = [
    { x: 220, y: 132 }, { x: 400, y: 132 }, { x: 580, y: 132 }, { x: 760, y: 132 },
    { x: 150, y: 202 }, { x: 225, y: 202 }, { x: 300, y: 202 },
    { x: 365, y: 202 }, { x: 435, y: 202 },
    { x: 580, y: 202 },
    { x: 100, y: 272 }, { x: 175, y: 272 },
    { x: 240, y: 272 },
    { x: 365, y: 272 },
    { x: 100, y: 342 },
  ]
  const starts = [
    { x: 490, y: 62 }, { x: 490, y: 62 }, { x: 490, y: 62 }, { x: 490, y: 62 },
    { x: 220, y: 132 }, { x: 220, y: 132 }, { x: 220, y: 132 },
    { x: 400, y: 132 }, { x: 400, y: 132 },
    { x: 580, y: 132 },
    { x: 150, y: 202 }, { x: 150, y: 202 },
    { x: 225, y: 202 },
    { x: 365, y: 202 },
    { x: 100, y: 272 },
  ]
  const edges = starts
    .map((s, i) => `<line x1="${s.x}" y1="${s.y}" x2="${edgeEnds[i].x}" y2="${edgeEnds[i].y}" stroke="#d97706" stroke-width="1.2"/>`)
    .join('')
  const circles = nodes
    .map(
      (n) =>
        `<circle cx="${n.x}" cy="${n.y}" r="13" fill="${n.root ? '#ffedd5' : '#fef3c7'}" stroke="${n.root ? '#ea580c' : '#16a34a'}" stroke-width="${n.root ? 1.8 : 1.5}"/>` +
        (n.root ? `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" ${font} font-size="11" font-weight="bold" fill="#166534">P</text>` : ''),
    )
    .join('')
  const depthLabels = [
    { y: 66, t: 'depth 0 · 1 (the parent)' },
    { y: 136, t: 'depth 1 · 4' },
    { y: 206, t: 'depth 2 · 6' },
    { y: 276, t: 'depth 3 · 4' },
    { y: 346, t: 'depth 4 · 1' },
  ]
    .map((l) => `<text x="24" y="${l.y}" ${font} font-size="12" fill="#166534">${l.t}</text>`)
    .join('')
  const census = [
    { x: 60, t: 'start · 1' }, { x: 230, t: 'fork 1 · 2' }, { x: 400, t: 'fork 2 · 4' }, { x: 570, t: 'fork 3 · 8' }, { x: 740, t: 'fork 4 · 16' },
  ]
  const censusBoxes = census
    .map(
      (b, i) =>
        `<rect x="${b.x}" y="396" width="100" height="34" rx="6" fill="${i === 4 ? '#ffedd5' : '#fef3c7'}" stroke="${i === 4 ? '#ea580c' : '#16a34a'}" stroke-width="${i === 4 ? 1.6 : 1.3}"/>` +
        `<text x="${b.x + 50}" y="417" text-anchor="middle" ${font} font-size="12.5" fill="#166534">${b.t}</text>`,
    )
    .join('')
  const doublings = [0, 1, 2, 3]
    .map((i) => {
      const gapL = 60 + i * 170 + 100
      const gapR = 60 + i * 170 + 170
      return (
        `<line x1="${gapL}" y1="413" x2="${gapR - 6}" y2="413" stroke="#d97706" stroke-width="1.6"/>` +
        `<path d="M ${gapR} 413 L ${gapR - 8} 408.5 L ${gapR - 8} 417.5 Z" fill="#d97706"/>` +
        `<text x="${(gapL + gapR) / 2}" y="404" text-anchor="middle" ${font} font-size="11" fill="#d97706">×2</text>`
      )
    })
    .join('')
  const header =
    `<text x="24" y="30" ${font} font-size="13" font-weight="bold" fill="#166534">four plain forks: the tree of the 16</text>` +
    `<text x="876" y="30" text-anchor="end" ${font} font-size="12.5" fill="#0f766e">16 nodes = 2⁴ processes</text>` +
    `<text x="876" y="50" text-anchor="end" ${font} font-size="12.5" fill="#0f766e">15 edges = 15 children (2⁴ − 1)</text>` +
    `<text x="24" y="386" ${font} font-size="11.5" fill="#0d9488">the census by round:</text>` +
    `<text x="24" y="458" ${font} font-size="12" fill="#166534">the counting method: count the EDGES — each edge is one fork actually executed, one child</text>`
  return `<svg viewBox="0 0 900 470" role="img" aria-label="The process tree of four plain fork calls: the parent P at the root; the five depths hold 1, 4, 6, 4 and 1 processes — sixteen nodes in all, joined by fifteen edges, one edge per child, which is 2⁴ minus 1. Below, the census by round: 1, 2, 4, 8, 16 — the population doubles after each fork.">${header}${depthLabels}${edges}${circles}${censusBoxes}${doublings}</svg>`
}

function os22WaitChainSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const laneY = 100
  const boxTop = 200
  const kids = [
    { x: 80, name: 'child 1' }, { x: 265, name: 'child 2' }, { x: 450, name: 'child 3' }, { x: 635, name: 'child 4' },
  ]
  const rightHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 9} ${y - 4.5} L ${x - 9} ${y + 4.5} Z" fill="${c}"/>`
  const downHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y - 9} L ${x + 4.5} ${y - 9} Z" fill="${c}"/>`
  const upHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 4.5} ${y + 9} L ${x + 4.5} ${y + 9} Z" fill="${c}"/>`
  const axis =
    `<line x1="60" y1="30" x2="840" y2="30" stroke="#16a34a" stroke-width="1.5"/>` +
    rightHead(840, 30, '#16a34a') +
    `<text x="846" y="34" ${font} font-size="12" fill="#65a30d">time</text>`
  const parentLane =
    `<line x1="60" y1="${laneY}" x2="840" y2="${laneY}" stroke="#16a34a" stroke-width="2"/>` +
    rightHead(840, laneY, '#16a34a') +
    `<text x="60" y="80" ${font} font-size="13" font-weight="bold" fill="#166534">PARENT — the only process that forks</text>` +
    `<rect x="640" y="56" width="200" height="26" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/>` +
    `<text x="740" y="73" text-anchor="middle" ${font} font-size="12" fill="#166534">5 processes in all (n + 1)</text>`
  const childBoxes = kids
    .map(
      (k) =>
        `<rect x="${k.x}" y="${boxTop}" width="150" height="56" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>` +
        `<text x="${k.x + 75}" y="222" text-anchor="middle" ${font} font-size="12.5" font-weight="bold" fill="#166534">${k.name}</text>` +
        `<text x="${k.x + 75}" y="240" text-anchor="middle" ${font} font-size="10.5" fill="#0d9488">fork → run → exit()</text>`,
    )
    .join('')
  const arrows = kids
    .map((k) => {
      const fx = k.x + 30
      const ex = k.x + 120
      return (
        // fork: parent lane down into the child
        `<line x1="${fx}" y1="104" x2="${fx}" y2="192" stroke="#ea580c" stroke-width="1.7"/>` +
        downHead(fx, boxTop, '#ea580c') +
        `<text x="${fx + 8}" y="148" ${font} font-size="11" fill="#ea580c">fork()</text>` +
        // exit: child back up to the parent's wait
        `<line x1="${ex}" y1="196" x2="${ex}" y2="106" stroke="#d97706" stroke-width="1.7"/>` +
        upHead(ex, laneY, '#d97706') +
        `<text x="${ex - 40}" y="148" ${font} font-size="11" fill="#d97706">exit()</text>`
      )
    })
    .join('')
  // the wait windows on the parent lane, between each exit and the next fork
  const windows = kids
    .map((k, i) => {
      const wStart = k.x + 126
      const wEnd = i < 3 ? kids[i + 1].x + 24 : 838
      const mid = (wStart + wEnd) / 2
      return (
        `<line x1="${wStart}" y1="${laneY}" x2="${wEnd}" y2="${laneY}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>` +
        (i < 3 ? `<text x="${mid}" y="96" text-anchor="middle" ${font} font-size="11" fill="#d97706">wait()</text>` : `<text x="${mid + 14}" y="126" text-anchor="middle" ${font} font-size="11" fill="#d97706">wait returns</text>`)
      )
    })
    .join('')
  const notes = [
    `<text x="60" y="300" ${font} font-size="12" fill="#0f766e">at most two processes alive at any instant — the parent and its current child</text>`,
    `<text x="60" y="320" ${font} font-size="12" fill="#166534">the census collapses to n + 1 = 5 — the chain never doubles</text>`,
    `<text x="60" y="340" ${font} font-size="12" fill="#dc2626">the same four forks without the waits: 16 processes (2⁴)</text>`,
  ].join('')
  return `<svg viewBox="0 0 900 358" role="img" aria-label="The wait-collapsed chain: the parent forks one child at a time — fork, run, exit — with a wait between every two forks, so the population never doubles and the census is n plus 1, which is 5 processes for four forks, with at most two alive at any instant; without the waits, the same four forks would create 16 processes.">${axis}${parentLane}${windows}${childBoxes}${arrows}${notes}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part b: the wait/exit pairing, the fold as one program, the fork-count
// arithmetic (arc 4–6)
// ---------------------------------------------------------------------------

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'wait() and exit(): The Handshake That Ends a Childhood',
  },
  {
    kind: 'para',
    text: 'The fork left us with two processes and a question of order. UNIX’s answer for the common case — the parent has nothing useful to do until the child finishes — is wait(). When the parent issues wait(NULL), the kernel moves it off the ready queue entirely: the parent is no longer a candidate for the CPU; it is waiting, in the vocabulary of lesson 2.1’s five states, and it stays off that queue until the child terminates. (The ready queue and the discipline that dispatches from it belong to the scheduling chapter; we name the queue here and borrow nothing further.) The moving is worth pausing on: nothing about the parent is destroyed, nothing is restarted — the process simply ceases, for a while, to be schedulable.',
  },
  {
    kind: 'para',
    text: 'Termination arrives by exit(). A process terminates when it finishes executing its final statement and asks the operating system to delete it by using the exit() system call — explicitly, as exit(1) with a status value, or implicitly, because under normal termination the C run-time library, linked into ordinary executables, includes a call to exit() by default. At that point the operating system reclaims the process’s resources — physical and virtual memory, open files, I/O buffers, all of it. But one record deliberately survives the reclamation: the exit status, kept where the parent can collect it.',
  },
  {
    kind: 'para',
    text: 'The collection is the return side of the handshake. wait() returns the process identifier of the terminated child, so a parent with several children can tell which one finished, and its parameter lets the parent obtain the child’s exit status. In our flagship the parent calls wait(NULL) — “I don’t need to read the status, just tell me when it’s over”; the richer idiom passes the address of a status variable and reads the child’s parting report out of it. When the child completes, the parent resumes from the wait call — not from the beginning, not from the fork: from the wait, exactly where it stood when it stepped off the queue.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'wait()', def: 'the system call that moves the parent off the ready queue until a child terminates; it returns the terminated child’s pid and can collect its exit status.' },
      { term: 'exit()', def: 'the system call that terminates the calling process, frees its resources, and leaves its exit status for the parent to collect.' },
      { term: 'zombie process', def: 'a process that has terminated but whose parent has not yet called wait(); its process-table entry remains because it holds the exit status.' },
      { term: 'orphan process', def: 'a child whose parent terminated without waiting for it; the tree adopts it near the root.' },
      { term: 'cascading termination', def: 'the policy, on some systems, of terminating all of a process’s children when the parent terminates.' },
    ],
  },
  {
    kind: 'para',
    text: 'The honesty of this discipline has two famous monster names. When a process terminates but its parent has not yet called wait(), the departed process is a **zombie**: its resources are gone, but its entry in the process table must remain, because that entry is where the exit status is kept. Every process passes through this state when it terminates — generally briefly, because a well-behaved parent reaps quickly. Once the parent calls wait(), the zombie’s process identifier and its process-table entry are released, and the name is free for a newborn to use. Linux administrators call the collection **reaping**, and the Linux userspace view banked for this course (the HLW companion) walks the same reap from the shell’s side of the table.',
  },
  {
    kind: 'para',
    text: 'The mirror image is the **orphan**: a parent that never calls wait() at all and then terminates, leaving its children behind. Traditional UNIX systems addressed this by assigning the init process — the root of the hierarchy — as the new parent for orphans, and init periodically invoked wait(), allowing any orphan’s exit status to be collected and its pid and process-table entry to be released. Although most Linux systems have replaced init with systemd, the role survives: systemd can serve the same adopting-and-reaping function, and Linux also allows processes other than systemd to inherit orphans and manage their termination. Some systems refuse to let a child outlive its parent at all — if a process terminates, the operating system initiates cascading termination and removes the children with it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Zombie versus orphan',
    text: 'A zombie is a dead child whose living parent has not yet collected the status — the parent owes a wait(). An orphan is a living child whose parent has died — the tree re-adopts it near the root. The words are mirrors: in one case the parent survives and owes; in the other the child survives and is owed nothing.',
  },
  {
    kind: 'para',
    text: 'Now set the whole UNIX discipline beside the Windows one, because the contrast teaches both. Processes are created in the Windows API with CreateProcess(), which resembles fork() in that a parent creates a new child process. The differences are census-level. First, the address space: whereas fork() has the child inheriting a copy of the parent’s address space, CreateProcess() requires loading a specified program into the child’s address space at creation — no copy step, no inheritance of the parent’s memory. Second, the parameters: fork() is passed no parameters at all, while CreateProcess() expects no fewer than ten. And the waiting has its counterpart too — where a UNIX parent calls wait(), a Windows parent calls WaitForSingleObject() on the child’s process handle and proceeds once the child exits. One discipline copies first and then replaces; the other loads in a single step.',
  },
  {
    kind: 'table',
    caption: 'Creation, two ways: the copy-then-replace fold against the single-step load.',
    head: ['Aspect', 'UNIX: fork() + exec()', 'Windows: CreateProcess()'],
    rows: [
      ['child’s address space', 'a copy of the parent’s, made by fork()', 'a specified program is loaded at creation — no inheritance of the parent’s space'],
      ['parameters', 'fork() takes none', 'no fewer than ten'],
      ['the pattern', 'copy first, then perhaps exec() a new program over the copy', 'one call loads the program — there is no copy step'],
      ['the parent waits via', 'wait(), which returns the terminated child’s pid', 'WaitForSingleObject() on the child’s process handle'],
    ],
  },
  {
    kind: 'heading',
    text: 'The Fold: fork + exec + wait as One Program',
  },
  {
    kind: 'para',
    text: 'Assemble it. Six lines, the shape a shell runs for every command you type at a prompt — the flagship of this whole lesson. The walk: bash forks; the child execs /bin/ls; the parent waits; the listing prints; the child exits; the parent resumes and prints its completion line. Before we walk it sentence by sentence, here is the program as an algorithm, in the C-shaped idiom you will meet in every systems text and every code review.',
  },
  {
    kind: 'algorithm',
    title: 'The fold: a shell running one command',
    lines: [
      { code: 'pid ← fork()', note: 'the doorway: the kernel copies bash’s address space and creates the child' },
      { code: 'if pid < 0 then report the failure; exit(1)', note: '−1 means no child was created' },
      { code: 'if pid = 0 then execlp("/bin/ls", "ls", NULL)', note: 'the child overlays itself with ls — no return on success' },
      { code: 'else wait(NULL)', note: 'the parent steps off the ready queue until the child terminates' },
      { code: 'print "listing complete"', note: 'reached only after the child’s exit() has let wait() return' },
      { code: 'exit(0)', note: 'the parent terminates and is collected in turn by its own parent up the tree' },
    ],
    note: 'Four of the six lines are system calls; the whole fold is the doorway of chapter 1.2 used four times.',
  },
  {
    kind: 'para',
    text: 'Read it first at the level of intent. The parent wanted a listing, but instead of becoming ls and losing itself forever, it made a disposable copy of itself, sent the copy to become ls, and stood at the door until the copy’s job was done. That is the Unix theory of creation in one sentence: copy yourself, replace the copy, wait for the replacement to finish. Every command you have ever typed into a shell has been served by some variation of those six lines.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The /bin/ls fold, walked syscall by syscall',
    steps: [
      'Take the parent: bash, pid 8416, running the six-line flagship and about to call fork(). The kernel copies the whole address space — text, data, heap, stack — into a new process, the child, and both processes continue at the instruction after the call.',
      'So the return code parts them: the child holds 0, so the branch “if pid is 0” is true only there; the parent holds the child’s pid, so it falls through to the else branch. One call, two casts, decided by a single integer.',
      'Now the child, still a copy of bash, execs: execlp(“/bin/ls”, “ls”, NULL) loads the ls binary over the copy and starts it. The child’s memory image of the flagship is destroyed, and control never returns to the line after the call.',
      'Now the parent: wait(NULL) moves it off the ready queue. It is not spinning, not polling, not busy — it simply is not a candidate for the CPU until the child terminates.',
      'Meanwhile the child — now ls — does its work: it reads the directory and prints the listing through the terminal’s inherited open file, exactly where the user is looking.',
      'Check the exit: ls finishes, and the run-time library’s default exit() fires. The kernel stores the exit status, reclaims the child’s memory, files and buffers, and leaves the process-table entry holding the status — briefly, a zombie.',
      'Hence the resume: wait() returns, handing the parent the terminated child’s pid, and the parent continues from the wait call, prints the completion line, and exits in turn — to be collected by its own parent up the tree.',
    ],
    answer: 'Four doorways — fork, exec, wait, exit — one listing printed, and the parent never stopped being bash.',
  },
  {
    kind: 'para',
    text: 'Now the doorway pass over the same walk. Four of the six lines are system calls, and each is the same crossing: fork() — across with nothing, back with a new process; exec() — across with the name of a binary, back into a different program; wait() — across, and the caller does not come back until the child’s termination releases it; exit() — across, and the caller never comes back at all. The timeline figure earlier drew these as amber ticks; you can now name each tick from memory, say what crosses, and say who comes back.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why two steps earn their keep',
    text: 'The copy step looks wasteful until you notice what fits in the gap: the child, still running the parent’s code between fork() and exec(), can close pipe ends, redirect descriptors, and otherwise furnish the new program’s room before the tenant moves in. Windows’ one-step CreateProcess() carries the same furnishings as parameters — no fewer than ten of them. The fold is not eccentric; it is a separation of powers — create the vessel, then load the cargo.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the arithmetic, because the disciplined fold is a choice, not a law. The parent that forks and never waits also exists: it continues concurrently with the child, and the shell’s background form of a command is exactly that — an ampersand after the command, and the parent runs on without waiting. The bill still comes due: when such a parent exits before its children, the children are orphans and are adopted and reaped up the tree, by the discipline of the previous section. Nothing in the creation census enforces good behavior; the census only guarantees that somebody is always keeping the books.',
  },
  {
    kind: 'heading',
    text: 'The Fork-Count Arithmetic',
  },
  {
    kind: 'para',
    text: 'Now the numerical register — the part of this census that examinations love. The question is always some version of this: a program contains n fork() calls with nothing between them, no exec, no wait; how many processes exist once every call has run? The answer has a one-line proof if you hold the right picture: every process that stands before a plain fork executes it. Nothing in straight-line code distinguishes the copies — they all hold the same program, the same data, the same next instruction — so each round of forking doubles the population, and the census after n plain forks is $2^{n}$ processes in all: the original parent plus $2^{n} - 1$ children.',
  },
  {
    kind: 'formula',
    name: 'The plain-fork census',
    latex: 'P(n) = 2^{n}',
    note: 'n plain forks from one parent create 2ⁿ processes in all — the parent plus 2ⁿ − 1 children. Three forks: 8. Four forks: 16, of which 15 are children.',
  },
  {
    kind: 'derivation',
    title: 'The doubling census',
    statement: 'Count the population after each round of plain forks in a program that makes four fork() calls.',
    steps: [
      { label: 'Round 0', formula: 'P = 1', explanation: 'Before any call, one process exists: the parent, loaded and about to run.' },
      { label: 'Round 1', formula: 'P = 2', explanation: 'The first fork() is executed once, creating one child. Two processes now stand before the second call, and both will execute it.' },
      { label: 'Round 2', formula: 'P = 4', explanation: 'Both of them fork, so two children appear at once. The population has doubled twice.' },
      { label: 'Round 3', formula: 'P = 8', explanation: 'All four fork. Three calls have now produced 2³ = 8 processes — one parent and seven children.' },
      { label: 'Round 4', formula: 'P = 16', explanation: 'All eight fork: eight more children appear, sixteen processes in all.' },
    ],
    result: 'Four plain forks yield $2^{4} = 16$ processes in all — the parent plus $2^{4} - 1 = 15$ children.',
  },
  {
    kind: 'para',
    text: 'Hold the pinned anchors as you read anything numerical in this lesson: three plain forks create 8 processes, of which 7 are children; four plain forks create 16 processes, 15 of them children. The figure below draws the four-fork tree in full — not the tidy perfect binary tree of a diagram habit, but the honest shape those four calls actually build, with the parent at the root and every edge one act of creation.',
  },
  {
    kind: 'figure',
    caption: 'The four-fork tree. The parent sits at the root; the five depths hold 1, 4, 6, 4 and 1 processes — 16 nodes in all (2⁴), joined by 15 edges, one edge per child (2⁴ − 1). The census strip shows the population after each round: 1 → 2 → 4 → 8 → 16.',
    svg: os22ForkTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four-fork tree, counted two ways',
    steps: [
      'Take the nodes first. Count every circle in the tree: 1 at the root, 4 in the first depth, 6 in the second, 4 in the third, 1 in the fourth — 16 nodes, which is 2⁴, the whole census.',
      'So try the children alone: 15 of the 16 are somebody’s child, and only the root is the original parent — 2⁴ − 1 = 15.',
      'Now count the edges instead. Every edge is one act of creation: one process called fork() and one child came into being. No edge, no child.',
      'Check the rounds: the first fork creates 1 edge, the second 2, the third 4, the fourth 8 — and 1 + 2 + 4 + 8 = 15 edges exactly, matching the children.',
      'Hence the method the exam wants: count the edges, not the nodes. Edges are forks; nodes are processes; and the difference between the two counts is always exactly one — the parent at the root.',
    ],
    answer: '16 nodes (2⁴ processes); 15 edges (2⁴ − 1 children).',
  },
  {
    kind: 'para',
    text: 'Why does the census collapse so completely under a wait? Take the same four forks and put wait() between every two of them, with each child doing its work and exiting at once. The parent forks child 1 — two processes alive — then waits: it will not execute the second fork until child 1 has terminated, and child 1 never forks at all, because its work is done and it exits. So the population never doubles; it pulses — one alive, two alive, one alive, two alive — as a single child at a time is born, runs, and is reaped. The total ever created is the parent plus one child per call: n + 1. For our four waited forks, that is 5 processes — the same four calls that would otherwise have doubled into 16.',
  },
  {
    kind: 'formula',
    name: 'The wait-collapsed census',
    latex: 'P = n + 1',
    note: 'With a wait() between every two forks — each child exiting before the next — the census collapses from 2ⁿ to n + 1: the chain never doubles. Four waited forks: 5 processes.',
  },
  {
    kind: 'figure',
    caption: 'The wait-collapsed chain. The same four forks, each followed by a wait(): children appear one at a time — fork, run, exit, reaped — so the census collapses to n + 1 = 5 processes, with at most two alive at any instant. Without the waits, the same four calls would double into 16.',
    svg: os22WaitChainSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Wait-collapsing on the same tree',
    steps: [
      'Take the four-fork tree of the previous figure and change one thing: after every creation, the parent waits, and each child exits as soon as its work is done.',
      'So no child ever executes the next fork — the deep branches of the tree, all fifteen of its edges, are never grown. What remains is the root with, at any moment, at most one edge below it.',
      'Now count: four forks still happen, so four children are still created — but one at a time. The census is the parent plus the children: 4 + 1 = 5, which is n + 1.',
      'Check the pulse: while any child runs, exactly two processes are alive — the parent and that child. The other three children have already been reaped and released.',
      'Hence the contrast worth memorizing: the same four fork() calls, two censuses — 2⁴ = 16 without the waits, 4 + 1 = 5 with them. The waits do not change how often fork is called; they change who is alive to call it again.',
    ],
    answer: 'With the waits: 5 processes in all; at most 2 alive at any instant.',
  },
  {
    kind: 'equation',
    latex: '2^{4} = 16 \\qquad \\text{versus} \\qquad 4 + 1 = 5',
    note: 'The same four fork() calls: the plain census doubles to 16, the waited census collapses to 5. A wait() between every two forks is the whole difference.',
  },
  {
    kind: 'para',
    text: 'One more census seals the meaning of the word “copy.” When the parent forks, the child receives its own copy of any data — so in a four-fork program, all 16 eventual processes hold their own private versions of every global. Suppose the parent’s global n holds 4, the number of forks it is about to make: the child’s copy also holds 4, and if the child sets its n to 0 — its return code, say — the parent’s n is untouched at 4. Sixteen processes, sixteen private values, zero communication. A child that execs throws its copy away with the rest of the address space; a child that keeps running is a second, independent holder of the same starting state. The next lesson asks the heretical question that this waste invites: what if the copy were never made at all — what if the two simply shared?',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE · UGC NET: the two repeat marks',
    text: 'The GATE CSE S8 and UGC NET U5 exam lines treat the fork-count question and the return-code question as repeat marks. The counting method that survives every variant: count the edges — one edge per fork actually executed — and remember that every process standing before a plain fork executes it. Then read the listing for the two census-changers: a wait() between forks collapses the count toward n + 1, and an exec() changes a process’s program but never changes the count of processes.',
  },
]

// ==================== seat 22 — part-os22-c.ts ====================

// ---------------------------------------------------------------------------
// SVG builder for lesson 2.2 (part c): THE /BIN/LS WALK PANEL
// Vivid warm palette only (blue/indigo forbidden): structure #16a34a, primary
// text #166534, mid #65a30d, captions #0d9488, teal #0f766e, connectors #d97706,
// accent #ea580c, warning #dc2626, fills #fef3c7 / #ffedd5, separators #fcd34d.
// ---------------------------------------------------------------------------

function os22LsWalkSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const steps = [
    {
      n: '1', t: 'fork()', d: 'bash calls fork(); the kernel copies the address space — one call, two returns', who: 'both', door: true,
    },
    {
      n: '2', t: 'the parting of the ways', d: 'the child holds 0; the parent holds the child’s pid; both run the same next instruction', who: 'both', door: false,
    },
    {
      n: '3', t: 'execlp("/bin/ls", "ls", NULL)', d: 'the child overlays itself with ls — no return on success', who: 'child', door: true,
    },
    {
      n: '4', t: 'wait(NULL)', d: 'the parent steps off the ready queue until the child terminates', who: 'parent', door: true,
    },
    {
      n: '5', t: 'ls runs and prints', d: 'the listing appears through the inherited open files — the terminal', who: 'child', door: false,
    },
    {
      n: '6', t: 'exit()', d: 'the child terminates; its status waits in the process table — briefly a zombie', who: 'child', door: true,
    },
    {
      n: '7', t: 'the parent resumes', d: 'wait() returns the child’s pid; bash prints the completion line and carries on', who: 'parent', door: false,
    },
  ]
  const rail = `<line x1="55" y1="82" x2="55" y2="388" stroke="#fcd34d" stroke-width="1.6"/>`
  const rows = steps
    .map((s, i) => {
      const y = 70 + i * 55
      return (
        `<circle cx="55" cy="${y}" r="12" fill="#ea580c"/>` +
        `<text x="55" y="${y + 4}" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#ffffff">${s.n}</text>` +
        `<text x="82" y="${y}" ${font} font-size="13" font-weight="bold" fill="#166534">${s.t}</text>` +
        `<text x="82" y="${y + 18}" ${font} font-size="11.5" fill="#0f766e">${s.d}</text>` +
        `<text x="726" y="${y}" text-anchor="end" ${font} font-size="10.5" fill="#0d9488">${s.who}</text>` +
        (s.door
          ? `<rect x="738" y="${y - 10}" width="26" height="20" rx="3" fill="none" stroke="#d97706" stroke-width="1.4"/>` +
            `<circle cx="757" cy="${y}" r="1.8" fill="#d97706"/>`
          : '')
      )
    })
    .join('')
  const header =
    `<text x="30" y="32" ${font} font-size="13.5" font-weight="bold" fill="#166534">the fold, walked syscall by syscall</text>` +
    `<rect x="470" y="16" width="24" height="18" rx="3" fill="none" stroke="#d97706" stroke-width="1.3"/>` +
    `<circle cx="488" cy="25" r="1.6" fill="#d97706"/>` +
    `<text x="502" y="30" ${font} font-size="11" fill="#0d9488">a doorway crossing: user mode → kernel → back</text>`
  return `<svg viewBox="0 0 820 442" role="img" aria-label="The ls fold walked step by step: bash forks; the return codes part the ways — 0 in the child, the child’s pid in the parent; the child execs /bin/ls and does not return; the parent waits off the ready queue; ls prints the listing through the inherited open files; the child exits and is briefly a zombie; the parent resumes from wait. Door glyphs mark the four doorway crossings: fork, exec, wait, exit.">${header}${rail}${rows}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part c: the close — copy, then replace (arc 7), the quiz, the exercises
// ---------------------------------------------------------------------------

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'Copy, Then Replace — and What Comes Next',
  },
  {
    kind: 'para',
    text: 'Collect the lesson into one motion. Creation the Unix way is a two-step: **copy, then replace**. fork() copies — the whole address space, plus the open files, the privileges, the scheduling attributes — and returns twice, 0 in the child and the child’s pid in the parent, that single integer being the only difference between the two. exec() replaces — it overlays the copy with a new program, our flagship being execlp(“/bin/ls”, “ls”, NULL), and does not return control unless an error occurs. Between the steps there is room to work, and after them there is a handshake: wait() takes the parent off the ready queue until the child’s exit(), and the parent then resumes from the wait call, having collected the child’s pid and, if it asked, its exit status.',
  },
  {
    kind: 'para',
    text: 'The alternatives were stated honestly all along, and they belong in the summary as much as the fold does. The child may never exec at all — two concurrent copies of one program, each with its own copy of any data, is a legitimate design, and it is the engine of the arithmetic: plain forks double, giving 2ⁿ processes in all — 2ⁿ − 1 of them children — while a wait() between every two forks collapses the census to n + 1, because the parent will not fork again until the current child has been reaped. The parent may skip the wait — those children are orphans and are adopted and reaped up the tree, at the systemd root where chapter 1’s boot tour ended. And the whole discipline may be traded for Windows’ single step: CreateProcess() loads a specified program into the child at creation, inherits no address space, and expects no fewer than ten parameters where fork() expects none, with WaitForSingleObject() standing where wait() stands.',
  },
  {
    kind: 'para',
    text: 'One question is now loaded, and the next lesson pulls the trigger. The fold’s cost is the copy: an entire address space is duplicated so that one of the two processes can immediately throw most of the duplication away. What if the copy step were skipped — what if the two executions simply shared one address space, one code, one data, one heap, one set of open files, keeping only private stacks and registers apiece? That lighter execution unit is the **thread**, and the own-versus-share census that defines it is lesson 2.3’s work (its Java-side craft belongs to the Java Programming course; its census belongs here). The machine that runs all of this — the cores, the memory the copies live in — is the machine the shelf’s computer-organization course owns; the gates beneath it are digital logic’s; and the fundamentals course, chapter 5, was the first to name the system software that manages it. For this lesson the manager’s creation story is complete: every process you will ever see in a ps -el listing descends, by fork and exec, from the one process that booted first.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two-step is the honesty',
    text: 'The fold looks clumsy next to a one-call creation, and the clumsiness is the point. Copy-then-replace lets a process create a child it can immediately talk to — they begin identical — lets the child furnish the new program’s environment in the gap, and lets each step fail separately: fork can fail with no child created, exec can fail with the child still a working copy. Windows folds the same powers into one call’s ten parameters. Neither design is free; each is honest about where the complexity lives.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'fork() creates a child as a copy of the parent; both continue at the instruction after the call; the only difference is the return code — 0 in the child, the child’s pid in the parent, −1 on error.',
      'exec() — our flagship execlp(“/bin/ls”, “ls”, NULL) — overlays the calling process with a new program and does not return control unless an error occurs; the pid, the parent link and the open files survive the overlay.',
      'The child inherits privileges, scheduling attributes and open files — which is why the listing prints on the user’s terminal.',
      'wait() moves the parent off the ready queue until the child’s exit(); the parent then resumes from the wait call. Terminated-but-unwaited children are zombies; parentless children are orphans, adopted up the tree.',
      'Plain forks double: n forks create 2ⁿ processes — 3 → 8, 4 → 16 with 15 children. A wait() between every two forks collapses the census to n + 1 — 4 waited forks → 5.',
      'Windows contrasts point by point: CreateProcess() loads a specified program at creation, inherits no address space, expects no fewer than ten parameters, and pairs with WaitForSingleObject().',
    ],
  },
  {
    kind: 'para',
    text: 'Two exam lines run through this seat of the chapter — the fork-count question and the return-code question are repeat marks for the GATE CSE S8 and UGC NET U5 papers — and both yield to the same discipline: hold the tree, count the edges, and read the code for the waits and the execs. Take the check below while the census is warm.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A program calls fork() once, and the call succeeds. What does each process see as the return value?',
        options: [
          'The child sees 0; the parent sees the child’s pid, a positive integer.',
          'Both processes see the child’s pid.',
          'The parent sees 0; the child sees the parent’s pid.',
          'Both see 0, and wait() later delivers the pid.',
          'The child sees the parent’s pid; the parent sees the child’s pid.',
        ],
        answer: 0,
        explain: 'This is the return-code census: the only difference between the two processes at the seam is the value fork() returns — 0 in the child, the child’s pid in the parent, and −1 only when no child was created. “Both see the child’s pid” fails because the child needs a way to know it is the copy, and 0 is that badge. The swapped option inverts the roles and breaks the standard child branch, which tests the value against zero. The both-see-0 option invents a delivery job for wait() — wait() collects an exit status and returns a terminated child’s pid, but it is not how the parent learns the fork’s return. The last option would leave the parent unable to name its child, which is precisely what the positive return is for.',
      },
      {
        q: 'A program contains four plain fork() calls, with nothing between them and no exec anywhere. Including the original parent, how many processes exist once every fork has run?',
        options: [
          '4',
          '8',
          '15',
          '16',
          '32',
        ],
        answer: 3,
        explain: 'Every process standing before a plain fork executes it, so each round doubles the population: 1 → 2 → 4 → 8 → 16. Four plain forks give 2⁴ = 16 processes in all — the parent plus 2⁴ − 1 = 15 children. The option 4 counts the calls, not the census. The option 8 is the three-fork census, 2³ — one doubling short. The option 15 counts only the children and forgets the parent at the root. The option 32 doubles once too often, 2⁵, as if a fifth round had run.',
      },
      {
        q: 'The same four forks return, but now a wait() stands between every two of them, and each child finishes its work and exits before the parent forks again. How many processes are created in all?',
        options: [
          '2',
          '4',
          '8',
          '16',
          '5',
        ],
        answer: 4,
        explain: 'The wait collapses the census to n + 1 = 4 + 1 = 5: the parent plus four sequential children, because the parent will not execute the next fork until the current child has terminated — the chain never doubles. The option 16 is the no-wait census for the same calls. The option 8 misapplies a halving. The option 4 counts the forks, not the processes. The option 2 counts the peak alive population — parent plus current child — rather than the total created over the run.',
      },
      {
        q: 'The child process calls execlp(“/bin/ls”, “ls”, NULL), and the call succeeds. What has happened?',
        options: [
          'A second, sibling process has been created to run ls alongside the caller.',
          'The caller’s address space has been copied, and both the copy and the caller now run ls.',
          'The caller’s address space has been overlaid with /bin/ls, and control does not return to the caller’s old program.',
          'The caller has been suspended until ls terminates, then it resumes at the instruction after the call.',
          'A fresh child has been created with ls loaded, while the caller continues unchanged.',
        ],
        answer: 2,
        explain: 'exec() replaces the process’s memory space with a new program: the binary /bin/ls is loaded into memory, destroying the memory image of the program that made the call, so exec() does not return control unless an error occurs — while the pid, the parent link and the inherited open files survive the overlay. The sibling and fresh-child options describe creation, and creating processes is fork()’s job, not exec()’s. The copy option likewise smuggles in a fork. The suspend-and-resume option describes the wait() side of the handshake — what the parent does — not what exec does to the caller.',
      },
      {
        q: 'A process has terminated, but its parent has not yet called wait(). What is it called, and why does a trace of it remain?',
        options: [
          'A zombie — its process-table entry stays because it holds the exit status for the parent to collect.',
          'An orphan — its parent terminated before it did.',
          'A cascading termination — the operating system removed it together with its parent.',
          'A daemon — a long-running service process that never terminates.',
          'A swapped-out process — it was removed to disk to relieve memory pressure.',
        ],
        answer: 0,
        explain: 'That is the zombie census: the process has terminated, but its entry in the process table must remain until the parent calls wait(), because the entry is where the exit status is kept; once the parent waits, the pid and the entry are released. The orphan is the mirror case — a living child whose parent terminated first — and it gets adopted near the root. Cascading termination is the policy of removing children together with a terminating parent, not the leftover of a dead child. A daemon is a service process that keeps running, not a dead one awaiting a reap. Swapping removes a live process from memory to disk and back — it has nothing to do with a terminated process’s table entry.',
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
            q: 'State the fork() return-code census in full, then apply it: bash (pid 8416) calls fork() once and the call succeeds, and the newborn child receives pid 9298. What value does each process hold as the call’s return, and what would −1 have meant?',
            solution: [
              'Take the census first: after a successful fork(), the child holds the return code 0, the parent holds the child’s pid — a positive integer — and −1 appears only in the caller when no child was created at all.',
              'So, in this walk, the child holds 0 and bash holds 9298: one call, two returns, and the integer alone tells each process which role it is playing.',
              'Now check the idiom: the branch “the returned pid is 0” is true only in the child, the negative branch is the error path, and any positive value — 9298 here — is the parent’s path.',
              'Hence bash can already name its child for later: 9298 is the pid wait() will report when that child terminates, and the child needs no name at all — 0 is its entire badge of difference.',
            ],
            answer: 'The child holds 0; bash holds 9298; −1 would mean the fork failed and no child exists.',
          },
          {
            q: 'A straight-line program makes three plain fork() calls — no wait, no exec, nothing in between. Including the original parent, how many processes exist once every call has run, and how many of them are children?',
            solution: [
              'Take the doubling picture: every process standing before a plain fork executes it, so each round doubles the population.',
              'So the census runs 1 → 2 → 4 → 8: after the third call there are 2³ = 8 processes in all.',
              'Now separate the roles: 8 in all means the original parent plus 2³ − 1 = 7 children.',
              'Check by edges: the three rounds create 1 + 2 + 4 = 7 edges, and every edge is one child — 7 children, matching the node count minus the root.',
              'Hence three plain forks give 8 processes: one parent, seven children.',
            ],
            answer: '8 processes in all (2³); 7 of them children (2³ − 1).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Describe the tree created by four plain forks from one parent, and count it two ways: by nodes and by edges. Which way does the exam favor, and why?',
            solution: [
              'Take the tree: the parent at the root — it executes every fork — with its four children below it; the first-born then forks three times, the second-born twice, the third-born once, and the fourth-born never, giving depths of 1, 4, 6, 4 and 1 processes.',
              'So the node count is 1 + 4 + 6 + 4 + 1 = 16, which is 2⁴ — the same census the doubling gives: 1 → 2 → 4 → 8 → 16.',
              'Now the edges: every fork actually executed draws exactly one edge, and the rounds execute 1, 2, 4 and 8 forks — 1 + 2 + 4 + 8 = 15 edges.',
              'Check the relation: every node except the root is the far end of exactly one edge, so edges = nodes − 1 = children = 2⁴ − 1 = 15.',
              'Hence the method: count the edges, not the nodes. Edges are forks — one per call actually executed — and their count is always exactly the number of children.',
            ],
            answer: '16 nodes (2⁴ processes); 15 edges (2⁴ − 1 children). Favor counting edges: each edge is one fork actually executed.',
            figures: [
              {
                caption: 'The four-fork tree the audit walks: the parent at the root, its four children, the six grandchildren and the four great-grandchildren — 16 nodes joined by 15 edges, one edge per fork actually executed.',
                svg: os22ForkTreeSvg(),
              },
            ],
          },
          {
            q: 'The same program returns with a discipline change: a wait() between every two forks, and each child does its work and exits before the parent moves on. How many processes are created in all, and what is the largest number alive at any instant?',
            solution: [
              'Take the new rule: the parent will not execute the next fork until the current child has terminated — so the population never doubles.',
              'So the children appear one at a time: fork, run, exit, reaped; fork, run, exit, reaped — a pulse, not a doubling.',
              'Now count: four forks still happen, so four children are still created — one per call — plus the parent: 4 + 1 = 5 in all, which is n + 1.',
              'Check the peak: while any child runs, exactly two processes are alive — the parent and that child; between children, only the parent. The peak is 2.',
              'Hence the waits do not change how often fork() is called — they change who is alive to call it again: 5 created, at most 2 alive.',
            ],
            answer: '5 processes in all (n + 1); at most 2 alive at any instant.',
          },
          {
            q: 'Walk the flagship fold end to end: bash forks, the child execs /bin/ls, the parent waits. Name each system call in order, state what each one returns, and explain why the line after execlp() is unreachable on success.',
            solution: [
              'Take the order from the walk panel: fork(), then execlp() in the child, wait(NULL) in the parent, and exit() from the child — with the return of wait() closing the story.',
              'So the returns: fork() returns 0 in the child and the child’s pid in the parent; wait() returns the pid of the terminated child once it has terminated.',
              'Now the overlay: execlp(“/bin/ls”, “ls”, NULL) loads the ls binary over the child’s copied address space, destroying the calling program’s memory image — so the call never returns on success, and any statement after it runs only if the load failed.',
              'Check the ends: the child’s exit() — fired by default by the C run-time library — frees its resources and leaves the exit status in the process table, briefly a zombie; the parent’s wait() then returns, and the parent continues from the wait call and prints its completion line.',
              'Hence the fold in one sentence: copy, replace, wait, reap — with the return codes alone deciding who does which.',
            ],
            answer: 'fork() returns 0 / the child’s pid; wait() returns the terminated child’s pid; exec() returns nothing on success — the caller’s program is destroyed by the overlay.',
            figures: [
              {
                caption: 'The /bin/ls fold as a walk: seven numbered steps from fork() to the parent’s resume, with the four doorway crossings — fork, exec, wait, exit — marked by door glyphs, and the two user-mode steps (the parting of the ways, ls printing) needing no doorway.',
                svg: os22LsWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A program runs four waited forks — each child exits at once — and then, with only the parent left alive, two plain forks with nothing between them. How many processes are created in all, and how many are alive at the end?',
            solution: [
              'Take it in phases. Phase one: four waited forks with immediate exits create the parent plus four children — 5 in all by the n + 1 rule — and by the end of the phase every child has been reaped, so only the parent remains alive.',
              'So phase two begins with a single living process that executes two plain forks: the fifth call creates one child, leaving 2 alive, and then both processes execute the sixth call, creating two more and leaving 4 alive.',
              'Now count phase two’s creations: 1 + 2 = 3 new processes.',
              'Check the ending population: the parent, child 5, and the two children of the sixth call — one made by the parent, one by child 5 — which is 4 alive, consistent with one final doubling round from 2 processes.',
              'Hence 5 + 3 = 8 processes created in all, and 4 alive at the end — the waited phase collapsed, the plain phase doubled.',
            ],
            answer: '8 processes created in all; 4 alive at the end.',
          },
          {
            q: 'A colleague claims Windows’ CreateProcess() is “just fork() with arguments.” Give the census-level corrections, and name the Windows counterpart of wait().',
            solution: [
              'Take the address space first: fork() has the child inherit a copy of the parent’s address space; CreateProcess() requires loading a specified program into the child’s address space at creation. There is no copy step — and so no address-space inheritance to speak of.',
              'So the parameter census: fork() is passed no parameters at all, while CreateProcess() expects no fewer than ten — and the ten are not decoration; they carry what the fork-plus-gap-plus-exec discipline achieves in steps.',
              'Now the waiting: where a UNIX parent issues wait(), a Windows parent calls WaitForSingleObject() on the child’s process handle, and it returns once the child exits.',
              'Check the pattern: UNIX is copy-first-then-replace, two steps with a usable gap; Windows is load-first, one step with the furnishings packed into parameters.',
              'Hence “fork() with arguments” misses the point twice — the inheritance census and the parameter census both differ — and even the wait has a different name.',
            ],
            answer: 'CreateProcess() loads a specified program at creation (no address-space inheritance) and expects no fewer than ten parameters where fork() takes none; the parent waits via WaitForSingleObject() on the child’s handle.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 23 — part-os23-a.ts ====================

function os23ThreadAnatomySvg(): string {
  const lanes = [
    { y: 88, title: 'thread 1 (UI)' },
    { y: 194, title: 'thread 2 (fetch)' },
    { y: 300, title: 'thread 3 (render)' },
  ]
  const sharedBoxes = [
    { y: 88, lines: ['code section'] },
    { y: 158, lines: ['data section (globals)'] },
    { y: 228, lines: ['heap'] },
    { y: 298, lines: ['open files', 'signals'] },
  ]
  const chips = [
    { x: 300, w: 104, label: 'registers' },
    { x: 414, w: 44, label: 'PC' },
    { x: 466, w: 62, label: 'stack' },
    { x: 536, w: 40, label: 'SP' },
    { x: 582, w: 92, label: 'thread id' },
  ]
  const sharedRects = sharedBoxes
    .map(
      (b) => `<rect x="40" y="${b.y}" width="200" height="58" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`,
    )
    .join('')
  const sharedTexts = sharedBoxes
    .map((b) =>
      b.lines
        .map(
          (t, i) =>
            `<text x="140" y="${b.y + 33 + i * 18}" text-anchor="middle" font-size="12.5" fill="#166534">${t}</text>`,
        )
        .join(''),
    )
    .join('')
  const laneRects = lanes
    .map(
      (l) =>
        `<rect x="288" y="${l.y}" width="452" height="94" rx="8" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`,
    )
    .join('')
  const laneTitles = lanes
    .map(
      (l) =>
        `<text x="302" y="${l.y + 20}" font-size="13" font-weight="bold" fill="#166534">${l.title}</text>`,
    )
    .join('')
  const laneChips = lanes
    .map((l) =>
      chips
        .map(
          (c) =>
            `<rect x="${c.x}" y="${l.y + 32}" width="${c.w}" height="30" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/><text x="${c.x + c.w / 2}" y="${l.y + 52}" text-anchor="middle" font-size="12" fill="#166534">${c.label}</text>`,
        )
        .join(''),
    )
    .join('')
  const connectors = lanes
    .map((l) => {
      const y = l.y + 47
      return `<line x1="286" y1="${y}" x2="242" y2="${y}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 3"/><polygon points="240,${y} 250,${y - 5} 250,${y + 5}" fill="#d97706"/>`
    })
    .join('')
  return `<svg viewBox="0 0 780 468" role="img" aria-label="Thread anatomy: one process address space in which the code section, data section, heap, open files and signals are drawn once and shared, while three threads each own a private stack, registers, program counter, stack pointer and thread id.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">One address space, three threads — what is drawn once, what is drawn per lane</text>
    <rect x="16" y="38" width="748" height="398" rx="10" fill="#fef3c7" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.5"/>
    <text x="28" y="58" font-size="12.5" fill="#0f766e">the process — ONE address space</text>
    <text x="140" y="78" text-anchor="middle" font-size="12" fill="#0d9488">shared — drawn once</text>
    ${sharedRects}
    ${sharedTexts}
    ${laneRects}
    ${laneTitles}
    ${laneChips}
    ${connectors}
    <text x="264" y="226" text-anchor="middle" font-size="11.5" fill="#d97706">shares</text>
    <rect x="40" y="440" width="14" height="14" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="60" y="451" font-size="12" fill="#166534">shared — drawn once for the whole process</text>
    <rect x="350" y="440" width="14" height="14" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
    <text x="370" y="451" font-size="12" fill="#166534">owned — one private copy per thread</text>
  </g>
</svg>`
}

function os23InterleavingSvg(): string {
  const x0 = 66
  const step = 67
  const w = 59
  const lanes = [
    { key: 'U', y: 72, fill: '#fef3c7', stroke: '#16a34a' },
    { key: 'F', y: 122, fill: '#ffedd5', stroke: '#ea580c' },
    { key: 'R', y: 172, fill: '#fef3c7', stroke: '#0f766e' },
  ]
  const plan: { c: number; k: string }[] = [
    { c: 1, k: 'U' },
    { c: 2, k: 'F' },
    { c: 3, k: 'U' },
    { c: 4, k: 'R' },
    { c: 5, k: 'F' },
    { c: 6, k: 'U' },
    { c: 7, k: 'R' },
    { c: 8, k: 'U' },
    { c: 9, k: 'F' },
    { c: 10, k: 'R' },
  ]
  const trackRects = lanes
    .map(
      (l) =>
        `<rect x="${x0}" y="${l.y}" width="678" height="34" fill="none" stroke="#5eead4" stroke-width="1"/>`,
    )
    .join('')
  const laneLabels = [
    { name: 'UI', y: 93 },
    { name: 'fetch', y: 143 },
    { name: 'render', y: 193 },
  ]
    .map(
      (l) =>
        `<text x="54" y="${l.y}" text-anchor="end" font-size="12.5" fill="#166534">${l.name}</text>`,
    )
    .join('')
  const sliceRects = plan
    .map((p) => {
      const l = lanes.find((t) => t.key === p.k)!
      const x = x0 + (p.c - 1) * step
      return `<rect x="${x}" y="${l.y}" width="${w}" height="34" fill="${l.fill}" stroke="${l.stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${l.y + 21}" text-anchor="middle" font-size="12" fill="#166534">${p.k}</text>`
    })
    .join('')
  const colNums = plan
    .map(
      (p) =>
        `<text x="${x0 + (p.c - 1) * step + w / 2}" y="222" text-anchor="middle" font-size="12" fill="#0d9488">${p.c}</text>`,
    )
    .join('')
  const blockX = x0 + 5 * step - 4
  const replyX = x0 + 8 * step - 4
  const legend = [
    { x: 440, fill: '#fef3c7', stroke: '#16a34a', label: 'U = UI' },
    { x: 556, fill: '#ffedd5', stroke: '#ea580c', label: 'F = fetch' },
    { x: 646, fill: '#fef3c7', stroke: '#0f766e', label: 'R = render' },
  ]
    .map(
      (k) =>
        `<rect x="${k.x}" y="32" width="14" height="14" fill="${k.fill}" stroke="${k.stroke}" stroke-width="1.5"/><text x="${k.x + 20}" y="44" font-size="12" fill="#166534">${k.label}</text>`,
    )
    .join('')
  return `<svg viewBox="0 0 780 280" role="img" aria-label="Interleaving ladder: on a single core, ten numbered time slices alternate among three browser threads — UI, fetch, and render; the fetch thread blocks on the network after slice five so the core switches to UI, the reply arrives before slice nine so fetch returns, and exactly one thread executes at any instant.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The interleaving ladder — one core, three browser threads</text>
    ${legend}
    ${trackRects}
    ${laneLabels}
    ${sliceRects}
    ${colNums}
    <line x1="${blockX}" y1="64" x2="${blockX}" y2="214" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="${blockX}" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">fetch blocks → core switches to UI</text>
    <line x1="${replyX}" y1="64" x2="${replyX}" y2="214" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="${replyX}" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">reply arrives → fetch returns</text>
    <rect x="60" y="234" width="684" height="30" rx="8" fill="#fef3c7" fill-opacity="0.35" stroke="#16a34a" stroke-width="1.5"/>
    <text x="402" y="254" text-anchor="middle" font-size="12.5" fill="#0f766e">the ONE core — at every instant exactly one of the three threads executes</text>
  </g>
</svg>`
}

export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'From Copying to Sharing',
  },
  {
    kind: 'para',
    text: 'Lesson 2.2 ended on an honest doubt. When a process calls fork(), the kernel hands the child a copy of the parent’s entire address space — the code section, the data section, the heap, the open files, the lot — because copying the whole house is what fork() knows how to do. The arithmetic we built there makes the price vivid: n plain forks from one parent create $2^{n}$ processes in all, so 3 forks leave 8 processes walking around, and 4 forks leave 16, of which 15 are children. If the job you actually wanted was “keep the window alive while one slow download finishes”, paying for fifteen fresh address spaces is a strange kind of bargain. Copying a city in order to send one more letter — that is the question 2.2 left hanging, and this lesson exists to answer it.',
  },
  {
    kind: 'para',
    text: 'The thread is the operating system’s honest answer to that question. A thread is an execution unit that lives INSIDE one address space: it owns a small private kit — a stack, a register set, a program counter, a stack pointer — and it borrows everything else from the process it belongs to. A traditional process, the kind we have studied since 2.1, has a single thread of control: one program counter, one call chain, one life. A multithreaded process keeps the one address space but keeps several such execution units inside it, each able to run a different part of the program at the same logical moment. The process remains the container of resources; the thread becomes the unit the CPU actually executes. Chapter 1 promised that the manager multiplexes the machine among competing activities — the thread is the finer grain that promise was always pointing at.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — thread',
    text: 'A thread is a basic unit of CPU utilization. It comprises a thread id, a program counter, a register set, and a stack. It shares with the other threads of the same process the code section, the data section, and the other operating-system resources of the process — such as open files and signals. A traditional single-threaded process has exactly one such unit; a multithreaded process has several, and can therefore perform more than one task at a time.',
  },
  {
    kind: 'para',
    text: 'Notice how the ladder of abstractions has grown. A program is the passive entity — an executable file on disk, inert until someone runs it, exactly as 2.1 defined the pair. A process is that program made active: a program counter plus the resources it holds. A thread is the active unit made finer still: the execution, and only the execution, lifted out as a thing the manager can schedule on its own. Each rung down the ladder keeps more in common and owns less separately — from nothing shared (two programs), to a copied house (two processes), to one house with many residents (the threads of one process). The chapter’s whole direction of travel is the direction of sharing, and this lesson is its centre of gravity.',
  },
  {
    kind: 'para',
    text: 'A word on where this sits on the shelf, so the borders stay honest. The machine beneath — what a core is, how several cores share a memory system — is computer organization’s territory, and the gates that make a core tick were the digital-logic book’s; we borrow those results and go no deeper than “a core executes one instruction stream at a time”. The craft of writing concurrent Java belongs to the Java Programming course — this chapter owns the concepts, that one owns the idiom. And everything about making threads cooperate safely — the locks, the semaphores, the rendezvous — is chapter 4 of this very book, already knocking at the door. Lesson 2.3’s job is the middle story: what a thread IS, what it owns, what it shares, what that buys, and what it costs.',
  },
  {
    kind: 'heading',
    text: 'The Own/Share Census',
  },
  {
    kind: 'para',
    text: 'Start with the own column, because it is short and because everything in it exists for one reason: it is the minimum a CPU needs in order to execute. A thread owns its stack — the private chain of call frames where its function calls, its locals, and its return addresses live. It owns its register set — the working values the arithmetic is currently holding. It owns its program counter — the address of its next instruction — and its stack pointer — the mark of where in its own stack it currently stands. The reference anatomy adds a fifth item to the kit: the thread id, the name the system knows the lane by. That is the entire own column — stack, registers, program counter, stack pointer, thread id — and nothing else. Every byte not on that list is shared.',
  },
  {
    kind: 'para',
    text: 'Each owned item is private for a hard reason. Two threads executing the same program must be able to stand at different instructions — one painting pixels halfway through its loop, one waiting inside a network read — so the program counter cannot be shared. Their functions must be able to call and return independently, so each needs its own stack and its own stack pointer: thread A’s call chain is thread B’s business only by explicit agreement, never by accident. And the registers are the thread’s hands: if two threads shared them, every slice boundary would corrupt the other’s arithmetic mid-computation. The own column, in short, is exactly the state a context switch must save and restore — you met this list in 2.1 as the CPU registers and the program counter inside the PCB, and the thread simply repeats the pattern one level down.',
  },
  {
    kind: 'para',
    text: 'The share column is everything else, and it is drawn once per process, not once per thread. The threads share the code section — the program text — because they are all executing the same program, and read-only text copied three times would buy nothing. They share the data section, the globals declared outside any function: one variable, one address, every thread’s writes visible to every other thread’s reads. They share the heap — the storage that malloc and new carve — so an object created by one thread is reachable by all of them. And they share the process’s other resources: the open files and the signals. The last two are the deep ones. A file opened by one thread is already open for its siblings — one descriptor table — and a signal aimed at the process is the whole process’s problem; which thread actually catches it is a question 2.4 will name when it tours the threading issues.',
  },
  {
    kind: 'para',
    text: 'The memory map makes the census visible. A single-threaded process, in the classic Linux layout 2.1 toured, carries one code segment, one data segment, one heap — and one stack. Make the process multithreaded and the map does not duplicate the front of the house; it grows the back of it. Each thread adds its own stack region, laid out separately inside the same address space, so the map of a three-thread process reads: one code, one data, one heap, three stacks. That is the whole design in one line of accounting — a shared city, with a private study bolted on for every resident.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. The thread anatomy. One process, one address space: the shared column — code section, data section (globals), heap, open files, signals — is drawn once, while each of the three thread lanes (UI, fetch, render) owns its private registers, PC, stack, stack pointer and thread id. The dashed connectors mark that every lane reaches into the shared column.',
    svg: os23ThreadAnatomySvg(),
  },
  {
    kind: 'para',
    text: 'Linux makes the census explicit at the system-call level, and it is worth a paragraph because it shows the design is a dial rather than a law of nature. Where fork() copies, clone() creates a new task and lets the caller say, flag by flag, how much will be shared: CLONE_VM shares the memory space, CLONE_FILES shares the open files, CLONE_SIGHAND shares the signal handlers. Pass the sharing flags and you have created, in effect, a thread — a new flow of control pointing at the parent’s data structures rather than owning fresh copies of them. Pass none of them and clone() collapses back into fork()’s behaviour. Linux itself does not even insist on the two words; it calls every flow of control a task, one task_struct each — the very structure 2.1 met as the process control block — and lets the flags decide how much a new task shares.',
  },
  {
    kind: 'table',
    caption: 'Table 1. The own/share census — the spine of this lesson, recitable in one breath.',
    head: ['A thread OWNS (private, one per thread)', 'The threads SHARE (one copy, whole process)'],
    rows: [
      ['the stack — its private call frames', 'the code section — the program text'],
      ['the register set', 'the data section — globals declared outside any function'],
      ['the program counter', 'the heap — malloc and new storage'],
      ['the stack pointer', 'the open files'],
      ['the thread id (the reference anatomy’s fifth item)', 'the signals'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walking the anatomy',
    steps: [
      'Take the figure’s three lanes — thread 1 (UI), thread 2 (fetch), thread 3 (render) — and read one lane from its title down. Everything inside the lane’s dashed border is private to that lane: registers, PC, stack, stack pointer, thread id. We will meet these same three lanes again as a browser, so keep their names.',
      'So the fetch thread’s stack holds its own call chain — the network library’s frames, its local buffers — while the render thread’s stack holds a completely different chain of paint calls. Neither can see the other’s locals; that privacy is what the own column buys.',
      'Now read the left column: the shared sections are drawn once for the whole process. When the fetch thread writes downloaded bytes into a heap buffer, the render thread can read that same buffer afterwards — same address, same address space, no copying, no message. Sharing is why the write is visible at all.',
      'Check the connectors: every lane reaches the shared column, because every thread executes the shared code and reads and writes the shared data. The arrows are dashed for a reason — sharing is an open door, not a wall and not a promise of order.',
      'Hence the census in one breath: a thread owns its stack, its registers, its program counter, its stack pointer; the threads of a process share the code section, the data section, the heap, the open files and the signals.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — two cooks, one kitchen',
    text: 'Picture two cooks hired to run one restaurant kitchen. Each owns a knife roll and a station checklist — private tools, private progress — because two cooks cannot share one knife mid-chop. But the pantry, the stove, the order rail: shared, one copy, no duplication. A thread is a cook; the process is the kitchen. The own column is the knife roll; the share column is the pantry. And notice the honesty hiding in the metaphor: two cooks reaching for the same pan at the same moment is a real possibility — the pantry has no locks. Hold that thought; it is the last section of this lesson.',
  },
  {
    kind: 'heading',
    text: 'Why Threads: The Motivation Census',
  },
  {
    kind: 'para',
    text: 'Why would an operating system go to the trouble of building a second unit of execution inside the process — with all the machinery for creating these lanes, scheduling them, and switching between them? The reference census prices the design in four benefits, and we take them in order, honestly, including where each one is over-quoted. Recite the names first; the paragraphs put prices on them.',
  },
  {
    kind: 'list',
    items: [
      'Responsiveness — an interactive program keeps answering the user even while part of it is blocked or busy in another thread.',
      'Resource sharing — threads share the memory and resources of their process by default, with no explicit arrangement.',
      'Economy — creating and context-switching threads is cheaper than creating and context-switching processes.',
      'Scalability — on a multicore machine, threads can run truly in parallel, one per core.',
    ],
  },
  {
    kind: 'para',
    text: 'Responsiveness is the benefit you have already felt, whether or not you knew its name. An interactive program can stay alive even while part of it is blocked or grinding through a lengthy operation, if the lengthy operation lives in a separate thread: the UI thread keeps taking clicks and repainting while the worker is busy. A single-threaded browser that froze solid for the entire duration of every download would be unusable and would have died in the market years ago; a browser whose fetch blocks only the fetch thread keeps answering the user the whole time. This quality matters most exactly where users feel it most — in the design of user interfaces, and in every program with a window and a network. Our flagship example is already on stage: the three browser threads of Figure 1 — UI, network fetch, render — will be priced first on one core and then on four.',
  },
  {
    kind: 'para',
    text: 'Resource sharing is the second benefit, and it is really the census read as a gift. Two processes can share memory, but only through techniques they must arrange explicitly — the shared-memory and message-passing machinery that 2.4 will name in full when it tours inter-process communication. Threads need arrange nothing: they share the memory and the resources of their process by default, because they all live inside it. The benefit of that default is architectural — one address space can host several different threads of activity, each with its own job, all reading and writing the same data without a single explicit transfer. The photo editor whose filter thread writes into the same pixel buffer the UI thread displays is not doing anything clever; it is simply using the share column.',
  },
  {
    kind: 'para',
    text: 'Economy is the third benefit, and it is priced against 2.2 directly. Allocating memory and resources for process creation is costly — we counted the forks. Creating a thread is cheaper, because most of what a thread needs already exists: the address space is standing, the code is loaded, the files are open. The classic demonstration is the web server. The old pattern — and it was in common use before threads became popular — ran the server as a process that forked a fresh process per request: a design that spends an entire address-space copy on every client. A multithreaded server instead keeps one address space and creates a thread per request; the same job is serviced, and nothing doubles and nothing is copied. The pattern reaches into the kernel itself: Linux boots with several kernel threads, each minding a specific job — managing devices, memory management, interrupt handling — and ps -ef on a running system will show kthreadd, pid 2, the parent of all other kernel threads. One honesty the reference text insists on, and so do we: gauging the difference in overhead empirically is difficult, so we price the benefit qualitatively — cheaper, never “so many times cheaper”.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Historical — the server that forked for a living',
    text: 'Before threads were common, a busy web server handled each client by forking a child process to serve the request and returning to listen for the next one. It worked — it is a perfectly correct use of everything 2.2 taught — and it was expensive: process creation is time-consuming and resource-intensive, and if the new process will perform the same tasks as the old one, the copy buys almost nothing. The threaded server keeps its listening thread and spawns a servicing thread instead; the address space is paid for once, and every request after that pays only for a lane. The correctness never changed — the economics did.',
  },
  {
    kind: 'para',
    text: 'Scalability is the fourth benefit, and it is the one the machine had to grow into. On a multiprocessor — a multicore chip, where each core appears to the operating system as a separate CPU — threads can run in parallel, one per core. A single-threaded process can run on only one processor, no matter how many sit idle beside it; a process with four threads can occupy four cores at once. But that sentence smuggles in a distinction the next section owes you in full: what “in parallel” actually means, and what a single core does instead. Before we define the terms, look at what a single core actually does — because this picture is the vocabulary everything else will use.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The interleaving ladder. The three browser threads — U = UI, F = fetch, R = render — take ten numbered slices on ONE core. Between slices 5 and 6 the fetch thread blocks on the network (red mark) and the core switches to UI; between slices 8 and 9 the reply arrives (amber mark) and fetch returns to the ladder. At every instant exactly one of the three threads executes.',
    svg: os23InterleavingSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The browser interleaved on one core',
    steps: [
      'Take the ladder slice by slice. Slices 1 and 3: the UI thread runs — it has a click to answer, a cursor to blink, a window to keep alive. Slice 2: the fetch thread sends the request for the page. Slice 4: the render thread paints whatever content is already in memory.',
      'So far the core has merely been taking turns — around and around the three lanes, one slice each. Now slice 5: the fetch thread issues its read of the network reply, and the reply has not arrived yet. The fetch thread blocks right there, mid-slice, still holding its private kit.',
      'Now the moment that makes threads worth their machinery: the blocked fetch thread parks its registers, and the core moves to the UI thread for slice 6 — the window keeps answering while the download waits. The user sees a live browser; the census sees one core, three lanes, and a lot of fast switching.',
      'Check slices 7 and 8: render and UI run while fetch is still parked — blocked is not destroyed, merely waiting for its event. Before slice 9 the reply arrives (the amber mark), fetch becomes eligible again, and slice 9 runs it, carrying the bytes home; slice 10 lets render paint them.',
      'Hence the single-core honesty in one line: across all ten slices there was never an instant with two executing threads. The core interleaved the lanes so quickly that the illusion of simultaneity is perfect — but it is an illusion, and the next section gives it its proper name.',
    ],
  },
  {
    kind: 'para',
    text: 'That ladder is the pinned truth of this whole territory: on one core, the threads of a process still run one at a time. Concurrency, on a single core, is the appearance of simultaneous execution, manufactured by interleaving; parallelism is actual simultaneous execution, and it needs multiple cores. A multicore machine runs threads truly in parallel; a single core only interleaves them — however fast, however convincing. The next section makes the distinction formal, prices it, and then re-runs this very browser on a machine with four cores, so the two pictures can be held side by side.',
  },
]

// ==================== seat 23 — part-os23-b.ts ====================

function os23MulticorePanelSvg(): string {
  const x0 = 66
  const step = 67
  const w = 59
  const cores = [
    { name: 'core 0', y: 64 },
    { name: 'core 1', y: 110 },
    { name: 'core 2', y: 156 },
    { name: 'core 3', y: 202 },
  ]
  const style: Record<string, { fill: string; stroke: string }> = {
    U: { fill: '#fef3c7', stroke: '#16a34a' },
    F: { fill: '#ffedd5', stroke: '#ea580c' },
    R: { fill: '#fef3c7', stroke: '#0f766e' },
    os: { fill: '#fef3c7', stroke: '#d97706' },
  }
  const panel: { core: number; cols: number[]; k: string }[] = [
    { core: 0, cols: [1, 2, 3, 5, 6, 8, 10], k: 'U' },
    { core: 1, cols: [1, 2, 3, 4, 5, 9, 10], k: 'F' },
    { core: 2, cols: [2, 3, 4, 6, 7, 9, 10], k: 'R' },
    { core: 3, cols: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k: 'os' },
  ]
  const coreLabels = cores
    .map(
      (c) =>
        `<text x="54" y="${c.y + 21}" text-anchor="end" font-size="12.5" fill="#166534">${c.name}</text><rect x="${x0}" y="${c.y}" width="678" height="34" fill="none" stroke="#5eead4" stroke-width="1"/>`,
    )
    .join('')
  const sliceRects = panel
    .map((p) =>
      p.cols
        .map((c) => {
          const s = style[p.k]
          const x = x0 + (c - 1) * step
          return `<rect x="${x}" y="${cores[p.core].y}" width="${w}" height="34" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${cores[p.core].y + 21}" text-anchor="middle" font-size="12" fill="#166534">${p.k}</text>`
        })
        .join(''),
    )
    .join('')
  const colNums = Array.from({ length: 10 }, (_, i) => i + 1)
    .map(
      (c) =>
        `<text x="${x0 + (c - 1) * step + w / 2}" y="252" text-anchor="middle" font-size="12" fill="#0d9488">${c}</text>`,
    )
    .join('')
  const legend = [
    { x: 240, k: 'U', label: 'U = UI' },
    { x: 330, k: 'F', label: 'F = fetch' },
    { x: 425, k: 'R', label: 'R = render' },
    { x: 515, k: 'os', label: 'os = other processes' },
  ]
    .map(
      (l) =>
        `<rect x="${l.x}" y="32" width="14" height="14" fill="${style[l.k].fill}" stroke="${style[l.k].stroke}" stroke-width="1.5"/><text x="${l.x + 20}" y="44" font-size="12" fill="#166534">${l.label}</text>`,
    )
    .join('')
  const instantX = x0 + 2 * step - 4
  return `<svg viewBox="0 0 780 292" role="img" aria-label="Multicore panel: four core timelines. The UI thread runs on core 0, the fetch thread on core 1 where it is blocked on the network through the middle columns until the reply arrives, the render thread on core 2, and other processes on core 3. A highlighted instant shows three browser threads executing simultaneously.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The same three threads on four cores — truly parallel</text>
    ${legend}
    <rect x="${instantX - 4}" y="54" width="${w + 8}" height="190" fill="#5eead4" fill-opacity="0.18"/>
    ${coreLabels}
    ${sliceRects}
    <rect x="399" y="108" width="197" height="38" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="497" y="124" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">fetch blocked</text>
    <text x="497" y="140" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">on the network</text>
    ${colNums}
    <text x="${instantX + w / 2}" y="272" text-anchor="middle" font-size="12" fill="#0f766e">one instant — three browser threads executing at the same time</text>
    <text x="740" y="272" text-anchor="end" font-size="12" fill="#0d9488">time →</text>
  </g>
</svg>`
}

function os23SwitchCostSvg(): string {
  const segA = { x: 70, w: 190 }
  const segB = { x: 268, w: 230 }
  const segC = { x: 506, w: 210 }
  const bar1Y = 80
  const bar2Y = 166
  return `<svg viewBox="0 0 760 296" role="img" aria-label="Switch cost comparison: a thread switch saves and reloads the private kit while the address space stays mapped with no page-table swap; a process switch pays the same register work and then swaps the page tables to a whole new address space.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="380" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">What a switch pays — thread switch vs process switch</text>
    <text x="70" y="72" font-size="13" font-weight="bold" fill="#0f766e">a thread switch (two threads, same process)</text>
    <rect x="${segA.x}" y="${bar1Y}" width="${segA.w}" height="44" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar1Y}" width="${segB.w}" height="44" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">reload the next thread’s registers</text>
    <text x="512" y="${bar1Y + 22}" font-size="11.5" fill="#0f766e">address space unchanged</text>
    <text x="512" y="${bar1Y + 38}" font-size="11.5" fill="#0f766e">— no page-table swap</text>
    <line x1="${segA.x + segA.w + 2}" y1="${bar1Y}" x2="${segA.x + segA.w + 2}" y2="${bar2Y + 44}" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="${segB.x + segB.w + 2}" y1="${bar1Y}" x2="${segB.x + segB.w + 2}" y2="${bar2Y + 44}" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="281" y="148" text-anchor="middle" font-size="11.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">same register work</text>
    <text x="70" y="158" font-size="13" font-weight="bold" fill="#dc2626">a process switch (two processes)</text>
    <rect x="${segA.x}" y="${bar2Y}" width="${segA.w}" height="44" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar2Y}" width="${segB.w}" height="44" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">reload the next process’s registers</text>
    <rect x="${segC.x}" y="${bar2Y}" width="${segC.w}" height="44" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 18}" text-anchor="middle" font-size="11.5" fill="#dc2626">swap the page tables</text>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 34}" text-anchor="middle" font-size="11.5" fill="#dc2626">— a whole new address space</text>
    <text x="${segC.x + segC.w / 2}" y="232" text-anchor="middle" font-size="12" fill="#dc2626">↑ the extra block is the whole story</text>
    <text x="380" y="258" text-anchor="middle" font-size="12" fill="#65a30d">not to scale — a census of what is paid, not a timing chart</text>
    <text x="380" y="276" text-anchor="middle" font-size="12" fill="#0d9488">gauging the real overhead empirically is notoriously difficult</text>
  </g>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'heading',
    text: 'Concurrent or Parallel: The Machine’s Honesty',
  },
  {
    kind: 'para',
    text: 'Stand back from the ladder for one moment and ask what the single core was actually doing in Illustration 2. It was not executing three things — it cannot. It was executing one thing at a time, and choosing so quickly and so fairly that three stories all moved forward at once. That behaviour — many tasks making progress on hardware that holds fewer of them than there are tasks — is the thing worth a name, and the name is the point of this section.',
  },
  {
    kind: 'para',
    text: 'The census, stated flat. A concurrent system supports more than one task by allowing all the tasks to make progress: the appearance of simultaneous execution. A parallel system performs more than one task simultaneously: actual simultaneous execution, at the same instant, on different cores. Concurrency is about structure — many tasks in flight. Parallelism is about hardware — many cores to fly them on. And the two are independent: you can have concurrency without parallelism, which is exactly what a single core manufactures by interleaving; and — the quieter half of the truth — a program can be spread over many cores and still gain little, if the work itself does not divide.',
  },
  {
    kind: 'para',
    text: 'Notice carefully what the distinction does NOT say. It does not say a single core runs threads simultaneously by slicing them thinly enough — no slice is thin enough to make one core into two. It does not say a multicore machine always runs your four threads in parallel — the scheduler may have other processes to serve, other priorities to honour, or no reason to spread you around. And it does not say concurrency is a consolation prize: a single-core machine running your UI, fetch and render concurrently is doing exactly what you hired the threads for — keeping every lane alive. Concurrency is the program’s property; parallelism is the machine’s gift.',
  },
  {
    kind: 'para',
    text: 'The distinction has history, and the history explains why the vocabulary is so careful. Before multiprocessor and multicore architectures arrived, virtually every computer system had a single processor, and CPU schedulers were designed to provide a specific illusion: parallelism manufactured by rapidly switching between processes, so that each one makes progress. Those processes were running concurrently, but never in parallel. The old honesty is worth repeating precisely because it is still the single-core honesty — the ladder of Illustration 2 is the whole trick, and it predates multicore machines by decades.',
  },
  {
    kind: 'para',
    text: 'Now run the reference scenario and watch the same program meet two machines. An application with four threads — T1, T2, T3, T4 — runs on a system with a single computing core: the execution of the threads is interleaved over time, T1 then T2 then T3 then T4 then T1 again, around and around, because the core is capable of executing only one thread at a time. The same four threads run on a system with multiple cores: the system assigns a separate thread to each core, and the threads execute genuinely at once. Same program, same four threads, two machines, two different truths. Which one you get is a fact about hardware; whether you can use it is a fact about the program.',
  },
  {
    kind: 'table',
    caption: 'Table 2. Concurrency versus parallelism — the census that examiners re-test.',
    head: ['', 'Concurrent', 'Parallel'],
    rows: [
      ['the census', 'the appearance of simultaneous execution', 'actual simultaneous execution'],
      ['the machine', 'a single core suffices', 'multiple cores required'],
      ['the mechanism', 'the manager interleaves the threads', 'one thread runs on each core'],
      ['what the user sees', 'an illusion, if the interleaving is fast enough', 'no illusion — it is truly simultaneous'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — one word, two claims',
    text: '“The threads run concurrently” is a claim about the program: several tasks are in flight, each making progress. “The threads run in parallel” is a claim about the machine: several cores held them at the same instant. Exam questions live on the gap between the claims — a multithreaded program on one core is always concurrent, never parallel; on four cores it is concurrent and parallel precisely for the instants its threads hold distinct cores. Read every option with the two claims separate, and the trap options — usually the word “simultaneous” attached to a single core — fall away on their own.',
  },
  {
    kind: 'para',
    text: 'Parallelism itself comes in two named flavours, and the census wants both, because they name the two axes on which work can be spread. Data parallelism distributes subsets of the same data across multiple computing cores and performs the same operation on each core. Task parallelism distributes not the data but the tasks — the threads themselves — across the cores, each thread performing a unique operation; the threads may be operating on the same data or on different data. The two flavours are not mutually exclusive, and a real application may in fact run a hybrid of both.',
  },
  {
    kind: 'para',
    text: 'Make the two flavours concrete with one array, walked twice. Version one — data parallelism: the array of elements is split in half; thread A, on core 0, sums the first half while thread B, on core 1, sums the second half; the two partial results are added at the end. One operation, distributed data — the axis of distribution is the data itself. Version two — task parallelism: one thread walks the array computing its average while a second thread, on another core, walks the same array computing its spread — two different operations, possibly over the very same data, two answers for the price of one pass. The axis of distribution is the task. When an examiner hands you a scenario, first ask which axis was cut — the data, or the task list — and the label follows immediately.',
  },
  {
    kind: 'para',
    text: 'And the multicore gift is not free. The reference text prices the programming challenge in five areas, and we name them because they are the honest invoice that ships with every core count. Identifying tasks: examining applications to find areas that can be divided into separate, concurrent — ideally independent — tasks that can run in parallel on individual cores. Balance: ensuring the divided tasks perform equal work of equal value, since a core spent on a trivial task is a core wasted. Data splitting: dividing the data the tasks access and manipulate. Data dependency: when one task depends on another’s data, their execution must be arranged to respect that order — chapter 4’s rendezvous, named here, solved there. Testing and debugging: a parallel program has many different possible execution paths, and a bug that appears on only one interleaving of them is its own discipline to reproduce. And beyond all five, the serial remainder of a program caps the gain from added cores — the more cores you buy, the more the undivided fraction dominates the runtime. That cap is the principle Amdahl’s Law makes precise; we state it qualitatively, and leave the formula to the moment you need it.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam lens — the distinction examiners re-test',
    text: 'The GATE CSE operating-systems line and the UGC NET unit that carries it both re-ask this pair, usually as a scenario: “a four-thread program on a dual-core machine — concurrent, parallel, or both?” The honest answer: concurrent always, because four tasks are in flight making progress; parallel only for the instants when two of them hold the two cores at once. On a single core the same program is concurrent and never parallel — interleaving is not simultaneity, however fast the slices. Any option that claims a single core “runs threads in parallel” is bait; take the census reading instead.',
  },
  {
    kind: 'heading',
    text: 'The Switch-Cost Honesty, Priced on a Browser',
  },
  {
    kind: 'para',
    text: 'Now the accountant’s question: what does a switch between two threads of the same process actually pay, compared with a switch between two processes? The census again, and it turns on one word — address space. A thread context switch must save the outgoing thread’s registers, program counter, and stack pointer, and load the incoming thread’s — and that is essentially the whole bill, because the address space does not change. The page tables stay as they are: the same code section, the same data section, the same heap remain mapped, and the incoming thread is already standing inside them. A process switch pays everything a thread switch pays — registers, program counter, stack pointer — and then pays the address-space change too: the kernel must swap the page tables over to the new process’s mapping before the new process’s first instruction can even make sense. It is the difference between changing drivers in a parked car and changing cars entirely.',
  },
  {
    kind: 'formula',
    name: 'The switch-cost ledger',
    latex: 'C_{\\text{process switch}} \\;=\\; C_{\\text{thread switch}} \\;+\\; C_{\\text{address-space change}}',
    note: 'A qualitative census, not a timing chart: the process switch pays the whole thread-switch bill and then the address-space change — the page-table swap — on top.',
  },
  {
    kind: 'figure',
    caption: 'Figure 3. What a switch pays. The thread switch (top) saves and reloads the private kit while the address space stays mapped; the process switch (bottom) pays the same register work and then swaps the page tables to a whole new address space. Not to scale — the census is about what is paid, not how long it takes.',
    svg: os23SwitchCostSvg(),
  },
  {
    kind: 'derivation',
    title: 'What exactly gets saved: the switch walked',
    statement: 'Follow the kernel’s hands through one thread switch inside one process, from the moment the outgoing thread’s turn ends to the moment the incoming thread is running.',
    steps: [
      {
        label: 'The slice ends',
        explanation:
          'The timer, or a blocking call like the fetch thread’s network read, ends the outgoing thread’s turn. The thread is not destroyed — it is merely off the core, its lane parked with its state intact.',
      },
      {
        label: 'Save the private kit',
        formula: 'save: registers · PC · SP',
        explanation:
          'The kernel copies the outgoing thread’s register set, program counter and stack pointer into that thread’s own small control structure — the own column written down, the analogue of the PCB one level down.',
      },
      {
        label: 'Point at the same house',
        explanation:
          'The address space is untouched. The page tables still describe this process’s code, data and heap — no swap, no new mapping — because the incoming thread lives in the same process and shares all of it.',
      },
      {
        label: 'Load the next kit',
        formula: 'load: registers · PC · SP',
        explanation:
          'The incoming thread’s saved kit is restored into the hardware, and the core resumes at that thread’s saved program counter — mid-function, mid-call-chain, as if nothing had happened.',
      },
      {
        label: 'Count the bill',
        explanation:
          'The whole transaction touched the private kit only. A process switch repeats every one of these steps and adds the address-space change — the page-table swap — which is the heavy line item the thread switch never pays.',
      },
    ],
    result: 'A thread switch saves and restores the own column and leaves the share column mapped; a process switch pays the same bill and then the address-space change on top.',
  },
  {
    kind: 'para',
    text: 'Why is the address-space change the heavy line item? Because the page tables are the process’s fingerprint on the machine: the mapping that says which virtual addresses land in which physical pages. After a swap, addresses that were warm are suddenly meaningless, and the memory system starts cold — every first touch of the new space has to be re-established through the new mapping. We will not print a timing ratio; the reference text itself cautions that gauging the difference empirically is difficult. The direction of the census is what matters, and it is pinned: a thread context switch does not change the address space, so it is cheaper than a process switch — and the process switch pays the address-space change too.',
  },
  {
    kind: 'para',
    text: 'One clarifying honesty, because students trip on it: “cheaper” does not mean “free”, and it does not mean thread switches are rare. A busy multithreaded browser switches lanes constantly — that is the very mechanism of its concurrency — and every switch pays the save-and-restore of the private kit. The claim is comparative, not absolute: for the same two pieces of work, moving between them inside one address space is cheaper than moving between them across two address spaces. The economy benefit and the switch-cost honesty are the same sentence said twice — once at creation time, once at switch time.',
  },
  {
    kind: 'para',
    text: 'The same ledger gives us the heavyweight/lightweight census, and it is a pair to recite under exam pressure. A process is the heavyweight: an address space, plus the resources that hang off it — the files, the signals, the whole inventory 2.1 catalogued in the process control block. A thread is a lightweight execution unit inside that address space: it carries its own private kit — stack, registers, program counter, stack pointer — and borrows every heavy thing. This is why 2.2’s economics flip when threads enter the story: forking duplicates the heavyweight, while creating a thread duplicates almost nothing, because there is almost nothing in the own column to duplicate.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — the address space is the house; the thread just lives there',
    text: 'Keep the two ledgers separate in your head. The creation ledger: a new process needs a new address space — a copy under fork(), a fresh load under CreateProcess() — while a new thread needs only a new stack and register kit, because the house is already built. The switching ledger: moving between processes re-fingerprints the machine; moving between threads does not. When an examiner asks why threads are called lightweight, the full answer is both ledgers, not just one.',
  },
  {
    kind: 'para',
    text: 'A forward pointer, so the border stays honest: we have treated threads as the machine simply hands them to you. How user threads map onto kernel threads — whether many ride on one kernel thread, or each gets its own — is 2.4’s census of the multithreading models, and it changes who does the interleaving and what can run in parallel, but not the distinction itself. Keep the vocabulary of this section; 2.4 will reuse every word of it.',
  },
  {
    kind: 'para',
    text: 'Time to pay the browser twice. We left it on the single-core ladder of Illustration 2: UI, fetch, render interleaved, one thread per instant, the illusion holding perfectly. The question the multicore machine asks is the pinned one: what changes when the same three threads meet four cores — and what, honestly, does not?',
  },
  {
    kind: 'para',
    text: 'First, the lesson the single core teaches, stated so it cannot be misread: the browser stayed responsive on one core BECAUSE the fetch blocked a thread, not the process. When the network read stalled, only the fetch lane parked; the process — the address space, the files, the other two lanes — kept its standing, and the core simply switched to the UI thread. In a single-threaded browser the same stall would have blocked the whole process: no UI, no repaints, a frozen window for the entire round trip. The thread boundary is what quarantined the wait. That is responsiveness priced to the cent — not any magic parallelism on one core, of which there is none, but containment of blocking inside one lane while the rest of the house stays standing.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4. The same browser on a four-core machine. The UI thread runs on core 0, the fetch thread on core 1 (blocked on the network through the middle columns until the reply arrives), the render thread on core 2, and other processes own core 3. The highlighted column marks one instant in which three browser threads execute at the same time — parallelism, not interleaving.',
    svg: os23MulticorePanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The same browser, four cores, truly parallel',
    steps: [
      'Take the four lanes of the panel. Nothing about the program changed — the same three threads, the same shared address space, the same own/share census. What changed is the machine underneath: four cores, each appearing to the operating system as a separate CPU it can schedule onto.',
      'So follow the highlighted instant: the UI thread executes on core 0, the fetch thread on core 1, and the render thread on core 2 — all at the same instant. That moment was impossible on the ladder; here it is an ordinary moment. This is actual simultaneous execution, the definition of parallelism, and it is what the scalability benefit was promising all along.',
      'Now the middle columns: the fetch thread blocks on the network just as before, and core 1 simply serves other work until the reply arrives — blocking still quarantines to the lane, and on a multicore machine the quarantine costs even less, because the other threads were never waiting behind it anyway.',
      'Check core 3: the browser does not own the machine. Other processes hold that core, exactly as the single-core law of 2.1 requires — only one process running on any core at any instant, and many more ready and waiting behind it.',
      'Hence the pair of pictures that closes the census: one core gave us interleaving — an illusion of simultaneity, however fast; four cores give us parallelism — the real thing, for every instant the scheduler grants it.',
    ],
  },
  {
    kind: 'para',
    text: 'Look closely at what the cores buy the browser at the highlighted instant. The render thread is repainting while the fetch thread is copying bytes while the UI thread is answering a click — three genuine instruction streams at one genuine moment. On the ladder, render could only run in the gaps that fetch and UI left; on the panel it runs regardless. For CPU-heavy work — the photo editor’s filter, a video decoder’s colour pass — that difference is the whole product: the same program that interleaved on one core occupies several at once, and the elapsed time falls accordingly. Data parallelism and task parallelism, the two flavours above, are simply the two ways of spending those cores deliberately.',
  },
  {
    kind: 'para',
    text: 'Price it from the user’s chair as well, because two pictures deserve two readings. On the single-core ladder the browser was never dead, but it was never more than one thing at a time: every paint waited for its slice, every slice waited its turn, and a long render pass made everything else queue behind it. On the four-core panel the same actions overlap: the paint proceeds while the fetch streams, and the click lands immediately. The user experiences this as smoothness; the census identifies it as parallelism — several streams executing in the same instant, which no interleaving, however fast, can fake.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes before we close the territory. First, parallel instants are granted, not guaranteed: how many of the four cores the browser’s threads hold at any moment is the scheduler’s business, and the discipline of scheduling belongs to chapter 3 — we name its queues and go no further. Second, even granted cores, a program divides only as well as it divides: the browser’s three threads parallelize nicely because they are largely independent, but a program whose parts must run in step gains little from extra cores. The census never promised that multicore was a multiplier; it promised that multicore was an opportunity — and the program decides whether the opportunity is taken.',
  },
]

// ==================== seat 23 — part-os23-c.ts ====================

function os23OwnShareAuditSvg(): string {
  const ownItems = ['the stack', 'the registers', 'the program counter', 'the stack pointer', 'the thread id']
  const shareItems = [
    'the code section',
    'the data section (globals)',
    'the heap',
    'the open files',
    'the signals',
  ]
  const ownChips = ownItems
    .map(
      (t, i) =>
        `<rect x="60" y="${136 + i * 36}" width="250" height="30" fill="#fef3c7" stroke="#ea580c" stroke-width="1.2"/><text x="185" y="${156 + i * 36}" text-anchor="middle" font-size="12.5" fill="#166534">${t}</text>`,
    )
    .join('')
  const shareChips = shareItems
    .map(
      (t, i) =>
        `<rect x="410" y="${136 + i * 36}" width="250" height="30" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/><text x="535" y="${156 + i * 36}" text-anchor="middle" font-size="12.5" fill="#166534">${t}</text>`,
    )
    .join('')
  return `<svg viewBox="0 0 720 388" role="img" aria-label="Own versus share audit: a thread owns its stack, registers, program counter, stack pointer and thread id; all threads of the process share the code section, data section, heap, open files and signals; the share column has no walls.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The auditor’s census — own column vs share column</text>
    <rect x="170" y="38" width="380" height="34" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="360" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">one process — one address space</text>
    <line x1="300" y1="74" x2="185" y2="98" stroke="#d97706" stroke-width="1.2"/>
    <polygon points="185,100 195,92 197,102" fill="#d97706"/>
    <line x1="420" y1="74" x2="535" y2="98" stroke="#d97706" stroke-width="1.2"/>
    <polygon points="535,100 525,92 523,102" fill="#d97706"/>
    <rect x="30" y="100" width="310" height="224" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
    <text x="185" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">OWNED — one per thread</text>
    ${ownChips}
    <rect x="380" y="100" width="310" height="224" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
    <text x="535" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">SHARED — drawn once</text>
    ${shareChips}
    <line x1="360" y1="100" x2="360" y2="324" stroke="#fcd34d" stroke-width="2"/>
    <text x="360" y="344" text-anchor="middle" font-size="12" fill="#dc2626">the share column has no walls</text>
    <text x="360" y="368" text-anchor="middle" font-size="12.5" fill="#0f766e">the share column is the thread’s whole point — and its whole danger (chapter 4)</text>
  </g>
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The Danger of Sharing',
  },
  {
    kind: 'para',
    text: 'So far the share column has read like a gift: one address space, everyone inside it, communication by simply writing the same memory. Now read the invoice. The shared data has no walls. When the fetch thread and the UI thread both touch the same global — the fetch thread updating a byte counter as the download progresses, the UI thread reading that counter to draw a progress bar — nothing in the anatomy forces those touches to happen in a sensible order. Two threads, one variable, and the interleaving decides the outcome. The very census that made concurrency cheap also made outcomes order-dependent.',
  },
  {
    kind: 'para',
    text: 'Here is the smallest honest example, and we deliberately leave it broken. A global counter g holds 5; two threads each execute g = g + 1 — read g, add one, write g back. Run them interleaved on one core and both increments can land on the same read: thread A reads 5, thread B reads 5, thread A writes 6, thread B writes 6. Two increments, one unit of progress — the update is lost, nothing crashed, and nothing told you. This is the race condition, and it is the price of the wall-less share column: the moment two threads’ read-modify-write sequences can interleave on shared data, the result can depend on the interleaving. The faster the machine and the more cores it has, the more interleavings there are to go wrong.',
  },
  {
    kind: 'para',
    text: 'The repair does not belong to this lesson. Synchronization — the locks, the semaphores, the rendezvous that makes threads take turns on shared data — is chapter 4’s whole territory, and we name the problem now precisely so that chapter 4’s arrival feels inevitable rather than ornamental. The bounded buffer that 2.4 will set up as the classic shared-memory rendezvous is the same story at production scale: producers and consumers sharing a ring of slots, and needing — exactly as the lost increment above needs — an arrangement about order. What the own/share census gives you is the ability to say precisely WHICH memory needs the arrangement: the share column, and only the share column. The own column — each thread’s stack, registers, program counter — is private by construction, and a private thing never races with itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Warning — sharing is a door that swings both ways',
    text: 'Every benefit priced in this lesson has a shadow. Responsiveness quarantines blocking — and spreads writes across lanes that may finish in any order. Resource sharing makes communication free — and makes interference free too. Economy gives you many lanes for almost nothing — and multiplies the interleavings that can collide on the shared data. The share column is the thread’s whole point AND its whole danger, and there is no version of the design that keeps the first while declining the second. Chapter 4 exists because of that AND.',
  },
  {
    kind: 'figure',
    caption: 'Figure 5. The auditor’s census, drawn as an audit board: the own column (stack, registers, program counter, stack pointer, thread id — private, one per thread) beside the share column (code section, data section, heap, open files, signals — one copy for the whole process). The divider between the panels carries the lesson’s last honesty: the share column has no walls.',
    svg: os23OwnShareAuditSvg(),
  },
  {
    kind: 'para',
    text: 'A closing lens, because this seat serves two live exam lines. The GATE CSE operating-systems paper and the UGC NET unit that carries it both re-test this territory, and two census items are repeat marks. The own/share census: given an item — the heap, the registers, the open files — say owned or shared, instantly and exactly; examiners love to swap one item between the columns and watch the pattern-matcher stumble, and the stack pointer is a favourite bait precisely because “pointer” sounds like something shared. The concurrency/parallelism distinction: any scenario that names a thread count and a core count is asking which claim the machine supports — in flight, or simultaneous. Both marks are pure census: no arithmetic, no derivation, just the two columns recited clean.',
  },
  {
    kind: 'para',
    text: 'And so the thread takes its place in the chapter’s story. Lesson 2.1 taught the process: an active entity, a program counter plus the resources it holds, with the PCB as the repository of everything needed to restart it. Lesson 2.2 taught creation: fork() copies, exec() overlays, wait() pairs, and the arithmetic of doubling. Lesson 2.3 has taught the finer grain: the own column and the share column, the four benefits, concurrency versus parallelism, the cheapness of the switch, and the wall-less danger that arrives with all of it. One question is now standing in the doorway: how do you actually CREATE and HERD these threads? The libraries — POSIX Pthreads, the Windows API, the Java API — are 2.4’s census, and they bring their own honest questions: which model maps user threads onto kernel threads, and what each mapping costs. The door is open; walk through it with the census in hand.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'thread',
        def: 'a basic unit of CPU utilization inside a process — an own column (stack, registers, program counter, stack pointer, thread id) that executes within a share column it does not own',
      },
      {
        term: 'own column',
        def: 'the private per-thread state: the stack, the register set, the program counter, the stack pointer, and the thread id — everything a context switch must save',
      },
      {
        term: 'share column',
        def: 'the one-copy-per-process resources all threads share: the code section, the data section (globals declared outside any function), the heap, the open files, and the signals',
      },
      {
        term: 'responsiveness',
        def: 'the benefit that an interactive program keeps running — keeps answering the user — even while part of it is blocked or busy in another thread',
      },
      {
        term: 'resource sharing',
        def: 'the benefit that threads share the memory and resources of their process by default, with no explicit shared-memory or message-passing arrangement',
      },
      {
        term: 'economy',
        def: 'the benefit that creating and context-switching threads is cheaper than creating and context-switching processes — no address-space copy at creation, no page-table swap at switch time',
      },
      {
        term: 'scalability',
        def: 'the benefit that on a multicore machine threads can run truly in parallel, one per core, where a single-threaded process can use only one core',
      },
      {
        term: 'concurrency',
        def: 'the appearance of simultaneous execution: many tasks make progress — on a single core, by interleaving',
      },
      {
        term: 'parallelism',
        def: 'actual simultaneous execution: multiple cores hold multiple threads at the same instant',
      },
      {
        term: 'data parallelism',
        def: 'distributing subsets of the same data across multiple cores and performing the same operation on each',
      },
      {
        term: 'task parallelism',
        def: 'distributing the tasks themselves across the cores, each thread performing a unique operation — possibly on the same data',
      },
      {
        term: 'race condition',
        def: 'the danger of the wall-less share column: when two threads’ read-modify-write sequences interleave on shared data, the outcome can depend on the interleaving — chapter 4’s problem to solve',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A thread is the lightest unit of execution in this chapter’s census. Which of the following does an individual thread OWN — private, one copy per thread?',
        options: [
          'the code section of its process',
          'the heap of its process',
          'the open files of its process',
          'its register set',
          'the global variables declared outside any function',
        ],
        answer: 3,
        explain:
          'The own column is exactly the private execution kit: the stack, the register set, the program counter, the stack pointer (plus the thread id) — so the register set is owned, and (D) is correct. The code section (A) is shared because every thread executes the same program text. The heap (B) is shared so that an object one thread creates is reachable by all of them. The open files (C) are shared process resources — a file one thread opens is already open for its siblings. The globals (E) are the data section, the very definition of shared state. Anything not in the own column is in the share column.',
      },
      {
        q: 'A photo editor keeps its window repainting smoothly while a separate thread grinds through a minutes-long export. Which benefit of multithreading is being priced here?',
        options: [
          'economy — the export thread was cheap to create',
          'resource sharing — the threads share one address space',
          'scalability — the export runs in parallel across several cores',
          'virtualization — the export runs inside a container',
          'responsiveness — the UI thread keeps answering while the worker is busy',
        ],
        answer: 4,
        explain:
          'The headline of the scenario is that the user is still being answered while a lengthy operation runs elsewhere: that is responsiveness, the benefit that matters most in user-interface design, so (E) is correct. Economy (A) is real but it prices the creation-time ledger, not what the user is feeling here. Resource sharing (B) is true of every multithreaded program — it is the default census, not the effect being demonstrated. Scalability (C) is a multicore claim, and nothing in the scenario says how many cores are involved; the responsiveness would hold even on a single core, by interleaving. Virtualization (D) is not one of the four benefits of the census at all — it is bait borrowed from another chapter.',
      },
      {
        q: 'One core, one process, four threads, the manager interleaving slices as fast as it can. Which statement is the honest one?',
        options: [
          'The four threads execute simultaneously — the machine is parallel',
          'Each thread runs to completion before the next one begins',
          'Only one thread executes at any instant — the interleaving manufactures the appearance of simultaneity',
          'Two of the four threads share the core in parallel while the other two wait',
          'The fourth thread is relocated into another process’s address space to balance the load',
        ],
        answer: 2,
        explain:
          'A single core is capable of executing only one thread at a time — no slice is thin enough to make one core into two — so (C) holds: at every instant exactly one of the four threads has the core, and the rapid interleaving creates the appearance, the illusion, of simultaneous execution: concurrent, never parallel. (A) claims actual parallelism, which requires multiple cores. (B) describes sequential execution, not concurrent execution — interleaving rotates slices among the ready threads rather than draining them one by one. (D) invents a half-parallelism a single core cannot grant. (E) is nonsense under the census: a thread lives inside its process’s address space and is never relocated between processes.',
      },
      {
        q: 'The ledger says switching between two threads of the same process is cheaper than switching between two processes. What exactly does the thread switch NOT pay?',
        options: [
          'the address-space change — the page tables stay as they are, no swap',
          'the save and restore of the outgoing and incoming registers',
          'the reload of the incoming thread’s program counter',
          'anything at all — thread switches are free by definition',
          'the page-table swap, which thread switches must pay at double rate',
        ],
        answer: 0,
        explain:
          'A thread context switch does not change the address space: both threads live in the same process, so the page tables stay mapped and the swap simply never happens — (A) is the census. The switch does pay the private-kit bill, saving the outgoing thread’s registers, program counter and stack pointer and loading the incoming ones, so (B) and (C) describe work that IS paid and must be. (D) is the over-claim: cheaper is comparative, not free — a busy browser pays the kit save-and-restore at every lane change. (E) scrambles the ledger: the page-table swap is the process switch’s extra line item, one the thread switch never pays at any rate.',
      },
      {
        q: 'The heavyweight/lightweight census, recited clean: why is the process called the heavyweight and the thread the lightweight?',
        options: [
          'a thread is heavyweight because it owns a stack and a register set',
          'a process is an address space plus resources, while a thread is a lightweight execution unit inside that address space',
          'processes and threads weigh the same — the two terms are synonyms for one flow of control',
          'a process is lightweight because fork() copies nothing at all',
          'a thread owns the address space and lends it to the process on demand',
        ],
        answer: 1,
        explain:
          'The pinned pair: a process is an address space plus the resources that hang off it — files, signals, the PCB’s whole inventory — and a thread is a lightweight execution unit inside that address space, carrying only its private kit — so (B) is correct. (A) inverts the pair: the private kit is precisely the light part. (C) erases the distinction this lesson is built on: a traditional process has exactly one thread of control, but a multithreaded process has several. (D) contradicts 2.2 — fork() hands the child a copy of the parent’s address space, which is exactly the heavyweight price. (E) inverts ownership: the address space belongs to the process, and the threads are its residents, not its landlords.',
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
            q: 'Run the auditor’s census. For each item below, say whether it belongs to the own column (private, one per thread) or the share column (one copy for the whole process): (a) the stack; (b) the heap; (c) the program counter; (d) the code section; (e) the open files; (f) the register set; (g) the signals; (h) a global variable declared outside any function.',
            solution: [
              'Take the rule that generates both columns at once: a thread owns exactly its private execution kit — everything the CPU needs to run that lane and nothing else.',
              'So the own column takes (a) the stack, (c) the program counter, and (f) the register set — with the stack pointer riding along with the stack and the thread id completing the kit.',
              'Now the share column takes the process’s resources: (b) the heap, (d) the code section, (e) the open files, (g) the signals, and (h) the global — the data section is exactly the globals declared outside any function.',
              'Check the borderline items honestly: the heap is shared even when an object is private in spirit, because the memory is reachable by every thread in the process; and the open files are shared even if only one thread ever reads one, because the descriptor table belongs to the process.',
              'Hence, in census order — own: stack, program counter, registers (with stack pointer and thread id); share: heap, code section, open files, signals, globals.',
            ],
            answer:
              'Own: (a), (c), (f). Share: (b), (d), (e), (g), (h).',
            figures: [
              {
                caption: 'The auditor’s board: own column on the left, share column on the right, and the wall-less divider between them.',
                svg: os23OwnShareAuditSvg(),
              },
            ],
          },
          {
            q: 'Match each scenario to the one benefit it prices, using each of the four benefits at most once: (a) a web server creates a thread per request instead of a process per request; (b) a word processor keeps accepting keystrokes while its background thread re-checks spelling; (c) a video encoder splits its frames across four cores; (d) two threads of one process pass work through a shared heap buffer with no message passing at all.',
            solution: [
              'Take the four benefits as a checklist — responsiveness, resource sharing, economy, scalability — and read each scenario for the axis on which it is priced.',
              'So (b) is responsiveness: the interface keeps answering the user while a lengthy operation runs in another thread — the classic user-interface benefit, priced on a single core if necessary.',
              'Now (a) is economy: process creation is time-consuming and resource-intensive, and the threaded server spends one address space instead of a copy per request. And (d) is resource sharing: the threads share memory by default, so no explicit shared-memory or message-passing arrangement is ever needed.',
              'Check (c): scalability — a single-threaded process can run on only one processor however many are available, while the encoder’s four threads occupy four cores truly in parallel.',
              'Hence the full mapping: (b) responsiveness, (a) economy, (d) resource sharing, (c) scalability.',
            ],
            answer: '(a) economy; (b) responsiveness; (c) scalability; (d) resource sharing.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Return to the ten-slice interleaving ladder of Illustration 2 (UI, fetch, render on one core). (a) In which numbered slices does the fetch thread execute? (b) During slices 6 through 8, how many of the browser’s threads are executing at any one instant, and where exactly is the fetch thread? (c) Why does the UI thread run at slice 6 rather than the fetch thread continuing?',
            solution: [
              'Take the ladder’s plan as drawn: UI at slices 1, 3, 6 and 8; fetch at 2, 5 and 9; render at 4, 7 and 10 — with the block mark between slices 5 and 6, and the reply mark between 8 and 9.',
              'So (a): the fetch thread executes in slices 2, 5 and 9 — sending the request, issuing the blocking read, and running again once the reply has arrived.',
              'Now (b): at any instant of slices 6 through 8 exactly one thread executes — the single-core law, one thread on the core at any instant. The fetch thread is parked: blocked on the network, off the core but not destroyed, its private kit saved.',
              'Check (c): the UI thread runs at slice 6 because the fetch thread blocked on its read and the core switched lanes — blocking quarantines to the thread, not the process. A single-threaded browser would have blocked the whole process instead, window and all.',
              'Hence the one-line census: one core, ten slices, never more than one executing thread at a time — concurrent throughout, parallel never.',
            ],
            answer: '(a) slices 2, 5 and 9; (b) exactly one thread at any instant, fetch is blocked waiting on the network; (c) the fetch thread blocked, so the core switched to the UI lane.',
          },
          {
            q: 'Write the switch-cost ledger as a comparison. (a) What does a context switch between two threads of the same process pay? (b) What does a switch between two processes pay on top of that? (c) Why does the extra line item never appear in the thread switch?',
            solution: [
              'Take the private kit as the unit of account: registers, program counter, stack pointer — the own column, exactly what a switch must save and restore.',
              'So (a): the thread switch pays the save-and-restore of the two kits — the outgoing thread’s registers, PC and SP written down, the incoming thread’s loaded back.',
              'Now (b): the process switch pays that same register bill and then the address-space change — the page tables are swapped over to the new process’s mapping before its first instruction can make sense. The ledger reads: process switch = thread switch + address-space change.',
              'Check (c): the extra item never appears because both threads live in ONE address space — the page tables already describe the incoming thread’s code, data and heap, so nothing needs remapping. The house never changes; only the residents do.',
              'Hence the pinned honesty: a thread context switch does not change the address space, so it is cheaper than a process switch — comparative, never free.',
            ],
            answer: '(a) save and restore of registers, PC, SP; (b) plus the address-space change — the page-table swap; (c) both threads share one address space, so the mapping never changes.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A request server handles arriving clients. Design A forks a fresh process per request from a single parent, with no wait() calls. Design B keeps one process and creates one thread per request. (a) Price design A’s process census after 4 plain forks. (b) How does the census collapse if the parent places a wait() between every two forks? (c) Price design B’s census and name the two benefits it most directly prices.',
            solution: [
              'Take the fork arithmetic of 2.2: n plain forks from one parent create $2^{n}$ processes in all — the parent plus $2^{n} - 1$ children — and the doubling is the whole problem.',
              'So (a): 4 plain forks give $2^{4} = 16$ processes in all, of which 15 are children — every request paid for a full copy of the address space, the heavyweight census at its heaviest.',
              'Now (b): with a wait() between every two forks, the parent moves off the ready queue until the child terminates, the chain never doubles, and the census collapses to n + 1 — so 4 forks with waits give 5 processes at any moment.',
              'Check (c): design B creates ONE process and adds a thread per request — the address space is paid for once, and each request thread owns only its private kit (stack, registers, program counter, stack pointer) while sharing the code section, the data section, the heap, the open files and the signals with every sibling.',
              'Hence design B prices economy — creating a thread is cheaper than creating a process — and resource sharing — all request threads work inside one address space by default, with no copy and no explicit arrangement.',
            ],
            answer:
              '(a) 16 processes in all, 15 children; (b) n + 1, so 5; (c) one process, many threads — pricing economy and resource sharing.',
            figures: [
              {
                caption: 'What each request thread owns versus what every request thread shares, in design B.',
                svg: os23OwnShareAuditSvg(),
              },
            ],
          },
          {
            q: 'Classify each design as data parallelism or task parallelism, and state what each would need in order to become the other: (a) a photo editor splits its image into strips and launches one thread per strip, each applying the same brightening operation; (b) one thread applies a sharpening filter to the image while a second thread simultaneously writes catalogue metadata; (c) the same two operations as (b), run on a single-core machine.',
            solution: [
              'Take the axis named in the census: data parallelism distributes subsets of the same data across cores and performs the SAME operation on each; task parallelism distributes the tasks themselves, each thread performing a unique operation.',
              'So (a) is data parallelism: the image is the data, split into strips, and the operation — brightening — is identical on every core that holds a strip.',
              'Now (b) is task parallelism: the two threads perform different operations — filtering versus catalogue writing — distributed one task per core, possibly touching entirely different data.',
              'Check (c): on a single core neither design runs in parallel at all — the threads are interleaved, concurrent but never parallel. The classification of the WORK does not change; the machine’s honesty does.',
              'Hence the flip: (a) becomes task parallelism if each strip receives a different operation — one brightened, one sharpened; (b) becomes data parallelism if both threads apply the SAME operation to different halves of the data. And on one core, both designs remain honest concurrency — the illusion, never the thing.',
            ],
            answer:
              '(a) data parallelism; (b) task parallelism; (c) task parallelism in design, but only ever concurrent in execution.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 24 — part-os24-a.ts ====================

export function os24ModelCensusSvg(): string {
  const panels: {
    x: number
    title: string
    users: { cx: number; label: string }[]
    kernels: { cx: number; label: string }[]
    arrows: [number, number, number, number][]
    note1: string
    note2: string
    danger: boolean
  }[] = [
    {
      x: 12,
      title: 'many-to-one',
      users: [
        { cx: 56, label: 'u1' },
        { cx: 128, label: 'u2' },
        { cx: 200, label: 'u3' },
      ],
      kernels: [{ cx: 128, label: 'k1' }],
      arrows: [
        [56, 102, 108, 210],
        [128, 102, 128, 210],
        [200, 102, 148, 210],
      ],
      note1: 'one blocking system call',
      note2: 'blocks the whole process',
      danger: true,
    },
    {
      x: 264,
      title: 'one-to-one',
      users: [
        { cx: 334, label: 'u1' },
        { cx: 426, label: 'u2' },
      ],
      kernels: [
        { cx: 334, label: 'k1' },
        { cx: 426, label: 'k2' },
      ],
      arrows: [
        [334, 102, 334, 210],
        [426, 102, 426, 210],
      ],
      note1: 'another thread runs when one blocks',
      note2: 'the Linux and Windows choice',
      danger: false,
    },
    {
      x: 516,
      title: 'many-to-many',
      users: [
        { cx: 556, label: 'u1' },
        { cx: 632, label: 'u2' },
        { cx: 708, label: 'u3' },
      ],
      kernels: [
        { cx: 596, label: 'k1' },
        { cx: 668, label: 'k2' },
      ],
      arrows: [
        [556, 102, 586, 210],
        [632, 102, 610, 210],
        [632, 102, 650, 210],
        [708, 102, 684, 210],
      ],
      note1: 'a pool multiplexes the work',
      note2: 'flexible — at a multiplexing cost',
      danger: false,
    },
  ]
  const userW = 56
  const kernelW = 64
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let out =
    '<svg viewBox="0 0 760 302" role="img" aria-label="The model census panel: many-to-one maps three user threads onto one kernel thread so one blocking system call blocks the whole process; one-to-one gives each user thread its own kernel thread, the Linux and Windows choice; many-to-many multiplexes three user threads onto two kernel threads, flexible at a multiplexing cost.">'
  out +=
    '<defs><marker id="m24model" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker></defs>'
  for (const p of panels) {
    out += `<text x="${p.x + 116}" y="22" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="#0f766e">${p.title}</text>`
    out += `<rect x="${p.x}" y="32" width="232" height="80" rx="6" fill="#fef3c7" fill-opacity="0.4" stroke="#fcd34d" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="50" ${font} font-size="12" fill="#0d9488">user space</text>`
    out += `<rect x="${p.x}" y="168" width="232" height="80" rx="6" fill="#ffedd5" fill-opacity="0.4" stroke="#fcd34d" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="186" ${font} font-size="12" fill="#0d9488">kernel space</text>`
    for (const u of p.users) {
      out += `<rect x="${u.cx - userW / 2}" y="78" width="${userW}" height="24" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
      out += `<text x="${u.cx}" y="94" text-anchor="middle" ${font} font-size="12" fill="#166534">${u.label}</text>`
    }
    for (const k of p.kernels) {
      out += `<rect x="${k.cx - kernelW / 2}" y="210" width="${kernelW}" height="24" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`
      out += `<text x="${k.cx}" y="226" text-anchor="middle" ${font} font-size="12" fill="#166534">${k.label}</text>`
    }
    for (const a of p.arrows) {
      out += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24model)"/>`
    }
    out += `<text x="${p.x + 116}" y="272" text-anchor="middle" ${font} font-size="12" fill="${p.danger ? '#dc2626' : '#166534'}">${p.note1}</text>`
    out += `<text x="${p.x + 116}" y="288" text-anchor="middle" ${font} font-size="12" fill="#0f766e">${p.note2}</text>`
  }
  out += '</svg>'
  return out
}

export function os24IpcCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const slotX = [41, 119, 197, 275]
  let slots = ''
  for (let i = 0; i < 4; i++) {
    slots += `<rect x="${slotX[i]}" y="140" width="64" height="44" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`
    slots += `<text x="${slotX[i] + 32}" y="166" text-anchor="middle" ${font} font-size="12" fill="#166534">slot ${i}</text>`
  }
  const chipY = [156, 182, 208]
  let chips = ''
  for (let i = 0; i < 3; i++) {
    chips += `<rect x="542" y="${chipY[i]}" width="56" height="20" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>`
    chips += `<text x="570" y="${chipY[i] + 14}" text-anchor="middle" ${font} font-size="12" fill="#166534">m${i}</text>`
  }
  return `<svg viewBox="0 0 760 312" role="img" aria-label="The IPC census: a producer and a consumer share a bounded ring of four slots, with the producer walking slots 0, 1, 2, 3 and wrapping back to 0; beside it, two processes exchange messages indirectly through a shared mailbox holding three queued messages.">
  <defs>
    <marker id="m24ipcA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
    <marker id="m24ipcO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ea580c"/></marker>
  </defs>
  <text x="190" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#0f766e">shared memory — the bounded ring</text>
  <rect x="24" y="44" width="110" height="30" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="79" y="63" text-anchor="middle" ${font} font-size="12" fill="#166534">producer</text>
  <rect x="246" y="44" width="110" height="30" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="301" y="63" text-anchor="middle" ${font} font-size="12" fill="#166534">consumer</text>
  <line x1="79" y1="74" x2="73" y2="136" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="95" y="106" ${font} font-size="12" fill="#0d9488">writes at in</text>
  <line x1="307" y1="136" x2="301" y2="74" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="283" y="106" text-anchor="end" ${font} font-size="12" fill="#0d9488">reads at out</text>
  ${slots}
  <line x1="106" y1="162" x2="117" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="184" y1="162" x2="195" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="262" y1="162" x2="273" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <path d="M 307 184 L 307 206 Q 307 214 299 214 L 81 214 Q 73 214 73 206 L 73 186" fill="none" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="190" y="232" text-anchor="middle" ${font} font-size="12" fill="#ea580c">wrap: (3 + 1) mod 4 = 0</text>
  <text x="190" y="258" text-anchor="middle" ${font} font-size="12" fill="#0d9488">empty: in == out · full: (in + 1) mod 4 == out</text>
  <text x="190" y="278" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the classic ring holds at most 3 items</text>
  <text x="570" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#0f766e">message passing — mailboxes</text>
  <rect x="400" y="56" width="104" height="32" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="452" y="76" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="636" y="56" width="104" height="32" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="688" y="76" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="530" y="128" width="80" height="124" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="570" y="146" text-anchor="middle" ${font} font-size="12" fill="#166534">mailbox A</text>
  ${chips}
  <path d="M452,88 L452,112 L560,112 L560,127" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="506" y="104" text-anchor="middle" ${font} font-size="12" fill="#0d9488">send(A, message)</text>
  <path d="M580,128 L580,100 L688,100 L688,90" fill="none" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="640" y="122" text-anchor="middle" ${font} font-size="12" fill="#0d9488">receive(A, message)</text>
  <text x="570" y="278" text-anchor="middle" ${font} font-size="12" fill="#0d9488">a link exists only if both share the mailbox</text>
  <text x="570" y="298" text-anchor="middle" ${font} font-size="12" fill="#0d9488">direct variant: send(P, message) names the peer</text>
  <text x="570" y="258" text-anchor="middle" ${font} font-size="12" fill="#0d9488">buffering: zero · bounded · unbounded</text>
</svg>`
}

export const blocks24a: Block[] = [
  {
    kind: 'para',
    text: 'Threads do not spring into existence on their own, and processes do not talk by accident. Lesson 2.3 closed with an anatomy: one process owns a single address space — its code section, its data section, its heap, its open files, its signals — while each thread inside it owns only the private gear it needs to run: a stack, a register set, a program counter, a stack pointer. Anatomy, however, is not practice. Somebody has to create these lightweight execution units, point each one at a function to run, wait for the work to finish, and collect what the workers produced — and that somebody is a thread library, the first of this lesson\u2019s two censuses.',
  },
  {
    kind: 'para',
    text: 'The second census answers a question that fork() left open. Lesson 2.2 watched fork() hand the child a copy of the parent\u2019s address space — a copy, not a share — so two processes are strangers to each other\u2019s memory precisely because the kernel works to keep them apart. Yet cooperating is the point of half the software in the world: a compiler produces assembly code for an assembler to consume, a web server produces content for a client browser to read, a shell hands a directory listing to a pager one screen at a time. When strangers must cooperate, the operating system has to build the bridge, and interprocess communication — IPC — is the census of those bridges: memory made common, and messages made explicit.',
  },
  {
    kind: 'para',
    text: 'The route has five stops, and two boundary stones stand along it. The library census names the three APIs and walks them all on the same flagship program; the model census audits how user threads map onto kernel threads; the implicit census hands the herding over to the system; the IPC census builds the bridges; and the close re-counts the chapter. The boundary stones: the CPU scheduler\u2019s discipline belongs to chapter 3, so whenever a thread becomes eligible to run we stop at the ready queue\u2019s edge and name the queue; and the synchronization of shared data belongs to chapter 4, so whenever two hands reach for the same slot we name the rendezvous and move on. The Java-side craft of writing concurrent programs belongs to the Java Programming course on this shelf — the present lesson borrows its API as a census entry, not as a tutorial, just as it borrows the machine beneath from Computer Organization and Architecture and the gates from Digital Logic Design.',
  },
  { kind: 'heading', text: 'The library census: three ways to create a thread' },
  {
    kind: 'para',
    text: 'A thread library provides the programmer with an API for creating and managing threads — the same idea at library level that 1.2\u2019s system calls were at kernel level: a fixed doorway through which a program asks for a service. Behind the quiet definition hides the first fork in the road, because there are two primary ways of implementing such a library. The first is to provide it entirely in user space with no kernel support: all of its code and data structures live in user space, so invoking a function in the library is a local function call, not a system call. The second is to implement a kernel-level library supported directly by the operating system: code and data structures live in kernel space, and invoking a function in the library\u2019s API typically results in a system call to the kernel. Keep the pair in view — it decides who manages the threads and, in the next section, who stalls when one of them waits.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'thread library', def: 'An API for creating and managing threads — the doorway through which a program asks for concurrency.' },
      { term: 'user-level library', def: 'A thread library implemented entirely in user space: invoking one of its functions is a local function call, not a system call.' },
      { term: 'kernel-level library', def: 'A thread library whose code and data structures live in kernel space: invoking one of its API functions typically results in a system call.' },
    ],
  },
  {
    kind: 'para',
    text: 'One piece of vocabulary must be settled before the census itself, because the two implementation levels lean on it. A user thread is supported above the kernel and managed without kernel support — by a thread library, in user space. A kernel thread is supported and managed directly by the operating system. Virtually all contemporary operating systems — Windows, Linux and macOS among them — support kernel threads, so the interesting question is never whether kernel threads exist; it is how the user threads a program creates reach the kernel threads the kernel schedules. That relationship is the model census of the next section, and every library in the present census must answer it one way or another.',
  },
  {
    kind: 'para',
    text: 'Three main thread libraries are in use today. POSIX Pthreads — the threads extension of the POSIX standard, specified as IEEE 1003.1c — defines an API for thread creation and synchronization; it is a specification for thread behavior, not an implementation, and operating-system designers may implement it in any way they wish, as either a user-level or a kernel-level library. Numerous systems implement the specification; most are UNIX-type systems, including Linux and macOS. The Windows thread library is a kernel-level library available on Windows systems. The Java thread API allows threads to be created and managed directly in Java programs; but because in most instances the JVM is running on top of a host operating system, the Java API is generally implemented using a thread library available on the host — the Windows API under a JVM on Windows, Pthreads on UNIX, Linux and macOS. That tenant-landlord relationship is worth a callout of its own.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A specification, not a product',
    text: 'IEEE 1003.1c is one of the places where the systems world uses the word standard in its strict sense: thread behavior is pinned down, and the implementation is left open. Linux and macOS ship implementations; Windows does not support Pthreads natively, though third-party implementations for Windows exist. The exam line loves the distinction — Pthreads names the specification, and the library a program links against is somebody\u2019s answer to it.',
  },
  {
    kind: 'para',
    text: 'Each library also carries a rule about sharing, and the rules differ in one sharp place. For POSIX and Windows threading, any data declared globally — declared outside of any function — is shared among all threads belonging to the same process: one declaration, every thread\u2019s variable. Java, a pure object-oriented language, has no equivalent notion of global data, so access to shared data must be explicitly arranged between threads — parameters passed into the task, and results carried back through the concurrency library. The summation flagship below leans on exactly this rule: in C the shared total is a single global; in Java it must be handed over and returned by explicit arrangement.',
  },
  {
    kind: 'para',
    text: 'The Java entry deserves its own walk, because its creation choreography is the most indirect of the three. Every Java program comprises at least a single thread of control — even a program consisting only of a main() method runs as a thread in the JVM. Two techniques create more: define a new class derived from Thread and override its run() method, or — more commonly — define a class that implements the Runnable interface, whose single abstract method is run(). Thread creation then means constructing a Thread object around the task and invoking start() — never calling run() directly — and start() does two things: it allocates memory and initializes the new thread in the JVM, and it calls run(), making the thread eligible to be run. To wait, Java offers the join() method, the moral equivalent of pthread_join() and of the Windows wait call. Beyond the raw pair, the java.util.concurrent package organizes creation around the Executor interface: rather than constructing Thread objects, a program submits Runnable tasks with execute(), or Callable tasks with submit() — the difference being that a Callable can return its result, wrapped in a Future whose get() method waits until the result is ready.',
  },
  {
    kind: 'para',
    text: 'The Windows entry walks the same steps in its own vocabulary. The shared total is again a global — DWORD Sum, an unsigned 32-bit integer — and the worker is again a named function, Summation(), that receives its parameter through a pointer. Threads are created with CreateThread(), which is passed a set of attributes for the thread — security information, the size of its stack, a flag that can leave it suspended at birth — together with the function to run, the parameter to pass, creation flags, and a slot for the returned thread identifier. The parent then waits with WaitForSingleObject(ThreadHandle, INFINITE), which blocks the creating thread until the summation thread exits; CloseHandle() retires the handle afterwards. Where several children must be waited on, WaitForMultipleObjects() takes the number of objects to wait for, a pointer to the array of handles, a flag indicating whether all objects must be signalled, and a timeout duration — INFINITE to wait forever.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The host beneath the JVM',
    text: 'The Java thread API is a tenant, not a landlord. A JVM on Windows typically creates Java threads through the Windows API; a JVM on Linux or macOS typically creates them through Pthreads. The specification of the JVM does not say how Java threads map onto the operating system — each implementation decides. Write once, run anywhere; but the threads themselves are natives of wherever they run.',
  },
  {
    kind: 'table',
    caption: 'The library census: three libraries, three homes, three sharing rules',
    head: ['Library', 'Its home', 'Shared data', 'The wait primitive'],
    rows: [
      ['POSIX Pthreads', 'a specification (IEEE 1003.1c) — user-level or kernel-level implementations', 'globals declared outside any function', 'pthread_join(tid, NULL)'],
      ['the Windows API', 'kernel-level — code and data in kernel space', 'globals declared outside any function', 'WaitForSingleObject(handle, INFINITE)'],
      ['the Java API', 'on the host\u2019s library — Pthreads or the Windows API', 'no globals: sharing arranged explicitly', 'worker.join()'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the census has quietly assumed: threads get created, so somebody must schedule them, and libraries may live above the kernel, so somebody must map user threads onto kernel threads. The first assumption stops at a boundary stone — chapter 3 owns the scheduling discipline, and we name its ready queue and move on. The second is this lesson\u2019s own to audit, and the model census takes it up next; first, though, the libraries deserve a flagship — one small program all three of them can be shown on.',
  },
  { kind: 'heading', text: 'The summation flagship: 1 to N in a separate thread' },
  {
    kind: 'para',
    text: 'Every library in the census is shown on the same small program, and we adopt it as this lesson\u2019s flagship: a multithreaded program that performs the summation of a non-negative integer in a separate thread.',
  },
  {
    kind: 'equation',
    latex: 'sum \\;=\\; \\sum_{i=1}^{N} i',
    note: 'The flagship\u2019s witnesses: $N = 5$ sums to 15; $N = 8$ sums to 36; our own extensions run $N = 10$ to 55 and $N = 100$ to 5,050.',
  },
  {
    kind: 'para',
    text: 'The upper bound $N$ is entered on the command line — the user supplies 8, and the program outputs the summation of the integer values from 1 to 8. Small as it looks, the flagship exercises every move that matters: creating the worker, passing it a parameter, sharing the result variable, waiting for completion, printing the total. We walk it in Pthreads — the census\u2019s specification-born entry — and the other two libraries perform the same steps in the vocabulary just met.',
  },
  {
    kind: 'para',
    text: 'In C, the shared total is declared outside every function — int sum — so it is shared by the process\u2019s threads, exactly as the POSIX rule promises. The parent declares a thread identifier and an attribute set, initializes the attributes to their defaults (stack size and scheduling information among them), creates the worker, and waits:',
  },
  {
    kind: 'algorithm',
    title: 'The Pthreads create/join walk (the summation flagship)',
    lines: [
      { code: '#include <pthread.h>', note: 'every Pthreads program includes this header' },
      { code: 'int sum;  /* global: shared by the threads */', note: 'declared outside any function — the POSIX sharing rule' },
      { code: 'pthread_t tid;  pthread_attr_t attr;', note: 'the thread identifier and its attribute set' },
      { code: 'pthread_attr_init(&attr);', note: 'the defaults — stack size and scheduling information' },
      { code: 'pthread_create(&tid, &attr, runner, argv[1]);', note: 'the worker begins in runner(); the bound N rides in as the parameter' },
      { code: 'for (i = 1; i <= upper; i++)  sum += i;', note: 'inside runner(): the worker sums 1..N into the shared global' },
      { code: 'pthread_exit(0);', note: 'the worker terminates — the join can now return' },
      { code: 'pthread_join(tid, NULL);', note: 'the parent waits for the worker to join' },
      { code: 'printf("sum = %d\\n", sum);', note: 'only after the join — 15 for N = 5, 36 for N = 8' },
    ],
  },
  {
    kind: 'para',
    text: 'Read the walk as choreography. The program begins with a single thread of control in main(); after some initialization, main() creates a second thread that begins control in the runner() function, with the command-line bound riding in as its parameter. Both threads share the global data sum. The parent proceeds immediately to pthread_join() and waits there; the worker converts its parameter, sums 1 through $N$ into the shared global, and terminates with pthread_exit(); the join returns; only then does the parent print the total. Create the worker, the worker sums, join collects — the create/join strategy in one breath.',
  },
  {
    kind: 'para',
    text: 'That breath has a name, because thread creation comes in two general strategies. In asynchronous threading, the parent resumes its execution as soon as it has created the child, so parent and child execute concurrently and independently of one another; because the threads are independent, there is typically little data sharing between them. This is the strategy of the multithreaded server that spawns a thread per request, and it is commonly used for designing responsive user interfaces — the UI thread keeps painting while worker threads fetch and compute, exactly the responsiveness benefit 2.3\u2019s census counted. In synchronous threading, the parent creates one or more children and then must wait for all of them to terminate before it resumes; the children perform their work concurrently, but the parent cannot continue until the work is done, and once each child has finished it joins with the parent — typically after significant data sharing, since the parent usually combines the children\u2019s results. The summation flagship is synchronous: nothing sensible can be printed until the worker joins. Waiting on several workers is the same call in a loop — an array of worker identifiers, a for loop of pthread_join(workers[i], NULL) calls, and the parent resumes only after the last join returns.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The strategy census on the exam line',
    text: 'The GATE CSE S8 operating-systems line and the UGC NET U5 systems units both ask the classification question. Parent resumes immediately after the create — asynchronous, and typically little sharing. Parent waits for all children to join before resuming — synchronous, with significant data sharing. Tag the flagship synchronous before reading the options, and let the totals travel with it: 15 for $N = 5$, 36 for $N = 8$, 55 for $N = 10$, 5,050 for $N = 100$.',
  },
  {
    kind: 'para',
    text: 'The flagship also scales in a direction the single-worker version hides: the range can be split across workers, each owning a slice, with the parent joining all of them and combining — the shape every parallel summation has worn since. The split this lesson keeps returning to is the two-thread split of the $N = 5$ run.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Split the $N = 5$ flagship across two workers',
    steps: [
      'Take the bound and the split: $N = 5$, sliced $3 + 2$ — worker A owns the terms 1..3, worker B owns the terms 4..5.',
      'So worker A runs its slice and produces the partial sum $1 + 2 + 3 = 6$.',
      'Now worker B runs its own slice and produces the partial sum $4 + 5 = 9$.',
      'Check against the single-thread flagship: $1 + 2 + 3 + 4 + 5 = 15$, and the partials agree — $6 + 9 = 15$ — so no term is lost and none is counted twice.',
      'Hence the parent creates two workers, joins both, and combines the partials only after the second join returns: the synchronous strategy in miniature.',
    ],
    answer: 'Partial sums 6 and 9, combined by the joining parent into 15.',
  },
  {
    kind: 'para',
    text: 'One of the four witnesses deserves a derivation rather than a tally — the one examiners quote, and the one that generalizes.',
  },
  {
    kind: 'derivation',
    title: 'Why N = 100 gives 5,050',
    statement: 'The fourth witness of the flagship, derived rather than added out.',
    steps: [
      { label: 'Pair the ends', formula: '1 + 100 = 101', explanation: 'The first and last terms of the range 1..100 pair to a constant sum.' },
      { label: 'Count the pairs', formula: '50 \\text{ pairs}', explanation: 'The range 1..100 folds into 50 such pairs, each worth 101.' },
      { label: 'Multiply', formula: '50 \\times 101 = 5050', explanation: 'Fifty pairs at 101 apiece give the total.' },
      { label: 'State the closed form', formula: '\\sum_{i=1}^{N} i = \\frac{N(N+1)}{2}', explanation: 'The same arithmetic in general form — the formula the flagship verifies for every bound it is run with.' },
    ],
    result: 'Hence $\\sum_{i=1}^{100} i = 100 \\times 101 / 2 = 5{,}050$ — the extension our own flagship runs when the command line says 100.',
  },
  {
    kind: 'para',
    text: 'The flagship has shown the libraries\u2019 craft — create, run, join — but it has also hidden a machinery question. On which kernel thread did that worker run? What would have happened to the parent had the worker blocked halfway through its loop? The answers form a census of mappings, and they open the lesson\u2019s second act.',
  },
]

// ==================== seat 24 — part-os24-b.ts ====================

export function os24SummationSplitSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 560 326" role="img" aria-label="The summation split across two threads: the task sums 1 to 5 with a 3 plus 2 split; worker A sums 1, 2 and 3 for the partial sum 6; worker B sums 4 and 5 for the partial sum 9; the parent joins both workers and combines 6 plus 9 to get 15 — the synchronous strategy.">
  <defs>
    <marker id="m24sum" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="180" y="14" width="200" height="36" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="280" y="37" text-anchor="middle" ${font} font-size="13" fill="#166534">the task: sum 1 .. 5 (split 3 + 2)</text>
  <line x1="238" y1="50" x2="158" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="322" y1="50" x2="402" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="74" text-anchor="end" ${font} font-size="12" fill="#0d9488">pthread_create</text>
  <text x="414" y="74" ${font} font-size="12" fill="#0d9488">pthread_create</text>
  <rect x="60" y="108" width="190" height="76" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="155" y="130" text-anchor="middle" ${font} font-size="12" fill="#166534">worker A — sums 1 .. 3</text>
  <text x="155" y="152" text-anchor="middle" ${font} font-size="13" fill="#166534">1 + 2 + 3 = <tspan fill="#ea580c" font-weight="600">6</tspan></text>
  <text x="155" y="170" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the partial sum</text>
  <rect x="310" y="108" width="190" height="76" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="405" y="130" text-anchor="middle" ${font} font-size="12" fill="#166534">worker B — sums 4 .. 5</text>
  <text x="405" y="152" text-anchor="middle" ${font} font-size="13" fill="#166534">4 + 5 = <tspan fill="#ea580c" font-weight="600">9</tspan></text>
  <text x="405" y="170" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the partial sum</text>
  <line x1="155" y1="184" x2="235" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="405" y1="184" x2="325" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="216" text-anchor="end" ${font} font-size="12" fill="#0d9488">pthread_join</text>
  <text x="414" y="216" ${font} font-size="12" fill="#0d9488">pthread_join</text>
  <rect x="155" y="236" width="250" height="52" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="280" y="258" text-anchor="middle" ${font} font-size="12" fill="#166534">the parent joins both workers</text>
  <text x="280" y="280" text-anchor="middle" ${font} font-size="14" fill="#166534">6 + 9 = <tspan fill="#ea580c" font-weight="600">15</tspan></text>
  <text x="280" y="312" text-anchor="middle" ${font} font-size="12" fill="#0d9488">synchronous strategy — the parent waits for both joins</text>
</svg>`
}

export function os24LibraryStackSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 340" role="img" aria-label="The library stack: a Java program's threads run in the JVM, which implements the Java thread API on the host's library — Pthreads on Linux, macOS and UNIX; the Windows API on Windows — beneath which each user thread maps to one kernel thread inside the host kernel.">
  <defs>
    <marker id="m24lib" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="120" y="16" width="400" height="38" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="39" text-anchor="middle" ${font} font-size="12" fill="#166534">a Java program — Thread objects · Runnable tasks</text>
  <line x1="320" y1="54" x2="320" y2="72" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="74" width="400" height="38" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="97" text-anchor="middle" ${font} font-size="12" fill="#166534">the JVM — hides the host beneath</text>
  <line x1="240" y1="112" x2="216" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="400" y1="112" x2="424" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="132" width="192" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="216" y="152" text-anchor="middle" ${font} font-size="12" fill="#166534">Linux · macOS · UNIX</text>
  <text x="216" y="170" text-anchor="middle" ${font} font-size="12" fill="#0f766e">→ Pthreads</text>
  <rect x="328" y="132" width="192" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="424" y="152" text-anchor="middle" ${font} font-size="12" fill="#166534">Windows</text>
  <text x="424" y="170" text-anchor="middle" ${font} font-size="12" fill="#0f766e">→ the Windows API</text>
  <line x1="216" y1="176" x2="240" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="424" y1="176" x2="400" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="196" width="400" height="38" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="219" text-anchor="middle" ${font} font-size="12" fill="#166534">kernel threads — one per user thread (one-to-one)</text>
  <line x1="320" y1="234" x2="320" y2="252" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="254" width="400" height="38" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="277" text-anchor="middle" ${font} font-size="12" fill="#166534">the host kernel — scheduling and services</text>
  <text x="320" y="308" text-anchor="middle" ${font} font-size="12" fill="#0d9488">Pthreads is the IEEE 1003.1c specification — the host supplies the implementation</text>
  <text x="320" y="326" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the Windows API is kernel-level — its calls cross into the kernel</text>
</svg>`
}

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'The model census: mapping user threads onto kernel threads' },
  {
    kind: 'para',
    text: 'User threads and kernel threads must be related. A thread created by a library above the kernel cannot run on a core by itself — it has no kernel existence; and a kernel thread with no user thread attached is idle overhead. Three relationships are common enough to have names, and the whole census fits in one panel.',
  },
  {
    kind: 'figure',
    caption: 'The model census panel: many-to-one maps several user threads onto one kernel thread; one-to-one gives each user thread its own kernel thread; many-to-many multiplexes a pool of user threads onto a smaller or equal pool of kernel threads. User threads live in user space, kernel threads in kernel space, and the amber arrows are the mapping.',
    svg: os24ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The many-to-one model maps many user-level threads to one kernel thread. Thread management is done by the thread library in user space — no system call, no kernel involvement — so it is efficient. The price is brutal: because only one thread can access the kernel at a time, the entire process will block if a thread makes a blocking system call, and multiple threads are unable to run in parallel on multicore systems. Green threads — the thread library available for Solaris systems and adopted in early versions of Java — used this model; very few systems continue to use it, because it cannot take advantage of the multiple processing cores that have now become standard on most computer systems.',
  },
  {
    kind: 'para',
    text: 'The one-to-one model maps each user thread to a kernel thread. It provides more concurrency than many-to-one by allowing another thread to run when a thread makes a blocking system call, and it allows multiple threads to run in parallel on multiprocessors. The only drawback is that creating a user thread requires creating the corresponding kernel thread, and a large number of kernel threads may burden the performance of a system — the developer has to be careful not to create too many threads within an application, and on some systems may be limited in the number that can be created at all. Linux, along with the family of Windows operating systems, implements the one-to-one model.',
  },
  {
    kind: 'para',
    text: 'The many-to-many model multiplexes many user-level threads to a smaller or equal number of kernel threads. The number of kernel threads may be specific to the application or to the machine — an application may be allocated more kernel threads on a system with eight processing cores than on a system with four. The developer creates as many user threads as the work needs; the corresponding kernel threads run in parallel on the multiprocessor; and when a thread performs a blocking system call, the kernel can schedule another thread for execution. One variation — the two-level model — keeps the multiplexing but also allows a user-level thread to be bound to a kernel thread. The honest trade: the model appears the most flexible of the three, but in practice it is difficult to implement, and with an increasing number of processing cores on most systems, limiting the number of kernel threads has become less important — most operating systems now use the one-to-one model. Yet the idea returns in modern dress: as the next section shows, some contemporary concurrency libraries have developers identify tasks that are then mapped to threads using the many-to-many model.',
  },
  {
    kind: 'para',
    text: 'Where does a JVM sit in this census? On a host that uses the one-to-one model — Windows, Linux — each Java thread of a JVM maps to a kernel thread, reached through the host\u2019s library: the Windows API on Windows, Pthreads on Linux and macOS. The Java API is a tenant on every model the host chooses; the specification of the JVM simply does not indicate how Java threads are to be mapped to the underlying operating system, and leaves that decision to the particular implementation of the JVM. The library census\u2019s host note and the model census meet exactly here, and the exercises walk the full stack.',
  },
  {
    kind: 'para',
    text: 'So the census trades one honesty for another, and the trade is worth stating plainly. One-to-one buys blocking immunity at the risk of unbounded kernel threads — every user thread drags a kernel thread into existence, and thousands of user threads mean thousands of kernel ones burdening the system. Many-to-many buys boundedness and flexibility at the cost of the multiplexing — some structure in the library must keep reassigning user threads to kernel threads as they block and wake. Many-to-one buys cheapness at the cost of everything else: no parallelism, and one blocking call stalls the whole process. No model wins all three arguments, and that is why the exam line loves the census.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Audit the three models for the blocking question',
    steps: [
      'Take the probe: one worker thread issues a blocking file-read system call while its siblings have work of their own.',
      'So, under many-to-one the entire process blocks — every user thread rides the one kernel thread, and that thread is now waiting in the kernel.',
      'Now, under one-to-one the kernel schedules another thread — the blocked thread\u2019s kernel thread waits, but each sibling has a kernel thread of its own to run on.',
      'Check the third model: many-to-many also survives the probe, because the kernel can schedule another kernel thread from the pool while the blocked one waits.',
      'Hence the blocking question separates the models — many-to-one fails it; one-to-one and many-to-many pass — and the remaining trade is what each model charges: a kernel thread per user thread, or the multiplexing machinery.',
    ],
    answer: 'Only many-to-one stalls the whole process on one blocking call.',
  },
  {
    kind: 'table',
    caption: 'The model census: three mappings, three failure modes',
    head: ['Model', 'The mapping', 'On a blocking call', 'Where it lives'],
    rows: [
      ['many-to-one', 'many user threads → one kernel thread', 'the whole process blocks', 'green threads (early Java, Solaris) — few systems today'],
      ['one-to-one', 'each user thread → its own kernel thread', 'another thread runs', 'Linux and the Windows family'],
      ['many-to-many', 'many user threads → a smaller-or-equal pool of kernel threads', 'the kernel schedules another from the pool', 'hard to implement; task-mapping libraries revive it'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'user thread', def: 'A thread supported above the kernel and managed without kernel support — by a thread library, in user space.' },
      { term: 'kernel thread', def: 'A thread supported and managed directly by the operating system — the unit the kernel schedules onto a core.' },
      { term: 'two-level model', def: 'The many-to-many variation that also allows one user-level thread to be bound to a kernel thread.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The model census is a repeat mark',
    text: 'On the GATE CSE S8 operating-systems line and in the UGC NET U5 systems units, the three mappings arrive with three tags: many-to-one — the whole process blocks on one blocking call, no parallelism on multicore; one-to-one — Linux and Windows, another thread runs when one blocks; many-to-many — the flexible multiplexing onto a smaller-or-equal pool. Attach each model to its failure mode and the question answers itself.',
  },
  { kind: 'heading', text: 'The implicit census: name the work, not the threads' },
  {
    kind: 'para',
    text: 'With the continued growth of multicore processing has come ambition: applications containing hundreds — even thousands — of threads are looming on the horizon, and designing such applications is not a trivial undertaking. One way to address the difficulty is to transfer the creation and management of threading from application developers to compilers and run-time libraries. The strategy is termed implicit threading, and its census has three heads. The naming is the point: the developer identifies tasks — not threads — that can run in parallel; a task is usually written as a function, and the run-time library then maps tasks to separate threads, typically using the many-to-many model of the previous section. The developer names the work; the system herds the threads.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Tasks, not threads',
    text: 'The whole implicit movement in one sentence: the programmer writes what may run in parallel, and the library decides how many threads run it, when each is born, and when each retires. The correctness questions this raises — which task sees which data, and when — belong to chapter 4\u2019s synchronization discipline, named here and solved there.',
  },
  {
    kind: 'para',
    text: 'The first head is the thread pool, and it answers a failure of the create-per-request habit. Recall the multithreaded server: whenever the server receives a request, it creates a separate thread to service it — superior, certainly, to creating a separate process, but still flawed twice over. The first issue is the cost: the time required to create the thread, together with the fact that the thread will be discarded once it has completed its work — born once, used once, thrown away. The second issue is more troublesome: allowing each concurrent request to be serviced in a new thread places no bound on the number of threads concurrently active in the system, and unlimited threads could exhaust system resources such as CPU time or memory. The pool does the opposite: create a number of threads at start-up and place them into a pool, where they sit and wait for work. When a request arrives, the server submits it to the pool and resumes waiting; if a thread is available, it is awakened and the request is serviced immediately; if the pool contains no available thread, the task is queued until one becomes free; once a thread completes its service, it returns to the pool and awaits more work. Thread pools work well when the tasks submitted to them can be executed asynchronously.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Servicing a request with an existing thread is often faster than waiting to create one.',
      'A pool limits the number of threads that exist at any one point — the bound the create-per-request habit lacked, and a lifeline on systems that cannot support a large number of concurrent threads.',
      'Separating the task to be performed from the mechanics of creating it allows different strategies for running the task — after a time delay, or periodically.',
    ],
  },
  {
    kind: 'para',
    text: 'How large should the pool be? The honest answer is a heuristic: the number of threads can be set from factors such as the number of CPUs in the system, the amount of physical memory, and the expected number of concurrent client requests — and more sophisticated architectures adjust the count dynamically according to usage patterns, keeping a smaller pool, and consuming less memory, when the load is low. The APIs wear the idea openly. Windows offers a thread-pool API in the image of CreateThread(): a function that is to run as a separate thread is defined, and a pointer to it is passed to QueueUserWorkItem() together with a parameter and flags — a thread from the pool then invokes the function on the programmer\u2019s behalf. Java\u2019s java.util.concurrent offers three pool factories — newSingleThreadExecutor() for a pool of size 1, newFixedThreadPool(size) for a pool of a specified size, and newCachedThreadPool() for an unbounded pool that reuses threads — and Apple\u2019s Grand Central Dispatch, below, manages its pool so actively that the number of threads grows and shrinks with application demand and system capacity.',
  },
  {
    kind: 'para',
    text: 'Return to the flagship to see the change of register. The explicit version created two workers for the $3 + 2$ split and joined them; the pooled version names the same work as two tasks — sum 1..3, sum 4..5 — and submits both. Two pool threads take them, produce the partials 6 and 9, and return to the pool, where they wait — already created — for the next submission. No thread is born per task, none is discarded after one use; the parent still collects $6 + 9 = 15$, because the strategy remains synchronous from the parent\u2019s point of view. The library did the herding, and the developer only named the work — the whole implicit idea in one small program.',
  },
  {
    kind: 'para',
    text: 'The second head is OpenMP — a set of compiler directives as well as an API for programs written in C, C++ or FORTRAN that provides support for parallel programming in shared-memory environments. OpenMP identifies parallel regions as blocks of code that may run in parallel; application developers insert compiler directives into their code at those regions, and the directives instruct the OpenMP run-time library to execute the region in parallel. The core directive, #pragma omp parallel, creates as many threads as there are processing cores in the system — two on a dual-core system, four on a quad-core — and all the threads then simultaneously execute the parallel region; as each thread exits the region, it is terminated. A companion directive parallelizes loops: #pragma omp parallel for divides the iterations of a for loop among the threads it has created. Developers may also choose among levels of parallelism — setting the number of threads manually, and identifying whether data are shared between threads or private to one — the same sharing vocabulary the explicit libraries taught, spoken in directives instead of calls. OpenMP is available on several open-source and commercial compilers for Linux, Windows and macOS systems.',
  },
  {
    kind: 'para',
    text: 'The third head is Grand Central Dispatch — Apple\u2019s technology for the macOS and iOS operating systems: a combination of a run-time library, an API and language extensions that allow developers to identify sections of code (tasks) to run in parallel. Like OpenMP, GCD manages most of the details of threading. Its mechanism is the queue: GCD schedules tasks for run-time execution by placing them on a dispatch queue, and when it removes a task from a queue, it assigns the task to an available thread from a pool of threads that it manages. Two types of dispatch queues exist. Serial queues remove tasks in FIFO order, and once a task has been removed it must complete execution before another is removed — each process has its own main queue, developers can create additional serial queues local to a process (which is why they are also called private dispatch queues), and they are useful for ensuring the sequential execution of several tasks. Concurrent queues also remove tasks in FIFO order, but several may be removed at a time and run in parallel; the system-wide queues — the global dispatch queues — are divided into four quality-of-service classes: user-interactive, for the interface and event handling that must stay responsive; user-initiated, for work the user has asked to see finished, such as opening a file or a URL; utility, for longer work without a deadline, such as importing data; and background, for work that is invisible and untimed, such as indexing a mailbox or performing backups. The tasks themselves are expressed as blocks — for C, C++ and Objective-C, a self-contained unit of work written inside a pair of braces behind a caret — or, in Swift, as closures, the same idea without the caret. GCD\u2019s thread pool is composed of POSIX threads, actively managed so that the number grows and shrinks according to demand and capacity; the machinery ships as the libdispatch library, since ported beyond Apple to FreeBSD.',
  },
  {
    kind: 'para',
    text: 'Intel\u2019s Threading Building Blocks deserves a name in the same breath: a template library for parallel C++ that requires no special compiler or language support, in which developers specify tasks and the TBB scheduler maps them onto threads with load balancing. With the whole census on the table, the honest close is a list of questions this chapter names but does not solve — each one belongs to chapter 4\u2019s discipline, and each is a door the next chapter opens.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Named, not solved: the threading-issues census',
    text: 'Five open questions, one honest sentence each. First, fork() and exec() semantics with threads in play: some UNIX systems ship two versions of fork(), one duplicating all threads and one only the calling thread, while exec() still replaces the entire process, threads and all. Second, signal delivery: which of a process\u2019s threads catches an event — the options appear in the IPC census below. Third, thread cancellation: deferred, at a checked cancellation point, or asynchronous and immediate — with orderly shutdown traded against reclaimed-but-leaking resources. Fourth, thread-local storage: data each thread owns privately inside the shared address space, visible across function invocations. Fifth, scheduler activations: the upcall protocol by which a kernel informs a many-to-many library that a thread is about to block, so the library can adjust. Chapter 4 owns every resolution; this lesson only takes the roll.',
  },
  {
    kind: 'para',
    text: 'The herding is now the system\u2019s; the talking is still nobody\u2019s. Processes remain strangers to each other\u2019s memory — fork() saw to that — and the lesson\u2019s second census builds the bridges: a ring of shared slots, a mailbox, a pipe, a signal. That census is next, and it is where the chapter\u2019s honesty about boundaries gets its sternest test.',
  },
]

// ==================== seat 24 — part-os24-c.ts ====================

export function os24PipeDuplexSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 274" role="img" aria-label="The two-pipe duplex panel: above, a single ordinary pipe carries data only from process A's write end fd[1] to process B's read end fd[0], with no reply path; below, two pipes — one from A to B, one from B to A — carry the full bidirectional conversation.">
  <defs>
    <marker id="m24dupO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ea580c"/></marker>
    <marker id="m24dupR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#dc2626"/></marker>
  </defs>
  <text x="320" y="30" text-anchor="middle" ${font} font-size="12" fill="#0d9488">one ordinary pipe — unidirectional (half-duplex)</text>
  <rect x="24" y="36" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="76" y="58" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="512" y="36" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="564" y="58" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="128" y="44" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="136" y1="54" x2="496" y2="54" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24dupO)"/>
  <text x="146" y="78" ${font} font-size="12" fill="#0f766e">write end fd[1]</text>
  <text x="494" y="78" text-anchor="end" ${font} font-size="12" fill="#0f766e">read end fd[0]</text>
  <line x1="556" y1="96" x2="84" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5" marker-end="url(#m24dupR)"/>
  <text x="320" y="114" text-anchor="middle" ${font} font-size="12" fill="#dc2626">no reply path — the pipe carries one direction only</text>
  <line x1="24" y1="132" x2="616" y2="132" stroke="#fcd34d" stroke-width="1"/>
  <rect x="24" y="160" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="76" y="182" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="512" y="160" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="564" y="182" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="128" y="150" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="164" text-anchor="middle" ${font} font-size="12" fill="#166534">pipe 1 · A → B · fd[1] to fd[0]</text>
  <path d="M504,155 L512,160 L504,165 z" fill="#ea580c"/>
  <rect x="128" y="186" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="200" text-anchor="middle" ${font} font-size="12" fill="#166534">pipe 2 · B → A · fd[1] to fd[0]</text>
  <path d="M136,191 L128,196 L136,201 z" fill="#ea580c"/>
  <text x="320" y="240" text-anchor="middle" ${font} font-size="12" fill="#0d9488">two pipes — one per direction — carry the full conversation</text>
  <text x="320" y="260" text-anchor="middle" ${font} font-size="12" fill="#0d9488">each side closes the end it does not use</text>
</svg>`
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'The IPC census: shared memory, messages, pipes and signals' },
  {
    kind: 'para',
    text: 'Processes executing concurrently in the operating system may be either independent or cooperating. A process is independent if it does not share data with any other processes executing in the system; it is cooperating if it can affect, or be affected by, the other processes executing in the system — and clearly any process that shares data is a cooperating one. Cooperation is wanted for three reasons: information sharing, because several applications may be interested in the same piece of information; computation speedup, because a task broken into subtasks can execute in parallel — a speedup achievable only if the computer has multiple processing cores; and modularity, because constructing the system from separate processes or threads keeps its functions cleanly divided. Cooperating processes require an interprocess communication mechanism — IPC — that will allow them to exchange data, and there are two fundamental models of it: shared memory and message passing.',
  },
  {
    kind: 'para',
    text: 'The two models trade blows honestly. Message passing is useful for exchanging smaller amounts of data, because no conflicts need be avoided, and it is easier to implement in a distributed system, where the communicating processes may reside on different computers connected by a network. Shared memory can be faster than message passing, because message-passing systems are typically implemented using system calls and thus require the more time-consuming task of kernel intervention, whereas a shared-memory region needs system calls only to be established — once it exists, all accesses are treated as routine memory accesses, and no assistance from the kernel is required. Both models are common in operating systems, and many systems implement both; the census below draws the two families side by side.',
  },
  {
    kind: 'figure',
    caption: 'The IPC census: on the left, a producer and a consumer share a bounded ring of four slots, with the producer\u2019s in pointer walking 0→1→2→3→0 and wrapping by (3 + 1) mod 4 = 0; on the right, two processes exchange messages indirectly through a shared mailbox holding three queued messages.',
    svg: os24IpcCensusSvg(),
  },
  {
    kind: 'para',
    text: 'In the shared-memory model, a region of memory shared by the cooperating processes is established — typically residing in the address space of the process that creates the shared-memory segment, with the other processes then attaching it to their own address spaces. Recall that the operating system\u2019s normal work is the opposite: it prevents one process from accessing another\u2019s memory. Shared memory requires two or more processes to agree to remove this restriction; once they do, the form of the data and its location are determined by the processes themselves, and not under the operating system\u2019s control. That freedom is the model\u2019s danger as much as its speed: the processes are also responsible for ensuring that they are not writing to the same location simultaneously — the race discipline, which chapter 4 owns and which this lesson names at every appearance without solving. The classic illustration is the producer-consumer problem: a producer process produces information that a consumer process consumes — a compiler producing assembly code for an assembler, or a web server producing content for a client browser. To let the two run concurrently, a buffer of items sits in the shared region, filled by the producer and emptied by the consumer; the buffer is unbounded (the consumer may have to wait for new items, but the producer can always produce more) or bounded (the consumer must wait when the buffer is empty, and the producer must wait when it is full).',
  },
  {
    kind: 'para',
    text: 'Our own bounded buffer is a ring of four slots, walked by two logical pointers: in points to the next free slot, and out points to the first full one. The producer writes the item that in points at, then advances; the consumer reads at out, then advances; and both advances use the same modular arithmetic.',
  },
  {
    kind: 'formula',
    name: 'The ring advance (4 slots)',
    latex: 'in \\leftarrow (in + 1) \\bmod 4 \\qquad out \\leftarrow (out + 1) \\bmod 4',
    note: 'The producer\u2019s walk on our 4-slot ring is 0→1→2→3→0. The ring is empty when $in = out$, and full when $(in + 1) \\bmod 4 = out$ — the classic scheme keeps at most 3 items resident.',
  },
  {
    kind: 'algorithm',
    title: 'The bounded-buffer producer (our 4-slot ring)',
    lines: [
      { code: 'item next_produced;', note: 'the item the producer prepares' },
      { code: 'while (true) {', note: 'produce forever' },
      { code: '  while ((in + 1) % 4 == out) ; /* wait */', note: 'the full test — the producer must wait; the honest busy-wait is chapter 4\u2019s to solve, named not solved here' },
      { code: '  buffer[in] = next_produced;', note: 'the item lands in the slot in points to' },
      { code: '  in = (in + 1) % 4;', note: 'the walk: 0→1→2→3→0' },
      { code: '}', note: 'at most 3 of the 4 slots are in use; the counter variant tracks a count of 0..4 to tell empty from full' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the 4-slot ring producer-step by producer-step',
    steps: [
      'Take the empty ring: $in = 0$ and $out = 0$ — and empty is exactly the test $in = out$.',
      'So the first insert writes slot 0 and advances $in = (0 + 1) \\bmod 4 = 1$; the second writes slot 1 with $in = 2$; the third writes slot 2 with $in = 3$.',
      'Now the full test fires: $(3 + 1) \\bmod 4 = 0$, which equals $out = 0$, so the ring declares itself full with three items — slots 0, 1 and 2 — and the producer must wait.',
      'Check after one consume: the consumer drains slot 0 and advances $out = 1$, the full test fails, and the producer\u2019s fourth insert writes slot 3 with $in = (3 + 1) \\bmod 4 = 0$ — the walk closes the ring.',
      'Hence the producer\u2019s pointer walks $0 \\to 1 \\to 2 \\to 3 \\to 0$, and the classic ring keeps one slot in reserve to tell full from empty.',
    ],
    answer: 'The walk is in: 0 → 1 → 2 → 3 → 0, with the ring full (three items) at in = 3, out = 0.',
  },
  {
    kind: 'para',
    text: 'The second family needs no shared address space at all: a message-passing facility lets processes communicate — and synchronize their actions — by exchanging messages, which makes it particularly useful in a distributed environment. The facility provides at least two operations, send(message) and receive(message); messages may be fixed or variable in size, a familiar kind of trade (fixed sizes make the system-level implementation straightforward but the programming harder; variable sizes do the reverse). If processes P and Q want to communicate, a communication link must exist between them, and three design axes define the link\u2019s logic: how the parties are named, whether the primitives block, and how the messages are buffered.',
  },
  {
    kind: 'table',
    caption: 'The message-passing design axes: naming, synchronization, buffering',
    head: ['Axis', 'The choices', 'The honest note'],
    rows: [
      ['naming', 'direct — send(P, message) names the peer; indirect — send(A, message) names a mailbox', 'hard-coded names hurt modularity; a shared mailbox may link more than two processes'],
      ['synchronization', 'blocking or nonblocking send · blocking or nonblocking receive', 'both blocking is the rendezvous — chapter 4\u2019s own ground'],
      ['buffering', 'zero capacity · bounded capacity · unbounded capacity', 'zero capacity forces the sender to block — no buffering at all'],
    ],
  },
  {
    kind: 'para',
    text: 'The first axis is naming. Under direct communication, each process that wants to communicate must explicitly name the recipient or sender of the communication: send(P, message) and receive(Q, message). A link is established automatically between every pair of processes that want to communicate, a link is associated with exactly two processes, and between each pair of processes there exists exactly one link. The scheme has symmetry — both parties must name each other; a variant employs asymmetry, where only the sender names the recipient, and receive(id, message) accepts a message from any process and reports the sender in id. The disadvantage of both is limited modularity: change a process\u2019s identifier and every reference to it must be found and fixed — hard-coding is less desirable than indirection. Under indirect communication, messages are sent to and received from mailboxes, also called ports. A mailbox can be viewed as an object into which messages can be placed and from which they can be removed, and each mailbox has a unique identification; two processes can communicate only if they share a mailbox, a link may be associated with more than two processes, and between each pair of communicating processes there may exist several links, one per mailbox. If processes P1, P2 and P3 all share mailbox A, and P1 sends to A while P2 and P3 both execute receive() — the system must say who wins, and it may choose arbitrarily, one receiver and not both. A mailbox may be owned by a process — in which case the owner only receives, the users only send, and when the owner terminates the mailbox disappears, so later senders must be notified it no longer exists — or owned by the operating system, in which case it has an existence of its own, and the system provides calls to create it, send and receive through it, and delete it, with ownership and receiving privilege transferable to other processes.',
  },
  {
    kind: 'para',
    text: 'The second axis is synchronization, and its census has four cells. A blocking send blocks the sending process until the message is received by the receiving process or by the mailbox; a nonblocking send dispatches the message and resumes operation immediately. A blocking receive blocks the receiver until a message is available; a nonblocking receive retrieves either a valid message or a null. When both send and receive are blocking, the meeting has a name — a rendezvous between sender and receiver — and the producer-consumer problem becomes almost trivial on top of it: the producer invokes the blocking send and waits until delivery, the consumer invokes the blocking receive and waits until a message arrives. The third axis is buffering: whether communication is direct or indirect, exchanged messages reside in a temporary queue, and such queues come in three capacities. Zero capacity — the queue has maximum length zero, no message can wait in it, and the sender must block until the recipient receives; this is the case called no buffering at all. Bounded capacity — the queue has finite length, at most that many messages can reside in it, the sender continues while there is room and blocks when the link is full. Unbounded capacity — the queue\u2019s length is potentially infinite, and the sender never blocks. The latter two are known as automatic buffering.',
  },
  {
    kind: 'para',
    text: 'Pipes are the UNIX-born bridge and one of the earliest IPC mechanisms. An ordinary pipe allows two processes to communicate in standard producer-consumer fashion: the producer writes to one end of the pipe — the write end — and the consumer reads from the other — the read end. As a result, ordinary pipes are unidirectional, allowing only one-way communication; if two-way communication is required, two pipes must be used, with each pipe sending data in a different direction. On UNIX systems, the pipe is created with pipe(int fd[]) and accessed through two file descriptors: fd[0] is the read end of the pipe and fd[1] the write end. UNIX treats a pipe as a special type of file, so the ordinary read() and write() system calls do the carrying — and because a pipe is a file, the child a parent creates with fork() inherits it, exactly as it inherits any open file. Each side closes the end it does not use, an important step: it lets a process reading from the pipe detect end-of-file — read() returns 0 — when the writer has closed its end. An ordinary pipe cannot be accessed from outside the process that created it, which is why the parent-child choreography is the standard one.',
  },
  {
    kind: 'para',
    text: 'On Windows systems the same animal is called an anonymous pipe, and it behaves like its UNIX counterpart: unidirectional, and employing a parent-child relationship between the communicating processes. It is created with CreatePipe(), which is passed four parameters — separate handles for reading and for writing, a security-attributes structure used to specify that the child process is to inherit the handles, and the size of the pipe in bytes — and reading and writing are done with the ordinary ReadFile() and WriteFile() functions. Unlike UNIX, where the child automatically inherits, the Windows programmer must specify which attributes the child will inherit, redirecting the child\u2019s standard input to the read handle. Ordinary pipes thus require a parent-child relationship on both systems, which means they can be used only for communication between processes on the same machine. Named pipes outlive the conversation: on UNIX they are FIFOs, created with mkfifo(), appearing as typical files in the file system and persisting until explicitly deleted — though a FIFO still permits only half-duplex transmission, so two FIFOs are typically used for traffic in both directions. Windows named pipes are richer: they allow full-duplex communication, and the communicating processes may reside on either the same or different machines. The shell uses the idea daily — the command ls | less constructs a pipe between two processes, the listing of ls flowing into the pager less: one producer, one consumer, one unidirectional pipe, typed as a single vertical bar.',
  },
  {
    kind: 'para',
    text: 'The census\u2019s last member was already named in chapter 1: a signal, in UNIX systems, is used to notify a process that a particular event has occurred — the trap census of 1.2 returning at process level. All signals follow the same pattern: a signal is generated by the occurrence of a particular event, the signal is delivered to a process, and once delivered it must be handled — by the default signal handler the kernel runs, or by a user-defined handler that overrides it. Synchronous signals are delivered to the same process that performed the operation — an illegal memory access, a division by 0. Asynchronous signals arrive from outside the running process — the keystroke combination that terminates a process, or the expiry of a timer. Handling signals in single-threaded programs is straightforward, because signals are always delivered to a process; delivering them is more complicated in multithreaded programs, where a process has several threads, and the question sharpens to: where should the signal be delivered?',
  },
  {
    kind: 'para',
    text: 'In general, four options exist: deliver the signal to the thread to which the signal applies; deliver it to every thread in the process; deliver it to certain threads; or assign one specific thread to receive all signals for the process. The method depends on the signal — a synchronous signal, such as an illegal memory access, belongs to the thread that caused it, while a process-terminating keystroke should reach all threads. The standard UNIX function kill(pid, signal) delivers to a named process; POSIX Pthreads adds pthread_kill(tid, signal), which delivers to a specified thread; and on Linux systems thread cancellation itself is handled through signals. Windows does not explicitly provide support for signals — it emulates them with asynchronous procedure calls, which are delivered to a particular thread rather than to a process, and so dodge the delivery question by construction. Lesson 2.3\u2019s own/share census already said where signals live: among the shared — the signals belong to the process, and every thread inherits the conversation.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The boundary we do not cross',
    text: 'The bounded ring\u2019s walk is honest about arithmetic, not about races. Two producers — or a producer and a consumer touching the same slot — need a discipline for simultaneous access, and that discipline is chapter 4\u2019s synchronization: the rendezvous named in the message census is its first shape. This lesson names the problem at every appearance; it does not solve it here.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'cooperating process', def: 'A process that can affect, or be affected by, other processes executing in the system — any process that shares data is one.' },
      { term: 'mailbox (port)', def: 'The indirect-communication object into which messages are placed and from which they are removed; only processes sharing a mailbox are linked.' },
      { term: 'rendezvous', def: 'The meeting of a blocking send with a blocking receive — both parties wait until the exchange happens. Chapter 4 owns the discipline.' },
      { term: 'ordinary pipe', def: 'A unidirectional channel with a write end and a read end; two pipes are needed for bidirectional flow.' },
    ],
  },
  { kind: 'heading', text: 'The chapter\u2019s census' },
  {
    kind: 'para',
    text: 'Count the chapter\u2019s inventory. Lesson 2.1 defined the process — an active entity, a program counter plus the resources it holds — with its five states and six named transitions, everything the manager needs kept in one repository, the PCB (on Linux, the task_struct, with systemd at the tree\u2019s root where the boot tour of 1.4 left it). Lesson 2.2 watched processes be born: fork() copying the address space, parent and child continuing at the instruction after the call with only the return code to tell them apart — 0 in the child, the child\u2019s pid in the parent, −1 on error — exec() overlaying the child with a new program, wait() and exit() pairing the generations, and the arithmetic of plain forks: $n$ of them giving $2^{n}$ processes in all, $2^{n} - 1$ of them children, collapsing to $n + 1$ when a wait() stands between every two forks. Lesson 2.3 split the process into threads and drew the own/share census — each thread owning its stack and registers, all threads sharing code, data, heap, open files and signals. And this lesson herded the threads — three libraries, three models, three implicit heads — and built the bridges: a shared ring, a mailbox, a pipe, a signal.',
  },
  {
    kind: 'para',
    text: 'Two chapters now take the baton. Chapter 3 owns the CPU scheduling discipline: every thread this lesson left eligible to run — the joined worker, the awakened pool thread, the descheduled kernel thread — waits at a queue whose ordering chapter 3 will decide. Chapter 4 owns synchronization: the shared ring\u2019s race, the rendezvous, the bounded buffer\u2019s full and empty waits — named twice in this lesson, solved there. The pattern is the chapter\u2019s own honesty: name the boundary, cross nothing, and hand the next lesson a census it can trust.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on 2.4',
    text: 'Three marks from this lesson return on the GATE CSE S8 operating-systems line and the UGC NET U5 systems units: the model census (which model blocks the whole process, and which one Linux and Windows chose), the pipe\u2019s unidirectionality (two pipes for bidirectional flow), and the bounded-buffer walk (the mod arithmetic and the full test). Add the strategy census — synchronous, with significant sharing — and the library trio, and this seat\u2019s marks are counted.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement about the three main thread libraries is the honest one?',
        options: [
          'Pthreads is a kernel-level library shipped inside every Linux kernel.',
          'Pthreads (IEEE 1003.1c) is a specification for thread behavior, not an implementation, and may be provided as a user-level or a kernel-level library.',
          'The Windows API thread library lives entirely in user space, so thread creation is a local function call.',
          'The Java thread API is implemented directly by the hardware, independent of any host operating system.',
          'The Java thread API ignores the host entirely — a JVM on Linux and a JVM on Windows create threads the same kernel-free way.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census: IEEE 1003.1c specifies behavior and leaves the implementation open — most UNIX-type systems such as Linux and macOS supply implementations. Option 0 confuses the specification with an implementation — Pthreads is the standard, not a library inside the kernel. Option 2 inverts the Windows truth: the Windows thread library is kernel-level, so creating a thread is a system call. Options 3 and 4 contradict the host note — the Java thread API is generally implemented on the host\u2019s library, the Windows API under a JVM on Windows and Pthreads on UNIX, Linux and macOS.',
      },
      {
        q: 'The summation flagship is run with the bound N = 8 entered on the command line. What does the parent print once the worker joins?',
        options: ['15', '8', '36', '55', '5,050'],
        answer: 2,
        explain:
          'The worker sums the integers from 1 through 8, which is 36 — option 2. Option 0 is the $N = 5$ run; option 1 mistakes the bound for the sum; option 3 is the $N = 10$ extension; option 4 is the $N = 100$ extension. The strategy is synchronous, so the parent prints only after pthread_join() returns.',
      },
      {
        q: 'Which threading model do Linux and the Windows family implement?',
        options: [
          'one-to-one — each user thread maps to its own kernel thread',
          'many-to-one — the whole process rides a single kernel thread',
          'many-to-many — a pool of user threads onto a smaller-or-equal pool of kernel threads',
          'two-level — many-to-many plus one bound user thread',
          'green threads — a pure user-level library above the kernel',
        ],
        answer: 0,
        explain:
          'Linux and Windows implement the one-to-one model — option 0: creating a user thread creates its kernel thread, so another thread can run when one blocks, at the cost of kernel threads burdening the system when they multiply. Option 1 is many-to-one, whose single kernel thread blocks the whole process on one blocking call. Option 2 is many-to-many — flexible but difficult to implement, and most operating systems moved to one-to-one as cores multiplied. Option 3 names the two-level variation, many-to-many plus a bound thread. Option 4 names green threads, the many-to-one library of early Java and Solaris that few systems still use.',
      },
      {
        q: 'On our 4-slot bounded ring the producer holds in = 3 and the consumer holds out = 0. What does the test (in + 1) mod 4 == out report, and what follows?',
        options: [
          'the ring is empty, so the producer writes slot 3',
          'the ring is full with four items, so the consumer must drain everything',
          'the ring holds one item, so the producer writes slot 0',
          'the ring is full with three items, so the producer must wait',
          'the test is meaningless — the counter variant never uses mod arithmetic',
        ],
        answer: 3,
        explain:
          'The test computes $(3 + 1) \\bmod 4 = 0$, which equals $out = 0$: the ring is full and the producer must wait — option 3. The classic ring keeps one slot out of use, holding at most $4 - 1 = 3$ items in slots 0, 1 and 2, which is why option 1 overcounts by one. Option 0 misreads the empty test, which is $in = out$. Option 2 confuses the walk — in sits at 3 precisely because slots 0 through 2 are taken. Option 4 is backwards: the counter variant distinguishes empty from full by a count running 0..4, recovering the fourth slot at the price of maintaining the count.',
      },
      {
        q: 'Two processes need a two-way conversation over ordinary pipes. Why does the design need two pipes?',
        options: [
          'One pipe is enough — ordinary pipes are full-duplex.',
          'Two pipes are needed only when the processes run on Windows; UNIX pipes are bidirectional.',
          'The second pipe is a backup in case the first one fills.',
          'The kernel forbids more than one process reading a pipe\u2019s read end.',
          'An ordinary pipe is unidirectional (half-duplex) — one pipe carries one direction, so each direction needs its own.',
        ],
        answer: 4,
        explain:
          'Option 4 is the census: an ordinary pipe carries data one way, from the write end to the read end, so bidirectional flow needs two pipes, each sending data in a different direction. Option 0 contradicts the half-duplex law; option 1 is false on both sides — ordinary pipes are unidirectional on UNIX, and Windows anonymous pipes behave the same; option 2 mistakes the design rationale, since the second pipe is a direction, not a spare; option 3 invents a restriction, when the honest limits are that ordinary pipes live inside a parent-child pair on the same machine.',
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
            q: 'Run the summation flagship by hand for the four pinned bounds: $N = 5$, $N = 8$, $N = 10$ and $N = 100$. Verify each total, and state which strategy the parent follows.',
            solution: [
              'Take the smallest run first: for $N = 5$ the worker adds $1 + 2 + 3 + 4 + 5 = 15$.',
              'So for $N = 8$ the additions give $1 + 2 + \\cdots + 8 = 36$ — the run entered with the bound on the command line.',
              'Now extend to our own witnesses: $N = 10$ gives $55$, and $N = 100$ gives $5{,}050$.',
              'Check the largest one with the closed form: $100 \\times 101 / 2 = 5{,}050$, so the tally stands.',
              'Hence the four totals are 15, 36, 55 and 5,050 — and in every run the parent creates the worker, then waits at pthread_join() before printing: the synchronous strategy.',
            ],
            answer: '15 · 36 · 55 · 5,050 — synchronous threading in each run.',
          },
          {
            q: 'The library census in one audit. For each of the three libraries, state where it lives and how its threads share data.',
            solution: [
              'Take Pthreads first: it is the POSIX threads specification, IEEE 1003.1c — behavior specified, implementation left to the system, at user level or kernel level; and data declared outside any function is shared by the process\u2019s threads.',
              'So the Windows API is a kernel-level library: its code and data structures live in kernel space, and a creation call such as CreateThread() is a system call; sharing follows the same global-data rule.',
              'Now the Java API: the JVM runs on a host operating system, so it generally implements Java threads on the host\u2019s library — the Windows API on Windows, Pthreads on UNIX, Linux and macOS.',
              'Check the sharing contrast: Java has no globals, so sharing must be arranged explicitly — parameters passed into the task, results carried back through a Future.',
              'Hence the census: a specification, a kernel-level library, and a hosted API that borrows the host\u2019s mechanism.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Split the $N = 5$ flagship across two workers — three terms to worker A, two to worker B — and walk the create/join choreography the figure draws. Which strategy is this?',
            figures: [
              {
                caption: 'The summation split across two workers: worker A sums 1..3 for the partial 6, worker B sums 4..5 for the partial 9, and the joining parent combines 6 + 9 = 15.',
                svg: os24SummationSplitSvg(),
              },
            ],
            solution: [
              'Take the split the figure draws: $N = 5$ becomes $3 + 2$ — worker A owns the terms 1..3, worker B owns the terms 4..5.',
              'So worker A computes its partial sum: $1 + 2 + 3 = 6$.',
              'Now worker B computes its own: $4 + 5 = 9$.',
              'Check against the single-thread flagship: $1 + 2 + 3 + 4 + 5 = 15$, and indeed $6 + 9 = 15$ — no term lost, none counted twice.',
              'Hence the parent calls pthread_create() twice and then pthread_join() twice, combining the partials only after both joins return — significant data sharing and a waiting parent: the synchronous strategy.',
            ],
            answer: 'Partial sums 6 and 9; the parent joins both and combines them into 15.',
          },
          {
            q: 'Walk our 4-slot bounded ring from empty: three producer inserts, the full moment, and one intervening consume before the fourth insert. Give in at every step, and say how the counter variant differs.',
            solution: [
              'Take the empty ring: $in = 0$ and $out = 0$ — and empty is exactly the test $in = out$.',
              'So the first insert fills slot 0 and advances $in = (0 + 1) \\bmod 4 = 1$; the second fills slot 1 with $in = 2$; the third fills slot 2 with $in = 3$.',
              'Now the full test fires: $(3 + 1) \\bmod 4 = 0$ equals $out = 0$, so the ring is full with at most 3 items — slots 0, 1 and 2 — and the producer must wait.',
              'Check after one consume: the consumer drains slot 0 and advances $out = 1$, the test fails, and the fourth insert fills slot 3 with $in = (3 + 1) \\bmod 4 = 0$ — the walk $0 \\to 1 \\to 2 \\to 3 \\to 0$ closes the ring.',
              'Hence the classic ring keeps one slot in reserve, while the counter variant tracks a count running 0..4 and so can distinguish empty (0) from full (4) — recovering the fourth slot at the price of maintaining the count.',
            ],
            answer: 'in walks 0 → 1 → 2 → 3 → 0; the ring is full (three items) when in = 3, out = 0.',
            figures: [
              {
                caption: 'The 4-slot bounded ring the walk uses: the producer’s in pointer stepping 0 → 1 → 2 → 3 → 0, the consumer’s out pointer at 0, and the full moment marked — three items held, one slot in reserve.',
                svg: os24IpcCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A Java program runs its summation worker first under a JVM on Linux, then under a JVM on Windows. Trace both threads down the library stack the figure draws, state the model each lands in, and audit: if the worker issues a blocking read, which model keeps the rest of the process running?',
            figures: [
              {
                caption: 'The library stack: Java threads run in the JVM, which implements the Java thread API on the host\u2019s library — Pthreads on UNIX, Linux and macOS; the Windows API on Windows — beneath which each user thread maps to one kernel thread.',
                svg: os24LibraryStackSvg(),
              },
            ],
            solution: [
              'Take the Linux run: the Java thread API is implemented on the host\u2019s library, so the worker\u2019s thread becomes a Pthreads thread; Pthreads on Linux sits on the kernel, and each user thread maps to its own kernel thread — the one-to-one model.',
              'So the Windows run lands one level differently in name only: the JVM uses the Windows API, a kernel-level library, and Windows too implements one-to-one.',
              'Now audit the blocking read: under one-to-one, the blocked thread\u2019s kernel thread waits in the kernel while the scheduler runs a sibling — the process keeps working.',
              'Check the contrast: under many-to-one the same read would block the single kernel thread and with it the whole process — the failure the figure\u2019s stack avoids by giving every user thread its own kernel thread.',
              'Hence both hosts land in one-to-one — different libraries, same mapping — and the blocking read costs one waiting kernel thread, not the process.',
            ],
            answer: 'Both land in one-to-one; only a many-to-one host would stall the whole process on the read.',
          },
          {
            q: 'Design a bidirectional link between a parent and its child over ordinary pipes: name every end, say what each process closes, and justify the count of pipes.',
            figures: [
              {
                caption: 'The two-pipe duplex panel: one ordinary pipe carries the parent\u2019s writes to the child\u2019s read end; the second pipe carries the child\u2019s replies back — each pipe unidirectional, the pair bidirectional.',
                svg: os24PipeDuplexSvg(),
              },
            ],
            solution: [
              'Take the constraint first: an ordinary pipe is unidirectional — a write end and a read end, data flowing one way — so a conversation needs two pipes, each sending data in a different direction.',
              'So the parent creates both pipes before fork(): pipe one gives the parent fd[1] (the write end) and the child fd[0] (the read end); pipe two gives the child fd[1] and the parent fd[0].',
              'Now the fork hands every open file to the child — and a pipe is a special type of file — which is why ordinary pipes live inside a parent-child pair on the same machine.',
              'Check the hygiene the design demands: each side closes the end it does not use, so a reader\u2019s read() returns 0 — end of file — once the writer has closed its end.',
              'Hence two pipes for two directions; one alone would leave the child no way to reply, exactly as the panel\u2019s dashed return path shows.',
            ],
            answer: 'Two pipes — one per direction — with each side closing its unused end for end-of-file detection.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 2R — part-os2R-a.ts ====================

function os2RUnitMapSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  return `<svg viewBox="0 0 880 500" role="img" aria-label="The Unit 2 concept map: chapter 1 section 1.2 system-call doorway leads to seat 2.2 fork and exec; the process tree carries a PCB at every node (seat 2.1); fork's copy price motivates the sharing of seat 2.3's threads; the libraries of seat 2.4 herd those threads; and chapter 4 ahead will guard the shared buffer. The chain runs in conceptual order, not lesson order.">
<defs><marker id="os2rMapArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs>
<g ${fam}>
<text x="440" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">UNIT 2 · ONE HONEST CHAIN — FOUR SEATS, FIVE BRIDGES</text>
<rect x="25" y="60" width="180" height="140" rx="12" fill="#ffedd5" stroke="#0d9488" stroke-width="1.6"/>
<text x="115" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">CH.1 · §1.2</text>
<text x="115" y="116" text-anchor="middle" font-size="12" fill="#0f766e">the system-call doorway</text>
<text x="115" y="140" text-anchor="middle" font-size="11" fill="#65a30d">creation enters here</text>
<rect x="305" y="60" width="210" height="140" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<text x="410" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">2.2 · FORK &amp; EXEC</text>
<text x="410" y="112" text-anchor="middle" font-size="12" fill="#0f766e">returns: 0 · child pid · −1</text>
<text x="410" y="134" text-anchor="middle" font-size="12" fill="#0f766e">execlp("/bin/ls") overlays</text>
<text x="410" y="156" text-anchor="middle" font-size="12" fill="#ea580c">n forks → 2ⁿ processes</text>
<text x="410" y="178" text-anchor="middle" font-size="11" fill="#65a30d">waits collapse it to n + 1</text>
<rect x="615" y="60" width="210" height="140" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<text x="720" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">2.1 · THE PROCESS</text>
<text x="720" y="112" text-anchor="middle" font-size="12" fill="#0f766e">5 states · 6 transitions</text>
<text x="720" y="134" text-anchor="middle" font-size="12" fill="#0f766e">8-field PCB · task_struct</text>
<text x="720" y="156" text-anchor="middle" font-size="11" fill="#65a30d">one running per core</text>
<text x="720" y="178" text-anchor="middle" font-size="11" fill="#65a30d">systemd at the root</text>
<rect x="615" y="330" width="210" height="140" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<text x="720" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">2.3 · THREADS</text>
<text x="720" y="382" text-anchor="middle" font-size="12" fill="#0f766e">owns: stack · regs · PC · SP</text>
<text x="720" y="404" text-anchor="middle" font-size="12" fill="#0f766e">shares: code · data · heap,</text>
<text x="720" y="426" text-anchor="middle" font-size="12" fill="#0f766e">open files · signals</text>
<text x="720" y="448" text-anchor="middle" font-size="11" fill="#65a30d">lightweight · one address space</text>
<rect x="305" y="330" width="210" height="140" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<text x="410" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">2.4 · LIBRARIES &amp; IPC</text>
<text x="410" y="382" text-anchor="middle" font-size="12" fill="#0f766e">3 libraries · 3 models</text>
<text x="410" y="404" text-anchor="middle" font-size="12" fill="#0f766e">Pthreads · Windows · Java</text>
<text x="410" y="426" text-anchor="middle" font-size="12" fill="#0f766e">pools · OpenMP · GCD</text>
<text x="410" y="448" text-anchor="middle" font-size="11" fill="#65a30d">4-slot ring · half-duplex pipes</text>
<rect x="25" y="330" width="180" height="140" rx="12" fill="#ffedd5" stroke="#0d9488" stroke-width="1.6"/>
<text x="115" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">CH.4 · AHEAD</text>
<text x="115" y="382" text-anchor="middle" font-size="12" fill="#0f766e">synchronization</text>
<text x="115" y="404" text-anchor="middle" font-size="12" fill="#0f766e">guards the shared buffer</text>
<text x="115" y="426" text-anchor="middle" font-size="11" fill="#65a30d">the rendezvous: named,</text>
<text x="115" y="448" text-anchor="middle" font-size="11" fill="#65a30d">not solved</text>
<line x1="209" y1="130" x2="297" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#os2rMapArrow)"/>
<line x1="519" y1="130" x2="607" y2="130" stroke="#d97706" stroke-width="2" marker-end="url(#os2rMapArrow)"/>
<line x1="720" y1="204" x2="720" y2="326" stroke="#d97706" stroke-width="2" marker-end="url(#os2rMapArrow)"/>
<line x1="611" y1="400" x2="523" y2="400" stroke="#d97706" stroke-width="2" marker-end="url(#os2rMapArrow)"/>
<line x1="301" y1="400" x2="213" y2="400" stroke="#d97706" stroke-width="2" marker-end="url(#os2rMapArrow)"/>
<text x="255" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>the doorway</text>
<text x="255" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>fork() · exec()</text>
<text x="565" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>the process tree</text>
<text x="565" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>each node a PCB</text>
<text x="720" y="250" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>the copy price</text>
<text x="720" y="272" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>motivates sharing</text>
<text x="565" y="384" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>libraries herd</text>
<text x="565" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>the threads</text>
<text x="255" y="384" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>the shared buffer</text>
<text x="255" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="#d97706" ${halo}>needs a guard</text>
<text x="300" y="252" text-anchor="middle" font-size="11" fill="#0d9488">the chain runs in conceptual order,</text>
<text x="300" y="274" text-anchor="middle" font-size="11" fill="#0d9488">not lesson order — it closes a ring:</text>
<text x="300" y="296" text-anchor="middle" font-size="11" fill="#0d9488">enter at the doorway, exit at the guard</text>
</g>
</svg>`
}

function os2RTradesLedgerSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 880 440" role="img" aria-label="The honest trades ledger, four rows: fork gains simplicity and pays the copy price; the one-to-one model gains parallelism and pays the kernel-thread cost; shared memory gains speed and pays the unsynchronised danger; message passing gains safety walls and pays the copies.">
<g ${fam}>
<text x="440" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE HONEST TRADES LEDGER — WHAT UNIT 2 GAINS, WHAT IT PAYS</text>
<rect x="20" y="48" width="840" height="330" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<rect x="32" y="58" width="816" height="28" fill="#ffedd5"/>
<text x="95" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">MECHANISM</text>
<text x="340" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">WHAT YOU GAIN</text>
<text x="685" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">WHAT YOU PAY</text>
<line x1="170" y1="90" x2="170" y2="376" stroke="#fcd34d" stroke-width="1"/>
<line x1="510" y1="90" x2="510" y2="376" stroke="#fcd34d" stroke-width="1"/>
<line x1="32" y1="156" x2="848" y2="156" stroke="#fcd34d" stroke-width="1"/>
<line x1="32" y1="230" x2="848" y2="230" stroke="#fcd34d" stroke-width="1"/>
<line x1="32" y1="304" x2="848" y2="304" stroke="#fcd34d" stroke-width="1"/>
<text x="95" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">fork()</text>
<text x="95" y="136" text-anchor="middle" font-size="10.5" fill="#65a30d">seat 2.2</text>
<text x="340" y="108" text-anchor="middle" font-size="12" fill="#166534">one call, a full copy —</text>
<text x="340" y="130" text-anchor="middle" font-size="12" fill="#166534">both continue after it</text>
<text x="685" y="101" text-anchor="middle" font-size="12" fill="#ea580c">the copy price: the whole</text>
<text x="685" y="123" text-anchor="middle" font-size="12" fill="#ea580c">address space is copied,</text>
<text x="685" y="145" text-anchor="middle" font-size="12" fill="#ea580c">then replaced by exec()</text>
<text x="95" y="186" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">one-to-one</text>
<text x="95" y="210" text-anchor="middle" font-size="10.5" fill="#65a30d">seat 2.4</text>
<text x="340" y="182" text-anchor="middle" font-size="12" fill="#166534">true parallelism — every</text>
<text x="340" y="204" text-anchor="middle" font-size="12" fill="#166534">user thread a kernel thread</text>
<text x="685" y="175" text-anchor="middle" font-size="12" fill="#ea580c">the kernel-thread cost —</text>
<text x="685" y="197" text-anchor="middle" font-size="12" fill="#ea580c">every user thread pays</text>
<text x="685" y="219" text-anchor="middle" font-size="12" fill="#ea580c">kernel creation</text>
<text x="95" y="260" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">shared memory</text>
<text x="95" y="284" text-anchor="middle" font-size="10.5" fill="#65a30d">seats 2.4 → ch.4</text>
<text x="340" y="256" text-anchor="middle" font-size="12" fill="#166534">speed — no kernel copies</text>
<text x="340" y="278" text-anchor="middle" font-size="12" fill="#166534">on the data path</text>
<text x="685" y="249" text-anchor="middle" font-size="12" fill="#dc2626">unsynchronised danger —</text>
<text x="685" y="271" text-anchor="middle" font-size="12" fill="#dc2626">two writers race on one</text>
<text x="685" y="293" text-anchor="middle" font-size="12" fill="#dc2626">datum; ch.4 owns the guard</text>
<text x="95" y="334" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">message passing</text>
<text x="95" y="358" text-anchor="middle" font-size="10.5" fill="#65a30d">seat 2.4</text>
<text x="340" y="330" text-anchor="middle" font-size="12" fill="#166534">safety walls — the kernel</text>
<text x="340" y="352" text-anchor="middle" font-size="12" fill="#166534">brokers every send</text>
<text x="685" y="323" text-anchor="middle" font-size="12" fill="#ea580c">the copies — every message</text>
<text x="685" y="345" text-anchor="middle" font-size="12" fill="#ea580c">crosses a boundary and</text>
<text x="685" y="367" text-anchor="middle" font-size="12" fill="#ea580c">is copied</text>
<text x="440" y="404" text-anchor="middle" font-size="11.5" fill="#0d9488">no entry is free — every mechanism in this unit charges one of these four prices</text>
<text x="440" y="424" text-anchor="middle" font-size="11.5" fill="#65a30d">section 4 reopens each line — this ledger is the summary, not the argument</text>
</g>
</svg>`
}

export const blocks2Ra: Block[] = [
  { kind: 'para', text: 'Unit 2 is complete. Four lessons sit behind you — the process concept, fork and exec, threads, and the libraries with their models and their pipes — and each seat banked a flagship census that the chapter engine has verified number by number. This closing lesson, 2.R, is the completion review, and it introduces nothing: the whole unit is re-counted, re-connected, re-tested, and then handed on to the chapters waiting for it. A review is not a victory lap. It is the moment the material either consolidates or quietly evaporates, and which of those two happens is decided by how honestly you test yourself against censuses you once knew cold.' },
  { kind: 'para', text: 'The unit’s place in the book deserves one honest paragraph before the counting starts. Chapter 1 named the manager’s services and structures, and two of those names are load-bearing here: §1.2’s system calls are the doorway through which fork() and exec() walk, and §1.4’s boot tour ended at systemd, which turned out to be this chapter’s process-tree root. On the wider shelf, the computer-fundamentals book’s chapter 5 already named system software, so this chapter never re-derives it; DLD built the gates and COA owns the machine beneath, while the concurrency craft itself — synchronized blocks and executor pools — belongs to Java Programming, which we cross-reference by name and decline to pre-empt. Two doors stand open ahead of us: chapter 3 will discipline the ready queue this unit lined up, and chapter 4 will guard the shared buffer this unit built. Both are named below; neither is solved here.' },
  { kind: 'callout', tone: 'insight', title: 'What a completion review owes you', text: 'Three debts, no more. An accurate census — every number re-stated, nothing rounded, nothing dropped. An honest map — every seat connected to its neighbours, no concept left floating. And a graded self-test — questions answered cold, keys that tell you the truth about what you know. The GATE CSE S8 and UGC NET U5 lines are live for this book, and this unit feeds them directly: fork counting, state transitions and the own/share census are repeat marks. A review that flatters you is a review that fails you.' },
  { kind: 'heading', text: 'The Unit Census — Four Seats, Four Flagships' },
  { kind: 'para', text: 'Begin the way the unit began: by counting. Each of the four seats banked one engine-verified flagship, and a completion review restates all four in a single pass, because a census you cannot recite is a census you do not own. Read the four paragraphs below as if the book were closed, then check yourself against the summary table that follows them. Every number here was pinned before this lesson was written; nothing is approximated, and nothing is new.' },
  { kind: 'para', text: 'Seat 2.1 gave us the process concept. A program is a passive entity, an executable file on disk; a process is an active entity, a program counter plus the resources it holds. The active thing lives inside a census of five states — new, ready, running, waiting, terminated — joined by six named transitions: admitted carries new to ready, scheduler dispatch carries ready to running, interrupt carries running back to ready, exit carries running to terminated, I/O or event wait carries running into waiting, and I/O or event completion carries waiting back to ready. The single-core law governs the whole diagram: only one process can be running on any processor core at any instant, while many processes may be ready and waiting. Everything a process is — the execution point, the holdings, the history — is parked in the process control block, the repository for all the data needed to start, or restart, a process. Linux names that repository task_struct, identifies each process by a unique integer pid, and roots the entire tree at systemd, the initial process that succeeded System V init. Scheduling earns exactly one sentence of preview here: the ready queue, the device queues and the job pool exist, and chapter 3 owns their discipline.' },
  { kind: 'list', marker: 'disc', items: [
    'process state — which of the five the process is in right now',
    'process number (pid) — the unique integer that names it',
    'program counter — the exact execution point to restart from',
    'CPU registers — the working set that point depends on',
    'CPU-scheduling information — priority and queue pointers',
    'memory-management information — base and limit, page tables',
    'accounting information — CPU and real time used',
    'I/O status — devices and the list of open files',
  ] },
  { kind: 'para', text: 'Seat 2.2 gave us creation. fork() copies: the child gets a copy of the parent’s address space, both processes continue execution at the instruction after the call, and the only difference between them is the return code — 0 in the child, the child’s pid, a positive integer, in the parent, and −1 on error. The child inherits privileges, scheduling attributes and open files, and then chooses one of two lives: keep running the parent’s code, two concurrent copies each with its own copy of any data, or fold into a new program, which is what execlp("/bin/ls", "ls", NULL) does — overlaying the child’s address space with /bin/ls, after which exec() does not return control unless an error occurs. The parent’s half of the bargain is wait(NULL), which moves it off the ready queue until the child terminates and signals exit(); the parent then resumes from the wait call. Windows runs the same idea in the opposite order — CreateProcess() loads a specified program into the child, with no address-space inheritance: fork copies first and replaces later, CreateProcess loads first. And because each child may in turn create processes, the machine’s population is a tree with systemd at the root — §1.4’s boot tour returning as a data structure.' },
  { kind: 'derivation', title: 'The fork-count census, re-derived', statement: 'From one parent, n plain fork() calls with no wait() anywhere produce how many processes in all, and how many of those are children? Re-derive it; do not merely recall it.', steps: [
    { label: 'Take one fork', formula: '2^1 = 2', explanation: 'One call returns twice: the parent and one child, two living processes where a moment before there was one.' },
    { label: 'So each fork doubles', formula: '2 \\times 2 = 4', explanation: 'Every living process that reaches the next fork becomes two, so the census doubles at each call — nobody is exempt, and nobody forks only once.' },
    { label: 'Now n forks', formula: '2^{n}', explanation: 'After n plain forks the living census is two to the n — the parent plus every descendant the doublings produced.' },
    { label: 'Check the pins', formula: '2^3 = 8, \\quad 2^4 = 16', explanation: 'Three forks give 8 processes; four give 16, and the banked pin says 15 of those 16 are children.' },
    { label: 'Hence subtract the parent', formula: '2^{n} - 1', explanation: 'Exactly one of the two-to-the-n processes is the original parent, so the children number two to the n, minus one.' },
  ], result: 'n plain forks create $2^{n}$ processes in all — the parent plus $2^{n} - 1$ children; three forks give 8, four give 16 with 15 children. But with a wait() between every two forks the census collapses to $n + 1$: the parent waits, the chain never doubles, and three guarded forks give only 4.' },
  { kind: 'formula', name: 'The plain-fork census', latex: '2^{n}', note: 'n plain forks from one parent: 2ⁿ processes in all, 2ⁿ − 1 of them children — the count GATE numericals start from.' },
  { kind: 'formula', name: 'The wait-collapse census', latex: 'n + 1', note: 'a wait() between every two forks: the parent waits, the chain never doubles — 3 guarded forks give 4 processes.' },
  { kind: 'para', text: 'Seat 2.3 gave us the sharing census. A process is heavyweight — an address space plus resources; a thread is a lightweight execution unit inside that address space. Each thread owns its stack, its registers, its program counter and its stack pointer, and the threads of a process share the code section, the data section (the globals declared outside any function), the heap, the open files and the signals. The census pays a banked foursome of benefits: responsiveness, because a UI thread keeps answering while work continues; resource sharing, because one address space holds every thread; economy, because creating a thread is cheaper than creating a process; and scalability, because on multicore the threads run truly in parallel. That last sentence must be carried carefully: concurrency is the appearance of simultaneous execution, one core interleaving; parallelism is actual simultaneous execution on multiple cores — a multicore machine runs truly in parallel, a single core only interleaves. The switch arithmetic follows the census directly: a thread context switch does not change the address space, so no page-table swap is paid, which makes it cheaper than a process switch, which pays the address-space change too.' },
  { kind: 'para', text: 'Seat 2.4 gave us the herding and the talking. Three main thread libraries exist: POSIX Pthreads, a specification — IEEE 1003.1c — rather than an implementation; the Windows API, kernel-level; and the Java API, implemented on the host’s library, meaning the Windows API under the JVM on Windows and Pthreads on UNIX, Linux and macOS. The flagship that carried all three was the summation of 1..N, and the point was never the arithmetic: the totals come out identical whichever library herds the threads, because the task is the same task. Parents herd in two styles — asynchronous threading lets the parent resume immediately, parent and child running independently with little sharing, while synchronous threading makes the parent wait for all children to join before resuming, with significant data sharing. And the kernel mapping comes in three models: many-to-one, many user threads on a single kernel thread; one-to-one, each user thread on its own kernel thread, the choice Linux and Windows made; and many-to-many, a pool of user threads onto a smaller-or-equal pool of kernel threads.' },
  { kind: 'para', text: 'The same seat then hid the herd, deliberately, because herding by hand does not scale. Thread pools create once and reuse, which is how the fork-per-request cost is avoided; OpenMP herds through compiler directives such as #pragma omp; and Grand Central Dispatch queues blocks on macOS and iOS. Five threading issues were named in one honest sentence each and left for their owning chapters: fork() and exec() semantics with threads in play — which address space survives? — signal delivery — which thread catches? — thread cancellation, thread-local storage, and scheduler activations. Processes talk two ways. Shared memory is the fast road: our bounded buffer is a 4-slot ring walked by in = (in + 1) mod 4, the producer visiting slots 0, 1, 2, 3 and back to 0, with a counter running 0…4 so that empty and full stay distinguishable. Message passing is the walled road: direct or indirect through mailboxes, blocking or non-blocking, with zero, finite or infinite buffering. Pipes are unidirectional — half-duplex — so bidirectional flow between two processes costs two pipes.' },
  { kind: 'equation', latex: '1 + 2 + 3 + \\cdots + N', note: 'The summation flagship: N = 5 sums to 15, N = 8 to 36, N = 10 to 55, and N = 100 to 5,050 — the same totals whichever library herds the threads. The arithmetic was never the point; the herding was.' },
  { kind: 'table', caption: 'The unit’s four flagships, one line each — the census to carry into any exam on this chapter.', head: ['Seat', 'The flagship census', 'The one-line law it banks'], rows: [
    ['2.1 The process concept', '5 states · 6 named transitions · an 8-field PCB (task_struct)', 'one process running per core at any instant; the program is passive, the process is active'],
    ['2.2 Fork and exec', 'returns 0 · child pid · −1 · the /bin/ls fold · 2ⁿ arithmetic', 'both continue after fork(); exec() returns only on error; a wait between forks collapses the census to n + 1'],
    ['2.3 Threads', 'owns stack, registers, PC, SP · shares code, data, heap, files, signals · 4 benefits', 'concurrency is appearance on one core; parallelism is simultaneity on many'],
    ['2.4 Libraries and IPC', '3 libraries · 3 models · pools, OpenMP, GCD · a 4-slot ring', 'Pthreads is IEEE 1003.1c, a specification; pipes are half-duplex — two for both ways'],
  ] },
  { kind: 'para', text: 'That is the whole census — four flagships, roughly a dozen numbers, all of them load-bearing somewhere later in the book. The self-test near the end of this lesson interrogates exactly this material, ten questions deep, and it is graded by completion rather than by impression: a census is either whole or it is wrong. Before we connect the seats, then, here is the rehearsal — three questions, one per rung of the ladder that section 5 will climb in full, solved end to end so that the grading style is on the table before it ever counts.' },
  { kind: 'example', title: 'Illustration 1. The self-test worked, one question per rung', steps: [
    'Take the L1 question first — name the five states. The honest answer is a single breath: new, ready, running, waiting, terminated. Four out of five is a miss; a census is complete or it is wrong.',
    'So the L2 question — a parent runs two fork() calls with a single wait() between them; what is the process census? The wait is the whole story: after the first fork the parent waits, so only the parent is alive to reach the second fork. Two children arrive one at a time, and the census is n + 1 = 3, never the plain 2² = 4 that unguarded forks would give.',
    'Now the L3 question — plan a media player’s threads. Four will do: a UI thread that keeps answering, a decode thread, an audio thread, and a fetch thread. Each owns its stack, its registers, its program counter and its stack pointer; all four share the code section, the data section, the heap, the open files and the signals.',
    'Check the grading before you feel pleased: a rung scores only when its census is complete. The UI thread keeping the player responsive is the responsiveness benefit; one address space for all four is resource sharing; cheap creation is economy; and on a multicore machine the four run truly in parallel, which is scalability — all four benefits present and named.',
    'Hence the ladder’s shape: recall on the floor, combine in the middle, synthesize at the top. Section 5 climbs it in full with ten questions; this illustration was the rehearsal.',
  ], answer: 'L1: the five states, all five · L2: 3 processes — the wait-collapse n + 1 (plain forks would give 2² = 4) · L3: four threads, the own census four times over, the share census once for the process.' },
  { kind: 'callout', tone: 'exam', title: 'The repeat marks', text: 'GATE CSE S8 and UGC NET U5 draw from this unit year after year, and three censuses are repeat marks: fork counting (plain 2ⁿ versus the wait-collapse n + 1), the state transitions (which named edge carries which state change), and the own/share census (what a thread keeps to itself versus what its siblings touch). All three appear in this lesson’s self-test, quiz and exercises — by design, not by accident. When a numerical asks how many processes a fragment of fork-laden code creates, read the waits first; the doublings second.' },
  { kind: 'terms', items: [
    { term: 'process', def: 'an active entity: a program counter plus the resources it holds; the program on disk that spawned it is the passive entity.' },
    { term: 'process control block (PCB)', def: 'the repository for all the data needed to start, or restart, a process; in Linux, the C structure task_struct holding eight banked fields.' },
    { term: 'state census', def: 'five states — new, ready, running, waiting, terminated — joined by six named transitions, from admitted to I/O or event completion.' },
    { term: 'fork()', def: 'the creation call: the child gets a copy of the parent’s address space, both continue at the instruction after the call, and the only difference is the return code.' },
    { term: 'exec()', def: 'the overlay call: execlp("/bin/ls", "ls", NULL) replaces the calling process’s address space with a new program; it returns only on error.' },
    { term: 'wait()', def: 'the pairing call: wait(NULL) moves the parent off the ready queue until the child terminates; the parent then resumes from the wait call.' },
    { term: 'thread', def: 'a lightweight execution unit inside a process’s address space, owning its stack, registers, program counter and stack pointer.' },
    { term: 'own/share census', def: 'what a thread keeps to itself — stack, registers, program counter, stack pointer — versus what its siblings share: code, data, heap, open files, signals.' },
    { term: 'concurrency vs parallelism', def: 'concurrency is the appearance of simultaneous execution, one core interleaving; parallelism is actual simultaneous execution on multiple cores.' },
    { term: 'Pthreads', def: 'the POSIX thread specification, IEEE 1003.1c — a specification other libraries implement, not an implementation itself.' },
    { term: 'thread pool', def: 'create once, reuse: the implicit-threading answer to the fork-per-request cost, alongside OpenMP’s compiler directives and Grand Central Dispatch’s queues.' },
    { term: 'bounded buffer', def: 'the shared-memory rendezvous: a 4-slot ring walked by in = (in + 1) mod 4, its counter running 0…4 to tell empty from full — guarded in ch.4.' },
    { term: 'pipe', def: 'a unidirectional, half-duplex channel; bidirectional flow between two processes costs two pipes.' },
  ] },
  { kind: 'heading', text: 'The Concept Map — One Honest Chain' },
  { kind: 'para', text: 'A census tells you what the unit holds; a map tells you why it holds together. The four seats are not four islands that happen to share a chapter number — they are one chain of dependencies, and the chain has a direction you can walk in a single breath. Chapter 1’s system-call doorway opens onto fork() and exec(); those calls build the process tree; the tree’s nodes are processes, each one an eight-field PCB; the copy price of building processes that way motivates the thread’s sharing; the threads must be herded, and the libraries herd them; and the shared ground the threads now stand on — the bounded buffer above all — is exactly what chapter 4 must guard. One chain, five bridges, and every bridge carries a named load.' },
  { kind: 'figure', caption: 'The unit map: chapter 1’s system-call doorway (top left, teal outline) opens onto seat 2.2’s fork and exec; the process tree carries a PCB at every node (seat 2.1); fork’s copy price motivates seat 2.3’s sharing; the libraries of seat 2.4 herd the threads; and chapter 4 (bottom left) receives the shared buffer it must guard. The amber arrows name the five bridges; the chain runs in conceptual order, not lesson order.', svg: os2RUnitMapSvg() },
  { kind: 'para', text: 'Walk each bridge and name its load. The first bridge is the doorway itself: §1.2 said a process requests service from the operating system through system calls, and fork() and exec() are simply the two calls that matter most here — creation walks through the same doorway every other service does. The second bridge is the tree: fork() returns twice, and every return is a new node, so the machine’s population is literally a tree of PCBs with systemd at the root. The third bridge is economic: the tree is built by copying whole address spaces and then throwing most of the copy away when exec() overlays it, and that copy price is the entire motivation for seat 2.3 — a thread is what you get when you keep the sharing and refuse the copy. The fourth bridge is the herd: threads left unmanaged are a liability, so the libraries — Pthreads, the Windows API, the Java API — and the models and the pools exist to organize them. The fifth bridge is the guard: the moment sharing exists, two threads can touch one datum at once, and the bounded buffer built in seat 2.4 is the classic shared ground — chapter 4’s synchronization owns its rendezvous, which we name here and refuse to solve.' },
  { kind: 'para', text: 'Two honest notes about the map. First, its order is conceptual, not lesson order: the unit taught 2.1 before 2.2 because you needed to know what a process is before watching one be created, but the chain runs doorway, then creation, then tree, then sharing, then herding, then guarding — and the map draws it that way on purpose. Second, the chain is really a ring: the guard at the end is what makes the doorway at the beginning safe to walk through again, and the next fork() a shell issues will pass through chapter 4’s disciplines on its way back into the tree. A chapter that ends by pointing at its own beginning has ended honestly.' },
  { kind: 'para', text: 'But no bridge is free, and a completion review that showed you only the map would be selling you something. Each of the unit’s four load-bearing mechanisms charges a toll, and the tolls deserve a ledger of their own. fork() buys its famous simplicity at the price of copying an entire address space it is about to discard; the one-to-one model buys real parallelism at the price of a kernel thread per user thread; shared memory buys raw speed at the price of unsynchronised access — two writers, one datum, no guard yet; and message passing buys safety walls at the price of the kernel copying every message that crosses them. Four mechanisms, four gains, four prices, and no exceptions anywhere in the unit.' },
  { kind: 'figure', caption: 'The honest trades ledger: four mechanisms (left) — fork(), the one-to-one model, shared memory, message passing — each with its gain in green ink set against its price in orange and red: the copy price, the kernel-thread cost, the unsynchronised danger, and the copies. The red line is the only price that bites without warning; it is the reason chapter 4 exists.', svg: os2RTradesLedgerSvg() },
  { kind: 'para', text: 'Read the ledger the way an accountant would: gains on one side, prices on the other, and every decision a decision about which price you would rather pay. Section 4 below reopens all four lines and argues each trade in full; the ledger here is the summary you should be able to redraw from memory on an exam morning, because it is the unit’s whole economics in one panel. Between the map and the ledger you now hold the unit in two glances — what connects to what, and what everything costs. Everything else in this lesson is testing, scheduling your forgetting, and handing the unit on.' },
]

// ==================== seat 2R — part-os2R-b.ts ====================

function os2RSelfTestSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 880 460" role="img" aria-label="The self-test grading panel: a three-rung ladder — L1 recall for questions 1 to 4, L2 combine for questions 5 to 7, L3 synthesize for questions 8 to 10 — beside a score strip out of ten with verdicts from 0 to 5 revisit the seats, 6 to 7 drill the forgettables, 8 to 9 strong, 10 unit closed; the honesty rules beneath.">
<defs><marker id="os2rLadderArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs>
<g ${fam}>
<text x="440" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE SELF-TEST GRADING PANEL — 10 QUESTIONS · 3 RUNGS · HONEST KEYS</text>
<line x1="48" y1="404" x2="48" y2="200" stroke="#d97706" stroke-width="2" marker-end="url(#os2rLadderArrow)"/>
<rect x="70" y="188" width="320" height="64" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
<text x="230" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">L3 · SYNTHESIZE · Q8–Q10</text>
<text x="230" y="236" text-anchor="middle" font-size="11" fill="#0f766e">plan threads · choose designs · draft the week</text>
<rect x="70" y="264" width="320" height="64" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
<text x="230" y="288" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">L2 · COMBINE · Q5–Q7</text>
<text x="230" y="312" text-anchor="middle" font-size="11" fill="#0f766e">fork counts · a two-wait state trace · the ring</text>
<rect x="70" y="340" width="320" height="64" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
<text x="230" y="364" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">L1 · RECALL · Q1–Q4</text>
<text x="230" y="388" text-anchor="middle" font-size="11" fill="#0f766e">the five states · fork’s returns · the libraries</text>
<text x="230" y="432" text-anchor="middle" font-size="11" fill="#0d9488">the ladder climbs: recall → combine → synthesize</text>
<text x="650" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">GRADE YOURSELF OUT OF 10</text>
<rect x="470" y="78" width="190" height="26" fill="#dc2626" fill-opacity="0.15" stroke="#dc2626" stroke-width="1.2"/>
<rect x="660" y="78" width="76" height="26" fill="#ea580c" fill-opacity="0.15" stroke="#ea580c" stroke-width="1.2"/>
<rect x="736" y="78" width="76" height="26" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-width="1.2"/>
<rect x="812" y="78" width="38" height="26" fill="#16a34a" fill-opacity="0.15" stroke="#16a34a" stroke-width="1.2"/>
<line x1="470" y1="104" x2="470" y2="112" stroke="#0d9488" stroke-width="1"/>
<line x1="546" y1="104" x2="546" y2="112" stroke="#0d9488" stroke-width="1"/>
<line x1="622" y1="104" x2="622" y2="112" stroke="#0d9488" stroke-width="1"/>
<line x1="698" y1="104" x2="698" y2="112" stroke="#0d9488" stroke-width="1"/>
<line x1="774" y1="104" x2="774" y2="112" stroke="#0d9488" stroke-width="1"/>
<line x1="850" y1="104" x2="850" y2="112" stroke="#0d9488" stroke-width="1"/>
<text x="470" y="126" text-anchor="middle" font-size="11" fill="#0f766e">0</text>
<text x="546" y="126" text-anchor="middle" font-size="11" fill="#0f766e">2</text>
<text x="622" y="126" text-anchor="middle" font-size="11" fill="#0f766e">4</text>
<text x="698" y="126" text-anchor="middle" font-size="11" fill="#0f766e">6</text>
<text x="774" y="126" text-anchor="middle" font-size="11" fill="#0f766e">8</text>
<text x="850" y="126" text-anchor="middle" font-size="11" fill="#0f766e">10</text>
<rect x="470" y="143" width="10" height="10" rx="2" fill="#dc2626" fill-opacity="0.8"/>
<text x="488" y="152" font-size="11.5" fill="#dc2626">0–5 · revisit — return to the seats your misses name</text>
<rect x="470" y="171" width="10" height="10" rx="2" fill="#ea580c" fill-opacity="0.8"/>
<text x="488" y="180" font-size="11.5" fill="#ea580c">6–7 · pass with gaps — drill the forgettables (§6)</text>
<rect x="470" y="199" width="10" height="10" rx="2" fill="#d97706" fill-opacity="0.8"/>
<text x="488" y="208" font-size="11.5" fill="#d97706">8–9 · strong — the one-week drill holds it</text>
<rect x="470" y="227" width="10" height="10" rx="2" fill="#16a34a" fill-opacity="0.8"/>
<text x="488" y="236" font-size="11.5" fill="#16a34a">10 · unit closed — walk to ch.3’s door</text>
<rect x="450" y="280" width="400" height="132" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>
<text x="650" y="304" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">THE HONESTY RULES</text>
<text x="650" y="328" text-anchor="middle" font-size="11" fill="#166534">a rung scores only when its census is complete</text>
<text x="650" y="350" text-anchor="middle" font-size="11" fill="#166534">half-recalled states are wrong states</text>
<text x="650" y="372" text-anchor="middle" font-size="11" fill="#166534">log every miss against its seat: 2.1 · 2.2 · 2.3 · 2.4</text>
<text x="650" y="394" text-anchor="middle" font-size="11" fill="#166534">the reader grades — the book keeps the keys</text>
</g>
</svg>`
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  { kind: 'para', text: 'Underneath the four seats run three descent lines, and seeing them is the difference between owning this unit and having memorized it. The seats are the unit’s table of contents; the bloodlines are its anatomy. A student who can recite the seats will pass a recall quiz tonight and fail the exam in a month; a student who sees the bloodlines will still have the material when chapter 4 leans back on it, because bloodlines carry. Three lines run through everything above, and each gets a paragraph here and a walk-through in the illustration that follows.' },
  { kind: 'list', marker: 'disc', items: [
    'the ABSTRACTION line — program → process → thread, each step a finer unit of execution',
    'the ECONOMICS line — copy-then-replace versus share-outright versus reuse',
    'the DANGER line — concurrency → parallelism → the shared-data race',
  ] },
  { kind: 'para', text: 'Walk the abstraction line first, because it is the unit’s spine. At the left end sits a program: a passive entity, an executable file on disk, capable of nothing until something runs it. fork() plus exec() move you one step to the right: the program becomes a process, an active entity, a program counter plus the resources it holds, with everything a restart needs parked in an eight-field PCB. One step further right, the process splits: a thread is a lightweight execution unit inside that address space, owning a stack, registers, a program counter and a stack pointer, and nothing else. Each step is the same move — keep the execution, shed the baggage — and the census at each step names exactly what survives the move. When an exam asks what a thread has that a process does not, the question is really asking which direction along this line you are walking.' },
  { kind: 'para', text: 'The economics line answers why anyone would take those steps. Creating a process the Unix way is copy-then-replace: fork() duplicates the entire address space, exec() throws almost all of it away, and the /bin/ls flagship is the canonical receipt — a whole shell copied so that a directory lister could live in it. Creating a thread instead is share-outright: no address-space copy at all — one code section, one data section, one heap, many stacks — which is why the economy benefit is banked as creation cheaper than a process, and why a thread context switch skips the page-table swap that a process switch must pay. The third move is reuse: a thread pool creates its threads once and lends them out, because the fork-per-request cost would otherwise price a busy server out of existence. Copy, share, reuse — three answers to a single question: what does it cost to have work done by something else?' },
  { kind: 'para', text: 'The danger line is the one the unit kept refusing to finish, and the refusal was deliberate. Concurrency is where it starts: on a single core, two threads only appear to run at once — the core interleaves them, and the appearance is the product. Parallelism is the real thing: on multiple cores, actual simultaneous execution, and the single-core honesty cuts both ways — a multicore machine runs truly in parallel, a single core only interleaves. But the moment execution is concurrent or parallel and the executors share ground — and after seat 2.3 they always share ground: code, data, heap, open files, signals — the shared-data race becomes possible: two writers, one datum, and the loser’s write simply evaporates. The race is named here, and it will be named again before the lesson ends, because naming a danger you refuse to solve is how a textbook keeps its promises.' },
  { kind: 'para', text: 'The race is owned by chapter 4, and the discipline of this book is to say so and stop. Chapter 4’s synchronization will build the guard — the rendezvous the bounded buffer needs — and until then the honest position is that the buffer of seat 2.4 is a 4-slot ring that two parties can walk into a race. The Java-side craft — synchronized blocks and executor pools — belongs to Java Programming on this shelf, and we cross-reference it by name without borrowing its solutions: that book teaches how to use guards someone else built, while this chapter owes you the guard’s reason. Review lessons that improvise solutions ahead of their chapter are teaching luck, and luck does not survive contact with an exam.' },
  { kind: 'example', title: 'Illustration 2. The three bloodlines walked through one task', steps: [
    'Take one task: a shell must list a directory. Before anything happens, /bin/ls is a program — a passive entity sitting on disk, an executable file that can do nothing tonight.',
    'So walk the abstraction line: fork() returns twice — 0 in the child, the child’s pid in the parent — and the child immediately folds with execlp("/bin/ls", "ls", NULL), overlaying its copy with the lister. The passive program is now an active process, a program counter plus resources, resident in an eight-field PCB; and inside other kinds of processes, threads would be the finer unit still.',
    'Now walk the economics line: this particular creation paid copy-then-replace — the whole shell address space duplicated, then discarded at the overlay. A browser would have paid share-outright instead — one address space, many threads, no copy; a busy server would have paid reuse — a thread pool created once, no fork per request.',
    'Check the danger line: while the lister runs, exactly one process is running on that core — the single-core law. The browser’s threads on one core are concurrency, mere interleaving; on multicore they are parallelism, real simultaneity. And the instant two of them touch the same datum, the shared-data race is live — named here, owned by chapter 4, and not solved in this unit.',
    'Hence one task, three lines, and no escapes: everything in this unit is what something is, what it costs, or what it risks.',
  ], answer: 'program → process → thread; copy-then-replace, share-outright, reuse; concurrency → parallelism → the shared-data race, which is chapter 4’s to guard.' },
  { kind: 'heading', text: 'The Honest Trades, Reopened' },
  { kind: 'para', text: 'The ledger of the previous section gave each trade one line; a completion review owes each trade an argument. The pattern never changes — a mechanism buys something real and pays something real — but the art of choosing is knowing both sides by name. Four trades were banked in this unit, and here they are again, reopened one at a time, each with its gain stated and its price stared at.' },
  { kind: 'para', text: 'fork()’s trade is simplicity against the copy price. The gain is genuine and easy to underrate: one call, and both sides continue execution at the instruction after it, the child holding a full copy of the address space and inheriting privileges, scheduling attributes and open files — the parent can even keep running its own code alongside, two concurrent copies, each with its own copy of any data. The price is equally genuine: an entire address space is duplicated so that, in the common case, exec() can immediately overlay most of it. The wait() pairing completes the pattern honestly — the parent moves off the ready queue until the child terminates, then resumes from the wait call — and Windows shows the other order of operations: CreateProcess() loads the specified program into the child directly, with no address-space inheritance at all. Neither order is free; they simply charge at different windows.' },
  { kind: 'para', text: 'The one-to-one model’s trade is parallelism against the kernel-thread cost. The gain: every user thread maps to its own kernel thread, so the kernel can schedule them truly in parallel — it is the Linux and Windows choice, and it is why the scalability benefit is banked. The price: creating a user thread now means creating a kernel thread, and a thousand-thread application becomes a thousand-kernel-thread bill. The alternatives price differently: many-to-one keeps many user threads on a single kernel thread — cheap, but one blocking call strands them all, and there is no true parallelism; many-to-many maps a pool of user threads onto a smaller-or-equal pool of kernel threads and haggles over the difference. The exam question is never which model is best; it is which price the scenario can afford.' },
  { kind: 'para', text: 'Shared memory’s trade is speed against the unsynchronised danger. The gain is the fastest data path two processes can share: one region mapped into both, no kernel copy on the way through, and the bounded buffer is the canonical floor plan — four slots, the producer walking in = (in + 1) mod 4 through 0, 1, 2, 3 and back to 0, the consumer walking out behind it. The price is that nothing in the mechanism itself stops two parties from racing on the same slot: the counter version can distinguish empty from full — a count running 0…4 — but knowing the ring is full is not the same as being prevented from touching it. That prevention is chapter 4’s rendezvous, named here, priced here, and deliberately unsold.' },
  { kind: 'formula', name: 'The ring walk', latex: 'in = (in + 1) \\bmod 4', note: 'the producer walks 0 → 1 → 2 → 3 → 0 and around; the counter version distinguishes empty from full by a count of 0…4 — the rendezvous that ch.4 will guard is named here, not solved.' },
  { kind: 'para', text: 'Message passing’s trade is safety walls against the copies. The gain: the kernel stands between the parties and brokers every exchange — direct or indirect through mailboxes, blocking or non-blocking, with zero, finite or infinite buffering — so no process can touch another’s memory, because there is no shared memory to touch. The price: every message crosses a boundary, and crossing costs a copy. Pipes close the ledger’s IPC line honestly: a pipe is unidirectional, half-duplex, so bidirectional flow costs two pipes. Between shared memory’s speed and message passing’s walls there is no winner — only scenarios, and the scenario decides which toll is cheaper to pay.' },
  { kind: 'callout', tone: 'warn', title: 'Named, not solved', text: 'The shared-data race appears in this unit three times on purpose — in the danger line, in the ledger’s red row, and in the self-test’s planning questions — and every appearance ends the same way: chapter 4 owns the guard. If you find yourself improvising a lock in an exam answer to a Unit 2 question, you are answering a chapter 4 question that nobody asked. Name the rendezvous, name the owner, and stop.' },
  { kind: 'para', text: 'The trades have a use beyond honesty: they tell you exactly what to test yourself on, because a trade you cannot state from both sides is a trade you have not learned. The self-test that closes this unit is built on that principle — its questions are not trivia, they are censuses and trades in question form, arranged as a ladder you climb rung by rung. Recall is the floor, combine is the middle, synthesize is the top, and the questions are distributed across the rungs in a fixed ratio. Before you climb, look at how the climbing is graded.' },
  { kind: 'figure', caption: 'The self-test grading panel: the three-rung ladder on the left — L1 recall for questions 1–4, L2 combine for questions 5–7, L3 synthesize for questions 8–10 — beside the score strip out of ten with its verdicts: 0–5 revisit the seats, 6–7 drill the forgettables, 8–9 strong, 10 the unit closed. The honesty rules beneath are the panel’s real engine.', svg: os2RSelfTestSvg() },
  { kind: 'para', text: 'Three grading rules make the panel honest. First, a rung scores only when its census is complete — four states out of five is a miss, and a benefits list of three is one benefit short. Second, every miss is logged against its seat, because a miss is a postal address: it tells you which lesson to reopen, not merely that you are imperfect. Third, the reader grades the reader — this book keeps the keys and nothing else, and the self-test below is written so that grading yourself takes minutes while fooling yourself takes deliberate effort. The score bands are deliberately blunt: 0–5 means the seats need reopening; 6–7 means a pass with gaps, and the forgettables need the drill; 8–9 means strong, held in place by one week of the plan in the next section; and 10 means the unit is closed and the doorstep is yours.' },
]

// ==================== seat 2R — part-os2R-c.ts ====================

function os2RWeekPlanSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const card = (x: number, y: number, tag: string, tagColor: string, day: string, name: string, lines: string[]): string => {
    const body = lines.map((l, i) => `<text x="${x + 18}" y="${y + 84 + i * 20}" font-size="11" fill="#0f766e">${l}</text>`).join('\n')
    return `<rect x="${x}" y="${y}" width="205" height="140" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<rect x="${x}" y="${y + 10}" width="6" height="120" rx="3" fill="${tagColor}" fill-opacity="0.75"/>
<text x="${x + 18}" y="${y + 27}" font-size="12.5" font-weight="700" fill="#166534">${day}</text>
<text x="${x + 193}" y="${y + 27}" text-anchor="end" font-size="10.5" font-weight="700" fill="${tagColor}">${tag}</text>
<line x1="${x + 14}" y1="${y + 38}" x2="${x + 191}" y2="${y + 38}" stroke="#fcd34d" stroke-width="1"/>
<text x="${x + 18}" y="${y + 62}" font-size="12" font-weight="700" fill="#166534">${name}</text>
${body}`
  }
  return `<svg viewBox="0 0 900 430" role="img" aria-label="The one-week drill calendar: day one the state census, day two fork arithmetic, day three the library census and IEEE 1003.1c, day four the own and share census, day five the models and the four-slot ring, day six the self-test re-run, day seven the doorstep to chapters 3 and 4, with a legend splitting keepers from forgettables.">
<g ${fam}>
<text x="450" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE ONE-WEEK DRILL CALENDAR — SEVEN DAYS AGAINST THE UNIT’S CENSUSES</text>
${card(22, 52, 'KEEPER', '#16a34a', 'DAY 1 · MON', 'the state census', ['draw the five states', 'name the six transitions', 'say the single-core law'])}
${card(239, 52, 'KEEPER', '#16a34a', 'DAY 2 · TUE', 'the fork arithmetic', ['3 forks → 2³ = 8 (7 children)', '4 forks → 16 (15 children)', 'a wait between: n + 1'])}
${card(456, 52, 'FORGETTABLE', '#ea580c', 'DAY 3 · WED', 'the library census', ['Pthreads · Windows · Java', 'IEEE 1003.1c — a spec,', 'Java rides the host library'])}
${card(673, 52, 'KEEPER', '#16a34a', 'DAY 4 · THU', 'the own/share census', ['owns: stack · regs · PC · SP', 'shares: code · data · heap,', 'files · signals · 4 benefits'])}
${card(22, 208, 'FORGETTABLE', '#ea580c', 'DAY 5 · FRI', 'models &amp; the ring', ['many-to-one · one-to-one', 'many-to-many', 'ring 0→1→2→3→0 · count 0…4'])}
${card(239, 208, 'RE-RUN', '#d97706', 'DAY 6 · SAT', 'the self-test, again', ['all ten, closed book', 'grade against the panel', 'log the misses by seat'])}
${card(456, 208, 'DOORSTEP', '#0d9488', 'DAY 7 · SUN', 'the doorstep', ['ch.3 takes the ready queue', 'ch.4 guards the buffer', 'the GATE register: fork counts'])}
<rect x="673" y="208" width="205" height="140" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="691" y="235" font-size="12.5" font-weight="700" fill="#166534">THE SPLIT</text>
<text x="866" y="235" text-anchor="end" font-size="10.5" font-weight="700" fill="#65a30d">§6</text>
<line x1="687" y1="246" x2="864" y2="246" stroke="#fcd34d" stroke-width="1"/>
<rect x="691" y="257" width="10" height="10" rx="2" fill="#16a34a" fill-opacity="0.8"/>
<text x="707" y="266" font-size="11" fill="#166534">keeper — load-bearing census</text>
<rect x="691" y="279" width="10" height="10" rx="2" fill="#ea580c" fill-opacity="0.8"/>
<text x="707" y="288" font-size="11" fill="#166534">forgettable — names, numbers</text>
<rect x="691" y="301" width="10" height="10" rx="2" fill="#d97706" fill-opacity="0.8"/>
<text x="707" y="310" font-size="11" fill="#166534">re-run — grade honestly</text>
<rect x="691" y="323" width="10" height="10" rx="2" fill="#0d9488" fill-opacity="0.8"/>
<text x="707" y="332" font-size="11" fill="#166534">doorstep — the handoff ahead</text>
<text x="450" y="386" text-anchor="middle" font-size="11.5" fill="#0d9488">pass mark: a day is done only when its census is complete — every name exact, every count right</text>
<text x="450" y="408" text-anchor="middle" font-size="11.5" fill="#65a30d">day 6 is the honest gate — 10 of 10 closes the unit</text>
</g>
</svg>`
}

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder' },
  { kind: 'para', text: 'Here is the ladder in full. Ten questions, three rungs, closed book, honest grading. Questions 1–4 are recall — the floor; questions 5–7 are combine — two facts made to work together; questions 8–10 are synthesize — small designs, which is where the unit actually lives. Work them cold before you read a single key: the keys are printed beneath as a table precisely so that grading is fast and fooling yourself is boring. The grading panel of the previous section is the referee, and the procedure below it is the whole ceremony.' },
  { kind: 'list', marker: 'decimal', items: [
    'Name the five process states. All five, in one breath, or the rung does not score.',
    'State the fork() return-code census: the three possible values and which process receives each.',
    'Name the three main thread libraries, and say which one is a specification rather than an implementation.',
    'Write the own/share census in full: what a thread owns outright, and what its siblings share with it.',
    'A parent runs three fork() calls with a wait() between every two of them. What is the process census, and why does it hold?',
    'Four plain forks, no waits: how many processes in all, and how many children? And what does a wait() between every two forks change the census to?',
    'A running process issues an I/O request and waits; the I/O completes and the process is dispatched; it runs, then waits on a second event; that event completes and it is dispatched again. Name every transition it takes, in order, with the census names.',
    'Plan a browser’s threads: name four, say what each is for, and state exactly what each owns and what all four share.',
    'The three libraries each compute the sum 1..N: give the totals for N = 5, N = 8, N = 10 and N = 100, and name the threading strategy that suits the task, with a reason.',
    'A producer walks a 4-slot ring with in = (in + 1) mod 4 from slot 0: list its first five fills, and say how the counter version distinguishes empty from full.',
  ] },
  { kind: 'para', text: 'Grade with the procedure, not with hope. Every step of it is mechanical on purpose, because a self-test whose grading requires judgment will be graded generously, and generous grading is how units evaporate. Score, log, decide — nothing else.' },
  { kind: 'algorithm', title: 'Grading yourself honestly', lines: [
    { code: 'score = 0', note: 'the reader grades; the book keeps only the keys' },
    { code: 'for q in 1..10:' },
    { code: '    if census(q) is complete and every name is exact:', note: 'half-recalled states are wrong states' },
    { code: '        score = score + 1' },
    { code: '    else:' },
    { code: '        log the miss against its seat   # 2.1 · 2.2 · 2.3 · 2.4' },
    { code: 'if score <= 5: reopen every seat logged, then run the week drill' },
    { code: 'elif score <= 7: run the week drill, front-loading the forgettables' },
    { code: 'else: keep the week drill, then walk to the doorstep' },
  ], note: 'A census is complete or it is wrong; the middle is where forgetting hides. Ten minutes of grading is worth an hour of rereading.' },
  { kind: 'table', caption: 'The honest keys to the ten-question self-test — check against them only after answering cold.', head: ['Q', 'Rung', 'The honest key'], rows: [
    ['Q1', 'L1 recall', 'new, ready, running, waiting, terminated — all five or the rung does not score'],
    ['Q2', 'L1 recall', '0 in the child, the child’s pid — a positive integer — in the parent, −1 on error; the only difference between the two'],
    ['Q3', 'L1 recall', 'POSIX Pthreads (IEEE 1003.1c — the specification), the Windows API (kernel-level), the Java API (on the host’s library)'],
    ['Q4', 'L1 recall', 'owns: stack, registers, program counter, stack pointer · shares: code, data, heap, open files, signals'],
    ['Q5', 'L2 combine', '4 processes — n + 1: the parent waits between forks and the chain never doubles; plain forks would give 2³ = 8'],
    ['Q6', 'L2 combine', '2⁴ = 16 in all, 15 children (2⁴ − 1); with a wait() between every two forks, n + 1 = 5'],
    ['Q7', 'L2 combine', 'six edges, three names, two visits to waiting: I/O or event wait, I/O or event completion, scheduler dispatch — then the same three again'],
    ['Q8', 'L3 synthesize', 'four threads — say UI, rendering, network, disk — each owning stack, registers, PC, stack pointer; all sharing code, data, heap, open files, signals'],
    ['Q9', 'L3 synthesize', '15, 36, 55 and 5,050 for N = 5, 8, 10 and 100; synchronous threading — the parent needs every partial sum before resuming, and the sharing is significant'],
    ['Q10', 'L3 synthesize', '0, 1, 2, 3, 0 — because (3 + 1) mod 4 = 0; the counter runs 0…4, so 0 is empty and 4 is full, which a bare index cannot tell'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Where the misses live', text: 'The keys reveal the unit’s geography of forgetting. L1 misses cluster on names and numbers — the library trio, the IEEE 1003.1c tag, the exact five states; these are the forgettables, and the next section schedules them. L2 misses cluster on the wait — students double when they should wait and wait when they should double; the arithmetic is two formulas, 2ⁿ plain and n + 1 guarded, and one reading rule: find the waits first. L3 misses are almost never knowledge misses; they are completeness misses — a browser plan with three threads instead of four, a share census missing the signals. The cure for all three is the same: the drill.' },
  { kind: 'para', text: 'One run of the ladder is a diagnosis; a week of the drill is the cure. A diagnosis without a schedule is just a mood, so the unit closes with the schedule.' },
  { kind: 'heading', text: 'The Drill Plan and the Doorstep' },
  { kind: 'para', text: 'Spaced repetition is not a hack; it is an admission that memory keeps structure and loses names. The unit’s censuses split cleanly along that line. Keepers are the load-bearing structures — the state diagram, the own/share census, the fork arithmetic, the ring walk — they hold other knowledge up, so a few visits keep them, and every later chapter leans on them. Forgettables are the arbitrary attachments — the library names, the model census, the IEEE number, the N-totals — nothing downstream breaks if they wobble, but exams ask them anyway, so they need a schedule more than they need understanding. The week below gives the keepers the early days and the forgettables the scheduled middle, and it ends with the only honest test of a review: doing the ladder again, cold.' },
  { kind: 'callout', tone: 'definition', title: 'Keepers and forgettables', text: 'A keeper is a census whose loss breaks downstream reasoning — the five states and six transitions, the own/share split, the 2ⁿ and n + 1 arithmetic, the ring’s 0→1→2→3→0 walk. A forgettable is a census whose loss costs only itself — the three library names, the IEEE 1003.1c tag, the model trio’s mapping details, the summation totals. Keepers are drilled for structure; forgettables are drilled on a schedule. A week that treats them identically wastes half its time.' },
  { kind: 'list', marker: 'disc', items: [
    'the three library names — Pthreads, the Windows API, the Java API — and the IEEE 1003.1c tag',
    'the three models, and which one Linux and Windows chose (one-to-one)',
    'the summation totals: 15, 36, 55 and 5,050 for N = 5, 8, 10 and 100',
    'the threading-issues roster: fork()/exec() semantics, signal delivery, cancellation, thread-local storage, scheduler activations',
  ] },
  { kind: 'list', marker: 'disc', items: [
    'the state census — five states, six named transitions, the single-core law',
    'the own/share census and the four benefits',
    'the fork arithmetic — 2ⁿ plain, n + 1 guarded, the waits found first',
    'the ring walk — in = (in + 1) mod 4, the counter running 0…4',
  ] },
  { kind: 'table', caption: 'The one-week drill plan — seven days against the unit’s censuses, front-loaded on the keepers, honest on day 6.', head: ['Day', 'The drill', 'The census it checks', 'Done when'], rows: [
    ['Day 1 · Mon', 'draw the state diagram from a blank page', 'five states, six transitions, the single-core law', 'every edge named, no peeking'],
    ['Day 2 · Tue', 'fork arithmetic, both formulas aloud', '2ⁿ plain · n + 1 guarded · 3 forks → 8 · 4 → 16 (15 children)', 'both censuses written cold'],
    ['Day 3 · Wed', 'the library census, from memory', 'Pthreads · Windows · Java · IEEE 1003.1c · the host mapping', 'all three named with their kinds'],
    ['Day 4 · Thu', 'the own/share census, both columns', 'owns stack, registers, PC, SP · shares code, data, heap, files, signals', 'all four benefits named too'],
    ['Day 5 · Fri', 'the models and the ring', 'many-to-one · one-to-one · many-to-many · 0→1→2→3→0 · count 0…4', 'empty-vs-full explained aloud'],
    ['Day 6 · Sat', 'the self-test, again, closed book', 'all ten questions, graded against the panel', '10 of 10, or the misses re-queued'],
    ['Day 7 · Sun', 'the doorstep, spoken', 'what ch.3 owns, what ch.4 owns, the GATE register', 'the handoff said in your own words'],
  ] },
  { kind: 'para', text: 'The week is front-loaded on purpose. Days 1 and 2 re-lay the keepers while the unit is freshest; days 3, 4 and 5 hit the forgettables at spaced intervals, which is the entire mechanism the schedule exploits — a name revisited on day 3 and again on day 5 survives the month, while a name reread five times in one evening does not. Day 6 is the honest gate: the ladder again, cold, graded by the panel’s rules — 10 of 10 closes the unit, and anything less re-queues the missed day rather than the whole week, because a review plan that cannot localize a miss is just a reread with a calendar. Day 7 is not revision at all; it is the handoff.' },
  { kind: 'para', text: 'The doorstep has two doors, and the unit stands on its toes to knock on both. Door one is chapter 3, CPU scheduling: the ready queue this unit lined up is about to be disciplined. We named the queues in passing in seat 2.1 — the ready queue, the device queues, the job pool — and chapter 3 owns which ready process runs next, for how long, and why; nothing in this unit schedules anything, and the refusal was deliberate. What this unit gave chapter 3 is the currency it will discipline: processes, in states, holding PCBs whose CPU-scheduling fields — priority, queue pointers — are waiting to matter.' },
  { kind: 'para', text: 'Door two is chapter 4, synchronization, and it is the door this unit was built to open. Every sharing mechanism above — the own/share census, the one address space many threads share, the bounded buffer with its 4-slot ring and its 0…4 counter — ends at the same place: shared ground needs a guard, and the guard’s name is the rendezvous, named in this unit three times and solved in none of them. Chapter 4 will build the guard the buffer already owns the floor plan for, and when it does, you will find you know that floor plan by heart; that was the point of the whole unit.' },
  { kind: 'para', text: 'And the register: this unit is where the GATE CSE S8 and UGC NET U5 numericals live. Fork counting — plain 2ⁿ versus the wait-collapse n + 1, with the exec fold never changing a census — state-transition walks through traces with waits in them, and the own/share census asked as “what does a thread share?” are the repeat marks, and every one of them is a two-minute question when the census is cold and a five-minute loss when it is not. The self-test above, the quiz below and the exercises that close the lesson are the register’s rehearsal; drill until the two-minute pace feels slow.' },
  { kind: 'callout', tone: 'exam', title: 'The register, precisely', text: 'Three numerical shapes to own before exam morning. First, the fork fragment: count the waits first, then apply 2ⁿ or n + 1, and remember that exec() changes code, never census. Second, the state trace: every edge must be one of the six named transitions, and I/O or event wait is the only road from running into waiting. Third, the own/share table: four owns, five shares, and the four benefits one sentence each. Ten minutes of drilling per shape is the difference between a mark and a memory.' },
  { kind: 'para', text: 'So the unit closes. You can now say what a process is and recite its eight fields; you can predict what a fork-laden fragment creates and what a wait collapses; you can split a thread’s holdings from its process’s commons; you can name the libraries, the models and the two ways processes talk; and you can say, in one sentence, why chapter 4 exists. That is the unit in a paragraph, and it is yours. The quiz and the exercises below are the last gate — take them cold, grade yourself honestly, and then step through the door the next chapter is already holding open.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A parent process calls fork() three times, with no wait() anywhere. Once all three calls have run, how many processes exist in all, and how many of them are children?', options: [
      '4 processes in all, 3 of them children',
      '6 processes in all, 3 of them children',
      '9 processes in all, 8 of them children',
      '16 processes in all, 15 of them children',
      '8 processes in all, 7 of them children',
    ], answer: 4, explain: 'Each plain fork doubles the living census, so three forks give 2³ = 8 processes in all, and all but the original parent are children: 2³ − 1 = 7. Option A is the wait-collapse census, n + 1 = 4, which holds only when a wait() stands between every two forks — none does here. Option B counts the three fork calls as three children and never doubles. Option C squares instead of doubling (3² = 9, so 8 children). Option D is the four-fork census — 2⁴ = 16 with 15 children — one fork too many.' },
    { q: 'A process sits in the waiting state. Which named transition, and only that one, moves it to ready?', options: [
      'Scheduler dispatch',
      'Interrupt',
      'I/O or event completion',
      'Exit',
      'Admitted',
    ], answer: 2, explain: 'Waiting → ready is carried by I/O or event completion — whatever the process was waiting on has happened. Scheduler dispatch (A) is the ready → running edge, which comes later. Interrupt (B) is running → ready, a preemption from a state this process has already left. Exit (D) is running → terminated. Admitted (E) is new → ready, the very first edge a process ever takes. Only completion lifts a waiting process.' },
    { q: 'Which of these does a thread own outright rather than share with its sibling threads in the same process?', options: [
      'The heap',
      'Its stack, registers, program counter and stack pointer',
      'The code section',
      'The open files',
      'The data section of globals declared outside any function',
    ], answer: 1, explain: 'The own census: a thread owns its stack, its registers, its program counter and its stack pointer — the execution-shaped parts. The heap (A), the code section (C), the open files (D) and the globals of the data section (E) all sit on the share side of the census, shared by every thread of the process — which is exactly why the shared-data race is possible at all.' },
    { q: 'POSIX Pthreads is best described as:', options: [
      'A specification (IEEE 1003.1c) that implementations conform to, not an implementation itself',
      'A kernel-level API exposed by the Windows operating system',
      'A Java class library that the JVM implements directly on the hardware',
      'A compiler-directive scheme such as #pragma omp',
      'A many-to-many mapping of user threads onto kernel threads',
    ], answer: 0, explain: 'Pthreads is the IEEE 1003.1c specification — a standard that implementations conform to, not an implementation. B describes the Windows API, the kernel-level library. C muddles the Java API, which is implemented on the host’s library — the Windows API under the JVM on Windows, Pthreads on UNIX, Linux and macOS — never directly on the hardware. D describes OpenMP, one of the implicit-threading schemes. E describes the many-to-many model from the model census, which is a mapping, not a library.' },
    { q: 'A producer walks a 4-slot ring using in = (in + 1) mod 4, starting at slot 0, with a consumer draining so the producer never stalls. The first five slots it fills, in order, are:', options: [
      '0, 1, 2, 3, 4',
      '1, 2, 3, 0, 1',
      '0, 1, 2, 3, 0',
      '0, 2, 4, 1, 3',
      '0, 1, 2, 3 — the walk then halts, because a 4-slot ring admits only four fills',
    ], answer: 2, explain: 'From slot 3 the next index is (3 + 1) mod 4 = 0, so the fifth fill lands back on slot 0: the walk is 0, 1, 2, 3, 0, and around again. A imagines a fifth slot — indices run 0…3 only. B starts one slot late; the producer starts at slot 0. D scrambles the order. E is the trap: the ring refills — with a consumer draining, the producer wraps, and it is the counter version (a count running 0…4) that distinguishes empty from full, the rendezvous chapter 4 will guard.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Recite the state census and the transition census, then state the single-core law in one sentence.', solution: [
        'Take the states first: new, ready, running, waiting, terminated — five, with no sixth hiding anywhere.',
        'So the transitions: admitted (new → ready), scheduler dispatch (ready → running), interrupt (running → ready), exit (running → terminated), I/O or event wait (running → waiting), I/O or event completion (waiting → ready) — six named edges.',
        'Now the law: only one process can be running on any processor core at any instant, while many processes may be ready and waiting.',
        'Check: five states, six transitions — the census the state diagram of seat 2.1 banked.',
        'Hence any trace you are ever handed walks these six edges only; a seventh edge is a fabrication.',
      ], answer: '5 states · 6 transitions · one running process per core at any instant.' },
      { q: 'State the fork() return-code census, then say what execlp("/bin/ls", "ls", NULL) does to the child, and when exec() returns.', solution: [
        'Take the census: 0 in the child, the child’s pid — a positive integer — in the parent, −1 on error; the only difference between the two processes is this return code.',
        'So the child begins with a copy of the parent’s address space, and both continue execution at the instruction after fork().',
        'Now the fold: execlp("/bin/ls", "ls", NULL) overlays the child’s address space with the /bin/ls program — the copy is replaced.',
        'Check: exec() does not return control unless an error occurs; a successful exec never comes back.',
        'Hence the fork-then-exec pair is copy-then-replace — the pattern the trades ledger prices.',
      ], answer: '0 · child pid · −1; the child overlays its address space with /bin/ls; exec() returns only on error.' },
      { q: 'Write the own/share census in full, then the four benefits with one clause each.', solution: [
        'Take what a thread owns: its stack, its registers, its program counter, its stack pointer.',
        'So what sibling threads share: the code section, the data section (the globals declared outside any function), the heap, the open files and the signals.',
        'Now the four benefits: responsiveness — the UI thread keeps answering; resource sharing — one address space; economy — creation cheaper than a process; scalability — parallelism on multicore.',
        'Check: four owns, five shares, four benefits — the census of seat 2.3 complete.',
        'Hence a thread context switch does not change the address space — no page-table swap — cheaper than a process switch, which pays the address-space change too.',
      ], answer: 'owns: stack, registers, program counter, stack pointer; shares: code, data, heap, open files, signals; benefits: responsiveness, resource sharing, economy, scalability.' },
      { q: 'Name the three main thread libraries; for each, say what kind of thing it is; give the IEEE number for Pthreads and the host mapping for the Java API.', solution: [
        'Take the census: POSIX Pthreads, the Windows API, the Java API — three.',
        'So their kinds: Pthreads is a specification, not an implementation (IEEE 1003.1c); the Windows API is kernel-level; the Java API is implemented on the host’s library — the Windows API under the JVM on Windows, Pthreads on UNIX, Linux and macOS.',
        'Now check the number: IEEE 1003.1c — the forgettable that day 3 of the drill re-queues.',
        'Check: three libraries — one specification, one kernel-level API, one host-implemented API.',
        'Hence the summation flagship: all three herd threads onto the same task, and the totals are identical — summing 1..N gives 15 for N = 5, 36 for N = 8, 55 for N = 10, and 5,050 for N = 100.',
      ], answer: 'Pthreads (IEEE 1003.1c, a specification), the Windows API (kernel-level), the Java API (on the host’s library).' },
    ] },
    { level: 'L2', questions: [
      { q: 'A parent runs three fork() calls with a wait() between every two of them. What is the process census, and why does it hold? Contrast it with three plain forks.', solution: [
        'Take the guarded chain: fork(), wait(), fork(), wait(), fork() — a wait() between every two forks.',
        'So after the first fork the parent calls wait(NULL) and moves off the ready queue until the child terminates — it cannot reach the second fork while the first child lives.',
        'Now the census at the second fork: the first child is gone, so exactly one process — the parent — forks again; the living census at each fork is the parent plus at most one child.',
        'Check: 3 forks, each issued by the waiting parent, give 3 children plus the parent = 4 = n + 1.',
        'Hence the wait-collapse: with a wait() between every two forks, n forks give n + 1 processes; without the waits, 3 plain forks give 2³ = 8 processes in all.',
      ], answer: 'n + 1 = 4 processes (the parent plus 3 children); plain forks would give 2³ = 8.' },
      { q: 'Four plain forks, no waits: how many processes in all, and how many children? Then the same four forks with a wait() between every two: what census?', solution: [
        'Take n = 4 plain forks: every living process that reaches a fork becomes two, so the census doubles at each call.',
        'So after four doublings the total is 2⁴ = 16 processes in all.',
        'Now subtract the one parent: 16 − 1 = 15 children.',
        'Check against the pins: 4 forks → 16 processes, 15 of them children — exactly the banked pair.',
        'Hence with a wait() between every two forks the census collapses to n + 1 = 5 — the parent plus 4 children, the chain never doubling.',
      ], answer: '2⁴ = 16 in all, 15 children; with the waits, n + 1 = 5.' },
      { q: 'Walk the trace. A shell is running. It forks; the parent calls wait(NULL); the child execlps /bin/ls, which reads the directory (an I/O), lists it, and signals exit(). Name every transition each process takes, with its census name.', solution: [
        'Take the child first: created new → admitted (new → ready) → scheduler dispatch (ready → running) → it calls execlp, which overlays the address space but creates no new process — the exec is not a transition; the child simply keeps running new code.',
        'So the directory read: running → waiting (I/O or event wait) — the disk must answer.',
        'Now the answer arrives: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running) — the listing finishes and the child signals exit(): running → terminated (exit).',
        'Check the parent: it was running, called wait(NULL), and moved off the ready queue — running → waiting (I/O or event wait) until the child terminates.',
        'Hence when the child’s exit() completes the parent’s wait: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running), and the parent resumes from the wait call. Every edge in the walk is one of the six named transitions; the trace visits waiting twice — once per process — and never leaves the census.',
      ], answer: 'child: admitted, dispatch, I/O wait, completion, dispatch, exit · parent: event wait, completion, dispatch — the parent resumes from the wait call.' },
      { q: 'A producer starts at slot 0 of a 4-slot ring with in = (in + 1) mod 4. List the first five slots it fills. Then explain how the counter version distinguishes empty from full.', solution: [
        'Take the walk: slot 0 first; in becomes (0 + 1) mod 4 = 1.',
        'So the fills run 0, then 1, then 2, then 3 — four slots, one pass.',
        'Now the fifth fill: in = (3 + 1) mod 4 = 0 — the producer is back at slot 0 and the walk continues around.',
        'Check: 0 → 1 → 2 → 3 → 0, and around again — the ring the bounded buffer of seat 2.4 banked.',
        'Hence the counter version: a count that runs 0…4 — count 0 is empty, count 4 is full; the bare index cannot tell, because slot 0 is both the first fill and the first refill.',
      ], answer: '0, 1, 2, 3, 0; the counter runs 0…4, so 0 is empty and 4 is full.' },
      { q: 'Two threads of one process run on a single core; the same two run on a two-core machine. Name each case with the census, and say why a thread context switch costs less than a process switch.', solution: [
        'Take the single core: one core interleaves the two threads — the appearance of simultaneous execution is concurrency.',
        'So the two cores: actual simultaneous execution — parallelism; a multicore machine runs truly in parallel, a single core only interleaves.',
        'Now the switch: a thread context switch does not change the address space — no page-table swap is paid.',
        'Check: the two threads share one address space — code, data, heap, open files, signals — so switching between them switches only the owned parts: stack, registers, program counter, stack pointer.',
        'Hence a process switch pays the address-space change too, which is why the economy benefit names thread creation and switching as the cheaper side of the ledger.',
      ], answer: 'single core = concurrency (interleaving); two cores = parallelism (simultaneity); a thread switch skips the address-space change.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Plan a browser’s threads: name four threads, say what each is for, and state exactly what each owns and what all four share. Then say what changes on a single-core machine.', solution: [
        'Take four threads: the UI thread (keeps answering input), the rendering thread (paints pages), the network thread (fetches), and the disk thread (reads the cache from storage).',
        'So what each owns outright: its stack, its registers, its program counter, its stack pointer — the own census, four times over.',
        'Now what all four share: the code section, the data section (the globals declared outside any function), the heap — where the page state and the cache live — the open files, and the signals — the share census, once for the process.',
        'Check the benefits: responsiveness — the UI thread keeps answering while a fetch is in flight; resource sharing — one address space; economy — creation cheaper than a process; scalability — on multicore the four run truly in parallel.',
        'Hence on a single core the same four threads only interleave — concurrency, the appearance of simultaneity — and the page still paints, a little later.',
      ], answer: 'four threads (UI, rendering, network, disk), each owning stack, registers, program counter, stack pointer, all sharing code, data, heap, open files, signals; single core = interleaving.' },
      { q: 'A program runs fork(); fork(); fork(); and then exactly one of the children calls execlp("/bin/ls", "ls", NULL). (a) How many processes exist right after the third fork? (b) After the exec, how many run the parent’s code and how many run /bin/ls? (c) What changes if a wait() is inserted between every two forks?', solution: [
        'Take (a): three plain forks double the census at each call — 2³ = 8 processes in all, the parent plus 2³ − 1 = 7 children, each with its own copy of any data.',
        'So (b): the exec overlays one child’s address space with /bin/ls — it creates nothing and returns nothing, because exec() does not return control unless an error occurs.',
        'Now count after the fold: 7 processes still run the parent’s code, and 1 runs /bin/ls — the total stays 8; the exec changed code, never census.',
        'Check (c): with a wait() between every two forks the parent waits, the chain never doubles — the census collapses to n + 1 = 4.',
        'Hence the register’s favourite trick: read the waits first, count the doublings second — 2ⁿ plain, n + 1 guarded, and the exec never changes a census.',
      ], answer: '(a) 8; (b) 7 run the parent’s code, 1 runs /bin/ls; (c) n + 1 = 4.' },
      { q: 'Choose the IPC for two tasks: (i) a strict request/reply exchange between two processes that do not trust each other; (ii) a high-throughput video pipeline between two cooperating threads of one process. Pick shared memory or message passing for each, name the trade you accept, and state the pipe rule.', solution: [
        'Take (i): distrust wants walls — message passing, where the kernel brokers every send; its mailboxes may be direct or indirect, its calls blocking or non-blocking, its buffering zero, finite or infinite.',
        'So the accepted trade: safety walls versus the copies — every message crosses a boundary, and the kernel copies it across.',
        'Now (ii): throughput wants no copies on the data path — shared memory: the bounded buffer, one region both threads map, the 4-slot ring walked by in = (in + 1) mod 4.',
        'Check the trade: speed versus unsynchronised danger — two writers on one datum is the shared-data race, and the rendezvous that guards it belongs to ch.4, named here, not solved.',
        'Hence the pipe rule for the in-between case: pipes are unidirectional — half-duplex — so bidirectional flow costs two pipes.',
      ], answer: '(i) message passing — walls over copies; (ii) shared memory — speed over the unsynchronised danger; pipes are half-duplex, two for both ways.' },
      { q: 'A process is preempted mid-run and resumed later. Walk the eight PCB fields and say which ones make the restart exact, and which ones merely re-queue, record or identify it. What is the PCB’s one-sentence job?', solution: [
        'Take the preemption: the process leaves running via interrupt (running → ready) — nothing has died, so everything it is must be parked somewhere.',
        'So the restart-exact fields: the program counter and the CPU registers reload the exact execution point; the memory-management information (base and limit, page tables) restores the address space; the process state field itself says ready.',
        'Now the re-queue, record and identify fields: CPU-scheduling information (priority, queue pointers) puts it back in line; accounting information (CPU and real time used) accrues; I/O status (devices, list of open files) keeps its holdings; the process number (pid) says who it is.',
        'Check: eight fields — state, pid, program counter, CPU registers, CPU-scheduling information, memory-management information, accounting information, I/O status; in Linux this is the C structure task_struct.',
        'Hence the one-sentence job: the PCB is the repository for all the data needed to start, or restart, a process.',
      ], answer: 'program counter + CPU registers + memory-management information make the restart exact; the other five re-queue, record or identify; the PCB is the repository for all the data needed to start, or restart, a process.' },
      { q: 'A friend scores 6 of 10 on the self-test: every L1 recall question lands, but the library names, the IEEE number, the three models and the ring’s counter version all miss. Draft their one-week drill against the unit’s censuses, day by day, with a pass mark per day.', solution: [
        'Take the misses: all of them are forgettables — names and numbers with no load-bearing structure (the library census, the IEEE 1003.1c tag, the model census, the counter running 0…4).',
        'So the split: keepers — the state census, the fork arithmetic, the own/share census — need few visits because they carry the rest; forgettables need scheduled visits because they are arbitrary.',
        'Now the week: keepers on days 1 and 2 (the five states and six transitions; the 2ⁿ and n + 1 arithmetic), forgettables on days 3, 4 and 5 (the three libraries and IEEE 1003.1c; the own/share census holding its four benefits; the three models and the 4-slot ring with its counter 0…4), the self-test re-run on day 6, the doorstep on day 7 — the calendar in the figure below.',
        'Check each day against a census: a drill without a census to check is rereading, not drilling.',
        'Hence day 6’s re-run is the honest gate: 10 of 10 with every census complete closes the unit; anything less re-queues the missed day, never the whole week.',
      ], answer: 'keepers on days 1–2, forgettables on days 3–5, the re-run on day 6, the doorstep on day 7 — pass mark: every census complete, 10 of 10 by day 6.', figures: [
        { caption: 'The one-week drill calendar: day 1 the state census, day 2 fork arithmetic, day 3 the library census and IEEE 1003.1c, day 4 the own/share census, day 5 the models and the 4-slot ring, day 6 the self-test re-run, day 7 the doorstep — keepers early, forgettables scheduled, the honest gate on day 6.', svg: os2RWeekPlanSvg() },
      ] },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'os-the-process-concept',
  number: '2.1',
  title: 'The Process Concept and Its State Diagram',
  concepts: ['the program versus the process: the passive file and the active entity', 'the five-state census: new, ready, running, waiting, terminated', 'the six named transitions of the state diagram', 'the single-core law: one running process per core at any instant', 'the eight-field PCB census: the repository for restart', 'the Linux ground: task_struct, pid, systemd at the root', 'the queue preview: ready queue, device queues, the scheduler pair named'],
  objectives: ['state the passive-active pair and use it honestly', 'draw the state diagram and name what fires each transition', 'walk a trace through the diagram event by event', 'recite the PCB census field by field', 'explain the context switch the PCB enables and its cost honesty', 'name the Linux structures and the /proc window'],
  prerequisites: ['os-system-calls-kernel-versus-user', 'os-a-linux-boots-the-live-tour', 'os-the-structures-census'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'os-fork-exec-creation',
  number: '2.2',
  title: 'Fork and Exec: Creation the Unix Way',
  concepts: ['the fork census: the address-space copy, both continue, 0/child-pid/-1', 'the exec census: the overlay that does not return', 'the inheritance census: privileges, scheduling attributes, open files', 'the wait/exit pairing and the zombie honesty', 'CreateProcess contrasted: load first, no inheritance', 'the fork-count arithmetic: 2^n processes, 2^n - 1 children, the wait-collapse to n+1', 'the process tree with systemd at the root'],
  objectives: ['walk the /bin/ls fold syscall by syscall', 'state the fork return-code census and its uses', 'count processes in plain-fork and waited-fork programs', 'explain why exec does not return', 'contrast the Unix two-step with the Windows single step', 'draw the fork tree and count it by edges'],
  prerequisites: ['os-the-process-concept', 'os-system-calls-kernel-versus-user', 'os-a-linux-boots-the-live-tour'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'os-threads-sharing',
  number: '2.3',
  title: 'Threads: Sharing the Address Space',
  concepts: ['the own/share census: owned stack, registers, PC; shared code, data, heap, files', 'the four benefits: responsiveness, resource sharing, economy, scalability', 'concurrency versus parallelism: the appearance and the actuality', 'the single-core interleaving honesty', 'the switch-cost honesty: no address-space change for a thread switch', 'the heavyweight/lightweight pair: process and thread'],
  objectives: ['recite the own/share census and audit any thread layout with it', 'price the four benefits on real examples', 'distinguish concurrent from parallel execution honestly', 'explain why the UI stays responsive when a worker blocks', 'compare thread-switch and process-switch costs', 'name the race problem without solving it'],
  prerequisites: ['os-fork-exec-creation', 'os-the-process-concept', 'os-the-structures-census'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'os-thread-libraries-ipc',
  number: '2.4',
  title: 'Thread Libraries, Implicit Threading and IPC',
  concepts: ['the library census: Pthreads IEEE 1003.1c, the Windows API, Java on the host library', 'the summation flagship: 15, 36, 55 and 5,050 across the libraries', 'the strategy census: asynchronous versus synchronous threading', 'the model census: many-to-one, one-to-one, many-to-many', 'the implicit census: thread pools, OpenMP, Grand Central Dispatch', 'the IPC census: shared memory, message passing, pipes half-duplex', 'the 4-slot ring walk 0-1-2-3-0'],
  objectives: ['name the three libraries and their host relationships', 'walk the summation split across two threads', 'audit the three models for the blocking question', 'explain what implicit threading buys and where', 'walk the bounded-buffer ring producer-step by producer-step', 'state the pipe census including the two-pipe duplex'],
  prerequisites: ['os-threads-sharing', 'os-fork-exec-creation', 'os-system-calls-kernel-versus-user'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

// ---------------------------------------------------------------------------
// Lesson 2.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson2R: Lesson = {
  id: 'os-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the syscall doorway to fork to the tree to the thread to the libraries to the guarded buffer', 'the three bloodlines: abstraction, economics, danger', 'the honest trades recap: fork versus thread, one-to-one versus many-to-many, speed versus walls', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition week plan', 'the doorstep: ch.3 scheduling and ch.4 synchronization'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'trace the three bloodlines through the unit', 'take the ten-question self-test cold and grade honestly', 'schedule the week’s drills against the censuses'],
  prerequisites: ['os-the-process-concept', 'os-fork-exec-creation', 'os-threads-sharing', 'os-thread-libraries-ipc'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'processes-and-threads',
  title: 'Processes and Threads',
  summary:
    'The program in motion: the process concept and its PCB, states and transitions (the diagram priced on real traces), the fork/exec discipline of creation, threads as address-space sharing (their own stacks and registers — multicore programming priced, the multithreading models with thread libraries and implicit threading named, interprocess communication’s census — pipes, shared memory, signals; Java’s concurrency craft cross-referenced), and the practical census — TLPI’s processes and Linux’s /proc window.',
  status: 'complete',
  lessons: [
    lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson2R,
  ],
  plannedLessons: [],
}
