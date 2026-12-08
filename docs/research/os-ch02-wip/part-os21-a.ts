import type { Block } from '../../../src/data/library/types'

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
