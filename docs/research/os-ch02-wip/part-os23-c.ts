import type { Block } from '../../../src/data/library/types'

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
