import type { Block } from '../../../src/data/library/types'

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
