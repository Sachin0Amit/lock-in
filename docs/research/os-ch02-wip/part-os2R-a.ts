import type { Block } from '../../../src/data/library/types'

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
