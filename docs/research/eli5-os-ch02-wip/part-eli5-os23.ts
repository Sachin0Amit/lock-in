import type { Block, Lesson } from '../../src/data/library/types'
export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'From Copying to Sharing',
  },
  {
    kind: 'para',
    text: 'Lesson 2.2 ended with a big honest question. Here it is in small words. When a process calls fork(), the kernel hands the child a copy of the parent’s entire address space — the code section, the data section, the heap, the open files, the lot. Copying the whole house is the one trick fork() knows how to do. Now feel the price. We counted it in 2.2: n plain forks from one parent create $2^{n}$ processes in all. So 3 forks leave 8 processes walking around. And 4 forks leave 16, of which 15 are children. Suppose the job you really want is small: keep the window alive while one slow download finishes. Paying for fifteen fresh address spaces for that is a very strange bargain. It is like copying your whole house just so a friend can read one letter. That is the question 2.2 left hanging. This lesson exists to answer it.',
  },
  {
    kind: 'para',
    text: 'So what is the operating system’s honest answer? The answer is called a **thread**. A thread is a little execution worker that lives INSIDE one address space — the one big memory home the process owns. Picture one big kitchen. Each cook in it owns a small private kit: a **stack** (a private notepad of calls), a **register set** (the values in the cook’s hands right now), a **program counter** (the next step that cook will do), and a **stack pointer** (the place-mark in that notepad). Everything else, the cooks borrow from the process they belong to. A traditional process — the kind we have studied since 2.1 — has a single thread of control: one program counter, one call chain, one life. A multithreaded process keeps the one address space, and keeps several such workers inside it. Each one can run a different part of the program at the same logical moment. The process remains the container of resources. The thread becomes the unit the CPU actually executes. Chapter 1 promised that the manager multiplexes the machine among competing activities. The thread is the finer grain that promise was always pointing at.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — thread',
    text: 'A thread is a basic unit of CPU utilization. It comprises a thread id, a program counter, a register set, and a stack. It shares with the other threads of the same process the code section, the data section, and the other operating-system resources of the process — such as open files and signals. A traditional single-threaded process has exactly one such unit; a multithreaded process has several, and can therefore perform more than one task at a time. In five-year-old words: a thread is one cook working in one shared kitchen. The cook owns a private notepad, private hands, and a private next-step, all their own. The recipe book, the pantry and the big table are shared by every cook in the kitchen.',
  },
  {
    kind: 'para',
    text: 'Now look at the ladder we have climbed. A program is the quiet thing — an executable file on disk, doing nothing until someone runs it, exactly as 2.1 defined the pair. A process is that program made active: a program counter plus the resources it holds. A thread is the active unit made finer still. It is just the execution — the doing — lifted out on its own, as a thing the manager can schedule. Each rung down the ladder shares more and owns less. Two programs share nothing. Two processes each get a copied house. The threads of one process share one house, like a big family under one roof. The chapter’s whole direction of travel is the direction of sharing, and this lesson is its centre of gravity.',
  },
  {
    kind: 'para',
    text: 'A word on where this sits on the shelf, so the borders stay honest. The machine beneath — what a core is, how several cores share a memory system — is computer organization’s territory. The gates that make a core tick were the digital-logic book’s. We borrow those results and go no deeper than “a core executes one instruction stream at a time”. The craft of writing concurrent Java belongs to the Java Programming course. This chapter owns the concepts; that course owns the idiom. And everything about making threads cooperate safely — the locks, the semaphores, the rendezvous — is chapter 4 of this very book, already knocking at the door. Lesson 2.3’s job is the middle story: what a thread IS, what it owns, what it shares, what that buys, and what it costs.',
  },
  {
    kind: 'heading',
    text: 'The Own/Share Census: Mine and Ours',
  },
  {
    kind: 'para',
    text: 'Start with the **own column** — the things a thread keeps private. It is short, and everything in it exists for one reason: it is the minimum a CPU needs to run that lane. A thread owns its stack — the private chain of call frames where its function calls, its locals, and its return addresses live. It owns its register set — the working values its arithmetic is holding right now. It owns its program counter — the address of its next instruction. And it owns its stack pointer — the mark of where it stands in its own stack. The reference anatomy adds a fifth item to the kit: the **thread id**, the name tag the system knows the lane by. That is the entire own column — stack, registers, program counter, stack pointer, thread id — and nothing else. Every byte not on that list is shared.',
  },
  {
    kind: 'para',
    text: 'Why is each owned item private? Every one has a hard reason. Two threads executing the same program must be able to stand at different instructions — one painting pixels halfway through its loop, one waiting inside a network read. So the program counter cannot be shared. Each thread’s functions must be able to call and return on their own. So each needs its own stack and its own stack pointer: thread A’s call chain is thread B’s business only by explicit agreement, never by accident. And the registers are the thread’s hands. If two threads shared one pair of hands, every slice boundary would corrupt the other’s half-done arithmetic. Here is the short version. The own column is exactly the state a context switch must save and restore. You met this list in 2.1, as the CPU registers and the program counter inside the PCB. The thread simply repeats the pattern one level down.',
  },
  {
    kind: 'para',
    text: 'Now the **share column** — everything else, drawn once per process, not once per thread. One copy for the whole kitchen, like one pantry every cook reaches into. The threads share the **code section** — the program text — because they are all executing the same program, and read-only text copied three times would buy nothing. They share the **data section**: the globals declared outside any function. One variable, one address, and every thread’s writes are visible to every other thread’s reads. They share the **heap** — the storage that malloc and new carve — so an object created by one thread is reachable by all of them. And they share the process’s other resources: the **open files** and the **signals**. The last two are the deep ones. A file opened by one thread is already open for its siblings — one descriptor table. And a signal aimed at the process is the whole process’s problem. Which thread actually catches it is a question 2.4 will name when it tours the threading issues.',
  },
  {
    kind: 'para',
    text: 'The memory map makes the census visible. A single-threaded process, in the classic Linux layout 2.1 toured, carries one code segment, one data segment, one heap — and one stack. Make the process multithreaded, and the map does not copy the front of the house. It grows the back of it. Each thread adds its own stack region, laid out separately inside the same address space. So the map of a three-thread process reads: one code, one data, one heap, three stacks. That is the whole design in one line of accounting — a shared city, with a private study bolted on for every resident.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. The thread anatomy. One process, one address space. The shared column — code section, data section (globals), heap, open files, signals — is drawn once, while each of the three thread lanes (UI, fetch, render) owns its private registers, PC, stack, stack pointer and thread id. The dashed connectors mark that every lane reaches into the shared column.',
    svg: os23ThreadAnatomySvg(),
  },
  {
    kind: 'para',
    text: 'Linux makes the census explicit at the system-call level, and that is worth a paragraph, because it shows the design is a dial, not a law of nature. Where fork() copies, clone() creates a new task and lets the caller say, flag by flag, how much will be shared. CLONE_VM shares the memory space. CLONE_FILES shares the open files. CLONE_SIGHAND shares the signal handlers. Pass the sharing flags, and you have created, in effect, a thread — a new flow of control pointing at the parent’s data structures rather than owning fresh copies of them. Pass none of them, and clone() collapses back into fork()’s behaviour. Linux itself does not even insist on the two words. It calls every flow of control a task, one task_struct each — the very structure 2.1 met as the process control block — and lets the flags decide how much a new task shares.',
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
      'So the fetch thread’s stack holds its own call chain — the network library’s frames, its local buffers. The render thread’s stack holds a completely different chain of paint calls. Neither cook can peek at the other’s notepad. That privacy is what the own column buys.',
      'Now read the shared side: those sections are drawn once for the whole process. When the fetch thread writes downloaded bytes into a heap buffer, the render thread can read that same buffer afterwards. Same address, same address space, no copying, no message. Sharing is why the write is visible at all.',
      'Check the connectors: every lane reaches the shared column, because every thread executes the shared code and reads and writes the shared data. The arrows are dashed for a reason. Sharing is an open door — not a wall, and not a promise of order.',
      'Hence the census in one breath: a thread owns its stack, its registers, its program counter, its stack pointer. The threads of a process share the code section, the data section, the heap, the open files and the signals.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — two cooks, one kitchen',
    text: 'Picture two cooks hired to run one restaurant kitchen. Each cook owns a knife roll and a station checklist — private tools, private progress — because two cooks cannot share one knife in the middle of a chop. But the pantry, the stove, the order rail? Shared. One copy, no duplication. A thread is a cook. The process is the kitchen. The own column is the knife roll. The share column is the pantry. And notice the honesty hiding in the picture: two cooks can reach for the same pan at the same moment. The pantry has no locks. Hold that thought. It is the last section of this lesson.',
  },
  {
    kind: 'heading',
    text: 'Why Threads? Four Good Reasons',
  },
  {
    kind: 'para',
    text: 'Why would an operating system go to all this trouble? Building a second unit of execution inside the process takes machinery: creating these lanes, scheduling them, switching between them. The reference census prices the design in four benefits. We take them in order, and honestly — including where each one is over-quoted. Say the names first. The paragraphs will put prices on them.',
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
    text: '**Responsiveness** is the benefit you have already felt, whether or not you knew its name. An interactive program can stay alive even while part of it is blocked or busy in a lengthy operation — if that lengthy operation lives in a separate thread. The UI thread keeps taking clicks and repainting while the worker is busy — like a waiter who keeps greeting guests while a helper chops in the back. Now picture a single-threaded browser. Every download would freeze it solid for the whole ride. Such a browser would be unusable, and it would have died in the market years ago. A browser whose fetch blocks only the fetch thread keeps answering the user the whole time. This quality matters most exactly where users feel it most — in the design of user interfaces, and in every program with a window and a network. Our flagship example is already on stage: the three browser threads of Figure 1 — UI, network fetch, render. We will price them first on one core, and then on four.',
  },
  {
    kind: 'para',
    text: '**Resource sharing** is the second benefit, and it is really the census read as a gift. Two processes can share memory, but only through techniques they must arrange explicitly — the shared-memory and message-passing machinery that 2.4 will name in full when it tours inter-process communication. Threads need to arrange nothing. They were born in the same house, so the doors are already open. They share the memory and the resources of their process by default, because they all live inside it. What does that default buy? One address space can host several different threads of activity, each with its own job, all reading and writing the same data without a single explicit transfer. The photo editor whose filter thread writes into the same pixel buffer the UI thread displays is not doing anything clever. It is simply using the share column.',
  },
  {
    kind: 'para',
    text: '**Economy** is the third benefit, and it is priced against 2.2 directly. Allocating memory and resources for process creation is costly — we counted the forks. Creating a thread is cheaper, because most of what a thread needs already exists: the address space is standing, the code is loaded, the files are open. The classic demonstration is the web server. The old pattern — it was in common use before threads became popular — ran the server as a process that forked a fresh process per request. Every client paid for an entire address-space copy. A multithreaded server instead keeps one address space and creates a thread per request. The same job is serviced, and nothing doubles and nothing is copied. The pattern reaches into the kernel itself. Linux boots with several kernel threads, each minding a specific job — managing devices, memory management, interrupt handling. And ps -ef on a running system will show kthreadd, pid 2, the parent of all other kernel threads. One honesty the reference text insists on, and so do we: gauging the difference in overhead empirically is difficult. So we price the benefit qualitatively — cheaper, never “so many times cheaper”.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Historical — the server that forked for a living',
    text: 'Before threads were common, a busy web server handled each client by forking a child process to serve the request, then returning to listen for the next one. It worked — a perfectly correct use of everything 2.2 taught. And it was expensive. Process creation is time-consuming and resource-intensive. And if the new process will perform the same tasks as the old one, the copy buys almost nothing. The threaded server keeps its listening thread and spawns a servicing thread instead. The address space is paid for once, and every request after that pays only for a lane. The correctness never changed — the economics did.',
  },
  {
    kind: 'para',
    text: '**Scalability** is the fourth benefit, and it is the one the machine had to grow into. On a multiprocessor — a multicore chip, where each core appears to the operating system as a separate CPU — threads can run in parallel, one per core. A single-threaded process can run on only one processor, no matter how many sit idle beside it. A process with four threads can occupy four cores at once. But that sentence smuggles in a distinction, and the next section owes you that distinction in full: what “in parallel” actually means, and what a single core does instead. Before we define the terms, look at what a single core actually does. This picture is the vocabulary everything else will use.',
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
      'Take the ladder one slice at a time. Slices 1 and 3: the UI thread runs. It has a click to answer, a cursor to blink, a window to keep alive. Slice 2: the fetch thread sends the request for the page. Slice 4: the render thread paints whatever content is already in memory.',
      'So far the core has only been taking turns — around and around the three lanes, one slice each. Now slice 5. The fetch thread asks to read the network reply, and the reply has not arrived yet. The fetch thread blocks right there, mid-slice, still holding its private kit.',
      'Now comes the moment that makes threads worth their machinery. The blocked fetch thread parks its registers, and the core moves to the UI thread for slice 6. The window keeps answering while the download waits. The user sees a live browser. The census sees one core, three lanes, and a lot of fast switching.',
      'Check slices 7 and 8: render and UI run while fetch is still parked. Blocked is not destroyed — it is only waiting for its event. Before slice 9 the reply arrives (the amber mark). Fetch becomes eligible again, and slice 9 runs it, carrying the bytes home. Slice 10 lets render paint them.',
      'Hence the single-core honesty in one line: across all ten slices, there was never an instant with two executing threads. The core interleaved the lanes so quickly that the illusion of simultaneity is perfect. But it is an illusion. The next section gives it its proper name.',
    ],
  },
  {
    kind: 'para',
    text: 'That ladder is the pinned truth of this whole territory: on one core, the threads of a process still run one at a time. **Concurrency**, on a single core, is the appearance of simultaneous execution, manufactured by interleaving. **Parallelism** is actual simultaneous execution, and it needs multiple cores. A multicore machine runs threads truly in parallel. A single core only interleaves them — however fast, however convincing. The next section makes the distinction formal, prices it, and then re-runs this very browser on a machine with four cores, so you can hold the two pictures side by side.',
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
    U: { fill: '#e2e8f0', stroke: '#2563eb' },
    F: { fill: '#e2e8f0', stroke: '#7c3aed' },
    R: { fill: '#e2e8f0', stroke: '#334155' },
    os: { fill: '#e2e8f0', stroke: '#d97706' },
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
        `<text x="54" y="${c.y + 21}" text-anchor="end" font-size="12.5" fill="#1e293b">${c.name}</text><rect x="${x0}" y="${c.y}" width="678" height="34" fill="none" stroke="#94a3b8" stroke-width="1"/>`,
    )
    .join('')
  const sliceRects = panel
    .map((p) =>
      p.cols
        .map((c) => {
          const s = style[p.k]
          const x = x0 + (c - 1) * step
          return `<rect x="${x}" y="${cores[p.core].y}" width="${w}" height="34" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${cores[p.core].y + 21}" text-anchor="middle" font-size="12" fill="#1e293b">${p.k}</text>`
        })
        .join(''),
    )
    .join('')
  const colNums = Array.from({ length: 10 }, (_, i) => i + 1)
    .map(
      (c) =>
        `<text x="${x0 + (c - 1) * step + w / 2}" y="252" text-anchor="middle" font-size="12" fill="#059669">${c}</text>`,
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
        `<rect x="${l.x}" y="32" width="14" height="14" fill="${style[l.k].fill}" stroke="${style[l.k].stroke}" stroke-width="1.5"/><text x="${l.x + 20}" y="44" font-size="12" fill="#1e293b">${l.label}</text>`,
    )
    .join('')
  const instantX = x0 + 2 * step - 4
  return `<svg viewBox="0 0 780 292" role="img" aria-label="Multicore panel: four core timelines. The UI thread runs on core 0, the fetch thread on core 1 where it is blocked on the network through the middle columns until the reply arrives, the render thread on core 2, and other processes on core 3. A highlighted instant shows three browser threads executing simultaneously.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The same three threads on four cores — truly parallel</text>
    ${legend}
    <rect x="${instantX - 4}" y="54" width="${w + 8}" height="190" fill="#94a3b8" fill-opacity="0.18"/>
    ${coreLabels}
    ${sliceRects}
    <rect x="399" y="108" width="197" height="38" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="497" y="124" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">fetch blocked</text>
    <text x="497" y="140" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">on the network</text>
    ${colNums}
    <text x="${instantX + w / 2}" y="272" text-anchor="middle" font-size="12" fill="#334155">one instant — three browser threads executing at the same time</text>
    <text x="740" y="272" text-anchor="end" font-size="12" fill="#059669">time →</text>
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
    <text x="380" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">What a switch pays — thread switch vs process switch</text>
    <text x="70" y="72" font-size="13" font-weight="bold" fill="#334155">a thread switch (two threads, same process)</text>
    <rect x="${segA.x}" y="${bar1Y}" width="${segA.w}" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#1e293b">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar1Y}" width="${segB.w}" height="44" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#1e293b">reload the next thread’s registers</text>
    <text x="512" y="${bar1Y + 22}" font-size="11.5" fill="#334155">address space unchanged</text>
    <text x="512" y="${bar1Y + 38}" font-size="11.5" fill="#334155">— no page-table swap</text>
    <line x1="${segA.x + segA.w + 2}" y1="${bar1Y}" x2="${segA.x + segA.w + 2}" y2="${bar2Y + 44}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="${segB.x + segB.w + 2}" y1="${bar1Y}" x2="${segB.x + segB.w + 2}" y2="${bar2Y + 44}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="281" y="148" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">same register work</text>
    <text x="70" y="158" font-size="13" font-weight="bold" fill="#dc2626">a process switch (two processes)</text>
    <rect x="${segA.x}" y="${bar2Y}" width="${segA.w}" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#1e293b">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar2Y}" width="${segB.w}" height="44" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#1e293b">reload the next process’s registers</text>
    <rect x="${segC.x}" y="${bar2Y}" width="${segC.w}" height="44" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 18}" text-anchor="middle" font-size="11.5" fill="#dc2626">swap the page tables</text>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 34}" text-anchor="middle" font-size="11.5" fill="#dc2626">— a whole new address space</text>
    <text x="${segC.x + segC.w / 2}" y="232" text-anchor="middle" font-size="12" fill="#dc2626">↑ the extra block is the whole story</text>
    <text x="380" y="258" text-anchor="middle" font-size="12" fill="#64748b">not to scale — a census of what is paid, not a timing chart</text>
    <text x="380" y="276" text-anchor="middle" font-size="12" fill="#059669">gauging the real overhead empirically is notoriously difficult</text>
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
    text: 'Step back from the ladder for one moment, and ask what the single core was really doing in Illustration 2. It was not executing three things — it cannot. It was executing one thing at a time. It was like one child playing with three toys by taking very fast turns. It only chose so quickly and so fairly that all three stories moved forward at once. That behaviour — many tasks making progress on hardware that holds fewer of them than there are tasks — deserves a name. And the name is the point of this section.',
  },
  {
    kind: 'para',
    text: 'The census, stated flat. A concurrent system supports more than one task by allowing all the tasks to make progress: the appearance of simultaneous execution. A parallel system performs more than one task simultaneously: actual simultaneous execution, at the same instant, on different cores. In five-year-old words: concurrency is friends taking fast turns with one toy. Parallelism is each friend holding their own toy at the very same moment. Concurrency is about structure — many tasks in flight. Parallelism is about hardware — many cores to fly them on. And the two are independent. You can have concurrency without parallelism: that is exactly what a single core manufactures by interleaving. And — the quieter half of the truth — a program can be spread over many cores and still gain little, if the work itself does not divide.',
  },
  {
    kind: 'para',
    text: 'Notice carefully what the distinction does NOT say. It does not say a single core runs threads simultaneously by slicing them thinly enough. No slice is thin enough to make one core into two. It does not say a multicore machine always runs your four threads in parallel. The scheduler may have other processes to serve, other priorities to honour, or no reason to spread you around. And it does not say concurrency is a consolation prize. A single-core machine running your UI, fetch and render concurrently is doing exactly what you hired the threads for — keeping every lane alive. Concurrency is the program’s property. Parallelism is the machine’s gift.',
  },
  {
    kind: 'para',
    text: 'The distinction has history, and the history explains why the words are so careful. Before multiprocessor and multicore architectures arrived, virtually every computer system had a single processor. CPU schedulers were designed to provide a specific illusion: parallelism manufactured by rapidly switching between processes, so that each one makes progress. Those processes were running concurrently — but never in parallel. The old honesty is worth repeating, precisely because it is still the single-core honesty. The ladder of Illustration 2 is the whole trick, and it predates multicore machines by decades.',
  },
  {
    kind: 'para',
    text: 'Now run the reference scenario, and watch the same program meet two machines. An application with four threads — T1, T2, T3, T4 — runs on a system with a single computing core. The execution of the threads is interleaved over time: T1, then T2, then T3, then T4, then T1 again, around and around. The core is capable of executing only one thread at a time. Now the same four threads run on a system with multiple cores. The system assigns a separate thread to each core, and the threads execute genuinely at once. Same program, same four threads. Two machines, two different truths. Which one you get is a fact about hardware. Whether you can use it is a fact about the program.',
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
    text: '“The threads run concurrently” is a claim about the program: several tasks are in flight, each making progress. “The threads run in parallel” is a claim about the machine: several cores held them at the same instant. Exam questions live in the gap between the claims. A multithreaded program on one core is always concurrent, never parallel. On four cores it is concurrent and parallel — precisely for the instants its threads hold distinct cores. Read every option with the two claims kept separate. Then the trap options — usually the word “simultaneous” attached to a single core — fall away on their own.',
  },
  {
    kind: 'para',
    text: 'Parallelism itself comes in two named flavours, and the census wants both. They name the two axes on which work can be spread. Data parallelism distributes subsets of the same data across multiple computing cores and performs the same operation on each core. In five-year-old words: one picture to colour, cut into strips, and every child colours a strip the same way. Task parallelism distributes not the data but the tasks — the threads themselves — across the cores, each thread performing a unique operation; the threads may be operating on the same data or on different data. In five-year-old words: one child colours, another child counts the crayons — two different jobs, maybe over the very same table. The two flavours are not mutually exclusive. A real application may in fact run a hybrid of both.',
  },
  {
    kind: 'para',
    text: 'Make the two flavours concrete with one array, walked twice. Version one — data parallelism. The array of elements is split in half. Thread A, on core 0, sums the first half. Thread B, on core 1, sums the second half. The two partial results are added at the end. One operation, distributed data — the axis of distribution is the data itself. Version two — task parallelism. One thread walks the array computing its average. A second thread, on another core, walks the same array computing its spread. Two different operations, possibly over the very same data — two answers for the price of one pass. Here the axis of distribution is the task. When an examiner hands you a scenario, first ask which axis was cut: the data, or the task list. The label follows immediately.',
  },
  {
    kind: 'para',
    text: 'And the multicore gift is not free. The reference text prices the programming challenge in five areas. We name them, because they are the honest invoice that ships with every core count. Identifying tasks: examining applications to find areas that can be divided into separate, concurrent — ideally independent — tasks that can run in parallel on individual cores. Balance: ensuring the divided tasks perform equal work of equal value, since a core spent on a trivial task is a core wasted. Data splitting: dividing the data the tasks access and manipulate. Data dependency: when one task depends on another’s data, their execution must be arranged to respect that order — chapter 4’s rendezvous, named here, solved there. Testing and debugging: a parallel program has many different possible execution paths, and a bug that appears on only one interleaving of them is its own discipline to reproduce. And beyond all five, the serial remainder of a program caps the gain from added cores. The more cores you buy, the more the undivided fraction dominates the runtime. That cap is the principle Amdahl’s Law makes precise. We state it qualitatively, and leave the formula for the moment you need it.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam lens — the distinction examiners re-test',
    text: 'The GATE CSE operating-systems line and the UGC NET unit that carries it both re-ask this pair, usually as a scenario: “a four-thread program on a dual-core machine — concurrent, parallel, or both?” The honest answer: concurrent always, because four tasks are in flight making progress. Parallel only for the instants when two of them hold the two cores at once. On a single core, the same program is concurrent and never parallel — interleaving is not simultaneity, however fast the slices. Any option that claims a single core “runs threads in parallel” is bait. Take the census reading instead.',
  },
  {
    kind: 'heading',
    text: 'The Switch-Cost Honesty, Priced on a Browser',
  },
  {
    kind: 'para',
    text: 'Now the accountant’s question. What does a switch between two threads of the same process actually pay, compared with a switch between two processes? Again the census — and it turns on one phrase: address space. A thread context switch must save the outgoing thread’s registers, program counter, and stack pointer, and load the incoming thread’s. That is essentially the whole bill, because the address space does not change. The whole house stays put — only the cook at the stove changes. The page tables stay exactly as they are. The same code section, the same data section, the same heap remain mapped, and the incoming thread is already standing inside them. A process switch pays everything a thread switch pays — registers, program counter, stack pointer — and then pays the address-space change too. The kernel must swap the page tables over to the new process’s mapping before the new process’s first instruction can even make sense. It is the difference between changing drivers in a parked car and changing cars entirely.',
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
          'The timer, or a blocking call like the fetch thread’s network read, ends the outgoing thread’s turn. The thread is not destroyed. It is merely off the core, its lane parked with its state intact.',
      },
      {
        label: 'Save the private kit',
        formula: 'save: registers · PC · SP',
        explanation:
          'The kernel copies the outgoing thread’s register set, program counter and stack pointer into that thread’s own small control structure. It is the own column written down — the analogue of the PCB, one level down.',
      },
      {
        label: 'Point at the same house',
        explanation:
          'The address space is untouched. The page tables still describe this process’s code, data and heap. No swap, no new mapping — because the incoming thread lives in the same process and shares all of it.',
      },
      {
        label: 'Load the next kit',
        formula: 'load: registers · PC · SP',
        explanation:
          'The incoming thread’s saved kit is restored into the hardware. The core resumes at that thread’s saved program counter — mid-function, mid-call-chain, as if nothing had happened.',
      },
      {
        label: 'Count the bill',
        explanation:
          'The whole transaction touched the private kit only. A process switch repeats every one of these steps, then adds the address-space change — the page-table swap — the heavy line item the thread switch never pays.',
      },
    ],
    result: 'A thread switch saves and restores the own column and leaves the share column mapped. A process switch pays the same bill, and then the address-space change on top.',
  },
  {
    kind: 'para',
    text: 'Why is the address-space change the heavy line item? Because the page tables are the process’s fingerprint on the machine: the mapping that says which virtual addresses land in which physical pages. After a swap, addresses that were warm are suddenly meaningless, and the memory system starts cold. Every first touch of the new space has to be re-established through the new mapping. We will not print a timing ratio. The reference text itself cautions that gauging the difference empirically is difficult. The direction of the census is what matters, and it is pinned: a thread context switch does not change the address space, so it is cheaper than a process switch — and the process switch pays the address-space change too.',
  },
  {
    kind: 'para',
    text: 'One clarifying honesty, because students trip on it. “Cheaper” does not mean “free”. And it does not mean thread switches are rare. A busy multithreaded browser switches lanes constantly — that is the very mechanism of its concurrency — and every switch pays the save-and-restore of the private kit. The claim is comparative, not absolute. For the same two pieces of work, moving between them inside one address space is cheaper than moving between them across two. The economy benefit and the switch-cost honesty are the same sentence said twice: once at creation time, once at switch time.',
  },
  {
    kind: 'para',
    text: 'The same ledger gives us the heavyweight/lightweight census, and it is a pair to recite under exam pressure. A process is the heavyweight: an address space, plus the resources that hang off it — the files, the signals, the whole inventory 2.1 catalogued in the process control block. A thread is a lightweight execution unit inside that address space. It carries its own private kit — stack, registers, program counter, stack pointer — and borrows every heavy thing. In five-year-old words: the process is the whole house; the thread is one person living in it. This is why 2.2’s economics flip when threads enter the story. Forking duplicates the heavyweight. Creating a thread duplicates almost nothing, because there is almost nothing in the own column to duplicate.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — the address space is the house; the thread just lives there',
    text: 'Keep the two ledgers separate in your head. The creation ledger: a new process needs a new address space — a copy under fork(), a fresh load under CreateProcess() — while a new thread needs only a new stack and register kit, because the house is already built. The switching ledger: moving between processes re-fingerprints the machine. Moving between threads does not. When an examiner asks why threads are called lightweight, the full answer is both ledgers, not just one.',
  },
  {
    kind: 'para',
    text: 'A forward pointer, so the border stays honest. We have treated threads as something the machine simply hands you. How user threads map onto kernel threads — whether many ride on one kernel thread, or each gets its own — is 2.4’s census of the multithreading models. That changes who does the interleaving, and what can run in parallel. It does not change the distinction itself. Keep the vocabulary of this section. 2.4 will reuse every word of it.',
  },
  {
    kind: 'para',
    text: 'Time to pay the browser twice. We left it on the single-core ladder of Illustration 2: UI, fetch, render interleaved, one thread per instant, the illusion holding perfectly. Now the multicore machine asks its pinned question. What changes when the same three threads meet four cores — and what, honestly, does not?',
  },
  {
    kind: 'para',
    text: 'First, the lesson the single core teaches, stated so it cannot be misread. The browser stayed responsive on one core BECAUSE the fetch blocked a thread, not the process. When the network read stalled, only the fetch lane parked. The process — the address space, the files, the other two lanes — kept its standing, and the core simply switched to the UI thread. In a single-threaded browser, the same stall would have blocked the whole process: no UI, no repaints, a frozen window for the entire round trip. The thread boundary is what quarantined the wait. That is responsiveness priced to the cent. It is not any magic parallelism on one core — of which there is none. It is containment of blocking inside one lane, while the rest of the house stays standing.',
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
      'Take the four lanes of the panel. Nothing about the program changed. The same three threads, the same shared address space, the same own/share census. What changed is the machine underneath: four cores, each appearing to the operating system as a separate CPU it can schedule onto.',
      'So follow the highlighted instant. The UI thread executes on core 0, the fetch thread on core 1, and the render thread on core 2 — all at the same instant. That moment was impossible on the ladder. Here it is an ordinary moment. This is actual simultaneous execution, the definition of parallelism. It is what the scalability benefit was promising all along.',
      'Now the middle columns. The fetch thread blocks on the network just as before, and core 1 simply serves other work until the reply arrives. Blocking still quarantines to the lane. And on a multicore machine the quarantine costs even less, because the other threads were never waiting behind it anyway.',
      'Check core 3: the browser does not own the machine. Other processes hold that core, exactly as the single-core law of 2.1 requires. Only one process runs on any core at any instant, and many more are ready and waiting behind it.',
      'Hence the pair of pictures that closes the census: one core gave us interleaving — an illusion of simultaneity, however fast; four cores give us parallelism — the real thing, for every instant the scheduler grants it.',
    ],
  },
  {
    kind: 'para',
    text: 'Look closely at what the cores buy the browser at the highlighted instant. The render thread is repainting while the fetch thread is copying bytes while the UI thread is answering a click — three genuine instruction streams at one genuine moment. On the ladder, render could only run in the gaps that fetch and UI left. On the panel it runs regardless. For CPU-heavy work — the photo editor’s filter, a video decoder’s colour pass — that difference is the whole product. The same program that interleaved on one core occupies several at once, and the elapsed time falls accordingly. Data parallelism and task parallelism, the two flavours above, are simply the two ways of spending those cores deliberately.',
  },
  {
    kind: 'para',
    text: 'Price it from the user’s chair too, because two pictures deserve two readings. On the single-core ladder the browser was never dead, but it was never more than one thing at a time. Every paint waited for its slice. Every slice waited its turn. And a long render pass made everything else queue behind it. On the four-core panel the same actions overlap: the paint proceeds while the fetch streams, and the click lands immediately. The user feels this as smoothness. The census names it parallelism — several streams executing in the same instant, which no interleaving, however fast, can fake.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes before we close the territory. First, parallel instants are granted, not guaranteed. How many of the four cores the browser’s threads hold at any moment is the scheduler’s business, and the discipline of scheduling belongs to chapter 3 — we name its queues and go no further. Second, even granted cores, a program divides only as well as it divides. The browser’s three threads parallelize nicely because they are largely independent. A program whose parts must run in step gains little from extra cores. The census never promised that multicore was a multiplier. It promised that multicore was an opportunity — and the program decides whether the opportunity is taken.',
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
        `<rect x="60" y="${136 + i * 36}" width="250" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/><text x="185" y="${156 + i * 36}" text-anchor="middle" font-size="12.5" fill="#1e293b">${t}</text>`,
    )
    .join('')
  const shareChips = shareItems
    .map(
      (t, i) =>
        `<rect x="410" y="${136 + i * 36}" width="250" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><text x="535" y="${156 + i * 36}" text-anchor="middle" font-size="12.5" fill="#1e293b">${t}</text>`,
    )
    .join('')
  return `<svg viewBox="0 0 720 388" role="img" aria-label="Own versus share audit: a thread owns its stack, registers, program counter, stack pointer and thread id; all threads of the process share the code section, data section, heap, open files and signals; the share column has no walls.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The auditor’s census — own column vs share column</text>
    <rect x="170" y="38" width="380" height="34" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="360" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">one process — one address space</text>
    <line x1="300" y1="74" x2="185" y2="98" stroke="#d97706" stroke-width="1.2"/>
    <polygon points="185,100 195,92 197,102" fill="#d97706"/>
    <line x1="420" y1="74" x2="535" y2="98" stroke="#d97706" stroke-width="1.2"/>
    <polygon points="535,100 525,92 523,102" fill="#d97706"/>
    <rect x="30" y="100" width="310" height="224" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
    <text x="185" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">OWNED — one per thread</text>
    ${ownChips}
    <rect x="380" y="100" width="310" height="224" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
    <text x="535" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">SHARED — drawn once</text>
    ${shareChips}
    <line x1="360" y1="100" x2="360" y2="324" stroke="#94a3b8" stroke-width="2"/>
    <text x="360" y="344" text-anchor="middle" font-size="12" fill="#dc2626">the share column has no walls</text>
    <text x="360" y="368" text-anchor="middle" font-size="12.5" fill="#334155">the share column is the thread’s whole point — and its whole danger (chapter 4)</text>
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
    text: 'So far the share column has read like a gift. One address space, everyone inside it, communication by simply writing the same memory. Now read the invoice. The shared data has no walls. Say the fetch thread and the UI thread both touch the same global — the fetch thread updating a byte counter as the download grows, the UI thread reading that counter to draw a progress bar. Nothing in the anatomy forces those touches to happen in a sensible order. Two threads, one variable, and the interleaving decides the outcome. The very census that made concurrency cheap also made outcomes order-dependent.',
  },
  {
    kind: 'para',
    text: 'Here is the smallest honest example, and we deliberately leave it broken. A global counter g holds 5. Two threads each execute g = g + 1 — read g, add one, write g back. Run them interleaved on one core, and both increments can land on the same read. Thread A reads 5. Thread B reads 5. Thread A writes 6. Thread B writes 6. Two increments, one unit of progress. The update is lost, nothing crashed, and nothing told you. In five-year-old words: two children grab the last cookie at the same moment, but only one cookie leaves the plate. This is the **race condition**, and it is the price of the wall-less share column. The moment two threads’ read-modify-write sequences can interleave on shared data, the result can depend on the interleaving. The faster the machine and the more cores it has, the more interleavings there are to go wrong.',
  },
  {
    kind: 'para',
    text: 'The repair does not belong to this lesson. Synchronization — the locks, the semaphores, the rendezvous that make threads take turns on shared data — is chapter 4’s whole territory. We name the problem now precisely so that chapter 4’s arrival feels inevitable, not ornamental. The bounded buffer that 2.4 will set up as the classic shared-memory rendezvous is the same story at production scale: producers and consumers sharing a ring of slots, and needing — exactly as the lost increment above needs — an arrangement about order. And what does the own/share census give you? The ability to say precisely WHICH memory needs the arrangement: the share column, and only the share column. The own column — each thread’s stack, registers, program counter — is private by construction. A private thing never races with itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Warning — sharing is a door that swings both ways',
    text: 'Every benefit priced in this lesson has a shadow. Responsiveness quarantines blocking — and spreads writes across lanes that may finish in any order. Resource sharing makes communication free — and makes interference free too. Economy gives you many lanes for almost nothing — and multiplies the interleavings that can collide on the shared data. The share column is the thread’s whole point AND its whole danger. And there is no version of the design that keeps the first while declining the second. Chapter 4 exists because of that AND.',
  },
  {
    kind: 'figure',
    caption: 'Figure 5. The auditor’s census, drawn as an audit board: the own column (stack, registers, program counter, stack pointer, thread id — private, one per thread) beside the share column (code section, data section, heap, open files, signals — one copy for the whole process). The divider between the panels carries the lesson’s last honesty: the share column has no walls.',
    svg: os23OwnShareAuditSvg(),
  },
  {
    kind: 'para',
    text: 'A closing lens, because this seat serves two live exam lines. The GATE CSE operating-systems paper and the UGC NET unit that carries it both re-test this territory, and two census items are repeat marks. First, the own/share census. Given an item — the heap, the registers, the open files — say owned or shared, instantly and exactly. Examiners love to swap one item between the columns and watch the pattern-matcher stumble. The stack pointer is a favourite bait, precisely because “pointer” sounds like something shared. Second, the concurrency/parallelism distinction. Any scenario that names a thread count and a core count is asking which claim the machine supports — in flight, or simultaneous. Both marks are pure census: no arithmetic, no derivation, just the two columns recited clean.',
  },
  {
    kind: 'para',
    text: 'And so the thread takes its place in the chapter’s story. Lesson 2.1 taught the process: an active entity, a program counter plus the resources it holds, with the PCB as the repository of everything needed to restart it. Lesson 2.2 taught creation: fork() copies, exec() overlays, wait() pairs, and the arithmetic of doubling. Lesson 2.3 has taught the finer grain: the own column and the share column, the four benefits, concurrency versus parallelism, the cheapness of the switch, and the wall-less danger that arrives with all of it. One question now stands in the doorway: how do you actually CREATE and HERD these threads? The libraries — POSIX Pthreads, the Windows API, the Java API — are 2.4’s census. And they bring their own honest questions: which model maps user threads onto kernel threads, and what each mapping costs. The door is open. Walk through it with the census in hand.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'thread',
        def: 'a basic unit of CPU utilization inside a process: one worker that owns a small private kit — stack, registers, program counter, stack pointer, thread id — and works inside a share column it does not own',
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
        def: 'the benefit that an interactive program keeps running — keeps answering the user — even while another thread is blocked or busy',
      },
      {
        term: 'resource sharing',
        def: 'the benefit that threads share the memory and resources of their process by default, with no special arrangement needed',
      },
      {
        term: 'economy',
        def: 'the benefit that making and switching a thread costs less than making and switching a process — no address-space copy at creation, no page-table swap at switch time',
      },
      {
        term: 'scalability',
        def: 'the benefit that on a multicore machine threads can run truly in parallel, one per core — a single-threaded process can use only one core',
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
          'You can recite the own column by heart now: the stack, the register set, the program counter, the stack pointer (plus the thread id). So the register set is owned, and (D) is correct. The code section (A) is shared, because every thread executes the same program text. The heap (B) is shared, so an object one thread creates is reachable by all of them. The open files (C) are shared process resources — a file one thread opens is already open for its siblings. The globals (E) are the data section, the very picture of shared state. Anything not in the own column is in the share column.',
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
          'The headline of the story is that the user is still being answered while a lengthy operation runs elsewhere. That is responsiveness — the benefit that matters most in user-interface design — so (E) is correct. Economy (A) is real, but it prices the creation-time ledger, not what the user is feeling here. Resource sharing (B) is true of every multithreaded program; it is the default census, not the effect being demonstrated. Scalability (C) is a multicore claim, and nothing in the story says how many cores are involved. The responsiveness would hold even on a single core, by interleaving. Virtualization (D) is not one of the four benefits of the census at all — it is bait borrowed from another chapter.',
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
          'A single core is capable of executing only one thread at a time. No slice is thin enough to make one core into two. So (C) holds: at every instant, exactly one of the four threads has the core, and the rapid interleaving creates the appearance — the illusion — of simultaneous execution. Concurrent, never parallel. (A) claims actual parallelism, which requires multiple cores. (B) describes sequential execution, not concurrent execution: interleaving rotates slices among the ready threads rather than draining them one by one. (D) invents a half-parallelism a single core cannot grant. (E) is nonsense under the census: a thread lives inside its process’s address space and is never relocated between processes.',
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
          'A thread context switch does not change the address space. Both threads live in the same process, so the page tables stay mapped and the swap simply never happens — (A) is the census. The switch does pay the private-kit bill: it saves the outgoing thread’s registers, program counter and stack pointer, and loads the incoming ones. So (B) and (C) describe work that IS paid, and must be. (D) is the over-claim: cheaper is comparative, not free — a busy browser pays the kit save-and-restore at every lane change. (E) scrambles the ledger: the page-table swap is the process switch’s extra line item, one the thread switch never pays at any rate.',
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
          'The pinned pair: a process is an address space plus the resources that hang off it — files, signals, the PCB’s whole inventory. And a thread is a lightweight execution unit inside that address space, carrying only its private kit. So (B) is correct. (A) inverts the pair: the private kit is precisely the light part. (C) erases the distinction this lesson is built on: a traditional process has exactly one thread of control, but a multithreaded process has several. (D) contradicts 2.2 — fork() hands the child a copy of the parent’s address space, which is exactly the heavyweight price. (E) inverts ownership: the address space belongs to the process, and the threads are its residents, not its landlords.',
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
              'Take the rule that generates both columns at once: a thread owns exactly its private execution kit — everything the CPU needs to run that lane, and nothing else.',
              'So the own column takes (a) the stack, (c) the program counter, and (f) the register set — with the stack pointer riding along with the stack, and the thread id completing the kit.',
              'Now the share column takes the process’s resources: (b) the heap, (d) the code section, (e) the open files, (g) the signals, and (h) the global. The data section is exactly the globals declared outside any function.',
              'Check the borderline items honestly. The heap is shared even when an object is private in spirit, because the memory is reachable by every thread in the process. And the open files are shared even if only one thread ever reads one, because the descriptor table belongs to the process.',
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
              'Take the four benefits as a checklist — responsiveness, resource sharing, economy, scalability — and read each scenario for the axis it is priced on.',
              'So (b) is responsiveness: the interface keeps answering the user while a lengthy operation runs in another thread. That is the classic user-interface benefit, and it works even on a single core.',
              'Now (a) is economy: process creation is time-consuming and resource-intensive, and the threaded server pays for one address space instead of a copy per request. And (d) is resource sharing: the threads share memory by default, so no explicit shared-memory or message-passing arrangement is ever needed.',
              'Check (c): scalability. A single-threaded process can run on only one processor, however many are available, while the encoder’s four threads occupy four cores truly in parallel.',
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
              'Now (b): at any instant of slices 6 through 8, exactly one thread executes. That is the single-core law: one thread on the core at any instant. The fetch thread is parked: blocked on the network, off the core but not destroyed, its private kit saved.',
              'Check (c): the UI thread runs at slice 6 because the fetch thread blocked on its read, and the core switched lanes. Blocking quarantines to the thread, not the process. A single-threaded browser would have blocked the whole process instead — window and all.',
              'Hence the one-line census: one core, ten slices, never more than one executing thread at a time — concurrent throughout, parallel never.',
            ],
            answer: '(a) slices 2, 5 and 9; (b) exactly one thread at any instant, fetch is blocked waiting on the network; (c) the fetch thread blocked, so the core switched to the UI lane.',
          },
          {
            q: 'Write the switch-cost ledger as a comparison. (a) What does a context switch between two threads of the same process pay? (b) What does a switch between two processes pay on top of that? (c) Why does the extra line item never appear in the thread switch?',
            solution: [
              'Take the private kit as the unit of account: registers, program counter, stack pointer — the own column, exactly what a switch must save and restore.',
              'So (a): the thread switch pays the save-and-restore of the two kits — the outgoing thread’s registers, PC and SP written down, the incoming thread’s loaded back.',
              'Now (b): the process switch pays that same register bill, and then the address-space change. The page tables are swapped over to the new process’s mapping before its first instruction can make sense. The ledger reads: process switch = thread switch + address-space change.',
              'Check (c): the extra item never appears, because both threads live in ONE address space. The page tables already describe the incoming thread’s code, data and heap, so nothing needs remapping. The house never changes; only the residents do.',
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
              'So (a): 4 plain forks give $2^{4} = 16$ processes in all, of which 15 are children. Every request paid for a full copy of the address space — the heavyweight census at its heaviest.',
              'Now (b): with a wait() between every two forks, the parent moves off the ready queue until the child terminates. The chain never doubles, and the census collapses to n + 1 — so 4 forks with waits give 5 processes at any moment.',
              'Check (c): design B creates ONE process and adds a thread per request. The address space is paid for once. Each request thread owns only its private kit — stack, registers, program counter, stack pointer — while sharing the code section, the data section, the heap, the open files and the signals with every sibling.',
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
              'Check (c): on a single core, neither design runs in parallel at all. The threads are interleaved — concurrent, but never parallel. The classification of the WORK does not change; the machine’s honesty does.',
              'Hence the flip: (a) becomes task parallelism if each strip receives a different operation — one brightened, one sharpened. (b) becomes data parallelism if both threads apply the SAME operation to different halves of the data. And on one core, both designs remain honest concurrency — the illusion, never the thing.',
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
    out += `<text x="${p.x + 116}" y="22" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="#334155">${p.title}</text>`
    out += `<rect x="${p.x}" y="32" width="232" height="80" rx="6" fill="#e2e8f0" fill-opacity="0.4" stroke="#94a3b8" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="50" ${font} font-size="12" fill="#059669">user space</text>`
    out += `<rect x="${p.x}" y="168" width="232" height="80" rx="6" fill="#e2e8f0" fill-opacity="0.4" stroke="#94a3b8" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="186" ${font} font-size="12" fill="#059669">kernel space</text>`
    for (const u of p.users) {
      out += `<rect x="${u.cx - userW / 2}" y="78" width="${userW}" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
      out += `<text x="${u.cx}" y="94" text-anchor="middle" ${font} font-size="12" fill="#1e293b">${u.label}</text>`
    }
    for (const k of p.kernels) {
      out += `<rect x="${k.cx - kernelW / 2}" y="210" width="${kernelW}" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
      out += `<text x="${k.cx}" y="226" text-anchor="middle" ${font} font-size="12" fill="#1e293b">${k.label}</text>`
    }
    for (const a of p.arrows) {
      out += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24model)"/>`
    }
    out += `<text x="${p.x + 116}" y="272" text-anchor="middle" ${font} font-size="12" fill="${p.danger ? '#dc2626' : '#1e293b'}">${p.note1}</text>`
    out += `<text x="${p.x + 116}" y="288" text-anchor="middle" ${font} font-size="12" fill="#334155">${p.note2}</text>`
  }
  out += '</svg>'
  return out
}

export function os24IpcCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const slotX = [41, 119, 197, 275]
  let slots = ''
  for (let i = 0; i < 4; i++) {
    slots += `<rect x="${slotX[i]}" y="140" width="64" height="44" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    slots += `<text x="${slotX[i] + 32}" y="166" text-anchor="middle" ${font} font-size="12" fill="#1e293b">slot ${i}</text>`
  }
  const chipY = [156, 182, 208]
  let chips = ''
  for (let i = 0; i < 3; i++) {
    chips += `<rect x="542" y="${chipY[i]}" width="56" height="20" rx="3" fill="#e2e8f0" stroke="#d97706" stroke-width="1"/>`
    chips += `<text x="570" y="${chipY[i] + 14}" text-anchor="middle" ${font} font-size="12" fill="#1e293b">m${i}</text>`
  }
  return `<svg viewBox="0 0 760 312" role="img" aria-label="The IPC census: a producer and a consumer share a bounded ring of four slots, with the producer walking slots 0, 1, 2, 3 and wrapping back to 0; beside it, two processes exchange messages indirectly through a shared mailbox holding three queued messages.">
  <defs>
    <marker id="m24ipcA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
    <marker id="m24ipcO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#7c3aed"/></marker>
  </defs>
  <text x="190" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#334155">shared memory — the bounded ring</text>
  <rect x="24" y="44" width="110" height="30" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="79" y="63" text-anchor="middle" ${font} font-size="12" fill="#1e293b">producer</text>
  <rect x="246" y="44" width="110" height="30" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="301" y="63" text-anchor="middle" ${font} font-size="12" fill="#1e293b">consumer</text>
  <line x1="79" y1="74" x2="73" y2="136" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="95" y="106" ${font} font-size="12" fill="#059669">writes at in</text>
  <line x1="307" y1="136" x2="301" y2="74" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="283" y="106" text-anchor="end" ${font} font-size="12" fill="#059669">reads at out</text>
  ${slots}
  <line x1="106" y1="162" x2="117" y2="162" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="184" y1="162" x2="195" y2="162" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="262" y1="162" x2="273" y2="162" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <path d="M 307 184 L 307 206 Q 307 214 299 214 L 81 214 Q 73 214 73 206 L 73 186" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="190" y="232" text-anchor="middle" ${font} font-size="12" fill="#7c3aed">wrap: (3 + 1) mod 4 = 0</text>
  <text x="190" y="258" text-anchor="middle" ${font} font-size="12" fill="#059669">empty: in == out · full: (in + 1) mod 4 == out</text>
  <text x="190" y="278" text-anchor="middle" ${font} font-size="12" fill="#059669">the classic ring holds at most 3 items</text>
  <text x="570" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#334155">message passing — mailboxes</text>
  <rect x="400" y="56" width="104" height="32" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="452" y="76" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process A</text>
  <rect x="636" y="56" width="104" height="32" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="688" y="76" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process B</text>
  <rect x="530" y="128" width="80" height="124" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="570" y="146" text-anchor="middle" ${font} font-size="12" fill="#1e293b">mailbox A</text>
  ${chips}
  <path d="M452,88 L452,112 L560,112 L560,127" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="506" y="104" text-anchor="middle" ${font} font-size="12" fill="#059669">send(A, message)</text>
  <path d="M580,128 L580,100 L688,100 L688,90" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="640" y="122" text-anchor="middle" ${font} font-size="12" fill="#059669">receive(A, message)</text>
  <text x="570" y="278" text-anchor="middle" ${font} font-size="12" fill="#059669">a link exists only if both share the mailbox</text>
  <text x="570" y="298" text-anchor="middle" ${font} font-size="12" fill="#059669">direct variant: send(P, message) names the peer</text>
  <text x="570" y="258" text-anchor="middle" ${font} font-size="12" fill="#059669">buffering: zero · bounded · unbounded</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'os-threads-sharing',
  number: '2.3',
  title: 'Threads: Sharing the Address Space',
  concepts: ['the own/share census: owned stack, registers, PC; shared code, data, heap, files', 'the four benefits: responsiveness, resource sharing, economy, scalability', 'concurrency versus parallelism: the appearance and the actuality', 'the single-core interleaving honesty', 'the switch-cost honesty: no address-space change for a thread switch', 'the heavyweight/lightweight pair: process and thread'],
  objectives: ['recite the own/share census — what a thread owns and what it shares — and audit any thread layout with it', 'price the four benefits — responsiveness, resource sharing, economy, scalability — on real examples', 'tell concurrent and parallel execution apart, honestly', 'explain why the UI stays responsive when a worker thread blocks', 'compare the cost of a thread switch with the cost of a process switch', 'name the race problem that sharing creates, without solving it'],
  prerequisites: ['os-fork-exec-creation', 'os-the-process-concept', 'os-the-structures-census'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

