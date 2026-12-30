import type { Block, Lesson } from '../../src/data/library/types'
export const blocks2Ra: Block[] = [
  { kind: 'para', text: 'Unit 2 is complete. Well done, you. Four lessons sit behind you — the process concept, fork and exec, threads, and the libraries with their models and their pipes. Each seat banked a flagship census, and the chapter engine has verified every number in it. This closing lesson, 2.R, is the completion review, and it introduces nothing new. It re-counts the whole unit. It re-connects the pieces. It re-tests you. Then it hands the unit on to the chapters waiting for it. Think of tidying your room after play. You lay every toy on the bed and count it. That is a review. It is not a victory lap. What you counted either settles neatly on its shelf, or it quietly evaporates. Which one happens is decided by how honestly you test yourself against censuses you once knew cold. Can you still say them without peeking? This lesson finds out.' },
  { kind: 'para', text: 'Before the counting starts, one honest paragraph about where this unit sits in the book. Chapter 1 named the manager’s services and structures, and two of those names are load-bearing here. §1.2’s system calls are the doorway — the one door every program knocks on — and fork() and exec() walk through it. And §1.4’s boot tour ended at systemd, which turned out to be this chapter’s process-tree root. On the wider shelf, the computer-fundamentals book’s chapter 5 already named system software, so this chapter never re-derives it. DLD built the gates. COA owns the machine beneath. The concurrency craft itself — synchronized blocks and executor pools — belongs to Java Programming, which we cross-reference by name and decline to pre-empt. Two doors stand open ahead of us. Chapter 3 will discipline the ready queue this unit lined up. Chapter 4 will guard the shared buffer this unit built. Both are named below. Neither is solved here.' },
  { kind: 'callout', tone: 'insight', title: 'What a completion review owes you', text: 'Three debts, no more. First, an accurate census — every number re-stated, nothing rounded, nothing dropped. Second, an honest map — every seat connected to its neighbours, no concept left floating alone. Third, a graded self-test — questions answered cold, and keys that tell you the truth about what you know. The GATE CSE S8 and UGC NET U5 lines are live for this book, and this unit feeds them directly. Fork counting, state transitions and the own/share census are repeat marks. A review that flatters you is a review that fails you.' },
  { kind: 'heading', text: 'The Unit Census — Four Seats, Four Flagships' },
  { kind: 'para', text: 'Begin the way the unit began: by counting. Counting a thing out loud is how you show you own it. Each of the four seats banked one engine-verified flagship, and a completion review restates all four in a single pass. Why? Because a census you cannot recite is a census you do not own. Read the four paragraphs below as if the book were closed. Then check yourself against the summary table that follows them. Every number here was pinned before this lesson was written. Nothing is approximated, and nothing is new.' },
  { kind: 'para', text: 'Seat 2.1 gave us the process concept. A program is a passive entity, an executable file on disk — like a storybook shut on its shelf. A process is an active entity, a program counter plus the resources it holds — the story being read right now. The active thing lives inside a census of five states — new, ready, running, waiting, terminated. Six named transitions join them. Admitted carries new to ready. Scheduler dispatch carries ready to running. Interrupt carries running back to ready. Exit carries running to terminated. I/O or event wait carries running into waiting. And I/O or event completion carries waiting back to ready. The single-core law governs the whole diagram: only one process can be running on any processor core at any instant, while many processes may be ready and waiting. Everything a process is — the execution point, the holdings, the history — is parked in the process control block. That block is the repository for all the data needed to start, or restart, a process. Linux names that repository task_struct, identifies each process by a unique integer pid, and roots the entire tree at systemd, the initial process that succeeded System V init. Scheduling earns exactly one sentence of preview here: the ready queue, the device queues and the job pool exist, and chapter 3 owns their discipline.' },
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
  { kind: 'para', text: 'Seat 2.2 gave us creation. fork() copies. Imagine a photocopier for programs: the child gets a copy of the parent’s address space, and both processes continue execution at the instruction after the call. The only difference between them is the return code. It is 0 in the child. It is the child’s pid — a positive integer — in the parent. It is −1 on error. The child inherits privileges, scheduling attributes and open files. Then it chooses one of two lives. Life one: keep running the parent’s code — two concurrent copies, each with its own copy of any data. Life two: fold into a new program. That is what execlp("/bin/ls", "ls", NULL) does — overlaying the child’s address space with /bin/ls, after which exec() does not return control unless an error occurs. The parent’s half of the bargain is wait(NULL), which moves it off the ready queue until the child terminates and signals exit(); the parent then resumes from the wait call. Windows runs the same idea in the opposite order. CreateProcess() loads a specified program into the child, with no address-space inheritance. So fork copies first and replaces later. CreateProcess loads first. And because each child may in turn create processes, the machine’s population is a tree with systemd at the root — §1.4’s boot tour returning as a data structure.' },
  { kind: 'derivation', title: 'The fork-count census, re-derived', statement: 'One parent makes n plain fork() calls, with no wait() anywhere. How many processes exist in all? And how many of those are children? Work it out again from scratch — do not merely recall it.', steps: [
    { label: 'Take one fork', formula: '2^1 = 2', explanation: 'One call returns twice: the parent and one child. Two living processes where a moment before there was one.' },
    { label: 'So each fork doubles', formula: '2 \\times 2 = 4', explanation: 'Every living process that reaches the next fork becomes two. So the census doubles at each call — nobody is exempt, and nobody forks only once.' },
    { label: 'Now n forks', formula: '2^{n}', explanation: 'After n plain forks the living census is two to the n. That is the parent plus every descendant the doublings produced.' },
    { label: 'Check the pins', formula: '2^3 = 8, \\quad 2^4 = 16', explanation: 'Three forks give 8 processes. Four give 16, and the banked pin says 15 of those 16 are children.' },
    { label: 'Hence subtract the parent', formula: '2^{n} - 1', explanation: 'Exactly one of the two-to-the-n processes is the original parent. So the children number two to the n, minus one.' },
  ], result: 'n plain forks create $2^{n}$ processes in all — the parent plus $2^{n} - 1$ children. Three forks give 8, four give 16 with 15 children. But with a wait() between every two forks the census collapses to $n + 1$: the parent waits, the chain never doubles, and three guarded forks give only 4.' },
  { kind: 'formula', name: 'The plain-fork census', latex: '2^{n}', note: 'n plain forks from one parent: 2ⁿ processes in all, and 2ⁿ − 1 of them are children — the count GATE numericals start from.' },
  { kind: 'formula', name: 'The wait-collapse census', latex: 'n + 1', note: 'a wait() between every two forks: the parent waits, so the chain never doubles — 3 guarded forks give 4 processes.' },
  { kind: 'para', text: 'Seat 2.3 gave us the sharing census. A process is heavyweight — an address space plus resources, a whole house. A thread is a lightweight execution unit inside that address space — one person working in one room of the house. Each thread owns its stack, its registers, its program counter and its stack pointer. And the threads of a process share the code section, the data section (the globals declared outside any function), the heap, the open files and the signals. The census pays a banked foursome of benefits. Responsiveness, because a UI thread keeps answering while work continues. Resource sharing, because one address space holds every thread. Economy, because creating a thread is cheaper than creating a process. And scalability, because on multicore the threads run truly in parallel. That last sentence must be carried carefully. Concurrency is the appearance of simultaneous execution — one core interleaving. Parallelism is actual simultaneous execution on multiple cores. A multicore machine runs truly in parallel; a single core only interleaves. The switch arithmetic follows the census directly. A thread context switch does not change the address space, so no page-table swap is paid. That makes it cheaper than a process switch, which pays the address-space change too.' },
  { kind: 'para', text: 'Seat 2.4 gave us the herding and the talking. Three main thread libraries exist. POSIX Pthreads is a specification — IEEE 1003.1c — rather than an implementation. The Windows API is kernel-level. The Java API is implemented on the host’s library, meaning the Windows API under the JVM on Windows and Pthreads on UNIX, Linux and macOS. The flagship that carried all three was the summation of 1..N, and the point was never the arithmetic. The totals come out identical whichever library herds the threads, because the task is the same task. Parents herd in two styles. Asynchronous threading lets the parent resume immediately — parent and child running independently, with little sharing. Synchronous threading makes the parent wait for all children to join before resuming, with significant data sharing. And the kernel mapping comes in three models. Many-to-one: many user threads on a single kernel thread. One-to-one: each user thread on its own kernel thread — the choice Linux and Windows made. And many-to-many: a pool of user threads onto a smaller-or-equal pool of kernel threads.' },
  { kind: 'para', text: 'The same seat then hid the herd, deliberately, because herding by hand does not scale. Thread pools create once and reuse, which is how the fork-per-request cost is avoided. OpenMP herds through compiler directives such as #pragma omp. And Grand Central Dispatch queues blocks on macOS and iOS. Five threading issues were named in one honest sentence each and left for their owning chapters: fork() and exec() semantics with threads in play — which address space survives? — signal delivery — which thread catches? — thread cancellation, thread-local storage, and scheduler activations. Processes talk two ways. Shared memory is the fast road. Our bounded buffer is a 4-slot ring walked by in = (in + 1) mod 4 — the producer visiting slots 0, 1, 2, 3 and back to 0, with a counter running 0…4 so that empty and full stay distinguishable. Message passing is the walled road: direct or indirect through mailboxes, blocking or non-blocking, with zero, finite or infinite buffering. Pipes are unidirectional — half-duplex — so bidirectional flow between two processes costs two pipes.' },
  { kind: 'equation', latex: '1 + 2 + 3 + \\cdots + N', note: 'The summation flagship: N = 5 sums to 15, N = 8 to 36, N = 10 to 55, and N = 100 to 5,050 — the same totals whichever library herds the threads. The arithmetic was never the point; the herding was. Can you say the four totals without looking?' },
  { kind: 'table', caption: 'The unit’s four flagships, one line each — the census to carry into any exam on this chapter.', head: ['Seat', 'The flagship census', 'The one-line law it banks'], rows: [
    ['2.1 The process concept', '5 states · 6 named transitions · an 8-field PCB (task_struct)', 'one process running per core at any instant; the program is passive, the process is active'],
    ['2.2 Fork and exec', 'returns 0 · child pid · −1 · the /bin/ls fold · 2ⁿ arithmetic', 'both continue after fork(); exec() returns only on error; a wait between forks collapses the census to n + 1'],
    ['2.3 Threads', 'owns stack, registers, PC, SP · shares code, data, heap, files, signals · 4 benefits', 'concurrency is appearance on one core; parallelism is simultaneity on many'],
    ['2.4 Libraries and IPC', '3 libraries · 3 models · pools, OpenMP, GCD · a 4-slot ring', 'Pthreads is IEEE 1003.1c, a specification; pipes are half-duplex — two for both ways'],
  ] },
  { kind: 'para', text: 'That is the whole census — four flagships, roughly a dozen numbers, all of them load-bearing somewhere later in the book. Say the four flagship names out loud before you read on. The self-test near the end of this lesson asks about exactly this material, ten questions deep. It is graded by completion rather than by impression. A census is either whole, or it is wrong. Before we connect the seats, then, here is the rehearsal — three questions, one per rung of the ladder that section 5 will climb in full. They are solved end to end, so the grading style is on the table before it ever counts.' },
  { kind: 'example', title: 'Illustration 1. The self-test worked, one question per rung', steps: [
    'Take the L1 question first — name the five states. The honest answer is one single breath: new, ready, running, waiting, terminated. Four out of five is a miss. A census is complete, or it is wrong.',
    'So the L2 question — a parent runs two fork() calls with a single wait() between them. What is the process census? The wait is the whole story. After the first fork the parent waits, so only the parent is alive to reach the second fork. Two children arrive one at a time. The census is n + 1 = 3 — never the plain 2² = 4 that unguarded forks would give.',
    'Now the L3 question — plan a media player’s threads. Four will do: a UI thread that keeps answering, a decode thread, an audio thread, and a fetch thread. Each one owns its stack, its registers, its program counter and its stack pointer. All four share the code section, the data section, the heap, the open files and the signals.',
    'Check the grading before you feel pleased. A rung scores only when its census is complete. The UI thread keeping the player responsive is the responsiveness benefit. One address space for all four is resource sharing. Cheap creation is economy. And on a multicore machine the four run truly in parallel — that is scalability. All four benefits, present and named.',
    'Hence the ladder’s shape: recall on the floor, combine in the middle, synthesize at the top. Section 5 climbs it in full with ten questions. This illustration was the rehearsal.',
  ], answer: 'L1: the five states, all five · L2: 3 processes — the wait-collapse n + 1 (plain forks would give 2² = 4) · L3: four threads, the own census four times over, the share census once for the process.' },
  { kind: 'callout', tone: 'exam', title: 'The repeat marks', text: 'GATE CSE S8 and UGC NET U5 draw from this unit year after year, and three censuses are repeat marks. Fork counting: plain 2ⁿ versus the wait-collapse n + 1. The state transitions: which named edge carries which state change. And the own/share census: what a thread keeps to itself versus what its siblings touch. All three appear in this lesson’s self-test, quiz and exercises — by design, not by accident. When a numerical asks how many processes a fragment of fork-laden code creates, read the waits first. Read the doublings second.' },
  { kind: 'terms', items: [
    { term: 'process', def: 'an active entity: a program counter plus the resources it holds. The program on disk that spawned it is the passive entity.' },
    { term: 'process control block (PCB)', def: 'the repository for all the data needed to start, or restart, a process. In Linux, it is the C structure task_struct, holding eight banked fields.' },
    { term: 'state census', def: 'five states — new, ready, running, waiting, terminated — joined by six named transitions, from admitted to I/O or event completion.' },
    { term: 'fork()', def: 'the creation call: the child gets a copy of the parent’s address space. Both continue at the instruction after the call. The only difference is the return code.' },
    { term: 'exec()', def: 'the overlay call: execlp("/bin/ls", "ls", NULL) replaces the calling process’s address space with a new program. It returns only on error.' },
    { term: 'wait()', def: 'the pairing call: wait(NULL) moves the parent off the ready queue until the child terminates. The parent then resumes from the wait call.' },
    { term: 'thread', def: 'a lightweight execution unit inside a process’s address space, owning its stack, registers, program counter and stack pointer.' },
    { term: 'own/share census', def: 'what a thread keeps to itself — stack, registers, program counter, stack pointer — versus what its siblings share: code, data, heap, open files, signals.' },
    { term: 'concurrency vs parallelism', def: 'concurrency is the appearance of simultaneous execution, one core interleaving; parallelism is actual simultaneous execution on multiple cores.' },
    { term: 'Pthreads', def: 'the POSIX thread specification, IEEE 1003.1c — a specification other libraries implement, not an implementation itself.' },
    { term: 'thread pool', def: 'create once, reuse: the implicit-threading answer to the fork-per-request cost. It works alongside OpenMP’s compiler directives and Grand Central Dispatch’s queues.' },
    { term: 'bounded buffer', def: 'the shared-memory rendezvous: a 4-slot ring walked by in = (in + 1) mod 4, its counter running 0…4 to tell empty from full — guarded in ch.4.' },
    { term: 'pipe', def: 'a unidirectional, half-duplex channel. Bidirectional flow between two processes costs two pipes.' },
  ] },
  { kind: 'heading', text: 'The Concept Map — One Honest Chain' },
  { kind: 'para', text: 'A census tells you what the unit holds. A map tells you why it holds together. The four seats are not four islands that happen to share a chapter number. They are one chain of dependencies, and the chain has a direction you can walk in a single breath. Chapter 1’s system-call doorway opens onto fork() and exec(). Those calls build the process tree. The tree’s nodes are processes, each one an eight-field PCB. The copy price of building processes that way motivates the thread’s sharing. The threads must be herded, and the libraries herd them. And the shared ground the threads now stand on — the bounded buffer above all — is exactly what chapter 4 must guard. One chain, five bridges, and every bridge carries a named load. The picture below draws the whole chain. Walk it with your finger, bridge by bridge.' },
  { kind: 'figure', caption: 'The unit map, read like a treasure trail. Chapter 1’s system-call doorway (top left, teal outline) opens onto seat 2.2’s fork and exec. The process tree carries a PCB at every node (seat 2.1). Fork’s copy price motivates seat 2.3’s sharing. The libraries of seat 2.4 herd the threads. And chapter 4 (bottom left) receives the shared buffer it must guard. The amber arrows name the five bridges. The chain runs in conceptual order, not lesson order.', svg: os2RUnitMapSvg() },
  { kind: 'para', text: 'Walk each bridge and name its load. The first bridge is the doorway itself. §1.2 said a process requests service from the operating system through system calls, and fork() and exec() are simply the two calls that matter most here — creation walks through the same doorway every other service does. The second bridge is the tree. fork() returns twice, and every return is a new node, so the machine’s population is literally a tree of PCBs with systemd at the root. The third bridge is economic. The tree is built by copying whole address spaces and then throwing most of the copy away when exec() overlays it, and that copy price is the entire motivation for seat 2.3 — a thread is what you get when you keep the sharing and refuse the copy. The fourth bridge is the herd. Threads left unmanaged are a liability, so the libraries — Pthreads, the Windows API, the Java API — and the models and the pools exist to organize them. The fifth bridge is the guard. The moment sharing exists, two threads can touch one datum at once, and the bounded buffer built in seat 2.4 is the classic shared ground. Chapter 4’s synchronization owns its rendezvous, which we name here and refuse to solve.' },
  { kind: 'para', text: 'Two honest notes about the map. First, its order is conceptual, not lesson order. The unit taught 2.1 before 2.2 because you needed to know what a process is before watching one be created. But the chain runs doorway, then creation, then tree, then sharing, then herding, then guarding — and the map draws it that way on purpose. Second, the chain is really a ring. The guard at the end is what makes the doorway at the beginning safe to walk through again. The next fork() a shell issues will pass through chapter 4’s disciplines on its way back into the tree. A chapter that ends by pointing at its own beginning has ended honestly.' },
  { kind: 'para', text: 'But no bridge is free, and a completion review that showed you only the map would be selling you something. Each of the unit’s four load-bearing mechanisms charges a toll, and the tolls deserve a ledger of their own. fork() buys its famous simplicity at the price of copying an entire address space it is about to discard. The one-to-one model buys real parallelism at the price of a kernel thread per user thread. Shared memory buys raw speed at the price of unsynchronised access — two writers, one datum, no guard yet. And message passing buys safety walls at the price of the kernel copying every message that crosses them. Four mechanisms, four gains, four prices, and no exceptions anywhere in the unit.' },
  { kind: 'figure', caption: 'The honest trades ledger. Four mechanisms sit on the left — fork(), the one-to-one model, shared memory, message passing — each with its gain in green ink set against its price in orange and red: the copy price, the kernel-thread cost, the unsynchronised danger, and the copies. The red line is the only price that bites without warning. It is the reason chapter 4 exists.', svg: os2RTradesLedgerSvg() },
  { kind: 'para', text: 'Read the ledger the way an accountant would. Gains on one side, prices on the other, and every decision is a decision about which price you would rather pay. Section 4 below reopens all four lines and argues each trade in full. The ledger here is the summary you should be able to redraw from memory on an exam morning, because it is the unit’s whole economics in one panel. Between the map and the ledger you now hold the unit in two glances — what connects to what, and what everything costs. Everything else in this lesson is testing, scheduling your forgetting, and handing the unit on.' },
]

// ==================== seat 2R — part-os2R-b.ts ====================

function os2RSelfTestSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 880 460" role="img" aria-label="The self-test grading panel: a three-rung ladder — L1 recall for questions 1 to 4, L2 combine for questions 5 to 7, L3 synthesize for questions 8 to 10 — beside a score strip out of ten with verdicts from 0 to 5 revisit the seats, 6 to 7 drill the forgettables, 8 to 9 strong, 10 unit closed; the honesty rules beneath.">
<defs><marker id="os2rLadderArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs>
<g ${fam}>
<text x="440" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE SELF-TEST GRADING PANEL — 10 QUESTIONS · 3 RUNGS · HONEST KEYS</text>
<line x1="48" y1="404" x2="48" y2="200" stroke="#d97706" stroke-width="2" marker-end="url(#os2rLadderArrow)"/>
<rect x="70" y="188" width="320" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
<text x="230" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">L3 · SYNTHESIZE · Q8–Q10</text>
<text x="230" y="236" text-anchor="middle" font-size="11" fill="#334155">plan threads · choose designs · draft the week</text>
<rect x="70" y="264" width="320" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
<text x="230" y="288" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">L2 · COMBINE · Q5–Q7</text>
<text x="230" y="312" text-anchor="middle" font-size="11" fill="#334155">fork counts · a two-wait state trace · the ring</text>
<rect x="70" y="340" width="320" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
<text x="230" y="364" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">L1 · RECALL · Q1–Q4</text>
<text x="230" y="388" text-anchor="middle" font-size="11" fill="#334155">the five states · fork’s returns · the libraries</text>
<text x="230" y="432" text-anchor="middle" font-size="11" fill="#059669">the ladder climbs: recall → combine → synthesize</text>
<text x="650" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">GRADE YOURSELF OUT OF 10</text>
<rect x="470" y="78" width="190" height="26" fill="#dc2626" fill-opacity="0.15" stroke="#dc2626" stroke-width="1.2"/>
<rect x="660" y="78" width="76" height="26" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.2"/>
<rect x="736" y="78" width="76" height="26" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-width="1.2"/>
<rect x="812" y="78" width="38" height="26" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.2"/>
<line x1="470" y1="104" x2="470" y2="112" stroke="#059669" stroke-width="1"/>
<line x1="546" y1="104" x2="546" y2="112" stroke="#059669" stroke-width="1"/>
<line x1="622" y1="104" x2="622" y2="112" stroke="#059669" stroke-width="1"/>
<line x1="698" y1="104" x2="698" y2="112" stroke="#059669" stroke-width="1"/>
<line x1="774" y1="104" x2="774" y2="112" stroke="#059669" stroke-width="1"/>
<line x1="850" y1="104" x2="850" y2="112" stroke="#059669" stroke-width="1"/>
<text x="470" y="126" text-anchor="middle" font-size="11" fill="#334155">0</text>
<text x="546" y="126" text-anchor="middle" font-size="11" fill="#334155">2</text>
<text x="622" y="126" text-anchor="middle" font-size="11" fill="#334155">4</text>
<text x="698" y="126" text-anchor="middle" font-size="11" fill="#334155">6</text>
<text x="774" y="126" text-anchor="middle" font-size="11" fill="#334155">8</text>
<text x="850" y="126" text-anchor="middle" font-size="11" fill="#334155">10</text>
<rect x="470" y="143" width="10" height="10" rx="2" fill="#dc2626" fill-opacity="0.8"/>
<text x="488" y="152" font-size="11.5" fill="#dc2626">0–5 · revisit — return to the seats your misses name</text>
<rect x="470" y="171" width="10" height="10" rx="2" fill="#7c3aed" fill-opacity="0.8"/>
<text x="488" y="180" font-size="11.5" fill="#7c3aed">6–7 · pass with gaps — drill the forgettables (§6)</text>
<rect x="470" y="199" width="10" height="10" rx="2" fill="#d97706" fill-opacity="0.8"/>
<text x="488" y="208" font-size="11.5" fill="#d97706">8–9 · strong — the one-week drill holds it</text>
<rect x="470" y="227" width="10" height="10" rx="2" fill="#2563eb" fill-opacity="0.8"/>
<text x="488" y="236" font-size="11.5" fill="#2563eb">10 · unit closed — walk to ch.3’s door</text>
<rect x="450" y="280" width="400" height="132" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>
<text x="650" y="304" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">THE HONESTY RULES</text>
<text x="650" y="328" text-anchor="middle" font-size="11" fill="#1e293b">a rung scores only when its census is complete</text>
<text x="650" y="350" text-anchor="middle" font-size="11" fill="#1e293b">half-recalled states are wrong states</text>
<text x="650" y="372" text-anchor="middle" font-size="11" fill="#1e293b">log every miss against its seat: 2.1 · 2.2 · 2.3 · 2.4</text>
<text x="650" y="394" text-anchor="middle" font-size="11" fill="#1e293b">the reader grades — the book keeps the keys</text>
</g>
</svg>`
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  { kind: 'para', text: 'Underneath the four seats run three descent lines, and seeing them is the difference between owning this unit and having memorized it. The seats are the unit’s table of contents. The bloodlines are its anatomy. A student who can recite the seats will pass a recall quiz tonight and fail the exam in a month. A student who sees the bloodlines will still have the material when chapter 4 leans back on it. Why? Because bloodlines carry. Can you name the three lines? You will meet each one below. Three lines run through everything above, and each gets a paragraph here and a walk-through in the illustration that follows.' },
  { kind: 'list', marker: 'disc', items: [
    'the ABSTRACTION line — program → process → thread, each step a finer unit of execution',
    'the ECONOMICS line — copy-then-replace versus share-outright versus reuse',
    'the DANGER line — concurrency → parallelism → the shared-data race',
  ] },
  { kind: 'para', text: 'Walk the abstraction line first, because it is the unit’s spine. At the left end sits a program: a passive entity, an executable file on disk, capable of nothing until something runs it. fork() plus exec() move you one step to the right. The program becomes a process — an active entity, a program counter plus the resources it holds, with everything a restart needs parked in an eight-field PCB. One step further right, the process splits. A thread is a lightweight execution unit inside that address space, owning a stack, registers, a program counter and a stack pointer — and nothing else. Each step is the same move: keep the execution, shed the baggage. The census at each step names exactly what survives the move. When an exam asks what a thread has that a process does not, the question is really asking which direction along this line you are walking.' },
  { kind: 'para', text: 'The economics line answers why anyone would take those steps. Creating a process the Unix way is copy-then-replace. fork() duplicates the entire address space. exec() throws almost all of it away. The /bin/ls flagship is the canonical receipt — a whole shell copied so that a directory lister could live in it. Creating a thread instead is share-outright: no address-space copy at all. One code section, one data section, one heap, many stacks. That is why the economy benefit is banked as creation cheaper than a process, and why a thread context switch skips the page-table swap that a process switch must pay. The third move is reuse. A thread pool creates its threads once and lends them out, because the fork-per-request cost would otherwise price a busy server out of existence. Copy, share, reuse — three answers to a single question: what does it cost to have work done by something else?' },
  { kind: 'para', text: 'The danger line is the one the unit kept refusing to finish, and the refusal was deliberate. Concurrency is where it starts. On a single core, two threads only appear to run at once — the core interleaves them, and the appearance is the product. Parallelism is the real thing: on multiple cores, actual simultaneous execution. And the single-core honesty cuts both ways — a multicore machine runs truly in parallel, a single core only interleaves. But the moment execution is concurrent or parallel and the executors share ground, the shared-data race becomes possible. And after seat 2.3 they always share ground: code, data, heap, open files, signals. Two writers, one datum — and the loser’s write simply evaporates. The race is named here, and it will be named again before the lesson ends, because naming a danger you refuse to solve is how a textbook keeps its promises.' },
  { kind: 'para', text: 'The race is owned by chapter 4, and the discipline of this book is to say so and stop. Chapter 4’s synchronization will build the guard — the rendezvous the bounded buffer needs. Until then, the honest position is that the buffer of seat 2.4 is a 4-slot ring that two parties can walk into a race. The Java-side craft — synchronized blocks and executor pools — belongs to Java Programming on this shelf, and we cross-reference it by name without borrowing its solutions. That book teaches how to use guards someone else built. This chapter owes you the guard’s reason. Review lessons that improvise solutions ahead of their chapter are teaching luck, and luck does not survive contact with an exam.' },
  { kind: 'example', title: 'Illustration 2. The three bloodlines walked through one task', steps: [
    'Take one task: a shell must list a directory. Before anything happens, /bin/ls is a program. It is a passive entity sitting on disk — an executable file that can do nothing tonight.',
    'So walk the abstraction line. fork() returns twice — 0 in the child, the child’s pid in the parent. The child immediately folds with execlp("/bin/ls", "ls", NULL), overlaying its copy with the lister. The passive program is now an active process — a program counter plus resources, resident in an eight-field PCB. And inside other kinds of processes, threads would be the finer unit still.',
    'Now walk the economics line. This particular creation paid copy-then-replace — the whole shell address space duplicated, then discarded at the overlay. A browser would have paid share-outright instead — one address space, many threads, no copy. A busy server would have paid reuse — a thread pool created once, no fork per request.',
    'Check the danger line. While the lister runs, exactly one process is running on that core — the single-core law. The browser’s threads on one core are concurrency, mere interleaving. On multicore they are parallelism, real simultaneity. And the instant two of them touch the same datum, the shared-data race is live — named here, owned by chapter 4, and not solved in this unit.',
    'Hence one task, three lines, and no escapes: everything in this unit is what something is, what it costs, or what it risks.',
  ], answer: 'program → process → thread; copy-then-replace, share-outright, reuse; concurrency → parallelism → the shared-data race, which is chapter 4’s to guard.' },
  { kind: 'heading', text: 'The Honest Trades, Reopened' },
  { kind: 'para', text: 'The ledger of the previous section gave each trade one line. A completion review owes each trade an argument. The pattern never changes — a mechanism buys something real and pays something real. But the art of choosing is knowing both sides by name. Four trades were banked in this unit. Watch both sides of each trade, like the two pans of a scale. Here they are again, reopened one at a time, each with its gain stated and its price stared at.' },
  { kind: 'para', text: 'fork()’s trade is simplicity against the copy price. The gain is genuine and easy to underrate. One call, and both sides continue execution at the instruction after it. The child holds a full copy of the address space and inherits privileges, scheduling attributes and open files. The parent can even keep running its own code alongside — two concurrent copies, each with its own copy of any data. The price is equally genuine: an entire address space is duplicated so that, in the common case, exec() can immediately overlay most of it. The wait() pairing completes the pattern honestly — the parent moves off the ready queue until the child terminates, then resumes from the wait call. And Windows shows the other order of operations: CreateProcess() loads the specified program into the child directly, with no address-space inheritance at all. Neither order is free; they simply charge at different windows.' },
  { kind: 'para', text: 'The one-to-one model’s trade is parallelism against the kernel-thread cost. The gain: every user thread maps to its own kernel thread, so the kernel can schedule them truly in parallel. It is the Linux and Windows choice, and it is why the scalability benefit is banked. The price: creating a user thread now means creating a kernel thread, and a thousand-thread application becomes a thousand-kernel-thread bill. The alternatives price differently. Many-to-one keeps many user threads on a single kernel thread — cheap, but one blocking call strands them all, and there is no true parallelism. Many-to-many maps a pool of user threads onto a smaller-or-equal pool of kernel threads and haggles over the difference. The exam question is never which model is best. It is which price the scenario can afford.' },
  { kind: 'para', text: 'Shared memory’s trade is speed against the unsynchronised danger. The gain is the fastest data path two processes can share: one region mapped into both, no kernel copy on the way through. The bounded buffer is the canonical floor plan — four slots, the producer walking in = (in + 1) mod 4 through 0, 1, 2, 3 and back to 0, the consumer walking out behind it. The price is that nothing in the mechanism itself stops two parties from racing on the same slot. The counter version can distinguish empty from full — a count running 0…4. But knowing the ring is full is not the same as being prevented from touching it. That prevention is chapter 4’s rendezvous, named here, priced here, and deliberately unsold.' },
  { kind: 'formula', name: 'The ring walk', latex: 'in = (in + 1) \\bmod 4', note: 'the producer walks 0 → 1 → 2 → 3 → 0, and around again. The counter version distinguishes empty from full by a count of 0…4. The rendezvous that ch.4 will guard is named here, not solved.' },
  { kind: 'para', text: 'Message passing’s trade is safety walls against the copies. The gain: the kernel stands between the parties and brokers every exchange — direct or indirect through mailboxes, blocking or non-blocking, with zero, finite or infinite buffering. No process can touch another’s memory, because there is no shared memory to touch. The price: every message crosses a boundary, and crossing costs a copy. Pipes close the ledger’s IPC line honestly. A pipe is unidirectional — half-duplex — so bidirectional flow costs two pipes. Between shared memory’s speed and message passing’s walls there is no winner. There are only scenarios, and the scenario decides which toll is cheaper to pay.' },
  { kind: 'callout', tone: 'warn', title: 'Named, not solved', text: 'The shared-data race appears in this unit three times on purpose — in the danger line, in the ledger’s red row, and in the self-test’s planning questions. And every appearance ends the same way: chapter 4 owns the guard. If you find yourself improvising a lock in an exam answer to a Unit 2 question, you are answering a chapter 4 question that nobody asked. Name the rendezvous. Name the owner. Then stop.' },
  { kind: 'para', text: 'The trades have a use beyond honesty: they tell you exactly what to test yourself on. A trade you cannot state from both sides is a trade you have not learned. The self-test that closes this unit is built on that principle. Its questions are not trivia. They are censuses and trades in question form, arranged as a ladder you climb rung by rung. Recall is the floor. Combine is the middle. Synthesize is the top. And the questions are distributed across the rungs in a fixed ratio. Before you climb, look at how the climbing is graded.' },
  { kind: 'figure', caption: 'The self-test grading panel. The three-rung ladder sits on the left — L1 recall for questions 1–4, L2 combine for questions 5–7, L3 synthesize for questions 8–10. Beside it is the score strip out of ten with its verdicts: 0–5 revisit the seats, 6–7 drill the forgettables, 8–9 strong, 10 the unit closed. The honesty rules beneath are the panel’s real engine.', svg: os2RSelfTestSvg() },
  { kind: 'para', text: 'Three grading rules make the panel honest. First, a rung scores only when its census is complete — four states out of five is a miss, and a benefits list of three is one benefit short. Second, every miss is logged against its seat, because a miss is a postal address: it tells you which lesson to reopen, not merely that you are imperfect. Third, the reader grades the reader. This book keeps the keys and nothing else, and the self-test below is written so that grading yourself takes minutes while fooling yourself takes deliberate effort. The score bands are deliberately blunt. 0–5 means the seats need reopening. 6–7 means a pass with gaps, and the forgettables need the drill. 8–9 means strong, held in place by one week of the plan in the next section. And 10 means the unit is closed and the doorstep is yours.' },
]

// ==================== seat 2R — part-os2R-c.ts ====================

function os2RWeekPlanSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const card = (x: number, y: number, tag: string, tagColor: string, day: string, name: string, lines: string[]): string => {
    const body = lines.map((l, i) => `<text x="${x + 18}" y="${y + 84 + i * 20}" font-size="11" fill="#334155">${l}</text>`).join('\n')
    return `<rect x="${x}" y="${y}" width="205" height="140" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<rect x="${x}" y="${y + 10}" width="6" height="120" rx="3" fill="${tagColor}" fill-opacity="0.75"/>
<text x="${x + 18}" y="${y + 27}" font-size="12.5" font-weight="700" fill="#1e293b">${day}</text>
<text x="${x + 193}" y="${y + 27}" text-anchor="end" font-size="10.5" font-weight="700" fill="${tagColor}">${tag}</text>
<line x1="${x + 14}" y1="${y + 38}" x2="${x + 191}" y2="${y + 38}" stroke="#94a3b8" stroke-width="1"/>
<text x="${x + 18}" y="${y + 62}" font-size="12" font-weight="700" fill="#1e293b">${name}</text>
${body}`
  }
  return `<svg viewBox="0 0 900 430" role="img" aria-label="The one-week drill calendar: day one the state census, day two fork arithmetic, day three the library census and IEEE 1003.1c, day four the own and share census, day five the models and the four-slot ring, day six the self-test re-run, day seven the doorstep to chapters 3 and 4, with a legend splitting keepers from forgettables.">
<g ${fam}>
<text x="450" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE ONE-WEEK DRILL CALENDAR — SEVEN DAYS AGAINST THE UNIT’S CENSUSES</text>
${card(22, 52, 'KEEPER', '#2563eb', 'DAY 1 · MON', 'the state census', ['draw the five states', 'name the six transitions', 'say the single-core law'])}
${card(239, 52, 'KEEPER', '#2563eb', 'DAY 2 · TUE', 'the fork arithmetic', ['3 forks → 2³ = 8 (7 children)', '4 forks → 16 (15 children)', 'a wait between: n + 1'])}
${card(456, 52, 'FORGETTABLE', '#7c3aed', 'DAY 3 · WED', 'the library census', ['Pthreads · Windows · Java', 'IEEE 1003.1c — a spec,', 'Java rides the host library'])}
${card(673, 52, 'KEEPER', '#2563eb', 'DAY 4 · THU', 'the own/share census', ['owns: stack · regs · PC · SP', 'shares: code · data · heap,', 'files · signals · 4 benefits'])}
${card(22, 208, 'FORGETTABLE', '#7c3aed', 'DAY 5 · FRI', 'models &amp; the ring', ['many-to-one · one-to-one', 'many-to-many', 'ring 0→1→2→3→0 · count 0…4'])}
${card(239, 208, 'RE-RUN', '#d97706', 'DAY 6 · SAT', 'the self-test, again', ['all ten, closed book', 'grade against the panel', 'log the misses by seat'])}
${card(456, 208, 'DOORSTEP', '#059669', 'DAY 7 · SUN', 'the doorstep', ['ch.3 takes the ready queue', 'ch.4 guards the buffer', 'the GATE register: fork counts'])}
<rect x="673" y="208" width="205" height="140" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="691" y="235" font-size="12.5" font-weight="700" fill="#1e293b">THE SPLIT</text>
<text x="866" y="235" text-anchor="end" font-size="10.5" font-weight="700" fill="#64748b">§6</text>
<line x1="687" y1="246" x2="864" y2="246" stroke="#94a3b8" stroke-width="1"/>
<rect x="691" y="257" width="10" height="10" rx="2" fill="#2563eb" fill-opacity="0.8"/>
<text x="707" y="266" font-size="11" fill="#1e293b">keeper — load-bearing census</text>
<rect x="691" y="279" width="10" height="10" rx="2" fill="#7c3aed" fill-opacity="0.8"/>
<text x="707" y="288" font-size="11" fill="#1e293b">forgettable — names, numbers</text>
<rect x="691" y="301" width="10" height="10" rx="2" fill="#d97706" fill-opacity="0.8"/>
<text x="707" y="310" font-size="11" fill="#1e293b">re-run — grade honestly</text>
<rect x="691" y="323" width="10" height="10" rx="2" fill="#059669" fill-opacity="0.8"/>
<text x="707" y="332" font-size="11" fill="#1e293b">doorstep — the handoff ahead</text>
<text x="450" y="386" text-anchor="middle" font-size="11.5" fill="#059669">pass mark: a day is done only when its census is complete — every name exact, every count right</text>
<text x="450" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">day 6 is the honest gate — 10 of 10 closes the unit</text>
</g>
</svg>`
}

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder' },
  { kind: 'para', text: 'Here is the ladder in full. Ten questions, three rungs, closed book, honest grading. Questions 1–4 are recall — the floor. Questions 5–7 are combine — two facts made to work together. Questions 8–10 are synthesize — small designs, which is where the unit actually lives. Work them cold before you read a single key. Think of a spelling test: you write the words first, then turn the page and mark them. The keys are printed beneath as a table precisely so that grading is fast and fooling yourself is boring. The grading panel of the previous section is the referee, and the procedure below it is the whole ceremony.' },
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
  { kind: 'para', text: 'Grade with the procedure, not with hope. Every step of it is mechanical on purpose. Why? Because a self-test whose grading requires judgment will be graded generously, and generous grading is how units evaporate. Score, log, decide — nothing else.' },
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
  ], note: 'A census is complete or it is wrong. The middle is where forgetting hides. Ten minutes of grading is worth an hour of rereading.' },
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
  { kind: 'callout', tone: 'insight', title: 'Where the misses live', text: 'The keys reveal the unit’s geography of forgetting. L1 misses cluster on names and numbers — the library trio, the IEEE 1003.1c tag, the exact five states. These are the forgettables, and the next section schedules them. L2 misses cluster on the wait. Students double when they should wait, and wait when they should double. The arithmetic is two formulas, 2ⁿ plain and n + 1 guarded, and one reading rule: find the waits first. L3 misses are almost never knowledge misses. They are completeness misses — a browser plan with three threads instead of four, a share census missing the signals. The cure for all three is the same: the drill.' },
  { kind: 'para', text: 'One run of the ladder is a diagnosis. A week of the drill is the cure. A diagnosis without a schedule is just a mood. So the unit closes with the schedule.' },
  { kind: 'heading', text: 'The Drill Plan and the Doorstep' },
  { kind: 'para', text: 'Spaced repetition is not a hack. It is an admission that memory keeps structure and loses names. It is like waving hello to a name, a little today and a little next week, instead of staring at it all evening. The unit’s censuses split cleanly along that line. Keepers are the load-bearing structures — the state diagram, the own/share census, the fork arithmetic, the ring walk. They hold other knowledge up, so a few visits keep them, and every later chapter leans on them. Forgettables are the arbitrary attachments — the library names, the model census, the IEEE number, the N-totals. Nothing downstream breaks if they wobble, but exams ask them anyway, so they need a schedule more than they need understanding. The week below gives the keepers the early days and the forgettables the scheduled middle. It ends with the only honest test of a review: doing the ladder again, cold.' },
  { kind: 'callout', tone: 'definition', title: 'Keepers and forgettables', text: 'A keeper is a census whose loss breaks downstream reasoning — the five states and six transitions, the own/share split, the 2ⁿ and n + 1 arithmetic, the ring’s 0→1→2→3→0 walk. A forgettable is a census whose loss costs only itself — the three library names, the IEEE 1003.1c tag, the model trio’s mapping details, the summation totals. In five-year-old words: a keeper is the big toy box — lose it, and all the other toys tumble out with it, so you check it often. A forgettable is one small toy — losing it spoils only that toy, but you still write its name on your calendar so you do not lose it. Keepers are drilled for structure; forgettables are drilled on a schedule. A week that treats them identically wastes half its time.' },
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
  { kind: 'para', text: 'The week is front-loaded on purpose. Days 1 and 2 re-lay the keepers while the unit is freshest. Days 3, 4 and 5 hit the forgettables at spaced intervals, which is the entire mechanism the schedule exploits. A name revisited on day 3 and again on day 5 survives the month. A name reread five times in one evening does not. Day 6 is the honest gate: the ladder again, cold, graded by the panel’s rules. 10 of 10 closes the unit, and anything less re-queues the missed day rather than the whole week, because a review plan that cannot localize a miss is just a reread with a calendar. Day 7 is not revision at all. It is the handoff.' },
  { kind: 'para', text: 'The doorstep has two doors, and the unit stands on its toes to knock on both. Door one is chapter 3, CPU scheduling. The ready queue this unit lined up is about to be disciplined. We named the queues in passing in seat 2.1 — the ready queue, the device queues, the job pool — and chapter 3 owns which ready process runs next, for how long, and why. Nothing in this unit schedules anything, and the refusal was deliberate. What this unit gave chapter 3 is the currency it will discipline: processes, in states, holding PCBs whose CPU-scheduling fields — priority, queue pointers — are waiting to matter.' },
  { kind: 'para', text: 'Door two is chapter 4, synchronization, and it is the door this unit was built to open. Every sharing mechanism above ends at the same place: shared ground needs a guard, and the guard’s name is the rendezvous, named in this unit three times and solved in none of them. The own/share census. The one address space many threads share. The bounded buffer with its 4-slot ring and its 0…4 counter. Chapter 4 will build the guard the buffer already owns the floor plan for. And when it does, you will find you know that floor plan by heart. That was the point of the whole unit.' },
  { kind: 'para', text: 'And the register: this unit is where the GATE CSE S8 and UGC NET U5 numericals live. The repeat marks are three. Fork counting — plain 2ⁿ versus the wait-collapse n + 1, with the exec fold never changing a census. State-transition walks through traces with waits in them. And the own/share census asked as “what does a thread share?”. Every one of them is a two-minute question when the census is cold, and a five-minute loss when it is not. The self-test above, the quiz below and the exercises that close the lesson are the register’s rehearsal. Drill until the two-minute pace feels slow.' },
  { kind: 'callout', tone: 'exam', title: 'The register, precisely', text: 'Three numerical shapes to own before exam morning. First, the fork fragment: count the waits first. Then apply 2ⁿ or n + 1. And remember that exec() changes code, never census. Second, the state trace: every edge must be one of the six named transitions, and I/O or event wait is the only road from running into waiting. Third, the own/share table: four owns, five shares, and the four benefits one sentence each. Ten minutes of drilling per shape is the difference between a mark and a memory.' },
  { kind: 'para', text: 'So the unit closes. You can now say what a process is and recite its eight fields. You can predict what a fork-laden fragment creates and what a wait collapses. You can split a thread’s holdings from its process’s commons. You can name the libraries, the models and the two ways processes talk. And you can say, in one sentence, why chapter 4 exists. That is the unit in a paragraph, and it is yours. The quiz and the exercises below are the last gate. Take them cold. Grade yourself honestly. Then step through the door the next chapter is already holding open.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A parent process calls fork() three times, with no wait() anywhere. Once all three calls have run, how many processes exist in all? And how many of them are children?', options: [
      '4 processes in all, 3 of them children',
      '6 processes in all, 3 of them children',
      '9 processes in all, 8 of them children',
      '16 processes in all, 15 of them children',
      '8 processes in all, 7 of them children',
    ], answer: 4, explain: 'Each plain fork doubles the living census. So three forks give 2³ = 8 processes in all, and all but the original parent are children: 2³ − 1 = 7. Option A is the wait-collapse census, n + 1 = 4. It holds only when a wait() stands between every two forks — and none does here. Option B counts the three fork calls as three children and never doubles. Option C squares instead of doubling (3² = 9, so 8 children). Option D is the four-fork census — 2⁴ = 16 with 15 children — one fork too many.' },
    { q: 'A process sits in the waiting state. Which named transition — and only that one — moves it to ready?', options: [
      'Scheduler dispatch',
      'Interrupt',
      'I/O or event completion',
      'Exit',
      'Admitted',
    ], answer: 2, explain: 'Waiting → ready is carried by I/O or event completion. Whatever the process was waiting on has happened. Scheduler dispatch (A) is the ready → running edge, which comes later. Interrupt (B) is running → ready, a preemption from a state this process has already left. Exit (D) is running → terminated. Admitted (E) is new → ready, the very first edge a process ever takes. Only completion lifts a waiting process.' },
    { q: 'Which of these does a thread own outright rather than share with its sibling threads in the same process?', options: [
      'The heap',
      'Its stack, registers, program counter and stack pointer',
      'The code section',
      'The open files',
      'The data section of globals declared outside any function',
    ], answer: 1, explain: 'The own census: a thread owns its stack, its registers, its program counter and its stack pointer — the execution-shaped parts. The heap (A), the code section (C), the open files (D) and the globals of the data section (E) all sit on the share side of the census. Every thread of the process shares them — which is exactly why the shared-data race is possible at all.' },
    { q: 'POSIX Pthreads is best described as:', options: [
      'A specification (IEEE 1003.1c) that implementations conform to, not an implementation itself',
      'A kernel-level API exposed by the Windows operating system',
      'A Java class library that the JVM implements directly on the hardware',
      'A compiler-directive scheme such as #pragma omp',
      'A many-to-many mapping of user threads onto kernel threads',
    ], answer: 0, explain: 'Pthreads is the IEEE 1003.1c specification — a standard that implementations conform to, not an implementation itself. B describes the Windows API, the kernel-level library. C muddles the Java API, which is implemented on the host’s library — the Windows API under the JVM on Windows, and Pthreads on UNIX, Linux and macOS — never directly on the hardware. D describes OpenMP, one of the implicit-threading schemes. E describes the many-to-many model from the model census, which is a mapping, not a library.' },
    { q: 'A producer walks a 4-slot ring using in = (in + 1) mod 4, starting at slot 0. A consumer drains, so the producer never stalls. The first five slots it fills, in order, are:', options: [
      '0, 1, 2, 3, 4',
      '1, 2, 3, 0, 1',
      '0, 1, 2, 3, 0',
      '0, 2, 4, 1, 3',
      '0, 1, 2, 3 — the walk then halts, because a 4-slot ring admits only four fills',
    ], answer: 2, explain: 'From slot 3 the next index is (3 + 1) mod 4 = 0. So the fifth fill lands back on slot 0: the walk is 0, 1, 2, 3, 0, and around again. A imagines a fifth slot — indices run 0…3 only. B starts one slot late; the producer starts at slot 0. D scrambles the order. E is the trap: the ring refills. With a consumer draining, the producer wraps, and it is the counter version (a count running 0…4) that distinguishes empty from full — the rendezvous chapter 4 will guard.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Recite the state census and the transition census, then state the single-core law in one sentence.', solution: [
        'Take the states first: new, ready, running, waiting, terminated — five, with no sixth hiding anywhere. Say them in one breath.',
        'So the transitions: admitted (new → ready), scheduler dispatch (ready → running), interrupt (running → ready), exit (running → terminated), I/O or event wait (running → waiting), I/O or event completion (waiting → ready) — six named edges, and each one carries the same pair of states every time.',
        'Now the law: only one process can be running on any processor core at any instant, while many processes may be ready and waiting. One runner, many waiters — that is the whole picture.',
        'Check: five states, six transitions — the census the state diagram of seat 2.1 banked.',
        'Hence any trace you are ever handed walks these six edges only. A seventh edge is a fabrication.',
      ], answer: '5 states · 6 transitions · one running process per core at any instant.' },
      { q: 'State the fork() return-code census, then say what execlp("/bin/ls", "ls", NULL) does to the child, and when exec() returns.', solution: [
        'Take the census: 0 in the child, the child’s pid — a positive integer — in the parent, −1 on error. The only difference between the two processes is this return code. Learn to read it like a name tag.',
        'So the child begins with a copy of the parent’s address space, and both continue execution at the instruction after fork().',
        'Now the fold: execlp("/bin/ls", "ls", NULL) overlays the child’s address space with the /bin/ls program — the copy is replaced.',
        'Check: exec() does not return control unless an error occurs. A successful exec never comes back.',
        'Hence the fork-then-exec pair is copy-then-replace — the pattern the trades ledger prices.',
      ], answer: '0 · child pid · −1; the child overlays its address space with /bin/ls; exec() returns only on error.' },
      { q: 'Write the own/share census in full, then the four benefits with one clause each.', solution: [
        'Take what a thread owns: its stack, its registers, its program counter, its stack pointer. Four things, all about running.',
        'So what sibling threads share: the code section, the data section (the globals declared outside any function), the heap, the open files and the signals. Five things, all about the common room.',
        'Now the four benefits: responsiveness — the UI thread keeps answering; resource sharing — one address space; economy — creation cheaper than a process; scalability — parallelism on multicore.',
        'Check: four owns, five shares, four benefits — the census of seat 2.3 complete.',
        'Hence a thread context switch does not change the address space — no page-table swap — cheaper than a process switch, which pays the address-space change too.',
      ], answer: 'owns: stack, registers, program counter, stack pointer; shares: code, data, heap, open files, signals; benefits: responsiveness, resource sharing, economy, scalability.' },
      { q: 'Name the three main thread libraries; for each, say what kind of thing it is; give the IEEE number for Pthreads and the host mapping for the Java API.', solution: [
        'Take the census: POSIX Pthreads, the Windows API, the Java API — three, count them on your fingers.',
        'So their kinds: Pthreads is a specification, not an implementation (IEEE 1003.1c); the Windows API is kernel-level; the Java API is implemented on the host’s library — the Windows API under the JVM on Windows, Pthreads on UNIX, Linux and macOS.',
        'Now check the number: IEEE 1003.1c — the forgettable that day 3 of the drill re-queues.',
        'Check: three libraries — one specification, one kernel-level API, one host-implemented API.',
        'Hence the summation flagship: all three herd threads onto the same task, and the totals are identical — summing 1..N gives 15 for N = 5, 36 for N = 8, 55 for N = 10, and 5,050 for N = 100.',
      ], answer: 'Pthreads (IEEE 1003.1c, a specification), the Windows API (kernel-level), the Java API (on the host’s library).' },
    ] },
    { level: 'L2', questions: [
      { q: 'A parent runs three fork() calls with a wait() between every two of them. What is the process census, and why does it hold? Contrast it with three plain forks.', solution: [
        'Take the guarded chain: fork(), wait(), fork(), wait(), fork() — a wait() between every two forks.',
        'So after the first fork the parent calls wait(NULL) and moves off the ready queue until the child terminates. It cannot reach the second fork while the first child lives.',
        'Now the census at the second fork: the first child is gone, so exactly one process — the parent — forks again. The living census at each fork is the parent plus at most one child.',
        'Check: 3 forks, each issued by the waiting parent, give 3 children plus the parent = 4 = n + 1.',
        'Hence the wait-collapse: with a wait() between every two forks, n forks give n + 1 processes. Without the waits, 3 plain forks give 2³ = 8 processes in all.',
      ], answer: 'n + 1 = 4 processes (the parent plus 3 children); plain forks would give 2³ = 8.' },
      { q: 'Four plain forks, no waits: how many processes in all, and how many children? Then the same four forks with a wait() between every two: what census?', solution: [
        'Take n = 4 plain forks: every living process that reaches a fork becomes two, so the census doubles at each call.',
        'So after four doublings the total is 2⁴ = 16 processes in all.',
        'Now subtract the one parent: 16 − 1 = 15 children.',
        'Check against the pins: 4 forks → 16 processes, 15 of them children — exactly the banked pair.',
        'Hence with a wait() between every two forks the census collapses to n + 1 = 5 — the parent plus 4 children, the chain never doubling.',
      ], answer: '2⁴ = 16 in all, 15 children; with the waits, n + 1 = 5.' },
      { q: 'Walk the trace. A shell is running. It forks; the parent calls wait(NULL); the child execlps /bin/ls, which reads the directory (an I/O), lists it, and signals exit(). Name every transition each process takes, with its census name.', solution: [
        'Take the child first: created new → admitted (new → ready) → scheduler dispatch (ready → running). Then it calls execlp, which overlays the address space but creates no new process. The exec is not a transition. The child simply keeps running new code.',
        'So the directory read: running → waiting (I/O or event wait) — the disk must answer.',
        'Now the answer arrives: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running). The listing finishes and the child signals exit(): running → terminated (exit).',
        'Check the parent: it was running, called wait(NULL), and moved off the ready queue — running → waiting (I/O or event wait) until the child terminates.',
        'Hence when the child’s exit() completes the parent’s wait: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running), and the parent resumes from the wait call. Every edge in the walk is one of the six named transitions. The trace visits waiting twice — once per process — and never leaves the census.',
      ], answer: 'child: admitted, dispatch, I/O wait, completion, dispatch, exit · parent: event wait, completion, dispatch — the parent resumes from the wait call.' },
      { q: 'A producer starts at slot 0 of a 4-slot ring with in = (in + 1) mod 4. List the first five slots it fills. Then explain how the counter version distinguishes empty from full.', solution: [
        'Take the walk: slot 0 first; in becomes (0 + 1) mod 4 = 1.',
        'So the fills run 0, then 1, then 2, then 3 — four slots, one pass.',
        'Now the fifth fill: in = (3 + 1) mod 4 = 0. The producer is back at slot 0, and the walk continues around.',
        'Check: 0 → 1 → 2 → 3 → 0, and around again — the ring the bounded buffer of seat 2.4 banked.',
        'Hence the counter version: a count that runs 0…4. Count 0 is empty, count 4 is full. The bare index cannot tell, because slot 0 is both the first fill and the first refill.',
      ], answer: '0, 1, 2, 3, 0; the counter runs 0…4, so 0 is empty and 4 is full.' },
      { q: 'Two threads of one process run on a single core; the same two run on a two-core machine. Name each case with the census, and say why a thread context switch costs less than a process switch.', solution: [
        'Take the single core: one core interleaves the two threads — the appearance of simultaneous execution is concurrency.',
        'So the two cores: actual simultaneous execution — parallelism; a multicore machine runs truly in parallel, a single core only interleaves.',
        'Now the switch: a thread context switch does not change the address space — no page-table swap is paid.',
        'Check: the two threads share one address space — code, data, heap, open files, signals. So switching between them switches only the owned parts: stack, registers, program counter, stack pointer.',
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
        'Now count after the fold: 7 processes still run the parent’s code, and 1 runs /bin/ls. The total stays 8. The exec changed code, never census.',
        'Check (c): with a wait() between every two forks the parent waits, the chain never doubles — the census collapses to n + 1 = 4.',
        'Hence the register’s favourite trick: read the waits first, count the doublings second — 2ⁿ plain, n + 1 guarded, and the exec never changes a census.',
      ], answer: '(a) 8; (b) 7 run the parent’s code, 1 runs /bin/ls; (c) n + 1 = 4.' },
      { q: 'Choose the IPC for two tasks: (i) a strict request/reply exchange between two processes that do not trust each other; (ii) a high-throughput video pipeline between two cooperating threads of one process. Pick shared memory or message passing for each, name the trade you accept, and state the pipe rule.', solution: [
        'Take (i): distrust wants walls — message passing, where the kernel brokers every send. Its mailboxes may be direct or indirect. Its calls may be blocking or non-blocking. Its buffering may be zero, finite or infinite.',
        'So the accepted trade: safety walls versus the copies — every message crosses a boundary, and the kernel copies it across.',
        'Now (ii): throughput wants no copies on the data path — shared memory: the bounded buffer, one region both threads map, the 4-slot ring walked by in = (in + 1) mod 4.',
        'Check the trade: speed versus unsynchronised danger — two writers on one datum is the shared-data race, and the rendezvous that guards it belongs to ch.4, named here, not solved.',
        'Hence the pipe rule for the in-between case: pipes are unidirectional — half-duplex — so bidirectional flow costs two pipes.',
      ], answer: '(i) message passing — walls over copies; (ii) shared memory — speed over the unsynchronised danger; pipes are half-duplex, two for both ways.' },
      { q: 'A process is preempted mid-run and resumed later. Walk the eight PCB fields and say which ones make the restart exact, and which ones merely re-queue, record or identify it. What is the PCB’s one-sentence job?', solution: [
        'Take the preemption: the process leaves running via interrupt (running → ready) — nothing has died, so everything it is must be parked somewhere.',
        'So the restart-exact fields: the program counter and the CPU registers reload the exact execution point. The memory-management information (base and limit, page tables) restores the address space. And the process state field itself says ready.',
        'Now the re-queue, record and identify fields. CPU-scheduling information (priority, queue pointers) puts it back in line. Accounting information (CPU and real time used) accrues. I/O status (devices, list of open files) keeps its holdings. And the process number (pid) says who it is.',
        'Check: eight fields — state, pid, program counter, CPU registers, CPU-scheduling information, memory-management information, accounting information, I/O status; in Linux this is the C structure task_struct.',
        'Hence the one-sentence job: the PCB is the repository for all the data needed to start, or restart, a process.',
      ], answer: 'program counter + CPU registers + memory-management information make the restart exact; the other five re-queue, record or identify; the PCB is the repository for all the data needed to start, or restart, a process.' },
      { q: 'A friend scores 6 of 10 on the self-test. Every L1 recall question lands. But the library names, the IEEE number, the three models and the ring’s counter version all miss. Draft their one-week drill against the unit’s censuses, day by day, with a pass mark per day.', solution: [
        'Take the misses: all of them are forgettables — names and numbers with no load-bearing structure (the library census, the IEEE 1003.1c tag, the model census, the counter running 0…4).',
        'So the split: keepers — the state census, the fork arithmetic, the own/share census — need few visits, because they carry the rest. Forgettables need scheduled visits, because they are arbitrary.',
        'Now the week: keepers on days 1 and 2 (the five states and six transitions; the 2ⁿ and n + 1 arithmetic), forgettables on days 3, 4 and 5 (the three libraries and IEEE 1003.1c; the own/share census holding its four benefits; the three models and the 4-slot ring with its counter 0…4), the self-test re-run on day 6, the doorstep on day 7 — the calendar in the figure below.',
        'Check each day against a census: a drill without a census to check is rereading, not drilling.',
        'Hence day 6’s re-run is the honest gate: 10 of 10 with every census complete closes the unit. Anything less re-queues the missed day, never the whole week.',
      ], answer: 'keepers on days 1–2, forgettables on days 3–5, the re-run on day 6, the doorstep on day 7 — pass mark: every census complete, 10 of 10 by day 6.', figures: [
        { caption: 'The one-week drill calendar. Day 1 the state census. Day 2 fork arithmetic. Day 3 the library census and IEEE 1003.1c. Day 4 the own/share census. Day 5 the models and the 4-slot ring. Day 6 the self-test re-run. Day 7 the doorstep — keepers early, forgettables scheduled, the honest gate on day 6.', svg: os2RWeekPlanSvg() },
      ] },
    ] },
  ] },
]

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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
