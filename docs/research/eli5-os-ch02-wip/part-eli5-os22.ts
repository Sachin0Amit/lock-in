import type { Block, Lesson } from '../../src/data/library/types'
export const blocks22a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 1 met the manager. The manager is the operating system. It stands between your programs and the machine. It helps them through the doorway of system calls. Lesson 2.1 then counted the things being managed. A process is a program in execution, with its five states. It has an address space of text, data, heap and stack — its own private bag. And it has a process control block: the card that remembers everything the kernel needs to start it or restart it. One question was saved for later, and it is the most basic question of all. Where do processes come from? Think about it. No process writes itself into being. Nothing in a running system just appears. Watch a machine boot and you will see the population grow the only way it ever grows — by descent, like a family. The kernel hands control to a single first user process. Every process you will ever see in a listing descends from that one ancestor.',
  },
  {
    kind: 'para',
    text: 'The vocabulary of descent is the creation census, and it is short. The process that creates a new process is called the **parent**; the new process is called its **child**. Each child, in turn, may create processes of its own, and those may create more still. So the population does not stand in a queue — it grows into a tree, like a family. Every process in a UNIX-family system carries a name-tag: a process identifier, a **pid**. A pid is a unique integer that names one process in the system. The kernel uses it as an index into everything it records about that process. When one process creates another, the newborn’s name is passed to the parent. And a parent must know its children’s names — whether to wait for them or, on some systems, to terminate them.',
  },
  {
    kind: 'para',
    text: 'On a Linux system the tree has a famous root, and chapter 1’s boot tour ended exactly here. The root is **systemd**. It is the system’s initial process. It always holds pid 1. It is the first user process created when the system boots, and it serves as the root parent of all user processes. From it the services descend — in the book’s census, logind managing clients that log on directly, sshd managing clients that connect over the network. A user at the keyboard gets a shell: bash, pid 8416 in that census, itself a child of logind. The shell’s own children hang below it — the ps process at pid 9298, the editor at 9204 — each one created by bash at a keystroke. Two commands let you audit the society yourself. ps -el lists complete information for all active processes. pstree prints the whole tree, recursively tracing parents until every line ends at systemd.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From init to systemd',
    text: 'Traditional UNIX systems identified a process named init as the root of all child processes: init, also known as System V init, was assigned pid 1 and was the first process created at boot. Recent Linux distributions have replaced it with systemd, which serves as the system’s initial process in the same role — but is much more flexible and provides more services. For everything in this lesson the two are interchangeable ancestors: the root of the tree is simply “the process with pid 1.” In five-year-old words: the root is the very first process the machine wakes up, and everyone else alive is its child, grandchild or great-grandchild.',
  },
  {
    kind: 'para',
    text: 'What does a child need in order to exist? It needs resources: CPU time, memory, files, I/O devices — the same inventory the process control block keeps account of. Where do the resources come from? Two ways. A child may obtain its resources directly from the operating system. Or it may be constrained to a subset of its parent’s holdings. A parent with several children may have to partition what it has among them, or share some of it — memory, open files — across them. There is policy in this. Restricting a child to a subset of the parent’s resources is what prevents any process from overloading the system by creating too many children. Beyond raw resources, a parent commonly passes initialization data — input — to a child. Say a child is created to display a file’s contents on a terminal. At minimum it needs the file’s name, handed over at creation. Some systems hand the child ready-opened files instead. Then the newborn’s whole job is to move a stream between two inherited descriptors.',
  },
  {
    kind: 'para',
    text: 'Two design questions now generate everything in this lesson. First, execution: after creating a child, does the parent continue to execute concurrently with it? Or does the parent wait until some or all of its children have terminated? Second, the address space: is the new process a duplicate of the parent — same program, same data? Or does it have a new program loaded into it? UNIX separates the questions with a famous pair of calls. **fork()** performs the duplication. **exec()** loads a new program over the duplicate. Windows merges the two into a single call — CreateProcess() loads a specified program into the child at creation — and we will hold that contrast open for the whole lesson. What follows walks the UNIX way call by call. Then it assembles the calls into one working program. Last of all it counts what happens when the calls are repeated.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'parent process', def: 'the process that makes a new process; fork() hands it the new process’s pid as its return value.' },
      { term: 'child process', def: 'a process made by a parent; it begins as a copy of the parent and may make children of its own.' },
      { term: 'pid', def: 'the process identifier — a unique integer naming one process in the system; systemd’s is 1.' },
      { term: 'process tree', def: 'the family tree formed as children make children; on Linux it is rooted at systemd, pid 1.' },
      { term: 'fork()', def: 'the UNIX system call that creates a child process as a copy of the caller’s address space.' },
      { term: 'exec()', def: 'the family of system calls that overlays the calling process’s address space with a new program.' },
    ],
  },
  {
    kind: 'heading',
    text: 'fork(): the call that makes the copy',
  },
  {
    kind: 'para',
    text: 'Start at the doorway from chapter 1.2. A system call is the moment a user-mode process asks the kernel for a favor it cannot perform for itself. The kernel is the only agent permitted to manage processes, memory and devices. Creating a process is exactly such a favor, and in the UNIX family the call is fork(). It is a strikingly small contract: fork() is passed no parameters at all. In exchange, the kernel performs one drastic act of generation. It builds a new process consisting of a copy of the calling process’s address space — the text section with the code, the data section with the globals, the heap, the stack. It installs that copy as the caller’s child. And it returns a value to each of the two processes it has just left standing there.',
  },
  {
    kind: 'para',
    text: 'Because the child begins as a duplicate, parent and child start from a shared understanding of the world. That is precisely what makes the pair so easy to organize: same program, same data, same open files, same idea of what to do next. And what they do next is literally the same thing. Both processes — the parent and the child — continue execution at the instruction following the fork() call. The child does not restart the program from the beginning. It does not enter at some special child-only entry point. It wakes up exactly where the parent was about to be, with one difference only: the value returned by the call.',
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
    text: 'Read that table as a casting call: the single integer returned by one call assigns every process its role. The child receives 0, and that zero is the child’s entire certificate of difference — nothing else about the two processes distinguishes them at this instant. The parent receives the child’s pid, a positive integer. That is how it can name the child later, whether to wait for that child or to terminate it. And −1 is the honest failure code: no child exists, and the caller must cope. The C idiom makes the casting literal. The value is captured in a variable. The child branch is taken where it equals 0. The error branch is taken where it came back negative. The parent branch is taken otherwise.',
  },
  {
    kind: 'figure',
    caption: 'The fork moment. The parent bash (pid 8416) runs along its lane. At the fork seam the child (pid 9298) begins as a copy of the address space — identical, but private. Both lanes continue at the same next instruction, parted only by the return code: 9298 in the parent, 0 in the child, and −1 only on error.',
    svg: os22ForkMomentSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One call, two returns',
    text: 'fork() is the only call in this lesson that returns twice — once in each process. Everything else about the two processes is identical at the seam: same program counter, same registers, same data, same open files. The return code is the sole difference, and it is enough to run an entire creation discipline on — the question “am I the copy?” costs one comparison against zero. In five-year-old words: one knock sounds at two doors, and what each door hears — 0 or the child’s name — is the only clue each side needs to know who it is.',
  },
  {
    kind: 'para',
    text: 'Now the honest note, because this is where beginner intuition needs repair. Once fork() returns, the parent and the child are two independent processes, and they run concurrently. On a single core only one of them can be running at any instant — the single-core law from lesson 2.1 — so the machine interleaves them. On a multicore machine they may genuinely execute at the same time. Either way, no ordering between their subsequent actions is guaranteed. The parent does not politely finish its work before the child starts. The child does not respectfully hang back. If a program’s correctness depends on the parent’s print happening before the child’s print, the program is not correct yet — it is racing. When order genuinely matters, it must be built explicitly, and the tool this chapter gives you is wait(), two sections ahead. The deeper craft of making concurrent processes agree belongs to the synchronization chapter; we name the problem here and leave its solutions there.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No ordering survives a fork',
    text: 'After a successful fork(), parent and child proceed in any interleaving. Never reason about “the parent’s next line” as if it happened before “the child’s next line.” When order matters, create it on purpose — with wait() here, or with the communication and synchronization tools of later lessons. In five-year-old words: after the copy is made, the two runners race with no agreed starting whistle — if one must go first, you have to build the go-signal yourself.',
  },
  {
    kind: 'para',
    text: 'There is also nothing that says the copy has to become anything else. Nothing prevents the child from skipping exec() entirely and continuing to execute as a copy of the parent: two concurrent processes running the same code, each with its own copy of any data. That is not a degenerate case or an accident of the interface — it is a legitimate design. A network server that forks one copy of itself per arriving client begins exactly this way, and so does any program that uses a plain fork as a cheap division of labor. Keep this shape in mind. It is the engine of the fork-count arithmetic later in this lesson, where every plain fork doubles the population. More often, though, the copy is only scaffolding — erected in order to be torn down. The call that tears it down and builds something new in its place is exec(), and it is the next census.',
  },
  {
    kind: 'heading',
    text: 'exec(): a New Body, the Same Name',
  },
  {
    kind: 'para',
    text: 'After a fork, one of the two processes typically uses the exec() system call — and our flagship instance of it is the humblest command imaginable. The child overlays its address space with execlp(“/bin/ls”, “ls”, NULL): the directory lister. (execlp() is one member of the exec() family — a version of the same system call with a convenient shape for typing a program’s name; the family shares one semantics.) What exec() does is at once violent and precise. It loads a binary file into memory — destroying the memory image of the program that made the call — and starts the new program’s execution. The address space is not extended. It is not appended to. It is not even consulted. It is overlaid.',
  },
  {
    kind: 'para',
    text: 'Sit with the consequence for the program that made the call: it is gone. There is no “after the exec” to come back to, and that is the second census line — exec() does not return control unless an error occurs. A successful exec is a one-way door. If you write a print statement on the line after an execlp(), you have not written a message for after the listing. You have written an error handler that runs only when the load itself failed. What survives the overlay? Everything the kernel keeps about the process rather than in it: the pid, the parent link, and — most usefully — the inherited open files. The process keeps its name; its body is replaced.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The unreachable line',
    text: 'execlp(“/bin/ls”, “ls”, NULL) destroys the calling program’s memory image on success, so the call never returns. Any statement placed after it executes only if exec() itself failed — for instance, when the named file cannot be loaded. Code that looks dead on the page may be the error path. In five-year-old words: the mover threw out all the old furniture, even the note about what to do next — that note only matters on the days the moving fails.',
  },
  {
    kind: 'para',
    text: 'Which brings up the census of what actually crosses the fork. The child inherits privileges and scheduling attributes from the parent, as well as certain resources — most usefully, open files. This inheritance is why the fold works at all. When bash’s child execs ls, the terminal is still among the child’s open files. So the listing prints exactly where the user is looking, without ls ever being told anything about terminals. The inheritance is also why an exec’d process keeps its place in the tree. The kernel’s records — the parent link, the pid, the file list — describe the process, not the program it happens to be running. The overlay touches only the address space.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'privileges — what the child is allowed to do; taken from the parent at the fork and untouched by the overlay;',
      'scheduling attributes — priority and queue placement, inherited in the same stroke (the scheduling chapter owns what happens next);',
      'open files — descriptors that survive both the fork and the overlay; this is how the listing reaches your terminal;',
      'the pid and the parent link — the child’s name and its place in the tree; no exec() can change them.',
    ],
  },
  {
    kind: 'para',
    text: 'Why split creation into two calls when Windows does it in one? Because the gap between fork() and exec() is usable. In that gap the child is still running the parent’s code — a copy, with the parent’s privileges. There it can prepare the new program’s environment before the tenant moves in. It can close the end of a pipe it will not use. It can redirect a standard file to wherever the work should appear. It can tidy the inherited descriptors. The two-step design buys a place to stand between “make a copy of me” and “become something else.” (The full art of that gap belongs to the interprocess-communication material; we name it here and leave it there.)',
  },
  {
    kind: 'para',
    text: 'Now stand back, because the three censuses you have collected — fork’s copy, exec’s overlay, and the parent’s option to wait — assemble into one shape, and the rest of the lesson walks it slowly. The figure below is the whole story at a glance. The parent bash forks. The child execs /bin/ls. The parent waits. The listing prints through the inherited terminal. The child exits. The parent wakes from the wait and prints its completion line. Two lanes, one program’s worth of intent — and every step across the kernel is marked for what it is: a system call at the doorway.',
  },
  {
    kind: 'figure',
    caption: 'The fold timeline. fork() splits the lanes and the child begins as the copy; execlp() overlays the child with /bin/ls (no return); wait() takes the parent off the ready queue; ls prints the listing through the inherited open files; exit() stores the child’s status; the parent resumes from the wait call and prints its completion line. Every amber tick is a doorway crossing — user mode → kernel → back.',
    svg: os22FoldTimelineSvg(),
  },
  {
    kind: 'para',
    text: 'Read the timeline once more with chapter 1.2’s doorway in mind. Every vertical tick — fork, exec, wait, exit — is a system call, and each is the same motion. A process running in user mode steps through the doorway. The kernel does the privileged work: copying an address space, loading a binary, rearranging queues, storing a status. The process steps back and continues. The fold is not four magical events. It is one ordinary mechanism used four times. What the figure has not yet earned are the two calls in its middle — wait() and exit(), the handshake that lets a parent collect its child. The next section opens that census before we walk the whole program line by line.',
  },
]

// ==================== seat 22 — part-os22-b.ts ====================

// ---------------------------------------------------------------------------
// SVG builders for lesson 2.2 (part b): THE FORK TREE, THE WAIT-COLLAPSED CHAIN
// Vivid warm palette only (blue/indigo forbidden): structure #2563eb, primary
// text #1e293b, mid #64748b, captions #059669, teal #334155, connectors #d97706,
// accent #7c3aed, warning #dc2626, fills #e2e8f0 / #e2e8f0, separators #94a3b8.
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
        `<circle cx="${n.x}" cy="${n.y}" r="13" fill="${n.root ? '#e2e8f0' : '#e2e8f0'}" stroke="${n.root ? '#7c3aed' : '#2563eb'}" stroke-width="${n.root ? 1.8 : 1.5}"/>` +
        (n.root ? `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" ${font} font-size="11" font-weight="bold" fill="#1e293b">P</text>` : ''),
    )
    .join('')
  const depthLabels = [
    { y: 66, t: 'depth 0 · 1 (the parent)' },
    { y: 136, t: 'depth 1 · 4' },
    { y: 206, t: 'depth 2 · 6' },
    { y: 276, t: 'depth 3 · 4' },
    { y: 346, t: 'depth 4 · 1' },
  ]
    .map((l) => `<text x="24" y="${l.y}" ${font} font-size="12" fill="#1e293b">${l.t}</text>`)
    .join('')
  const census = [
    { x: 60, t: 'start · 1' }, { x: 230, t: 'fork 1 · 2' }, { x: 400, t: 'fork 2 · 4' }, { x: 570, t: 'fork 3 · 8' }, { x: 740, t: 'fork 4 · 16' },
  ]
  const censusBoxes = census
    .map(
      (b, i) =>
        `<rect x="${b.x}" y="396" width="100" height="34" rx="6" fill="${i === 4 ? '#e2e8f0' : '#e2e8f0'}" stroke="${i === 4 ? '#7c3aed' : '#2563eb'}" stroke-width="${i === 4 ? 1.6 : 1.3}"/>` +
        `<text x="${b.x + 50}" y="417" text-anchor="middle" ${font} font-size="12.5" fill="#1e293b">${b.t}</text>`,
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
    `<text x="24" y="30" ${font} font-size="13" font-weight="bold" fill="#1e293b">four plain forks: the tree of the 16</text>` +
    `<text x="876" y="30" text-anchor="end" ${font} font-size="12.5" fill="#334155">16 nodes = 2⁴ processes</text>` +
    `<text x="876" y="50" text-anchor="end" ${font} font-size="12.5" fill="#334155">15 edges = 15 children (2⁴ − 1)</text>` +
    `<text x="24" y="386" ${font} font-size="11.5" fill="#059669">the census by round:</text>` +
    `<text x="24" y="458" ${font} font-size="12" fill="#1e293b">the counting method: count the EDGES — each edge is one fork actually executed, one child</text>`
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
    `<line x1="60" y1="30" x2="840" y2="30" stroke="#2563eb" stroke-width="1.5"/>` +
    rightHead(840, 30, '#2563eb') +
    `<text x="846" y="34" ${font} font-size="12" fill="#64748b">time</text>`
  const parentLane =
    `<line x1="60" y1="${laneY}" x2="840" y2="${laneY}" stroke="#2563eb" stroke-width="2"/>` +
    rightHead(840, laneY, '#2563eb') +
    `<text x="60" y="80" ${font} font-size="13" font-weight="bold" fill="#1e293b">PARENT — the only process that forks</text>` +
    `<rect x="640" y="56" width="200" height="26" rx="5" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/>` +
    `<text x="740" y="73" text-anchor="middle" ${font} font-size="12" fill="#1e293b">5 processes in all (n + 1)</text>`
  const childBoxes = kids
    .map(
      (k) =>
        `<rect x="${k.x}" y="${boxTop}" width="150" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>` +
        `<text x="${k.x + 75}" y="222" text-anchor="middle" ${font} font-size="12.5" font-weight="bold" fill="#1e293b">${k.name}</text>` +
        `<text x="${k.x + 75}" y="240" text-anchor="middle" ${font} font-size="10.5" fill="#059669">fork → run → exit()</text>`,
    )
    .join('')
  const arrows = kids
    .map((k) => {
      const fx = k.x + 30
      const ex = k.x + 120
      return (
        // fork: parent lane down into the child
        `<line x1="${fx}" y1="104" x2="${fx}" y2="192" stroke="#7c3aed" stroke-width="1.7"/>` +
        downHead(fx, boxTop, '#7c3aed') +
        `<text x="${fx + 8}" y="148" ${font} font-size="11" fill="#7c3aed">fork()</text>` +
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
    `<text x="60" y="300" ${font} font-size="12" fill="#334155">at most two processes alive at any instant — the parent and its current child</text>`,
    `<text x="60" y="320" ${font} font-size="12" fill="#1e293b">the census collapses to n + 1 = 5 — the chain never doubles</text>`,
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
    text: 'wait() and exit(): the goodbye handshake',
  },
  {
    kind: 'para',
    text: 'The fork left us with two processes and a question of order. Here is the common case: the parent has nothing useful to do until the child finishes. UNIX’s answer for that case is wait(). When the parent issues wait(NULL), the kernel moves it off the ready queue entirely. The parent is no longer a candidate for the CPU. It is waiting — that word comes straight from lesson 2.1’s five states — and it stays off the queue until the child terminates. (The ready queue and the discipline that dispatches from it belong to the scheduling chapter; we name the queue here and borrow nothing further.) The moving is worth pausing on. Nothing about the parent is destroyed, and nothing is restarted. The process simply ceases, for a while, to be schedulable — like a child sitting on a bench, safe and watched, until its turn comes round again.',
  },
  {
    kind: 'para',
    text: 'Termination arrives by exit(). A process terminates when it finishes executing its final statement and asks the operating system to delete it by using the exit() system call — explicitly, as exit(1) with a status value, or implicitly, because under normal termination the C run-time library, linked into ordinary executables, includes a call to exit() by default. In five-year-old words: when your last line of the day is done, you raise your hand, say “I am finished,” and hand back everything you borrowed. At that point the operating system reclaims the process’s resources — physical and virtual memory, open files, I/O buffers, all of it. But one record deliberately survives the reclamation: the exit status, kept where the parent can collect it.',
  },
  {
    kind: 'para',
    text: 'The collection is the return side of the handshake. wait() returns the process identifier of the terminated child, so a parent with several children can tell which one finished. Its parameter also lets the parent obtain the child’s exit status. In our flagship the parent calls wait(NULL) — “I don’t need to read the status, just tell me when it’s over.” The richer idiom passes the address of a status variable and reads the child’s parting report out of it. When the child completes, the parent resumes from the wait call. Not from the beginning. Not from the fork. From the wait — exactly where it stood when it stepped off the queue.',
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
    text: 'The honesty of this discipline has two famous monster names. When a process terminates but its parent has not yet called wait(), the departed process is a **zombie**. Its resources are gone. But its entry in the process table must remain, because that entry is where the exit status is kept. Every process passes through this state when it terminates — generally briefly, because a well-behaved parent reaps quickly. Once the parent calls wait(), the zombie’s process identifier and its process-table entry are released, and the name is free for a newborn to use. Linux administrators call the collection **reaping** — like gathering in a finished crop so the field can be planted again. And the Linux userspace view banked for this course (the HLW companion) walks the same reap from the shell’s side of the table.',
  },
  {
    kind: 'para',
    text: 'The mirror image is the **orphan**: a parent that never calls wait() at all and then terminates, leaving its children behind. Who takes care of them? Traditional UNIX systems addressed this by assigning the init process — the root of the hierarchy — as the new parent for orphans, and init periodically invoked wait(), allowing any orphan’s exit status to be collected and its pid and process-table entry to be released. Although most Linux systems have replaced init with systemd, the role survives. systemd can serve the same adopting-and-reaping function, and Linux also allows processes other than systemd to inherit orphans and manage their termination. Some systems refuse to let a child outlive its parent at all — if a process terminates, the operating system initiates cascading termination and removes the children with it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Zombie versus orphan',
    text: 'A zombie is a dead child whose living parent has not yet collected the status — the parent owes a wait(). An orphan is a living child whose parent has died — the tree re-adopts it near the root. The words are mirrors: in one case the parent survives and owes; in the other the child survives and is owed nothing. In five-year-old words: a zombie has finished its work and sits waiting for its parent to come look and say “done”; an orphan’s parent is gone, so the tree hands it to a new grown-up near the root.',
  },
  {
    kind: 'para',
    text: 'Now set the whole UNIX discipline beside the Windows one, because the contrast teaches both. Processes are created in the Windows API with CreateProcess(), which resembles fork() in that a parent creates a new child process. The differences are census-level. First, the address space. fork() has the child inheriting a copy of the parent’s address space. CreateProcess() instead requires loading a specified program into the child’s address space at creation — no copy step, no inheritance of the parent’s memory. Second, the parameters. fork() is passed no parameters at all, while CreateProcess() expects no fewer than ten. And the waiting has its counterpart too. A UNIX parent calls wait(). A Windows parent calls WaitForSingleObject() on the child’s process handle and proceeds once the child exits. One discipline copies first and then replaces. The other loads in a single step.',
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
    text: 'Assemble it. Six lines — the shape a shell runs for every command you type at a prompt. This is the flagship of the whole lesson. The walk: bash forks. The child execs /bin/ls. The parent waits. The listing prints. The child exits. The parent resumes and prints its completion line. Before we walk it sentence by sentence, here is the program as an algorithm, in the C-shaped idiom you will meet in every systems text and every code review.',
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
    text: 'Read it first at the level of intent. The parent wanted a listing. Instead of becoming ls and losing itself forever, it made a disposable copy of itself. It sent the copy to become ls. And it stood at the door until the copy’s job was done. That is the Unix theory of creation in one sentence: copy yourself, replace the copy, wait for the replacement to finish. Every command you have ever typed into a shell has been served by some variation of those six lines.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The /bin/ls fold, walked syscall by syscall',
    steps: [
      'Take the parent: bash, pid 8416, running the six-line flagship and about to call fork(). The kernel copies the whole address space — text, data, heap, stack — into a new process, the child. Both processes continue at the instruction after the call.',
      'So the return code parts them: the child holds 0, so the branch “if pid is 0” is true only there; the parent holds the child’s pid, so it falls through to the else branch. One call, two casts, decided by a single integer.',
      'Now the child, still a copy of bash, execs: execlp(“/bin/ls”, “ls”, NULL) loads the ls binary over the copy and starts it. The child’s memory image of the flagship is destroyed, and control never returns to the line after the call.',
      'Now the parent: wait(NULL) moves it off the ready queue. It is not spinning, not polling, not busy. It simply is not a candidate for the CPU until the child terminates.',
      'Meanwhile the child — now ls — does its work: it reads the directory and prints the listing through the terminal’s inherited open file, exactly where the user is looking.',
      'Check the exit: ls finishes, and the run-time library’s default exit() fires. The kernel stores the exit status, reclaims the child’s memory, files and buffers, and leaves the process-table entry holding the status — briefly, a zombie.',
      'Hence the resume: wait() returns, handing the parent the terminated child’s pid. The parent continues from the wait call, prints the completion line, and exits in turn — to be collected by its own parent up the tree.',
    ],
    answer: 'Four doorways — fork, exec, wait, exit — one listing printed, and the parent never stopped being bash.',
  },
  {
    kind: 'para',
    text: 'Now the doorway pass over the same walk. Four of the six lines are system calls, and each is the same crossing: fork() — across with nothing, back with a new process; exec() — across with the name of a binary, back into a different program; wait() — across, and the caller does not come back until the child’s termination releases it; exit() — across, and the caller never comes back at all. The timeline figure earlier drew these as amber ticks. You can now name each tick from memory, say what crosses, and say who comes back.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why two steps earn their keep',
    text: 'The copy step looks wasteful until you notice what fits in the gap: the child, still running the parent’s code between fork() and exec(), can close pipe ends, redirect descriptors, and otherwise furnish the new program’s room before the tenant moves in. Windows’ one-step CreateProcess() carries the same furnishings as parameters — no fewer than ten of them. The fold is not eccentric; it is a separation of powers — create the vessel, then load the cargo.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the arithmetic, because the disciplined fold is a choice, not a law. The parent that forks and never waits also exists: it continues concurrently with the child, and the shell’s background form of a command is exactly that — an ampersand after the command, and the parent runs on without waiting. The bill still comes due. When such a parent exits before its children, the children are orphans and are adopted and reaped up the tree, by the discipline of the previous section. Nothing in the creation census enforces good behavior. The census only guarantees that somebody is always keeping the books.',
  },
  {
    kind: 'heading',
    text: 'The Fork-Count Arithmetic',
  },
  {
    kind: 'para',
    text: 'Now the numerical register — the part of this census that examinations love. The question is always some version of this. A program contains n fork() calls with nothing between them, no exec, no wait; how many processes exist once every call has run? The answer has a one-line proof if you hold the right picture. Every process that stands before a plain fork executes it. Nothing in straight-line code distinguishes the copies — they all hold the same program, the same data, the same next instruction. So each round of forking doubles the population, and the census after n plain forks is $2^{n}$ processes in all: the original parent plus $2^{n} - 1$ children.',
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
    text: 'Hold the pinned anchors as you read anything numerical in this lesson. Three plain forks create 8 processes, of which 7 are children. Four plain forks create 16 processes, 15 of them children. The figure below draws the four-fork tree in full — not the tidy perfect binary tree of a diagram habit, but the honest shape those four calls actually build, with the parent at the root and every edge one act of creation.',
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
    text: 'Why does the census collapse so completely under a wait? Take the same four forks and put wait() between every two of them, with each child doing its work and exiting at once. The parent forks child 1 — two processes alive — then waits: it will not execute the second fork until child 1 has terminated, and child 1 never forks at all, because its work is done and it exits. So the population never doubles. It pulses — one alive, two alive, one alive, two alive — as a single child at a time is born, runs, and is reaped. The total ever created is the parent plus one child per call: n + 1. For our four waited forks, that is 5 processes — the same four calls that would otherwise have doubled into 16.',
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
    text: 'One more census seals the meaning of the word “copy.” When the parent forks, the child receives its own copy of any data — so in a four-fork program, all 16 eventual processes hold their own private versions of every global. Suppose the parent’s global n holds 4, the number of forks it is about to make. The child’s copy also holds 4, and if the child sets its n to 0 — its return code, say — the parent’s n is untouched at 4. Sixteen processes, sixteen private values, zero communication. A child that execs throws its copy away with the rest of the address space. A child that keeps running is a second, independent holder of the same starting state. The next lesson asks the heretical question that this waste invites: what if the copy were never made at all — what if the two simply shared?',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE · UGC NET: the two repeat marks',
    text: 'The GATE CSE S8 and UGC NET U5 exam lines treat the fork-count question and the return-code question as repeat marks. The counting method that survives every variant: count the edges — one edge per fork actually executed — and remember that every process standing before a plain fork executes it. Then read the listing for the two census-changers. A wait() between forks collapses the count toward n + 1. And an exec() changes a process’s program but never changes the count of processes.',
  },
]

// ==================== seat 22 — part-os22-c.ts ====================

// ---------------------------------------------------------------------------
// SVG builder for lesson 2.2 (part c): THE /BIN/LS WALK PANEL
// Vivid warm palette only (blue/indigo forbidden): structure #2563eb, primary
// text #1e293b, mid #64748b, captions #059669, teal #334155, connectors #d97706,
// accent #7c3aed, warning #dc2626, fills #e2e8f0 / #e2e8f0, separators #94a3b8.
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
  const rail = `<line x1="55" y1="82" x2="55" y2="388" stroke="#94a3b8" stroke-width="1.6"/>`
  const rows = steps
    .map((s, i) => {
      const y = 70 + i * 55
      return (
        `<circle cx="55" cy="${y}" r="12" fill="#7c3aed"/>` +
        `<text x="55" y="${y + 4}" text-anchor="middle" ${font} font-size="12" font-weight="bold" fill="#ffffff">${s.n}</text>` +
        `<text x="82" y="${y}" ${font} font-size="13" font-weight="bold" fill="#1e293b">${s.t}</text>` +
        `<text x="82" y="${y + 18}" ${font} font-size="11.5" fill="#334155">${s.d}</text>` +
        `<text x="726" y="${y}" text-anchor="end" ${font} font-size="10.5" fill="#059669">${s.who}</text>` +
        (s.door
          ? `<rect x="738" y="${y - 10}" width="26" height="20" rx="3" fill="none" stroke="#d97706" stroke-width="1.4"/>` +
            `<circle cx="757" cy="${y}" r="1.8" fill="#d97706"/>`
          : '')
      )
    })
    .join('')
  const header =
    `<text x="30" y="32" ${font} font-size="13.5" font-weight="bold" fill="#1e293b">the fold, walked syscall by syscall</text>` +
    `<rect x="470" y="16" width="24" height="18" rx="3" fill="none" stroke="#d97706" stroke-width="1.3"/>` +
    `<circle cx="488" cy="25" r="1.6" fill="#d97706"/>` +
    `<text x="502" y="30" ${font} font-size="11" fill="#059669">a doorway crossing: user mode → kernel → back</text>`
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
    text: 'Collect the lesson into one motion. Creation the Unix way is a two-step: **copy, then replace**. fork() copies — the whole address space, plus the open files, the privileges, the scheduling attributes. It returns twice: 0 in the child and the child’s pid in the parent, that single integer being the only difference between the two. exec() replaces — it overlays the copy with a new program, our flagship being execlp(“/bin/ls”, “ls”, NULL), and it does not return control unless an error occurs. Between the steps there is room to work. After them there is a handshake: wait() takes the parent off the ready queue until the child’s exit(), and the parent then resumes from the wait call, having collected the child’s pid and, if it asked, its exit status.',
  },
  {
    kind: 'para',
    text: 'The alternatives were stated honestly all along, and they belong in the summary as much as the fold does. The child may never exec at all — two concurrent copies of one program, each with its own copy of any data, is a legitimate design, and it is the engine of the arithmetic: plain forks double, giving 2ⁿ processes in all — 2ⁿ − 1 of them children — while a wait() between every two forks collapses the census to n + 1, because the parent will not fork again until the current child has been reaped. The parent may skip the wait. Those children are orphans, adopted and reaped up the tree, at the systemd root where chapter 1’s boot tour ended. And the whole discipline may be traded for Windows’ single step. CreateProcess() loads a specified program into the child at creation, inherits no address space, and expects no fewer than ten parameters where fork() expects none — with WaitForSingleObject() standing where wait() stands.',
  },
  {
    kind: 'para',
    text: 'One question is now loaded, and the next lesson pulls the trigger. The fold’s cost is the copy: an entire address space is duplicated so that one of the two processes can immediately throw most of the duplication away. What if the copy step were skipped? What if the two executions simply shared one address space, one code, one data, one heap, one set of open files, keeping only private stacks and registers apiece? That lighter execution unit is the **thread**, and the own-versus-share census that defines it is lesson 2.3’s work (its Java-side craft belongs to the Java Programming course; its census belongs here). The machine that runs all of this — the cores, the memory the copies live in — is the machine the shelf’s computer-organization course owns. The gates beneath it are digital logic’s. And the fundamentals course, chapter 5, was the first to name the system software that manages it. For this lesson the manager’s creation story is complete: every process you will ever see in a ps -el listing descends, by fork and exec, from the one process that booted first.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two-step is the honesty',
    text: 'The fold looks clumsy next to a one-call creation, and the clumsiness is the point. Copy-then-replace lets a process create a child it can immediately talk to — they begin identical — lets the child furnish the new program’s environment in the gap, and lets each step fail separately. fork can fail with no child created. exec can fail with the child still a working copy. Windows folds the same powers into one call’s ten parameters. Neither design is free; each is honest about where the complexity lives.',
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
        explain: 'This is the return-code census. The only difference between the two processes at the seam is the value fork() returns — 0 in the child, the child’s pid in the parent, and −1 only when no child was created. “Both see the child’s pid” fails because the child needs a way to know it is the copy, and 0 is that badge. The swapped option inverts the roles and breaks the standard child branch, which tests the value against zero. The both-see-0 option invents a delivery job for wait() — wait() collects an exit status and returns a terminated child’s pid, but it is not how the parent learns the fork’s return. The last option would leave the parent unable to name its child, which is precisely what the positive return is for.',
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
        explain: 'exec() replaces the process’s memory space with a new program. The binary /bin/ls is loaded into memory, destroying the memory image of the program that made the call, so exec() does not return control unless an error occurs — while the pid, the parent link and the inherited open files survive the overlay. The sibling and fresh-child options describe creation, and creating processes is fork()’s job, not exec()’s. The copy option likewise smuggles in a fork. The suspend-and-resume option describes the wait() side of the handshake — what the parent does — not what exec does to the caller.',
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
        explain: 'That is the zombie census. The process has terminated, but its entry in the process table must remain until the parent calls wait(), because the entry is where the exit status is kept; once the parent waits, the pid and the entry are released. The orphan is the mirror case — a living child whose parent terminated first — and it gets adopted near the root. Cascading termination is the policy of removing children together with a terminating parent, not the leftover of a dead child. A daemon is a service process that keeps running, not a dead one awaiting a reap. Swapping removes a live process from memory to disk and back — it has nothing to do with a terminated process’s table entry.',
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
      (b) => `<rect x="40" y="${b.y}" width="200" height="58" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`,
    )
    .join('')
  const sharedTexts = sharedBoxes
    .map((b) =>
      b.lines
        .map(
          (t, i) =>
            `<text x="140" y="${b.y + 33 + i * 18}" text-anchor="middle" font-size="12.5" fill="#1e293b">${t}</text>`,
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
        `<text x="302" y="${l.y + 20}" font-size="13" font-weight="bold" fill="#1e293b">${l.title}</text>`,
    )
    .join('')
  const laneChips = lanes
    .map((l) =>
      chips
        .map(
          (c) =>
            `<rect x="${c.x}" y="${l.y + 32}" width="${c.w}" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/><text x="${c.x + c.w / 2}" y="${l.y + 52}" text-anchor="middle" font-size="12" fill="#1e293b">${c.label}</text>`,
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
    <text x="390" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">One address space, three threads — what is drawn once, what is drawn per lane</text>
    <rect x="16" y="38" width="748" height="398" rx="10" fill="#e2e8f0" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.5"/>
    <text x="28" y="58" font-size="12.5" fill="#334155">the process — ONE address space</text>
    <text x="140" y="78" text-anchor="middle" font-size="12" fill="#059669">shared — drawn once</text>
    ${sharedRects}
    ${sharedTexts}
    ${laneRects}
    ${laneTitles}
    ${laneChips}
    ${connectors}
    <text x="264" y="226" text-anchor="middle" font-size="11.5" fill="#d97706">shares</text>
    <rect x="40" y="440" width="14" height="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="60" y="451" font-size="12" fill="#1e293b">shared — drawn once for the whole process</text>
    <rect x="350" y="440" width="14" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="370" y="451" font-size="12" fill="#1e293b">owned — one private copy per thread</text>
  </g>
</svg>`
}

function os23InterleavingSvg(): string {
  const x0 = 66
  const step = 67
  const w = 59
  const lanes = [
    { key: 'U', y: 72, fill: '#e2e8f0', stroke: '#2563eb' },
    { key: 'F', y: 122, fill: '#e2e8f0', stroke: '#7c3aed' },
    { key: 'R', y: 172, fill: '#e2e8f0', stroke: '#334155' },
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
        `<rect x="${x0}" y="${l.y}" width="678" height="34" fill="none" stroke="#94a3b8" stroke-width="1"/>`,
    )
    .join('')
  const laneLabels = [
    { name: 'UI', y: 93 },
    { name: 'fetch', y: 143 },
    { name: 'render', y: 193 },
  ]
    .map(
      (l) =>
        `<text x="54" y="${l.y}" text-anchor="end" font-size="12.5" fill="#1e293b">${l.name}</text>`,
    )
    .join('')
  const sliceRects = plan
    .map((p) => {
      const l = lanes.find((t) => t.key === p.k)!
      const x = x0 + (p.c - 1) * step
      return `<rect x="${x}" y="${l.y}" width="${w}" height="34" fill="${l.fill}" stroke="${l.stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${l.y + 21}" text-anchor="middle" font-size="12" fill="#1e293b">${p.k}</text>`
    })
    .join('')
  const colNums = plan
    .map(
      (p) =>
        `<text x="${x0 + (p.c - 1) * step + w / 2}" y="222" text-anchor="middle" font-size="12" fill="#059669">${p.c}</text>`,
    )
    .join('')
  const blockX = x0 + 5 * step - 4
  const replyX = x0 + 8 * step - 4
  const legend = [
    { x: 440, fill: '#e2e8f0', stroke: '#2563eb', label: 'U = UI' },
    { x: 556, fill: '#e2e8f0', stroke: '#7c3aed', label: 'F = fetch' },
    { x: 646, fill: '#e2e8f0', stroke: '#334155', label: 'R = render' },
  ]
    .map(
      (k) =>
        `<rect x="${k.x}" y="32" width="14" height="14" fill="${k.fill}" stroke="${k.stroke}" stroke-width="1.5"/><text x="${k.x + 20}" y="44" font-size="12" fill="#1e293b">${k.label}</text>`,
    )
    .join('')
  return `<svg viewBox="0 0 780 280" role="img" aria-label="Interleaving ladder: on a single core, ten numbered time slices alternate among three browser threads — UI, fetch, and render; the fetch thread blocks on the network after slice five so the core switches to UI, the reply arrives before slice nine so fetch returns, and exactly one thread executes at any instant.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The interleaving ladder — one core, three browser threads</text>
    ${legend}
    ${trackRects}
    ${laneLabels}
    ${sliceRects}
    ${colNums}
    <line x1="${blockX}" y1="64" x2="${blockX}" y2="214" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="${blockX}" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">fetch blocks → core switches to UI</text>
    <line x1="${replyX}" y1="64" x2="${replyX}" y2="214" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="${replyX}" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">reply arrives → fetch returns</text>
    <rect x="60" y="234" width="684" height="30" rx="8" fill="#e2e8f0" fill-opacity="0.35" stroke="#2563eb" stroke-width="1.5"/>
    <text x="402" y="254" text-anchor="middle" font-size="12.5" fill="#334155">the ONE core — at every instant exactly one of the three threads executes</text>
  </g>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

