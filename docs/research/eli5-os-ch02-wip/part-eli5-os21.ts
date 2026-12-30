import type { Block, Lesson } from '../../src/data/library/types'
export const blocks21a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 1 called the operating system a manager, and promised that the manager’s job was to turn one machine into many useful machines at once. A manager, though, is only as good as its ledger — the list of things managed, with a column for what each one is doing right now. This chapter opens that ledger. The thing the operating system manages is the **process** — the program in motion. Every service we met in chapter 1 — files, memory, devices, protection — is delivered to some process. Every service is counted per process, too. By the end of this lesson you will know a process’s states. You will know its state diagram. You will know the record the kernel keeps about it — the kernel is the manager program at the heart of the machine. And you will know the queues it waits in. The rest of the chapter deepens those columns one at a time.',
  },
  {
    kind: 'para',
    text: 'The census begins with a pair of words that everyday speech mixes up. Operating systems never mix them up: **program** and **process**. A program is a *passive* entity — a file containing a list of instructions stored on disk. That is why we call it an executable file. It can lie on the disk for years, doing nothing, being nothing but bytes. A process is an *active* entity: a program counter specifying the next instruction to execute, plus a set of associated resources — live registers, memory sections, open files, devices it holds. The program is the recipe on the shelf. The process is the cooking. One is quiet; one is busy. Say that pair once, slowly, because the whole book will use it. And it earns its keep right away. The mapping between the two is many-to-many. One program can back many processes at once — many cooks can follow one recipe. And (as section 2.2 will show) one process can trade its program for another mid-flight.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Process — the working definition',
    text: 'A process is a program in execution. The status of the current activity of a process is represented by the value of the program counter and the contents of the processor’s registers. In five-year-old words: a process is a recipe being cooked right now — the program counter says which step comes next, and the registers hold what is in your hands at this minute. Keep that sentence. Every structure in this chapter exists to protect it or to use it.',
  },
  {
    kind: 'para',
    text: 'A program becomes a process when its executable file is loaded into memory. You do it when you double-click the icon. You do it when you type the program’s name at the command line. From that moment the quiet file has a program counter and resources, and the system’s interesting trouble begins. Which instructions run? On which core? With which memory? In which order, next to every other process in the machine? One program can back many processes at once. Several users may run their own copies of the mail program. A single user may open many copies of the web browser. Each copy is a separate process. Their text sections — the executable code — are equivalent, but their data, heap, and stack sections vary, because each process has its own program counter, its own registers, and its own biography of execution. The file is shared. The motion is not.',
  },
  {
    kind: 'para',
    text: 'What exactly are “the resources it holds”? A process’s memory is typically laid out in sections, like trays in a lunch box. There is a **text section** holding the executable code. There is a **data section** holding global variables. There is a **heap** that grows when the program allocates memory at run time. And there is a **stack** that breathes with function calls — each call pushes an activation record of parameters, return address, and local variables, and each return pops it. Text and data are fixed in size once loaded. Heap and stack are not, and the operating system must keep them from colliding as they grow toward one another. The shelf’s computer-fundamentals volume introduced this layer as system software, and COA — the machine beneath — explains why registers and stacks behave as they do. Here we need only the census. The state of the current activity of a process is represented by the value of its program counter and the contents of its registers — which is exactly why those two items get their own fields in the repository of section 4.',
  },
  {
    kind: 'para',
    text: 'A process can even act as a little world for other code. Run a Java program and you type something like java Program. That command starts the Java virtual machine as an ordinary process. The JVM then interprets the loaded Java code, taking actions — via native machine instructions — on that code’s behalf. The idea is the same as simulation, except the guest is written in the Java language rather than for a different instruction set. The concurrency craft that programmers build above this line belongs to the Java Programming volume of this shelf. For us the example proves something humbler and more important. A process is a container in motion. And anything in motion has states. Time for the census.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The word that would not leave: job',
    text: 'Early computers were batch systems that executed jobs, and much of operating-system theory was coined while job processing was the machine’s whole business. The contemporary word is process, and this book prefers it. But job survives inside accepted compounds such as job scheduling and the job pool, which the queue preview later in this lesson names honestly. So when you meet job in the literature, read process. The activity changed its name, not its nature.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'program',
        def: 'A passive entity — a file containing a list of instructions stored on disk; an executable file. The recipe on the shelf.',
      },
      {
        term: 'process',
        def: 'An active entity — a program counter specifying the next instruction to execute, plus the set of associated resources (registers, memory sections, open files, devices). The cooking of that recipe.',
      },
      {
        term: 'executable file',
        def: 'The on-disk form of a program — a recipe ready to be cooked; loading it into memory is what turns a program into a process.',
      },
    ],
  },
  { kind: 'heading', text: 'The State Census: Five States, Six Transitions' },
  {
    kind: 'para',
    text: 'A process is always doing something. As a process executes, it changes state, and the state of a process is defined in part by the process’s current activity. Different operating systems print different labels for these states. But every general-purpose system keeps the same five of them. Here is the census, each state defined in one honest sentence:',
  },
  {
    kind: 'list',
    items: [
      '**new** — the process is being created. Like a new toy still in its box, just being set up.',
      '**running** — instructions are being executed. The toy is out of the box, and someone is playing with it right now.',
      '**waiting** — the process is waiting for some event to occur, such as an I/O completion or the reception of a signal. Like a child sitting by the window, waiting for the mail truck.',
      '**ready** — the process is waiting to be assigned to a processor. Like children lined up for the one good swing — ready to play, waiting for a turn.',
      '**terminated** — the process has finished execution. The game is over, and the toys are put away.',
    ],
  },
  {
    kind: 'para',
    text: 'The names are arbitrary labels and they vary across operating systems, and certain systems slice the states more finely — but the states themselves are found on all systems. What does not vary is the law that governs the most desirable of them: **only one process can be running on any processor core at any instant**, while many processes may be ready and waiting. Think of one swing in the playground. One child swings at a time, and a line of children waits. On a single-core machine that means exactly one running process at a time; on a machine with several cores it means one running process per core — and whenever there are more processes than cores, the excess must wait their turn. That single sentence is the whole reason a state diagram exists. If every process could run at once, states would be a curiosity; because they cannot, states are the economy.',
  },
  {
    kind: 'figure',
    caption: 'The five-state process diagram. The five states are circles — new, ready, running (highlighted with an accent ring), waiting, terminated — joined by the six named transitions: admitted, scheduler dispatch, interrupt (the arc above), exit, I/O or event wait, and I/O or event completion. The note panel states the single-core law: only one process runs on any processor core at an instant, while many may be ready and waiting. Every legal move a process can make is drawn here.',
    svg: os21StateDiagramSvg(),
  },
  {
    kind: 'para',
    text: 'The diagram’s arrows carry names, and the names are the real content — a state diagram is a census of legal moves, like the only fair moves on a board game. Three transitions govern getting and losing the core. **new → ready**, named *admitted*: creation is finished, and the process joins the candidates for a core. **ready → running**, named *scheduler dispatch*: the scheduler grants the core. **running → ready**, named *interrupt*: the core is taken away — classically because the timer fired and the process’s slice expired, but any interrupt that forces the switch fires this same transition.',
  },
  {
    kind: 'para',
    text: 'Three more transitions govern asking and arriving. **running → terminated**, named *exit*: the process finishes execution and asks the system to delete it. **running → waiting**, named *I/O or event wait*: the process requests something slower than itself — a disk read, a signal — and cannot usefully spin while it waits. **waiting → ready**, named *I/O or event completion*: the awaited event arrives, and the process becomes runnable again. Every legal move a process ever makes is one of these six. Now notice what is absent. No arrow leaves terminated. None skips states (there is no ready → waiting). And none enters new from another state — only creation does. A diagram that looks like a subway map is really a rulebook.',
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
    text: 'State-transition questions are a repeat mark on the GATE CSE S8 line and a fixture of UGC NET U5, and they are all counting. Count with the census. Running has exactly one entrance (scheduler dispatch) and three exits (interrupt, exit, I/O or event wait). Ready has one exit (scheduler dispatch) and three entrances (admitted from new, interrupt from running, I/O or event completion from waiting). Terminated is a sink — no arrow leaves it. New is a birth — no arrow from another state enters it; only creation does. Six transitions, five states, every arrow named: learn the census and the questions audit themselves.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Ready is not waiting',
    text: 'The two states sound alike and behave oppositely. A ready process is waiting for exactly one thing — a processor core — and could run the instant the scheduler says yes. A waiting process is waiting for an event — an I/O completion or a signal — and could not run even if the scheduler handed it every core in the machine. Ready has a path straight to running; waiting must first be promoted to ready by an event completion. Examinations love this distinction, and so should you. Ask at every question: is this process waiting for a turn, or waiting for an event?',
  },
  { kind: 'heading', text: 'The Diagram at Work: Walking a Trace' },
  {
    kind: 'para',
    text: 'A diagram on a page is a price list; a trace is a receipt. Here is our own flagship trace, composed for this book and walked event by event. The process is a compiler pass that must read a source file from the disk. It is admitted. It is dispatched. It is preempted. It is dispatched again. It waits on a read. The read completes. It runs, and it exits. Eight events, eight named transitions — and the diagram prices each one as it fires.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the flagship trace, move by move',
    steps: [
      'Take the moment of creation. The process is in the new state, being built: memory reserved, identifiers assigned. Creation finishes, and the new → ready transition fires — named *admitted*. The process joins the candidates for the core.',
      'So, the scheduler picks it. The ready → running transition fires — named *scheduler dispatch* — and the process owns a processor core. Instructions are being executed: the census’s running.',
      'Now the timer interrupt strikes. The slice granted to our process has expired. The running → ready transition fires — named *interrupt* — and the core is handed over. The process lost nothing but its seat: it is ready, still loaded, still live.',
      'Take the scheduler’s next choice, some time later. It dispatches our process again. Ready → running fires a second time — *scheduler dispatch*, again — and execution resumes exactly where it left off, from a saved program counter.',
      'Now the process asks to read from the disk. The running → waiting transition fires — named *I/O or event wait*. The disk is dramatically slower than the core, and spinning would waste the machine.',
      'So the process sits in the waiting state while the disk works. Other processes use the core meanwhile. When the read finishes, waiting → ready fires — named *I/O or event completion* — and the process rejoins the candidates.',
      'Now the scheduler dispatches it a third time — ready → running, *scheduler dispatch*. The last of the reading work gets done.',
      'Hence the final instruction: the process invokes exit. The running → terminated transition fires — named *exit* — and the system removes it from all queues, deallocating its resources and its record.',
    ],
    answer:
      'Eight events, eight named transitions: admitted, scheduler dispatch, interrupt, scheduler dispatch, I/O or event wait, I/O or event completion, scheduler dispatch, exit. Along the way the process entered ready three times, running three times, and waiting once — and never once did it move except along one of the six.',
  },
  {
    kind: 'para',
    text: 'Read the receipt as a whole, and two honest observations fall out. First, the core changed hands at events 3, 5 and 8. While our process waited, other processes ran. That is the entire point of the arrangement — the single-core law is what forces it. Second, the process never restarted. Each dispatch resumed from a saved program counter, so the biography is continuous even though the running is not. What holds that continuity together is the subject of section 4 — the repository the kernel keeps for exactly this purpose. And notice the machinery underneath. The timer interrupt at event 3 is the same interrupt mechanism chapter 1 used to explain mode transitions. The core drops into kernel mode, the kernel records what was interrupted, and this lesson’s diagram is simply what the kernel sees from above.',
  },
  {
    kind: 'para',
    text: 'One trace can flatter a diagram by making waiting look like a milestone you pass once. It is not. Compose a second trace with the same discipline. A process is admitted, dispatched, and immediately asks to open a file — an I/O or event wait, because even opening requires the disk. The open completes — I/O or event completion — and the process is dispatched again. It runs a while, then reads from the disk — a second I/O or event wait, and a second visit to the waiting state. The read completes, the process is dispatched a third time, finishes, and exits. Nine events this time: waiting was entered twice, ready three times, running three times. The waiting state is not once-only. A process that does I/O shuttles between waiting and ready as often as its work demands. The exercises walk this second trace on a diagram of its own.',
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
  const accent = 'stroke="#7c3aed" stroke-width="2" marker-end="url(#os21tw)"'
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
    `<circle cx="${x}" cy="${y}" r="11" fill="#7c3aed"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="600" ${F}>${n}</text>`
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
    ? `<text x="400" y="306" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>1 admitted · 2 dispatch · 3 I/O wait (open) · 4 completion · 5 dispatch</text>
  <text x="400" y="326" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>6 I/O wait (read) · 7 completion · 8 dispatch · 9 exit</text>`
    : `<text x="400" y="312" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>1 admitted · 2 dispatch · 3 interrupt · 4 dispatch · 5 I/O wait · 6 completion · 7 dispatch · 8 exit</text>`
  const vb = twice ? '0 0 800 348' : '0 0 800 334'
  const aria = twice
    ? 'The twice-waiting trace on the five-state diagram: nine numbered events — admitted, dispatched, an I/O wait to open a file, completion, dispatched, a second I/O wait to read from the disk, completion, dispatched again, exit — with the waiting state visited twice at events 3 and 6.'
    : 'The flagship trace walked on the five-state diagram: eight numbered events — admitted, dispatched, preempted by the interrupt, dispatched again, an I/O wait on a read, completion, dispatched a third time, exit — with the accent path marking the walked transitions and the faint arrows the unwalked ones.'
  return `<svg viewBox="${vb}" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os21tw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="400" y="22" text-anchor="middle" font-size="12.5" fill="#059669" font-weight="600" ${F}>${title}</text>
  ${base}
  ${twice ? walkedB : walkedA}
  <circle cx="95" cy="102" r="38" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="95" y="107" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="600" ${halo} ${F}>new</text>
  <circle cx="300" cy="102" r="38" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="300" y="107" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="600" ${halo} ${F}>ready</text>
  <circle cx="545" cy="102" r="44" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="545" cy="102" r="38" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="545" y="107" text-anchor="middle" font-size="13" fill="#7c3aed" font-weight="600" ${halo} ${F}>running</text>
  <circle cx="420" cy="224" r="38" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="420" y="229" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="600" ${halo} ${F}>waiting</text>
  <circle cx="690" cy="232" r="38" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="690" y="237" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600" ${halo} ${F}>terminated</text>
  ${twice ? badgesB : badgesA}
  <line x1="60" y1="288" x2="740" y2="288" stroke="#94a3b8" stroke-width="1.2"/>
  ${legend}
</svg>`
}

function os21QueueViewSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const box = (x: number, y: number, name: string, state: string) => `
  <rect x="${x}" y="${y}" width="90" height="46" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="${x + 45}" y="${y + 19}" text-anchor="middle" font-size="13.5" fill="#1e293b" font-weight="600" ${F}>${name}</text>
  <text x="${x + 45}" y="${y + 36}" text-anchor="middle" font-size="12" fill="#64748b" ${F}>${state}</text>`
  return `<svg viewBox="0 0 780 352" role="img" aria-label="The queue view: a ready queue as a linked list of four PCBs — tail P7, P5, P3, head P2 — feeding a CPU core that runs P1 and therefore belongs to no queue; a disk device queue holding the two waiting PCBs P6 and P4; and a legend of the three queue events — dispatch, I/O or event wait, I/O or event completion." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os21qv" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="40" y="26" font-size="13" fill="#059669" font-weight="600" ${F}>THE QUEUE VIEW — PCBs linked into queues</text>
  <text x="70" y="56" font-size="12.5" fill="#334155" font-weight="600" ${F}>ready queue — a linked list of PCBs</text>
  ${box(70, 64, 'P7', 'ready')}
  ${box(190, 64, 'P5', 'ready')}
  ${box(310, 64, 'P3', 'ready')}
  ${box(430, 64, 'P2', 'ready')}
  <line x1="430" y1="87" x2="404" y2="87" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <line x1="310" y1="87" x2="284" y2="87" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <line x1="190" y1="87" x2="164" y2="87" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <text x="115" y="126" text-anchor="middle" font-size="12" fill="#d97706" ${F}>tail</text>
  <text x="475" y="126" text-anchor="middle" font-size="12" fill="#d97706" ${F}>head</text>
  <rect x="610" y="62" width="130" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
  <text x="675" y="82" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600" ${F}>CPU core</text>
  <text x="675" y="100" text-anchor="middle" font-size="12.5" fill="#7c3aed" font-weight="600" ${F}>running: P1</text>
  <line x1="520" y1="87" x2="606" y2="87" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os21qv)"/>
  <text x="565" y="76" text-anchor="middle" font-size="12" fill="#d97706" ${F}>dispatch</text>

  <text x="150" y="200" font-size="12.5" fill="#334155" font-weight="600" ${F}>device queue — the disk’s wait queue</text>
  ${box(190, 208, 'P6', 'waiting')}
  ${box(330, 208, 'P4', 'waiting')}
  <line x1="330" y1="231" x2="284" y2="231" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <text x="235" y="270" text-anchor="middle" font-size="12" fill="#d97706" ${F}>tail</text>
  <text x="375" y="270" text-anchor="middle" font-size="12" fill="#d97706" ${F}>head</text>
  <rect x="600" y="206" width="130" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="665" y="226" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600" ${F}>disk device</text>
  <text x="665" y="244" text-anchor="middle" font-size="12" fill="#64748b" ${F}>devices run slower</text>
  <line x1="420" y1="231" x2="596" y2="231" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os21qv)"/>
  <text x="508" y="222" text-anchor="middle" font-size="12" fill="#d97706" ${F}>serves</text>

  <rect x="40" y="288" width="700" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="390" y="306" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>on dispatch — the head PCB leaves the ready queue; the running process belongs to no queue</text>
  <text x="390" y="322" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>on an I/O or event wait — the PCB is linked into the tail of that device’s queue</text>
  <text x="390" y="338" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>on I/O or event completion — the PCB is re-linked into the tail of the ready queue</text>
</svg>`
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'The Repository: the Process Control Block' },
  {
    kind: 'para',
    text: 'Ask the kernel what a process is, and it does not answer with philosophy. It answers with a record. Each process is represented in the operating system by a **process control block** — PCB for short, also called a task control block. The PCB is “the repository for all the data needed to start, or restart, a process,” along with some accounting data. That second clause is doing honest work. Some of the record exists to run the process. Some of it exists to bill for it. When section 5 lands on Linux, you will meet this record as an actual C structure with a name. First, the general census — eight fields, in the order this book uses everywhere:',
  },
  {
    kind: 'list',
    items: [
      '**process state** — new, ready, running, waiting, terminated; the state census of this lesson lives as a field, not a diagram.',
      '**process number (pid)** — the unique integer that names this process; the handle everything else in the system points at it with.',
      '**program counter** — the address of the next instruction to execute for this process; the bookmark that says which step comes next.',
      '**CPU registers** — accumulators, index registers, stack pointers, general-purpose registers, and condition codes; the live values of the machine, the things in the cook’s hands right now.',
      '**CPU-scheduling information** — a process priority, pointers to scheduling queues, and any other scheduling parameters.',
      '**memory-management information** — such as the values of the base and limit registers, and the page tables (or segment tables), depending on the memory system.',
      '**accounting information** — the amount of CPU time and real time used, time limits, account numbers, job or process numbers; the bill so far.',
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
    text: 'Pause on the word *repository*. A process is not its program text — that sits in the file. Nor is it the core, which it only borrows. What persists across every state change, every preemption, every wait, is the PCB: the record that says who the process is and where it stands. While the process lives, the PCB is the process as far as the kernel’s data structures are concerned. When the process terminates, the PCB and the resources are deallocated together. “The repository for all the data needed to start, or restart, a process” is a precise sentence. Illustration 2 makes it concrete.',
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
    text: 'That restart is not poetry. It is a mechanism, and it has a name. Switching the CPU core to another process requires performing a state save of the current process and a state restore of a different one. This task is the **context switch**. When one occurs, the kernel saves the context of the old process into its PCB — the value of the CPU registers, the process state, the memory-management information — and loads the saved context of the new process scheduled to run. Chapter 1’s mode transitions return here. The interrupt that forces the switch drops the core into kernel mode, and it is inside the kernel that the save and the restore are done. The register file being copied belongs to the hardware — the machine COA describes, built from the gates DLD designed. But the copy’s destination and its purpose are pure operating system.',
  },
  {
    kind: 'para',
    text: 'Now the honesty about cost: context-switch time is pure overhead, because the system does no useful work while switching. Its speed varies from machine to machine — with the memory speed, the number of registers that must be copied, and the existence of special instructions. Some processors can load or store all registers with a single instruction. Some provide multiple register sets, so that a switch can be as cheap as changing a pointer to the current register set. A typical switch takes several microseconds. That sounds small until you multiply. A scheduler that switches often buys responsiveness at a measurable price, and how often to pay is a design decision — chapter 3’s, when scheduling’s discipline arrives. Chapter 6 will deepen the memory half of the bill, because preserving one process’s address space while preparing the next one’s is real work too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why an interrupted process is not a dead one',
    text: 'The PCB is what makes preemption survivable. When the timer interrupt rips the core away from a process, the program counter and the register set are saved into fields 3 and 4 of its PCB. When the scheduler brings the process back, the same values are restored, and execution continues exactly where it left off. Nothing was lost — it was only put away for a moment. Without that repository, an interrupted process could never be continued correctly afterward — preemption would be execution. This is the quiet miracle under every time-sharing system you have ever used.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The eight-field checklist',
    text: 'The GATE CSE S8 and UGC NET U5 lines ask the PCB as a membership question: which of the following is stored in a process control block? The census is your checklist — state, pid, program counter, registers, CPU-scheduling information, memory-management information, accounting information, I/O status information. Common impostors offered as distractors are items that live elsewhere: the bootstrap loader, a file’s on-disk metadata, the compiler’s symbol table. When in doubt, ask one small question: could the kernel restart this process with only this field’s help? If not, it is not PCB material.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'process control block (PCB)',
        def: 'The per-process repository the kernel keeps — all the data needed to start, or restart, a process, along with some accounting data; also called a task control block. The process’s pocket card.',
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
    text: 'Everything so far has been written in the general voice that operating-systems textbooks use. Linux lets us check that voice against a real machine. On Linux the process control block is a C structure named **task_struct**, defined in the kernel’s include/linux/sched.h. It holds exactly the census you now know — the state of the process, scheduling and memory-management information, the list of open files — plus the family bookkeeping: a pointer to the process’s parent, and lists of its children and its siblings. The family words are simple. A process’s parent is the process that created it. Its children are any processes it creates. Its siblings are children of the same parent. The abstract sentence “the PCB is a repository” is, on this machine, a struct in a header file — and a list of them.',
  },
  {
    kind: 'para',
    text: 'The kernel’s own view is worth one paragraph. Within the Linux kernel, all active processes are represented using a doubly linked list of task_struct, so operations that must visit every process are walks down one list. And the kernel maintains a pointer, named current, to the process executing on the system at this instant — so it always knows whose PCB to bill and whose state to change. When the kernel wants to change the state of the currently running process, a single line does it: current->state = new_state. That one assignment is this lesson’s entire state diagram, executed. A transition fires by writing a field in a task_struct.',
  },
  {
    kind: 'para',
    text: 'Processes are identified by a unique integer, the **pid**. And Linux’s process tree has a root: **systemd**, the system’s initial process, which always has a pid of 1 and is the first user process created when the system boots. Chapter 1’s boot tour ended exactly here. The kernel starts systemd, and everything user-visible grows from it. systemd creates the service processes, such as a login manager, and those in turn create the shells and editors users actually touch. The tree is real bookkeeping, not a metaphor — each task_struct carries its parent pointer, and a walk up the chain from any process reaches pid 1. How children get made — the fork() and exec() calls, and the arithmetic of process trees — is lesson 2.2’s story, and systemd is already planted at its root.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From System V init to systemd',
    text: 'Traditional UNIX systems rooted their process tree at init — System V init, assigned pid 1, the first process created at boot. Recent Linux distributions have replaced it with systemd, which serves the same role as the system’s initial process but is much more flexible, and can provide more services. The boot tour of chapter 1 ended at this exact spot, and this chapter explains what the handoff means. The kernel starts one user process, and that process becomes the parent that everything else descends from.',
  },
  {
    kind: 'para',
    text: 'Linux also gives the ledger a window you can look through: the **/proc** file system, where each process appears as a directory named by its pid. A read through a process’s window reports what the kernel keeps in its task_struct — the command the task is running, the value of the task’s pid, and the current state of the task. Commands such as ps, which lists complete information for all processes currently active, and pstree, which displays a tree of all the processes in the system, are built on this kind of view. The /proc window is how the census stops being a textbook claim. State, pid, and command are sitting there, one directory per process, readable while the machine runs.',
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
  <rect x="${x}" y="${y}" width="${w}" height="44" rx="8" fill="#e2e8f0" stroke="${root ? '#7c3aed' : '#94a3b8'}" stroke-width="${root ? 1.8 : 1.2}"/>
  <text x="${x + 14}" y="${y + 27}" font-size="13.5" fill="#1e293b" font-weight="600" ${F}>${pid}/</text>
  <text x="${x + 46}" y="${y + 27}" font-size="12.5" fill="#334155" ${F}>${name}</text>`
  return `<svg viewBox="0 0 760 400" role="img" aria-label="The /proc window on a Linux system: a panel of process directories named by pid — 1 for systemd the initial process at the tree’s root, 8415 logind, 8416 bash, 9204 vim, drawn as a parent chain — beside a card showing that reading a directory reports the command the task is running, its pid, and its current state, and a card naming task_struct as the process control block on Linux." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" fill="#059669" font-weight="600" ${F}>THE /proc WINDOW — ONE DIRECTORY PER PROCESS</text>

  <rect x="36" y="48" width="330" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="201" y="74" text-anchor="middle" font-size="14" fill="#1e293b" font-weight="600" ${F}>/proc</text>
  <text x="201" y="92" text-anchor="middle" font-size="12" fill="#64748b" ${F}>each process is a directory named by its pid</text>
  ${dirCard(66, 104, 270, '1', 'systemd — the initial process', true)}
  ${dirCard(96, 156, 240, '8415', 'logind', false)}
  ${dirCard(126, 208, 210, '8416', 'bash', false)}
  ${dirCard(156, 260, 180, '9204', 'vim', false)}
  <path d="M 76 148 L 76 178 L 94 178" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <path d="M 106 200 L 106 230 L 124 230" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <path d="M 136 252 L 136 282 L 154 282" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <text transform="rotate(-90 58 214)" x="58" y="214" text-anchor="middle" font-size="12" fill="#d97706" ${F}>parent links</text>
  <text x="201" y="334" text-anchor="middle" font-size="12" fill="#64748b" ${F}>… a directory for every pid</text>

  <rect x="400" y="48" width="324" height="176" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="562" y="74" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600" ${F}>reading one directory — /proc/9204</text>
  <text x="562" y="98" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>a read through the window reports:</text>
  <text x="562" y="116" text-anchor="middle" font-size="12" fill="#7c3aed" font-weight="600" ${F}>the command the task is running — vim</text>
  <text x="562" y="134" text-anchor="middle" font-size="12" fill="#7c3aed" font-weight="600" ${F}>the value of the task’s pid — 9204</text>
  <text x="562" y="152" text-anchor="middle" font-size="12" fill="#7c3aed" font-weight="600" ${F}>the current state of the task</text>
  <text x="562" y="178" text-anchor="middle" font-size="12" fill="#334155" ${F}>all three live in the task_struct</text>

  <rect x="400" y="244" width="324" height="144" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text x="562" y="270" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600" ${F}>task_struct — the PCB on Linux</text>
  <text x="562" y="292" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>the C structure that represents each process;</text>
  <text x="562" y="310" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>defined in the kernel’s include/linux/sched.h;</text>
  <text x="562" y="328" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>all active processes form a doubly linked</text>
  <text x="562" y="346" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>list of task_struct, and the kernel’s pointer</text>
  <text x="562" y="364" text-anchor="middle" font-size="12" fill="#1e293b" ${F}>current names the process executing now</text>
</svg>`
}

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'The Queue Preview (and an Honest Boundary)' },
  {
    kind: 'para',
    text: 'The state diagram tracks one process; a machine runs thousands. The bridge between the two views is the queue. As processes enter the system they are put into a **ready queue**, where they wait to execute on a core. The ready queue is generally stored as a linked list. A ready-queue header contains pointers to the first PCB in the list, and each PCB includes a pointer field that points to the next PCB in the queue. Picture children in a line at the water tap, each hand on the shoulder of the next. The same pattern serves every device. When a running process makes an I/O request to a device such as a disk — and devices run significantly slower than processors — the process is placed in that device’s wait queue, a **device queue**. And before any of that, processes waiting to be admitted into memory sit in the **job pool**. Three waiting rooms, one linked-list shape. The PCB is the thing being linked — which is why the PCB carries scheduling-queue pointers among its eight fields.',
  },
  {
    kind: 'para',
    text: 'Two officials move processes between these rooms, and we name them here without doing their work. The **long-term scheduler** selects processes from the job pool and admits them into memory — it is the hand behind the admitted transition, and it sets the **degree of multiprogramming**, the number of processes currently in memory. The **short-term scheduler** — the CPU scheduler — selects from among the processes in the ready queue and allocates a core to one of them. It is the hand behind scheduler dispatch. It must choose extremely often, because an I/O-bound process may execute for only a few milliseconds before it must wait again. Which process each scheduler should pick, how often, and how fairly — that discipline is chapter 3’s subject, and this chapter will not pre-empt it. We are only building the vocabulary the queues hold.',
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
    text: 'Why are some machines’ device queues long and others’ ready queues? Because most processes have one of two honest temperaments. An **I/O-bound** process spends more of its time doing I/O than doing computation — its traces visit the waiting state often and the running state in short bursts. A **CPU-bound** process generates I/O requests infrequently, using more of its time doing computations — it clings to the running state when it can get it. The mix of temperaments shapes every queue’s length. Balancing that mix is, once again, chapter 3’s discipline, not ours. The vocabulary, though, is now yours.',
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
    text: 'This lesson names the ready queue, the device queues, the job pool, and the long-term and short-term schedulers — and then stops, on purpose. Which process the short-term scheduler picks, how long a slice lasts, and how the degree of multiprogramming should be tuned are scheduling questions, and chapter 3 owns them all. Naming the cast here is not staging the play. It is learning who is on stage before the plot starts.',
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
  { kind: 'heading', text: 'Close: What Everything Costs' },
  {
    kind: 'para',
    text: 'Look back at what this one lesson built, because the rest of the book will spend it. The process — a program in execution — is the manager’s unit of currency. Every later chapter pays in processes. Scheduling (chapter 3) asks which of the ready processes gets the core. Synchronization (chapter 4) asks how processes share without corrupting — the rendezvous where two executions must meet safely, which we name here and do not yet solve. Memory (chapter 6) is laid out and protected per process — the base and limit registers and page tables we filed as PCB field 6. Files (chapter 7) are opened by processes — field 8’s list of open files. Even threads, later in this chapter, are best understood as what a process does with the parts of itself it can share. Every column of the manager’s ledger is priced in the unit this lesson defined.',
  },
  {
    kind: 'para',
    text: 'For the examination lines this book serves — GATE CSE S8 and UGC NET U5 — the repeat marks of this seat are exactly its censuses. Expect the state-transition question: which transitions are legal, what fires each, and which state a process lands in after a described event. A timer expiring is an interrupt, not a wait. A completed read is an I/O or event completion, and it lands the process in ready, not running. Expect the census counts: one entrance and three exits for running; three entrances and one exit for ready; terminated the sink; new the birth. Expect the PCB membership question against the eight-field checklist. Expect the pair: program the passive file, process the active entity. And expect the single-core law stated as a true-or-false trap — only one process per core at any instant, however many are ready and waiting.',
  },
  {
    kind: 'para',
    text: 'The next lesson turns to birth. We have treated a process as given — admitted, ready, dispatched. But processes are made by other processes: on UNIX and Linux by fork(), which copies, and exec(), which replaces; on Windows by CreateProcess(), which loads. The fork/exec discipline, the arithmetic of process trees, and the wait/exit pairing between parent and child are lesson 2.2’s ground, and systemd — already planted here at the root — will turn out to be the ancestor that started it all. Now close this lesson the way you should close any census. A program is a file. A process is that file in motion. The five states are the phases of its motion. The six transitions are the only moves it may make. And the diagram, the PCB, and the queues are the three views the operating system keeps of every process it manages.',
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
          'Option 4 is the law as banked: one running process per processor core at any instant, and no limit on how many are ready and waiting — which is precisely why the ready and waiting states exist. Option 0 contradicts the law’s first half. A core is not shared politely; it is owned by one process at a time. Option 1 grafts on a false second half: nothing caps the ready population. Option 2 confuses the machine with the core — a multicore system runs one process per core, so several processes truly run at once. Option 3 invents a reserve process that no rule provides for.',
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
          'A timer that ends a slice takes the core away without the process asking for anything. That is the interrupt transition, running to ready — option 1. Option 0 describes the process choosing to wait on an event, which is a request it makes, not something done to it. Option 2 is the process’s own final act; a timer cannot terminate it. Option 3 names the opposite move, made later when the scheduler grants a core to a ready process. Option 4 fires only after an awaited event arrives — a slice expiring is not an event completion.',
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
          'Option 0 states the pair as banked: the program is the passive file of instructions on disk; the process is that program in motion — a program counter for the next instruction plus the associated resources. Option 1 swaps the adjectives and is wrong in both halves. Option 2 invents a lifecycle relation. Termination does not demote a process to a program, and loading is what promotes a program to a process. Option 3 is false: the distinction is structural, not stylistic, and the whole chapter depends on it. Option 4 shrinks the difference to a pid. A process also holds live registers, its own memory sections, open files, and devices.',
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
          'A context switch is a state save followed by a state restore. The kernel saves P’s current context into P’s PCB and loads Q’s saved context from Q’s PCB, after which Q executes — option 4. Option 0 would erase the very distinction between processes; PCBs are per-process and are never merged. Option 1 describes creation, not switching — resuming is exactly what the saved context makes possible. Option 2 invents a detour through disk; the save lands in the PCB, in memory. Option 3 denies the mechanism. The registers are not mirrored for free — saving them is the work the switch does, which is why switch time is pure overhead.',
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
          'Option 2 is the Linux ground: task_struct, defined in the kernel’s include/linux/sched.h, is the PCB, and systemd — pid 1, the first user process created at boot, more flexible than the System V init it succeeded — is the tree’s root. Option 0 confuses process records with file-system metadata and seats a mere shell at the root. Option 1 mistakes a memory-management structure for the process record. Option 3 is dimensionally wrong — a variable cannot hold an eight-field record per process. Option 4 inverts the relationship. /proc is a window onto the processes, not the PCB itself, and the tree’s root is fixed at boot, not at login.',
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
            q: 'Walk the flagship trace. A process is admitted, dispatched, preempted by the timer, dispatched again, waits on a read from the disk, the read completes, it is dispatched a third time, and it exits. Name each transition as it fires. Then count how many times the process enters the ready state.',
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
                  'The flagship trace walked on the five-state diagram, eight events numbered: 1 admitted, 2 scheduler dispatch, 3 interrupt (the arc above), 4 scheduler dispatch, 5 I/O or event wait, 6 I/O or event completion, 7 scheduler dispatch, 8 exit. The faint arrows are the unwalked transitions. The accent path is this one process’s biography.',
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
            q: 'Compose the twice-waiting trace. A process is admitted, dispatched, and asks to open a file — an I/O or event wait. The open completes. It is dispatched again, runs, and reads from the disk — a second I/O or event wait. The read completes. It is dispatched a third time and exits. List the transitions in firing order, and say how many times the waiting and ready states are entered.',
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
                  'The twice-waiting trace: nine events — 1 admitted, 2 dispatch, 3 I/O wait (open), 4 completion, 5 dispatch, 6 I/O wait (read), 7 completion, 8 dispatch, 9 exit. The waiting state is visited twice, at events 3 and 6. Ready is entered three times. The interrupt transition never fires in this biography.',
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
// Vivid warm palette only: structure #2563eb, primary text #1e293b, mid #64748b,
// captions #059669, teal #334155, connectors #d97706, accent #7c3aed, warning
// #dc2626, fills #e2e8f0 / #e2e8f0, separators #94a3b8, grids #94a3b8.
// ---------------------------------------------------------------------------

function os22ForkMomentSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const parentY = 96
  const childY = 214
  const seamX = 250
  const rightHead = (x: number, y: number, c: string) =>
    `<path d="M ${x} ${y} L ${x - 9} ${y - 4.5} L ${x - 9} ${y + 4.5} Z" fill="${c}"/>`
  const frame = [
    `<line x1="60" y1="40" x2="712" y2="40" stroke="#2563eb" stroke-width="1.5"/>`,
    rightHead(712, 40, '#2563eb'),
    `<text x="720" y="44" ${font} font-size="12" fill="#64748b">time</text>`,
    `<line x1="70" y1="${parentY}" x2="720" y2="${parentY}" stroke="#2563eb" stroke-width="2"/>`,
    rightHead(720, parentY, '#2563eb'),
    `<text x="70" y="82" ${font} font-size="13" font-weight="bold" fill="#1e293b">PARENT — bash, pid 8416</text>`,
    `<line x1="${seamX + 12}" y1="${childY}" x2="720" y2="${childY}" stroke="#2563eb" stroke-width="2"/>`,
    rightHead(720, childY, '#2563eb'),
    `<text x="${seamX + 12}" y="${childY + 26}" ${font} font-size="13" font-weight="bold" fill="#1e293b">CHILD — pid 9298 (the copy)</text>`,
    `<line x1="${seamX}" y1="56" x2="${seamX}" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`,
    `<text x="${seamX}" y="322" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#d97706">the fork seam — one call, two returns</text>`,
  ].join('')
  const boxes = [
    { x: 300, top: 'parent’s address space', sub: 'text · data · heap · stack' },
    { x: 528, top: 'the child’s copy', sub: 'identical, but private' },
  ]
    .map(
      (b) =>
        `<rect x="${b.x}" y="128" width="175" height="44" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>` +
        `<text x="${b.x + 87}" y="146" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#1e293b">${b.top}</text>` +
        `<text x="${b.x + 87}" y="163" text-anchor="middle" ${font} font-size="11" fill="#059669">${b.sub}</text>`,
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
        `<rect x="300" y="${t.y}" width="232" height="26" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>` +
        `<text x="416" y="${t.y + 17}" text-anchor="middle" ${font} font-size="11.5" fill="#1e293b">${t.text}</text>`,
    )
    .join('')
  const err =
    `<rect x="70" y="262" width="200" height="30" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>` +
    `<text x="170" y="281" text-anchor="middle" ${font} font-size="11.5" fill="#dc2626">−1 on error — no child exists</text>`
  const note = `<text x="285" y="262" ${font} font-size="12" fill="#334155">both continue at the SAME next instruction</text>`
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
    `<line x1="60" y1="40" x2="740" y2="40" stroke="#2563eb" stroke-width="1.5"/>`,
    rightHead(740, 40, '#2563eb'),
    `<text x="748" y="44" ${font} font-size="12" fill="#64748b">time</text>`,
    // parent lane: solid, then dashed while waiting, then solid again
    `<line x1="60" y1="${parentY}" x2="340" y2="${parentY}" stroke="#2563eb" stroke-width="2"/>`,
    `<line x1="340" y1="${parentY}" x2="600" y2="${parentY}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/>`,
    `<line x1="600" y1="${parentY}" x2="740" y2="${parentY}" stroke="#2563eb" stroke-width="2"/>`,
    rightHead(740, parentY, '#2563eb'),
    `<text x="60" y="100" ${font} font-size="13" font-weight="bold" fill="#1e293b">PARENT — bash, pid 8416</text>`,
    `<text x="352" y="100" ${font} font-size="11.5" fill="#d97706">off the ready queue — waiting</text>`,
    `<text x="612" y="100" ${font} font-size="11.5" fill="#1e293b">resumes from wait()</text>`,
    // kernel strip
    `<rect x="60" y="${stripTop}" width="680" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>`,
    `<text x="76" y="240" ${font} font-size="12" font-weight="bold" fill="#334155">KERNEL</text>`,
    // child lane
    `<line x1="130" y1="${childY}" x2="575" y2="${childY}" stroke="#2563eb" stroke-width="2"/>`,
    `<line x1="575" y1="292" x2="575" y2="308" stroke="#dc2626" stroke-width="2.2"/>`,
    `<text x="588" y="305" ${font} font-size="11.5" fill="#dc2626">terminated</text>`,
    `<text x="142" y="284" ${font} font-size="12" font-weight="bold" fill="#1e293b">pid 9298 — the copy</text>`,
    `<text x="272" y="284" ${font} font-size="11.5" fill="#7c3aed">the overlay — /bin/ls replaces the copy</text>`,
    `<path d="M 260 292 l 8 8 l -8 8 l -8 -8 z" fill="#7c3aed"/>`,
    `<rect x="330" y="316" width="210" height="24" rx="5" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/>`,
    `<text x="435" y="332" text-anchor="middle" ${font} font-size="11.5" fill="#1e293b">ls prints the directory listing</text>`,
    // parent's completion print
    `<rect x="610" y="130" width="150" height="24" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>`,
    `<text x="685" y="146" text-anchor="middle" ${font} font-size="11" fill="#1e293b">prints “listing complete”</text>`,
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
    `<line x1="600" y1="192" x2="600" y2="126" stroke="#2563eb" stroke-width="1.6"/>`,
    upHead(600, parentY, '#2563eb'),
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
        `<text x="${l.x}" y="${l.y}" text-anchor="middle" ${font} font-size="10.5" fill="#1e293b">${l.t}</text>`,
    )
    .join('')
  const legend =
    `<line x1="60" y1="384" x2="60" y2="404" stroke="#d97706" stroke-width="1.6"/>` +
    `<text x="74" y="398" ${font} font-size="11.5" fill="#059669">a doorway tick: user mode → kernel → back</text>` +
    `<line x1="340" y1="394" x2="376" y2="394" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>` +
    `<text x="384" y="398" ${font} font-size="11.5" fill="#059669">the parent waits — off the ready queue</text>`
  return `<svg viewBox="0 0 800 440" role="img" aria-label="Two-lane fold timeline: the parent bash forks — the kernel copies the address space and creates the child; the child overlays itself with /bin/ls via execlp and never returns from the call; the parent calls wait and leaves the ready queue; ls prints the listing through the inherited open files; the child exits and its status is stored; the parent resumes from the wait call and prints its completion line. Amber ticks mark doorway crossings — user mode to kernel and back.">${lanes}${ticks}${stripLabels}${legend}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.2 — Fork and Exec: Creation the Unix Way
// Part a: the creation census, the fork census, the exec census (arc 1–3)
// ---------------------------------------------------------------------------

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

