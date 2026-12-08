import type { Block } from '../../../src/data/library/types'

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
