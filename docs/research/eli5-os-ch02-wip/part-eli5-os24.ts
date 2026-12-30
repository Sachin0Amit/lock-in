import type { Block, Lesson } from '../../src/data/library/types'
export const blocks24a: Block[] = [
  {
    kind: 'para',
    text: 'Threads are not born by magic, and processes do not chat by accident. Lesson 2.3 left us a family picture. One process owns one big house — the address space. Inside live the code section, the data section, the heap, the open files, the signals. Each thread inside owns only its own little backpack: a stack, a register set, a program counter, a stack pointer. But a picture is not a plan. Somebody has to build these little workers. Somebody has to point each one at its job, wait for the job to end, and carry home what the workers made. That somebody has a name: the **thread library**. It is the first of this lesson\u2019s two big censuses.',
  },
  {
    kind: 'para',
    text: 'The second census answers a question fork() left open. Lesson 2.2 watched fork() hand the child a copy of the parent\u2019s address space. A copy, never a share. So two processes are like two children with two lunchboxes — strangers, and strangers on purpose, because the kernel works hard to keep them apart. But cooperating is the whole point of half the software in the world. A compiler makes assembly code for an assembler to eat. A web server makes pages for a client browser to read. A shell hands a directory listing to a pager, one screen at a time. When strangers must work together, the operating system has to build the bridge. The bridges have a name: **interprocess communication** — IPC. This census counts the bridges: memory made common, and messages made plain.',
  },
  {
    kind: 'para',
    text: 'The route has five stops, and two boundary stones stand along it. The library census names the three APIs and walks them all on the same flagship program. The model census audits how user threads map onto kernel threads. The implicit census hands the herding over to the system. The IPC census builds the bridges. And the close counts the chapter again. Now the stones. Stone one: the CPU scheduler\u2019s discipline belongs to chapter 3, so whenever a thread becomes eligible to run we stop at the ready queue\u2019s edge, name the queue, and move on. Stone two: the synchronization of shared data belongs to chapter 4, so whenever two hands reach for the same slot we name the rendezvous and walk on. The Java-side craft of writing concurrent programs belongs to the Java Programming course on this shelf — the present lesson borrows its API as a census entry, not as a tutorial, just as it borrows the machine beneath from Computer Organization and Architecture and the gates from Digital Logic Design.',
  },
  { kind: 'heading', text: 'The library census: three ways to make a thread' },
  {
    kind: 'para',
    text: 'A thread library gives the programmer an API for creating and managing threads. What is an API? A fixed doorway: the program knocks on it and asks for a service — the same idea 1.2\u2019s system calls were at kernel level. Behind the quiet definition hides the first fork in the road, because there are two primary ways of implementing such a library. Way one: provide it entirely in user space, with no kernel support. All of its code and data structures live in user space, so calling a function in the library is a local function call, not a system call. Way two: implement a kernel-level library, supported directly by the operating system. Code and data structures live in kernel space, and calling a function in the library\u2019s API typically results in a system call to the kernel. Keep the pair in view — it decides who manages the threads and, in the next section, who stalls when one of them waits.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'thread library', def: 'An API for creating and managing threads — the doorway a program knocks on when it wants helpers that run at the same time.' },
      { term: 'user-level library', def: 'A thread library that lives entirely in user space: calling one of its functions is a local function call, not a system call.' },
      { term: 'kernel-level library', def: 'A thread library whose code and data structures live in kernel space: calling one of its API functions usually knocks on the kernel with a system call.' },
    ],
  },
  {
    kind: 'para',
    text: 'One piece of vocabulary must be settled before the census itself, because both library levels lean on it. A **user thread** is supported above the kernel and managed without kernel help — by a thread library, in user space. A **kernel thread** is supported and managed directly by the operating system. Virtually all contemporary operating systems — Windows, Linux and macOS among them — support kernel threads. So the interesting question is never whether kernel threads exist. It is this: how do the user threads your program creates reach the kernel threads the kernel schedules? That relationship is the model census of the next section, and every library in the present census must answer it one way or another.',
  },
  {
    kind: 'para',
    text: 'Three main thread libraries are in use today. POSIX Pthreads — the threads extension of the POSIX standard, specified as IEEE 1003.1c — defines an API for thread creation and synchronization. It is a specification for thread behavior, not an implementation, and operating-system designers may implement it any way they wish, as either a user-level or a kernel-level library. Numerous systems implement the specification; most are UNIX-type systems, Linux and macOS among them. The Windows thread library is a kernel-level library available on Windows systems. The Java thread API allows threads to be created and managed directly in Java programs. But in most instances the JVM runs on top of a host operating system, so the Java API is generally implemented using a thread library the host already has — the Windows API under a JVM on Windows, Pthreads on UNIX, Linux and macOS. That tenant-landlord relationship is worth a callout of its own.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A specification, not a product',
    text: 'IEEE 1003.1c is one of the places where the systems world uses the word standard in its strict sense: thread behavior is pinned down, and the implementation is left open. In five-year-old words: the paper says what a good thread must do — how each system builds it is that system\u2019s own secret. Linux and macOS ship implementations; Windows does not support Pthreads natively, though third-party implementations for Windows exist. The exam line loves the distinction — Pthreads names the specification, and the library a program links against is somebody\u2019s answer to it.',
  },
  {
    kind: 'para',
    text: 'Each library also carries a rule about sharing, and the rules differ in one sharp place. For POSIX and Windows threading, any data declared globally — declared outside of any function — is shared among all the threads of the same process: one declaration, and every thread sees it. Java, a pure object-oriented language, has no equivalent notion of global data, so access to shared data must be arranged by hand between threads — parameters passed into the task, and results carried back through the concurrency library. The summation flagship below leans on exactly this rule. In C the shared total is a single global. In Java it must be handed over and returned on purpose.',
  },
  {
    kind: 'para',
    text: 'The Java entry deserves its own walk, because its creation choreography is the most indirect of the three. Every Java program already has at least a single thread of control — even a program consisting only of a main() method runs as a thread in the JVM. Two techniques make more. Define a new class derived from Thread and override its run() method. Or — more commonly — define a class that implements the Runnable interface, whose single abstract method is run(). Thread creation then means constructing a Thread object around the task and invoking start() — never calling run() directly. And start() does two things: it allocates memory and initializes the new thread in the JVM, and it calls run(), making the thread eligible to be run. To wait, Java offers the join() method — the moral equivalent of pthread_join() and of the Windows wait call. Beyond the raw pair, the java.util.concurrent package organizes creation around the Executor interface: rather than constructing Thread objects, a program submits Runnable tasks with execute(), or Callable tasks with submit() — and a Callable can return its result, wrapped in a Future whose get() method waits until the result is ready.',
  },
  {
    kind: 'para',
    text: 'The Windows entry walks the same steps in its own vocabulary. The shared total is again a global — DWORD Sum, an unsigned 32-bit integer — and the worker is again a named function, Summation(), that receives its parameter through a pointer. Threads are created with CreateThread(), which is passed a set of attributes for the thread — security information, the size of its stack, a flag that can leave it asleep at birth — together with the function to run, the parameter to pass, creation flags, and a slot for the returned thread identifier. The parent then waits with WaitForSingleObject(ThreadHandle, INFINITE), which blocks the creating thread until the summation thread exits; CloseHandle() retires the handle afterwards. And where several children must be waited on, WaitForMultipleObjects() takes the number of objects to wait for, a pointer to the array of handles, a flag indicating whether all objects must be signalled, and a timeout duration — INFINITE to wait forever.',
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
    text: 'Notice what the census has quietly assumed. Threads get created, so somebody must schedule them. Libraries may live above the kernel, so somebody must map user threads onto kernel threads. The first assumption stops at a boundary stone: chapter 3 owns the scheduling discipline, and we name its ready queue and move on. The second assumption is this lesson\u2019s own to audit, and the model census takes it up next. First, though, the libraries deserve a flagship — one small program all three of them can be shown on.',
  },
  { kind: 'heading', text: 'The summation flagship: 1 to N in a separate thread' },
  {
    kind: 'para',
    text: 'Every library in the census is shown on the same small program, and we adopt it as this lesson\u2019s flagship: a multithreaded program that performs the summation of a non-negative integer in a separate thread. Can you guess what the parent does while the worker sums? It waits — and that waiting is the heart of the lesson.',
  },
  {
    kind: 'equation',
    latex: 'sum \\;=\\; \\sum_{i=1}^{N} i',
    note: 'The flagship\u2019s witnesses: $N = 5$ sums to 15; $N = 8$ sums to 36; our own extensions run $N = 10$ to 55 and $N = 100$ to 5,050.',
  },
  {
    kind: 'para',
    text: 'The upper bound $N$ is entered on the command line — the user supplies 8, and the program outputs the summation of the integer values from 1 to 8. Type a number, get the sum — like asking a friend to count your blocks for you. Small as it looks, the flagship exercises every move that matters: creating the worker, passing it a parameter, sharing the result variable, waiting for completion, printing the total. We walk it in Pthreads — the census\u2019s specification-born entry — and the other two libraries perform the same steps in the vocabulary just met.',
  },
  {
    kind: 'para',
    text: 'In C, the shared total is declared outside every function — int sum — so the process\u2019s threads share it, exactly as the POSIX rule promises. The parent declares a thread identifier and an attribute set, initializes the attributes to their defaults (stack size and scheduling information among them), creates the worker, and waits:',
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
    text: 'Read the walk as choreography. The program begins with a single thread of control in main(). After some initialization, main() creates a second thread that begins control in the runner() function, with the command-line bound riding in as its parameter. Both threads share the global data sum. The parent proceeds immediately to pthread_join() and waits there. The worker converts its parameter, sums 1 through $N$ into the shared global, and terminates with pthread_exit(); the join returns; only then does the parent print the total. Create the worker, the worker sums, join collects — the create/join strategy in one breath.',
  },
  {
    kind: 'para',
    text: 'That breath has a name, because thread creation comes in two general strategies. In **asynchronous threading**, the parent resumes its execution as soon as it has created the child, so parent and child execute concurrently and independently of one another; because the threads are independent, there is typically little data sharing between them. This is the strategy of the multithreaded server that spawns a thread per request, and it is commonly used for designing responsive user interfaces — the UI thread keeps painting while worker threads fetch and compute, exactly the responsiveness benefit 2.3\u2019s census counted. In **synchronous threading**, the parent creates one or more children and then must wait for all of them to terminate before it resumes. The children perform their work concurrently, but the parent cannot continue until the work is done. Once each child has finished it joins with the parent — typically after significant data sharing, since the parent usually combines the children\u2019s results. The summation flagship is synchronous: nothing sensible can be printed until the worker joins. Waiting on several workers is the same call in a loop — an array of worker identifiers, a for loop of pthread_join(workers[i], NULL) calls, and the parent resumes only after the last join returns.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The strategy census on the exam line',
    text: 'The GATE CSE S8 operating-systems line and the UGC NET U5 systems units both ask the classification question. Parent resumes immediately after the create — asynchronous, and typically little sharing. Parent waits for all children to join before resuming — synchronous, with significant data sharing. In five-year-old words: asynchronous — you make the helper and run along; synchronous — you make the helper and wait for it to finish. Tag the flagship synchronous before reading the options, and let the totals travel with it: 15 for $N = 5$, 36 for $N = 8$, 55 for $N = 10$, 5,050 for $N = 100$.',
  },
  {
    kind: 'para',
    text: 'The flagship also scales in a direction the single-worker version hides: the range can be split across workers, each owning a slice, with the parent joining all of them and combining — the shape every parallel summation has worn since. Two workers, two slices, one total. The split this lesson keeps returning to is the two-thread split of the $N = 5$ run.',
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
    text: 'One of the four witnesses deserves a derivation rather than a tally — the one examiners quote, and the one that generalizes. Watch the pairs appear.',
  },
  {
    kind: 'derivation',
    title: 'Why N = 100 gives 5,050',
    statement: 'The flagship\u2019s fourth witness — derived here rather than added out.',
    steps: [
      { label: 'Pair the ends', formula: '1 + 100 = 101', explanation: 'The first and last terms of the range 1..100 pair to a constant sum.' },
      { label: 'Count the pairs', formula: '50 \\text{ pairs}', explanation: 'The range 1..100 folds into 50 such pairs, each worth 101.' },
      { label: 'Multiply', formula: '50 \\times 101 = 5050', explanation: 'Fifty pairs at 101 apiece give the total.' },
      { label: 'State the closed form', formula: '\\sum_{i=1}^{N} i = \\frac{N(N+1)}{2}', explanation: 'The same arithmetic written in general form — the formula the flagship verifies for every bound it is run with.' },
    ],
    result: 'Hence $\\sum_{i=1}^{100} i = 100 \\times 101 / 2 = 5{,}050$ — the extension our own flagship runs when the command line says 100.',
  },
  {
    kind: 'para',
    text: 'The flagship has shown the libraries\u2019 craft — create, run, join. But it has also hidden a machinery question. On which kernel thread did that worker run? And what would have happened to the parent had the worker blocked halfway through its loop? The answers form a census of mappings, and they open the lesson\u2019s second act.',
  },
]

// ==================== seat 24 — part-os24-b.ts ====================

export function os24SummationSplitSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 560 326" role="img" aria-label="The summation split across two threads: the task sums 1 to 5 with a 3 plus 2 split; worker A sums 1, 2 and 3 for the partial sum 6; worker B sums 4 and 5 for the partial sum 9; the parent joins both workers and combines 6 plus 9 to get 15 — the synchronous strategy.">
  <defs>
    <marker id="m24sum" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="180" y="14" width="200" height="36" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="280" y="37" text-anchor="middle" ${font} font-size="13" fill="#1e293b">the task: sum 1 .. 5 (split 3 + 2)</text>
  <line x1="238" y1="50" x2="158" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="322" y1="50" x2="402" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="74" text-anchor="end" ${font} font-size="12" fill="#059669">pthread_create</text>
  <text x="414" y="74" ${font} font-size="12" fill="#059669">pthread_create</text>
  <rect x="60" y="108" width="190" height="76" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="155" y="130" text-anchor="middle" ${font} font-size="12" fill="#1e293b">worker A — sums 1 .. 3</text>
  <text x="155" y="152" text-anchor="middle" ${font} font-size="13" fill="#1e293b">1 + 2 + 3 = <tspan fill="#7c3aed" font-weight="600">6</tspan></text>
  <text x="155" y="170" text-anchor="middle" ${font} font-size="12" fill="#059669">the partial sum</text>
  <rect x="310" y="108" width="190" height="76" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="405" y="130" text-anchor="middle" ${font} font-size="12" fill="#1e293b">worker B — sums 4 .. 5</text>
  <text x="405" y="152" text-anchor="middle" ${font} font-size="13" fill="#1e293b">4 + 5 = <tspan fill="#7c3aed" font-weight="600">9</tspan></text>
  <text x="405" y="170" text-anchor="middle" ${font} font-size="12" fill="#059669">the partial sum</text>
  <line x1="155" y1="184" x2="235" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="405" y1="184" x2="325" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="216" text-anchor="end" ${font} font-size="12" fill="#059669">pthread_join</text>
  <text x="414" y="216" ${font} font-size="12" fill="#059669">pthread_join</text>
  <rect x="155" y="236" width="250" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="280" y="258" text-anchor="middle" ${font} font-size="12" fill="#1e293b">the parent joins both workers</text>
  <text x="280" y="280" text-anchor="middle" ${font} font-size="14" fill="#1e293b">6 + 9 = <tspan fill="#7c3aed" font-weight="600">15</tspan></text>
  <text x="280" y="312" text-anchor="middle" ${font} font-size="12" fill="#059669">synchronous strategy — the parent waits for both joins</text>
</svg>`
}

export function os24LibraryStackSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 340" role="img" aria-label="The library stack: a Java program's threads run in the JVM, which implements the Java thread API on the host's library — Pthreads on Linux, macOS and UNIX; the Windows API on Windows — beneath which each user thread maps to one kernel thread inside the host kernel.">
  <defs>
    <marker id="m24lib" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="120" y="16" width="400" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="39" text-anchor="middle" ${font} font-size="12" fill="#1e293b">a Java program — Thread objects · Runnable tasks</text>
  <line x1="320" y1="54" x2="320" y2="72" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="74" width="400" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="97" text-anchor="middle" ${font} font-size="12" fill="#1e293b">the JVM — hides the host beneath</text>
  <line x1="240" y1="112" x2="216" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="400" y1="112" x2="424" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="132" width="192" height="44" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="216" y="152" text-anchor="middle" ${font} font-size="12" fill="#1e293b">Linux · macOS · UNIX</text>
  <text x="216" y="170" text-anchor="middle" ${font} font-size="12" fill="#334155">→ Pthreads</text>
  <rect x="328" y="132" width="192" height="44" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="424" y="152" text-anchor="middle" ${font} font-size="12" fill="#1e293b">Windows</text>
  <text x="424" y="170" text-anchor="middle" ${font} font-size="12" fill="#334155">→ the Windows API</text>
  <line x1="216" y1="176" x2="240" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="424" y1="176" x2="400" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="196" width="400" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="219" text-anchor="middle" ${font} font-size="12" fill="#1e293b">kernel threads — one per user thread (one-to-one)</text>
  <line x1="320" y1="234" x2="320" y2="252" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="254" width="400" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="277" text-anchor="middle" ${font} font-size="12" fill="#1e293b">the host kernel — scheduling and services</text>
  <text x="320" y="308" text-anchor="middle" ${font} font-size="12" fill="#059669">Pthreads is the IEEE 1003.1c specification — the host supplies the implementation</text>
  <text x="320" y="326" text-anchor="middle" ${font} font-size="12" fill="#059669">the Windows API is kernel-level — its calls cross into the kernel</text>
</svg>`
}

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'The model census: how user threads reach kernel threads' },
  {
    kind: 'para',
    text: 'User threads and kernel threads must be related. A thread made by a library above the kernel cannot run on a core by itself — the kernel does not even know it exists. And a kernel thread with no user thread attached is just idle overhead. Three relationships are common enough to have names, and the whole census fits in one panel.',
  },
  {
    kind: 'figure',
    caption: 'The model census panel: many-to-one maps several user threads onto one kernel thread; one-to-one gives each user thread its own kernel thread; many-to-many multiplexes a pool of user threads onto a smaller or equal pool of kernel threads. The user threads live in user space, the kernel threads in kernel space, and the amber arrows are the mapping.',
    svg: os24ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The **many-to-one model** maps many user-level threads to one kernel thread. The thread library does the managing, up in user space — no system call, no kernel involvement — so it is efficient. But the price is brutal. Only one thread can reach the kernel at a time. So if a thread makes a blocking system call, the entire process blocks. And the threads cannot run in parallel on multicore systems at all. **Green threads** — the thread library available for Solaris systems and adopted in early versions of Java — used this model. Very few systems continue to use it, because it cannot take advantage of the multiple processing cores that have now become standard on most computer systems.',
  },
  {
    kind: 'para',
    text: 'The **one-to-one model** maps each user thread to a kernel thread of its own. It gives more concurrency than many-to-one, because another thread can run when a thread makes a blocking system call, and it lets multiple threads run in parallel on multiprocessors. The only drawback: creating a user thread means creating the corresponding kernel thread too, and a large number of kernel threads may burden the performance of a system. So the developer has to be careful not to create too many threads within an application — and on some systems may be limited in the number that can be created at all. Linux, along with the family of Windows operating systems, implements the one-to-one model.',
  },
  {
    kind: 'para',
    text: 'The **many-to-many model** multiplexes many user-level threads onto a smaller or equal number of kernel threads. How many kernel threads? That may be specific to the application or to the machine — an application may be allocated more kernel threads on a system with eight processing cores than on a system with four. The developer creates as many user threads as the work needs. The corresponding kernel threads run in parallel on the multiprocessor. And when a thread performs a blocking system call, the kernel can schedule another thread for execution. One variation — the **two-level model** — keeps the multiplexing but also allows a user-level thread to be bound to a kernel thread. Now the honest trade. The model appears the most flexible of the three, but in practice it is difficult to implement, and with an increasing number of processing cores on most systems, limiting the number of kernel threads has become less important — most operating systems now use the one-to-one model. Yet the idea returns in modern dress: as the next section shows, some contemporary concurrency libraries have developers identify tasks that are then mapped to threads using the many-to-many model.',
  },
  {
    kind: 'para',
    text: 'Where does a JVM sit in this census? On a host that uses the one-to-one model — Windows, Linux — each Java thread of a JVM maps to a kernel thread, reached through the host\u2019s library: the Windows API on Windows, Pthreads on Linux and macOS. The Java API is a tenant on whatever model the host chooses — it sits on the host\u2019s chairs, whichever model they are. The specification of the JVM simply does not indicate how Java threads are to be mapped to the underlying operating system, and leaves that decision to the particular implementation of the JVM. The library census\u2019s host note and the model census meet exactly here, and the exercises walk the full stack.',
  },
  {
    kind: 'para',
    text: 'So the census trades one honesty for another, and the trade is worth saying plainly. One-to-one buys blocking immunity at the risk of unbounded kernel threads — every user thread drags a kernel thread into existence, and thousands of user threads mean thousands of kernel ones burdening the system. Many-to-many buys boundedness and flexibility at the cost of the multiplexing — some structure in the library must keep reassigning user threads to kernel threads as they block and wake. Many-to-one buys cheapness at the cost of everything else: no parallelism, and one blocking call stalls the whole process. No model wins all three arguments, and that is why the exam line loves the census.',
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
      { term: 'user thread', def: 'A thread supported above the kernel and managed without kernel help — by a thread library, in user space. The kernel does not know it exists.' },
      { term: 'kernel thread', def: 'A thread supported and managed directly by the operating system — the unit the kernel schedules onto a core. This one the kernel knows.' },
      { term: 'two-level model', def: 'The many-to-many variation that also allows one user-level thread to be tied to a kernel thread — bound to it, so it always rides the same one.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The model census is a repeat mark',
    text: 'On the GATE CSE S8 operating-systems line and in the UGC NET U5 systems units, the three mappings arrive with three tags: many-to-one — the whole process blocks on one blocking call, no parallelism on multicore; one-to-one — Linux and Windows, another thread runs when one blocks; many-to-many — the flexible multiplexing onto a smaller-or-equal pool. In five-year-old words: many-to-one — everyone shares one door, so one jam blocks the whole house; one-to-one — everyone gets a door of their own; many-to-many — a small team of doors for a big crowd. Attach each model to its failure mode and the question answers itself.',
  },
  { kind: 'heading', text: 'The implicit census: name the work, not the threads' },
  {
    kind: 'para',
    text: 'With the continued growth of multicore processing has come ambition: applications containing hundreds — even thousands — of threads are looming on the horizon, and designing such applications is not a trivial undertaking. One way out is kind: transfer the creation and management of threading from application developers to compilers and run-time libraries. The strategy is termed **implicit threading**, and its census has three heads. The naming is the point. The developer identifies tasks — not threads — that can run in parallel. A task is usually written as a function, and the run-time library then maps tasks to separate threads, typically using the many-to-many model of the previous section. The developer names the work; the system herds the threads.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Tasks, not threads',
    text: 'The whole implicit movement in one sentence: the programmer writes what may run in parallel, and the library decides how many threads run it, when each is born, and when each retires. In five-year-old words: you point at the jobs; the grown-up library picks the helpers, starts them, and sends them home. The correctness questions this raises — which task sees which data, and when — belong to chapter 4\u2019s synchronization discipline, named here and solved there.',
  },
  {
    kind: 'para',
    text: 'The first head is the **thread pool**, and it answers a failure of the create-per-request habit. Recall the multithreaded server: whenever the server receives a request, it creates a separate thread to service it — superior, certainly, to creating a separate process, but still flawed twice over. The first flaw is the cost: the time required to create the thread, together with the fact that the thread will be discarded once it has completed its work — born once, used once, thrown away. The second flaw is more troublesome. Allowing each concurrent request to be serviced in a new thread places no bound on the number of threads concurrently active in the system, and unlimited threads could exhaust system resources such as CPU time or memory. The pool does the opposite. Create a number of threads at start-up and place them into a pool, where they sit and wait for work — like a shelf of toy cars: take one, play, put it back. When a request arrives, the server submits it to the pool and resumes waiting. If a thread is available, it is awakened and the request is serviced immediately. If the pool contains no available thread, the task is queued until one becomes free. Once a thread completes its service, it returns to the pool and awaits more work. Thread pools work well when the tasks submitted to them can be executed asynchronously.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Servicing a request with an existing thread is often faster than waiting to create one.',
      'A pool limits the number of threads that exist at any one point — the bound the create-per-request habit lacked, and a lifeline on systems that cannot support a large number of concurrent threads. No flood of helpers, ever.',
      'Separating the task to be performed from the mechanics of creating it allows different strategies for running the task — after a time delay, or periodically, over and over.',
    ],
  },
  {
    kind: 'para',
    text: 'How large should the pool be? The honest answer is a heuristic. The number of threads can be set from factors such as the number of CPUs in the system, the amount of physical memory, and the expected number of concurrent client requests — and more sophisticated architectures adjust the count dynamically according to usage patterns, keeping a smaller pool, and consuming less memory, when the load is low. The APIs wear the idea openly. Windows offers a thread-pool API in the image of CreateThread(): a function that is to run as a separate thread is defined, and a pointer to it is passed to QueueUserWorkItem() together with a parameter and flags — a thread from the pool then invokes the function on the programmer\u2019s behalf. Java\u2019s java.util.concurrent offers three pool factories — newSingleThreadExecutor() for a pool of size 1, newFixedThreadPool(size) for a pool of a specified size, and newCachedThreadPool() for an unbounded pool that reuses threads — and Apple\u2019s Grand Central Dispatch, below, manages its pool so actively that the number of threads grows and shrinks with application demand and system capacity.',
  },
  {
    kind: 'para',
    text: 'Return to the flagship to see the change of register. The explicit version created two workers for the $3 + 2$ split and joined them. The pooled version names the same work as two tasks — sum 1..3, sum 4..5 — and submits both. Two pool threads take them, produce the partials 6 and 9, and return to the pool, where they wait — already created — for the next submission. No thread is born per task, and none is discarded after one use. The parent still collects $6 + 9 = 15$, because the strategy remains synchronous from the parent\u2019s point of view. The library did the herding, and the developer only named the work — the whole implicit idea in one small program.',
  },
  {
    kind: 'para',
    text: 'The second head is **OpenMP** — a set of compiler directives as well as an API for programs written in C, C++ or FORTRAN that provides support for parallel programming in shared-memory environments. OpenMP identifies parallel regions as blocks of code that may run in parallel. Application developers insert compiler directives into their code at those regions, and the directives instruct the OpenMP run-time library to execute the region in parallel. The core directive, #pragma omp parallel, creates as many threads as there are processing cores in the system — two on a dual-core system, four on a quad-core. All the threads then simultaneously execute the parallel region; as each thread exits the region, it is terminated. A companion directive parallelizes loops: #pragma omp parallel for divides the iterations of a for loop among the threads it has created. Developers may also choose among levels of parallelism — setting the number of threads manually, and identifying whether data are shared between threads or private to one. That is the same sharing vocabulary the explicit libraries taught, spoken in directives instead of calls. OpenMP is available on several open-source and commercial compilers for Linux, Windows and macOS systems.',
  },
  {
    kind: 'para',
    text: 'The third head is **Grand Central Dispatch** — Apple\u2019s technology for the macOS and iOS operating systems: a combination of a run-time library, an API and language extensions that allow developers to identify sections of code — tasks — to run in parallel. Like OpenMP, GCD manages most of the details of threading. Its mechanism is the queue. GCD schedules tasks for run-time execution by placing them on a dispatch queue, and when it removes a task from a queue, it assigns the task to an available thread from a pool of threads that it manages. Two types of dispatch queues exist. Serial queues remove tasks in FIFO order, and once a task has been removed it must complete execution before another is removed. Each process has its own main queue. Developers can create additional serial queues local to a process — which is why they are also called private dispatch queues — and they are useful for ensuring the sequential execution of several tasks, one after another, in order. Concurrent queues also remove tasks in FIFO order, but several may be removed at a time and run in parallel. The system-wide queues — the global dispatch queues — are divided into four quality-of-service classes: user-interactive, for the interface and event handling that must stay responsive; user-initiated, for work the user has asked to see finished, such as opening a file or a URL; utility, for longer work without a deadline, such as importing data; and background, for work that is invisible and untimed, such as indexing a mailbox or performing backups. The tasks themselves are expressed as blocks — for C, C++ and Objective-C, a self-contained unit of work written inside a pair of braces behind a caret — or, in Swift, as closures, the same idea without the caret. GCD\u2019s thread pool is composed of POSIX threads, actively managed so that the number grows and shrinks according to demand and capacity; the machinery ships as the libdispatch library, since ported beyond Apple to FreeBSD.',
  },
  {
    kind: 'para',
    text: 'Intel\u2019s Threading Building Blocks deserves a name in the same breath: a template library for parallel C++ that requires no special compiler or language support, in which developers specify tasks and the TBB scheduler maps them onto threads with load balancing. Now the whole census is on the table, and the honest close is a list of questions this chapter names but does not solve — each one belongs to chapter 4\u2019s discipline, and each is a door the next chapter opens.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Named, not solved: the threading-issues census',
    text: 'Five open questions, one honest sentence each. First, fork() and exec() semantics with threads in play: some UNIX systems ship two versions of fork(), one duplicating all threads and one only the calling thread, while exec() still replaces the entire process, threads and all. Second, signal delivery: which of a process\u2019s threads catches an event — the options appear in the IPC census below. Third, thread cancellation: deferred, at a checked cancellation point, or asynchronous and immediate — with orderly shutdown traded against reclaimed-but-leaking resources. Fourth, thread-local storage: data each thread owns privately inside the shared address space, visible across function invocations. Fifth, scheduler activations: the upcall protocol by which a kernel informs a many-to-many library that a thread is about to block, so the library can adjust. Chapter 4 owns every resolution; this lesson only takes the roll.',
  },
  {
    kind: 'para',
    text: 'The herding is now the system\u2019s. But the talking is still nobody\u2019s. Processes remain strangers to each other\u2019s memory — fork() saw to that — and the lesson\u2019s second census builds the bridges: a ring of shared slots, a mailbox, a pipe, a signal. That census is next, and it is where the chapter\u2019s honesty about boundaries gets its sternest test.',
  },
]

// ==================== seat 24 — part-os24-c.ts ====================

export function os24PipeDuplexSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 274" role="img" aria-label="The two-pipe duplex panel: above, a single ordinary pipe carries data only from process A's write end fd[1] to process B's read end fd[0], with no reply path; below, two pipes — one from A to B, one from B to A — carry the full bidirectional conversation.">
  <defs>
    <marker id="m24dupO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#7c3aed"/></marker>
    <marker id="m24dupR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#dc2626"/></marker>
  </defs>
  <text x="320" y="30" text-anchor="middle" ${font} font-size="12" fill="#059669">one ordinary pipe — unidirectional (half-duplex)</text>
  <rect x="24" y="36" width="104" height="36" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="76" y="58" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process A</text>
  <rect x="512" y="36" width="104" height="36" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="564" y="58" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process B</text>
  <rect x="128" y="44" width="384" height="20" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="136" y1="54" x2="496" y2="54" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#m24dupO)"/>
  <text x="146" y="78" ${font} font-size="12" fill="#334155">write end fd[1]</text>
  <text x="494" y="78" text-anchor="end" ${font} font-size="12" fill="#334155">read end fd[0]</text>
  <line x1="556" y1="96" x2="84" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5" marker-end="url(#m24dupR)"/>
  <text x="320" y="114" text-anchor="middle" ${font} font-size="12" fill="#dc2626">no reply path — the pipe carries one direction only</text>
  <line x1="24" y1="132" x2="616" y2="132" stroke="#94a3b8" stroke-width="1"/>
  <rect x="24" y="160" width="104" height="36" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="76" y="182" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process A</text>
  <rect x="512" y="160" width="104" height="36" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="564" y="182" text-anchor="middle" ${font} font-size="12" fill="#1e293b">process B</text>
  <rect x="128" y="150" width="384" height="20" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="164" text-anchor="middle" ${font} font-size="12" fill="#1e293b">pipe 1 · A → B · fd[1] to fd[0]</text>
  <path d="M504,155 L512,160 L504,165 z" fill="#7c3aed"/>
  <rect x="128" y="186" width="384" height="20" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="320" y="200" text-anchor="middle" ${font} font-size="12" fill="#1e293b">pipe 2 · B → A · fd[1] to fd[0]</text>
  <path d="M136,191 L128,196 L136,201 z" fill="#7c3aed"/>
  <text x="320" y="240" text-anchor="middle" ${font} font-size="12" fill="#059669">two pipes — one per direction — carry the full conversation</text>
  <text x="320" y="260" text-anchor="middle" ${font} font-size="12" fill="#059669">each side closes the end it does not use</text>
</svg>`
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'The IPC census: shared memory, messages, pipes and signals' },
  {
    kind: 'para',
    text: 'Processes executing concurrently in the operating system may be either independent or cooperating. A process is **independent** if it does not share data with any other processes executing in the system. It is **cooperating** if it can affect, or be affected by, the other processes executing in the system — and clearly any process that shares data is a cooperating one. Why cooperate? Three reasons. Information sharing: several applications may be interested in the same piece of information. Computation speedup: a task broken into subtasks can execute in parallel — a speedup achievable only if the computer has multiple processing cores. Modularity: constructing the system from separate processes or threads keeps its functions cleanly divided. Cooperating processes require an interprocess communication mechanism — IPC — that will allow them to exchange data, and there are two fundamental models of it: shared memory and message passing.',
  },
  {
    kind: 'para',
    text: 'The two models trade blows honestly. Message passing is useful for exchanging smaller amounts of data, because no conflicts need be avoided, and it is easier to implement in a distributed system, where the communicating processes may reside on different computers connected by a network. Shared memory can be faster than message passing. Why? Message-passing systems are typically implemented using system calls and thus require the more time-consuming task of kernel intervention, whereas a shared-memory region needs system calls only to be established. Once it exists, all accesses are treated as routine memory accesses, and no assistance from the kernel is required. Both models are common in operating systems, and many systems implement both; the census below draws the two families side by side.',
  },
  {
    kind: 'figure',
    caption: 'The IPC census: on the left, a producer and a consumer share a bounded ring of four slots, the producer\u2019s in pointer walking 0→1→2→3→0 and wrapping by (3 + 1) mod 4 = 0; on the right, two processes swap messages indirectly through a shared mailbox holding three queued messages.',
    svg: os24IpcCensusSvg(),
  },
  {
    kind: 'para',
    text: 'In the **shared-memory model**, a region of memory shared by the cooperating processes is established — typically residing in the address space of the process that creates the shared-memory segment, with the other processes then attaching it to their own address spaces. Recall that the operating system\u2019s normal work is the opposite: it prevents one process from accessing another\u2019s memory. So shared memory requires two or more processes to agree to remove this restriction — like two children allowed into one toy room together. Once they do, the form of the data and its location are determined by the processes themselves, and not under the operating system\u2019s control. That freedom is the model\u2019s danger as much as its speed: the processes are also responsible for ensuring that they are not writing to the same location simultaneously — the race discipline, which chapter 4 owns and which this lesson names at every appearance without solving. The classic illustration is the **producer-consumer problem**: a producer process produces information that a consumer process consumes — a compiler producing assembly code for an assembler, or a web server producing content for a client browser. To let the two run concurrently, a buffer of items sits in the shared region, filled by the producer and emptied by the consumer. The buffer is **unbounded** — the consumer may have to wait for new items, but the producer can always produce more — or **bounded**: the consumer must wait when the buffer is empty, and the producer must wait when it is full.',
  },
  {
    kind: 'para',
    text: 'Our own bounded buffer is a ring of four slots, walked by two logical pointers. **in** points to the next free slot, and **out** points to the first full one. The producer writes the item that in points at, then advances. The consumer reads at out, then advances. And both advances use the same modular arithmetic.',
  },
  {
    kind: 'formula',
    name: 'The ring advance (4 slots)',
    latex: 'in \\leftarrow (in + 1) \\bmod 4 \\qquad out \\leftarrow (out + 1) \\bmod 4',
    note: 'The producer\u2019s walk on our 4-slot ring is 0→1→2→3→0. The ring is empty when $in = out$, and full when $(in + 1) \\bmod 4 = out$ — so the classic scheme keeps at most 3 items resident.',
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
    title: 'Illustration 3. Walk the 4-slot ring, one producer step at a time',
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
    text: 'The second family needs no shared address space at all. A **message-passing** facility lets processes communicate — and synchronize their actions — by exchanging messages, which makes it particularly useful in a distributed environment. There is no common table here: every hand-off goes through the mail slot. The facility provides at least two operations, send(message) and receive(message). Messages may be fixed or variable in size, a familiar kind of trade: fixed sizes make the system-level implementation straightforward but the programming harder; variable sizes do the reverse. If processes P and Q want to communicate, a communication link must exist between them, and three design axes define the link\u2019s logic: how the parties are named, whether the primitives block, and how the messages are buffered.',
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
    text: 'The first axis is naming. Under **direct communication**, each process that wants to communicate must explicitly name the recipient or sender of the communication: send(P, message) and receive(Q, message). A link is established automatically between every pair of processes that want to communicate, a link is associated with exactly two processes, and between each pair of processes there exists exactly one link. The scheme has symmetry — both parties must name each other. A variant employs **asymmetry**, where only the sender names the recipient, and receive(id, message) accepts a message from any process and reports the sender in id. The disadvantage of both is limited modularity: change a process\u2019s identifier and every reference to it must be found and fixed — hard-coding is less desirable than indirection. Under **indirect communication**, messages are sent to and received from mailboxes, also called ports. A mailbox can be viewed as an object into which messages can be placed and from which they can be removed, and each mailbox has a unique identification. Two processes can communicate only if they share a mailbox, a link may be associated with more than two processes, and between each pair of communicating processes there may exist several links, one per mailbox. If processes P1, P2 and P3 all share mailbox A, and P1 sends to A while P2 and P3 both execute receive() — the system must say who wins, and it may choose arbitrarily, one receiver and not both. A mailbox may be owned by a process — in which case the owner only receives, the users only send, and when the owner terminates the mailbox disappears, so later senders must be notified it no longer exists. Or it may be owned by the operating system, in which case it has an existence of its own, and the system provides calls to create it, send and receive through it, and delete it, with ownership and receiving privilege transferable to other processes.',
  },
  {
    kind: 'para',
    text: 'The second axis is synchronization, and its census has four cells. A blocking send blocks the sending process until the message is received by the receiving process or by the mailbox; a nonblocking send dispatches the message and resumes operation immediately. A blocking receive blocks the receiver until a message is available; a nonblocking receive retrieves either a valid message or a null. When both send and receive are blocking, the meeting has a name — a **rendezvous** between sender and receiver. On top of it, the producer-consumer problem becomes almost trivial: the producer invokes the blocking send and waits until delivery, and the consumer invokes the blocking receive and waits until a message arrives. The third axis is buffering. Whether communication is direct or indirect, exchanged messages reside in a temporary queue, and such queues come in three capacities. Zero capacity: the queue has maximum length zero, no message can wait in it, and the sender must block until the recipient receives — this is the case called no buffering at all. Bounded capacity: the queue has finite length, at most that many messages can reside in it, the sender continues while there is room and blocks when the link is full. Unbounded capacity: the queue\u2019s length is potentially infinite, and the sender never blocks. The latter two are known as automatic buffering.',
  },
  {
    kind: 'para',
    text: 'Pipes are the UNIX-born bridge and one of the earliest IPC mechanisms. An **ordinary pipe** allows two processes to communicate in standard producer-consumer fashion: the producer writes to one end of the pipe — the write end — and the consumer reads from the other — the read end. So ordinary pipes are unidirectional, allowing only one-way communication — one tube, one direction, like a slide you cannot climb back up. If two-way communication is required, two pipes must be used, with each pipe sending data in a different direction. On UNIX systems, the pipe is created with pipe(int fd[]) and accessed through two file descriptors: fd[0] is the read end of the pipe and fd[1] the write end. UNIX treats a pipe as a special type of file, so the ordinary read() and write() system calls do the carrying — and because a pipe is a file, the child a parent creates with fork() inherits it, exactly as it inherits any open file. Each side closes the end it does not use. That step matters: it lets a process reading from the pipe detect end-of-file — read() returns 0 — when the writer has closed its end. An ordinary pipe cannot be accessed from outside the process that created it, which is why the parent-child choreography is the standard one.',
  },
  {
    kind: 'para',
    text: 'On Windows systems the same animal is called an **anonymous pipe**, and it behaves like its UNIX counterpart: unidirectional, and employing a parent-child relationship between the communicating processes. It is created with CreatePipe(), which is passed four parameters — separate handles for reading and for writing, a security-attributes structure used to specify that the child process is to inherit the handles, and the size of the pipe in bytes — and reading and writing are done with the ordinary ReadFile() and WriteFile() functions. Unlike UNIX, where the child automatically inherits, the Windows programmer must specify which attributes the child will inherit, redirecting the child\u2019s standard input to the read handle. Ordinary pipes thus require a parent-child relationship on both systems, which means they can be used only for communication between processes on the same machine. **Named pipes** outlive the conversation: on UNIX they are FIFOs, created with mkfifo(), appearing as typical files in the file system and persisting until explicitly deleted — though a FIFO still permits only half-duplex transmission, so two FIFOs are typically used for traffic in both directions. Windows named pipes are richer: they allow full-duplex communication, and the communicating processes may reside on either the same or different machines. The shell uses the idea daily — the command ls | less constructs a pipe between two processes, the listing of ls flowing into the pager less. One producer, one consumer, one unidirectional pipe, typed as a single vertical bar.',
  },
  {
    kind: 'para',
    text: 'The census\u2019s last member was already named in chapter 1: a **signal**, in UNIX systems, is used to notify a process that a particular event has occurred — the trap census of 1.2 returning at process level. All signals follow the same pattern. A signal is generated by the occurrence of a particular event. The signal is delivered to a process. And once delivered it must be handled — by the default signal handler the kernel runs, or by a user-defined handler that overrides it. Synchronous signals are delivered to the same process that performed the operation — an illegal memory access, a division by 0. Asynchronous signals arrive from outside the running process — the keystroke combination that terminates a process, or the expiry of a timer. Handling signals in single-threaded programs is straightforward, because signals are always delivered to a process. Delivering them is more complicated in multithreaded programs, where a process has several threads, and the question sharpens to: where should the signal be delivered?',
  },
  {
    kind: 'para',
    text: 'In general, four options exist: deliver the signal to the thread to which the signal applies; deliver it to every thread in the process; deliver it to certain threads; or assign one specific thread to receive all signals for the process. The method depends on the signal — a synchronous signal, such as an illegal memory access, belongs to the thread that caused it, while a process-terminating keystroke should reach all threads. The standard UNIX function kill(pid, signal) delivers to a named process; POSIX Pthreads adds pthread_kill(tid, signal), which delivers to a specified thread; and on Linux systems thread cancellation itself is handled through signals. Windows does not explicitly provide support for signals — it emulates them with asynchronous procedure calls, which are delivered to a particular thread rather than to a process, and so dodge the delivery question by construction. Lesson 2.3\u2019s own/share census already said where signals live: among the shared — the signals belong to the process, and every thread inherits the conversation.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The boundary we do not cross',
    text: 'The bounded ring\u2019s walk is honest about arithmetic, not about races. Two producers — or a producer and a consumer touching the same slot — need a discipline for simultaneous access, and that discipline is chapter 4\u2019s synchronization: the rendezvous named in the message census is its first shape. In five-year-old words: two hands, one cookie jar — take turns, or the cookies crash. This lesson names the problem at every appearance; it does not solve it here.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'cooperating process', def: 'A process that can affect, or be affected by, other processes executing in the system — any process that shares data is one. Sharing data makes you a team member.' },
      { term: 'mailbox (port)', def: 'The indirect-communication object into which messages are placed and from which they are removed — a letterbox, really; only processes sharing a mailbox are linked.' },
      { term: 'rendezvous', def: 'The meeting of a blocking send with a blocking receive — both parties wait until the exchange happens, like two friends who refuse to leave the meeting spot first. Chapter 4 owns the discipline.' },
      { term: 'ordinary pipe', def: 'A one-way channel with a write end and a read end — one tube, one direction; two pipes are needed for bidirectional flow.' },
    ],
  },
  { kind: 'heading', text: 'The chapter\u2019s census' },
  {
    kind: 'para',
    text: 'Count what the chapter has gathered. Lesson 2.1 defined the process — an active entity, a program counter plus the resources it holds — with its five states and six named transitions, everything the manager needs kept in one repository, the PCB (on Linux, the task_struct, with systemd at the tree\u2019s root where the boot tour of 1.4 left it). Lesson 2.2 watched processes be born. fork() copies the address space, and parent and child continue at the instruction after the call, with only the return code to tell them apart — 0 in the child, the child\u2019s pid in the parent, −1 on error. exec() overlays the child with a new program. wait() and exit() pair the generations. And plain forks do their own arithmetic: $n$ of them give $2^{n}$ processes in all, $2^{n} - 1$ of them children, collapsing to $n + 1$ when a wait() stands between every two forks. Lesson 2.3 split the process into threads and drew the own/share census — each thread owning its stack and registers, all threads sharing code, data, heap, open files and signals. And this lesson herded the threads — three libraries, three models, three implicit heads — and built the bridges: a shared ring, a mailbox, a pipe, a signal.',
  },
  {
    kind: 'para',
    text: 'Two chapters now take the baton. Chapter 3 owns the CPU scheduling discipline: every thread this lesson left ready to run — the joined worker, the awakened pool thread, the descheduled kernel thread — waits at a queue whose ordering chapter 3 will decide. Chapter 4 owns synchronization: the shared ring\u2019s race, the rendezvous, the bounded buffer\u2019s full and empty waits — named twice in this lesson, solved there. The pattern is the chapter\u2019s own honesty: name the boundary, cross nothing, and hand the next lesson a census it can trust.',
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
          'Option 1 is the census: IEEE 1003.1c specifies behavior and leaves the implementation open — most UNIX-type systems, Linux and macOS among them, supply implementations. Option 0 mixes up the specification with an implementation — Pthreads is the standard, not a library inside the kernel. Option 2 flips the Windows truth: the Windows thread library is kernel-level, so creating a thread is a system call. Options 3 and 4 fight the host note — the Java thread API is generally built on the host’s library: the Windows API under a JVM on Windows, Pthreads on UNIX, Linux and macOS.',
      },
      {
        q: 'Run the summation flagship with the bound N = 8 entered on the command line. What does the parent print once the worker joins?',
        options: ['15', '8', '36', '55', '5,050'],
        answer: 2,
        explain:
          'The worker sums the integers from 1 through 8, which is 36 — option 2. Option 0 is the $N = 5$ run. Option 1 mistakes the bound for the sum. Option 3 is the $N = 10$ extension, and option 4 is the $N = 100$ extension. The strategy is synchronous, so the parent prints only after pthread_join() returns.',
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
          'Linux and Windows implement the one-to-one model — option 0. Making a user thread makes its kernel thread too, so another thread can run when one blocks; the price is kernel threads burdening the system when they multiply. Option 1 is many-to-one, whose single kernel thread blocks the whole process on one blocking call. Option 2 is many-to-many — flexible but difficult to implement, and most operating systems moved to one-to-one as cores multiplied. Option 3 names the two-level variation, many-to-many plus a bound thread. Option 4 names green threads, the many-to-one library of early Java and Solaris that few systems still use.',
      },
      {
        q: 'On our 4-slot bounded ring the producer holds in = 3 and the consumer holds out = 0. What does the test (in + 1) mod 4 == out report — and what happens next?',
        options: [
          'the ring is empty, so the producer writes slot 3',
          'the ring is full with four items, so the consumer must drain everything',
          'the ring holds one item, so the producer writes slot 0',
          'the ring is full with three items, so the producer must wait',
          'the test is meaningless — the counter variant never uses mod arithmetic',
        ],
        answer: 3,
        explain:
          'The test computes $(3 + 1) \\bmod 4 = 0$, which equals $out = 0$: the ring is full and the producer must wait — option 3. The classic ring keeps one slot out of use, holding at most $4 - 1 = 3$ items in slots 0, 1 and 2 — that is why option 1 overcounts by one. Option 0 misreads the empty test, which is $in = out$. Option 2 mixes up the walk — in sits at 3 precisely because slots 0 through 2 are taken. Option 4 is backwards: the counter variant tells empty from full by a count running 0..4, winning back the fourth slot at the price of maintaining the count.',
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
          'Option 4 is the census: an ordinary pipe carries data one way, from the write end to the read end, so bidirectional flow needs two pipes, each sending data in a different direction. Option 0 fights the half-duplex law. Option 1 is false on both sides — ordinary pipes are unidirectional on UNIX, and Windows anonymous pipes behave the same. Option 2 misses the design reason: the second pipe is a direction, not a spare. Option 3 invents a restriction — the honest limits are that ordinary pipes live inside a parent-child pair on the same machine.',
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
            q: 'Run the summation flagship by hand for the four pinned bounds: $N = 5$, $N = 8$, $N = 10$ and $N = 100$. Check each total, and say which strategy the parent follows.',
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
              'So the Windows API is a kernel-level library: its code and data structures live in kernel space, and a creation call such as CreateThread() is a system call. Sharing follows the same global-data rule.',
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
            q: 'Split the $N = 5$ flagship across two workers — three terms to worker A, two to worker B — and walk the create/join dance the figure draws. Which strategy is this?',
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
<text x="440" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">UNIT 2 · ONE HONEST CHAIN — FOUR SEATS, FIVE BRIDGES</text>
<rect x="25" y="60" width="180" height="140" rx="12" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
<text x="115" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">CH.1 · §1.2</text>
<text x="115" y="116" text-anchor="middle" font-size="12" fill="#334155">the system-call doorway</text>
<text x="115" y="140" text-anchor="middle" font-size="11" fill="#64748b">creation enters here</text>
<rect x="305" y="60" width="210" height="140" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<text x="410" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2.2 · FORK &amp; EXEC</text>
<text x="410" y="112" text-anchor="middle" font-size="12" fill="#334155">returns: 0 · child pid · −1</text>
<text x="410" y="134" text-anchor="middle" font-size="12" fill="#334155">execlp("/bin/ls") overlays</text>
<text x="410" y="156" text-anchor="middle" font-size="12" fill="#7c3aed">n forks → 2ⁿ processes</text>
<text x="410" y="178" text-anchor="middle" font-size="11" fill="#64748b">waits collapse it to n + 1</text>
<rect x="615" y="60" width="210" height="140" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<text x="720" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2.1 · THE PROCESS</text>
<text x="720" y="112" text-anchor="middle" font-size="12" fill="#334155">5 states · 6 transitions</text>
<text x="720" y="134" text-anchor="middle" font-size="12" fill="#334155">8-field PCB · task_struct</text>
<text x="720" y="156" text-anchor="middle" font-size="11" fill="#64748b">one running per core</text>
<text x="720" y="178" text-anchor="middle" font-size="11" fill="#64748b">systemd at the root</text>
<rect x="615" y="330" width="210" height="140" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<text x="720" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2.3 · THREADS</text>
<text x="720" y="382" text-anchor="middle" font-size="12" fill="#334155">owns: stack · regs · PC · SP</text>
<text x="720" y="404" text-anchor="middle" font-size="12" fill="#334155">shares: code · data · heap,</text>
<text x="720" y="426" text-anchor="middle" font-size="12" fill="#334155">open files · signals</text>
<text x="720" y="448" text-anchor="middle" font-size="11" fill="#64748b">lightweight · one address space</text>
<rect x="305" y="330" width="210" height="140" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<text x="410" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2.4 · LIBRARIES &amp; IPC</text>
<text x="410" y="382" text-anchor="middle" font-size="12" fill="#334155">3 libraries · 3 models</text>
<text x="410" y="404" text-anchor="middle" font-size="12" fill="#334155">Pthreads · Windows · Java</text>
<text x="410" y="426" text-anchor="middle" font-size="12" fill="#334155">pools · OpenMP · GCD</text>
<text x="410" y="448" text-anchor="middle" font-size="11" fill="#64748b">4-slot ring · half-duplex pipes</text>
<rect x="25" y="330" width="180" height="140" rx="12" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
<text x="115" y="358" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">CH.4 · AHEAD</text>
<text x="115" y="382" text-anchor="middle" font-size="12" fill="#334155">synchronization</text>
<text x="115" y="404" text-anchor="middle" font-size="12" fill="#334155">guards the shared buffer</text>
<text x="115" y="426" text-anchor="middle" font-size="11" fill="#64748b">the rendezvous: named,</text>
<text x="115" y="448" text-anchor="middle" font-size="11" fill="#64748b">not solved</text>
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
<text x="300" y="252" text-anchor="middle" font-size="11" fill="#059669">the chain runs in conceptual order,</text>
<text x="300" y="274" text-anchor="middle" font-size="11" fill="#059669">not lesson order — it closes a ring:</text>
<text x="300" y="296" text-anchor="middle" font-size="11" fill="#059669">enter at the doorway, exit at the guard</text>
</g>
</svg>`
}

function os2RTradesLedgerSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 880 440" role="img" aria-label="The honest trades ledger, four rows: fork gains simplicity and pays the copy price; the one-to-one model gains parallelism and pays the kernel-thread cost; shared memory gains speed and pays the unsynchronised danger; message passing gains safety walls and pays the copies.">
<g ${fam}>
<text x="440" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE HONEST TRADES LEDGER — WHAT UNIT 2 GAINS, WHAT IT PAYS</text>
<rect x="20" y="48" width="840" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<rect x="32" y="58" width="816" height="28" fill="#e2e8f0"/>
<text x="95" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">MECHANISM</text>
<text x="340" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">WHAT YOU GAIN</text>
<text x="685" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">WHAT YOU PAY</text>
<line x1="170" y1="90" x2="170" y2="376" stroke="#94a3b8" stroke-width="1"/>
<line x1="510" y1="90" x2="510" y2="376" stroke="#94a3b8" stroke-width="1"/>
<line x1="32" y1="156" x2="848" y2="156" stroke="#94a3b8" stroke-width="1"/>
<line x1="32" y1="230" x2="848" y2="230" stroke="#94a3b8" stroke-width="1"/>
<line x1="32" y1="304" x2="848" y2="304" stroke="#94a3b8" stroke-width="1"/>
<text x="95" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">fork()</text>
<text x="95" y="136" text-anchor="middle" font-size="10.5" fill="#64748b">seat 2.2</text>
<text x="340" y="108" text-anchor="middle" font-size="12" fill="#1e293b">one call, a full copy —</text>
<text x="340" y="130" text-anchor="middle" font-size="12" fill="#1e293b">both continue after it</text>
<text x="685" y="101" text-anchor="middle" font-size="12" fill="#7c3aed">the copy price: the whole</text>
<text x="685" y="123" text-anchor="middle" font-size="12" fill="#7c3aed">address space is copied,</text>
<text x="685" y="145" text-anchor="middle" font-size="12" fill="#7c3aed">then replaced by exec()</text>
<text x="95" y="186" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">one-to-one</text>
<text x="95" y="210" text-anchor="middle" font-size="10.5" fill="#64748b">seat 2.4</text>
<text x="340" y="182" text-anchor="middle" font-size="12" fill="#1e293b">true parallelism — every</text>
<text x="340" y="204" text-anchor="middle" font-size="12" fill="#1e293b">user thread a kernel thread</text>
<text x="685" y="175" text-anchor="middle" font-size="12" fill="#7c3aed">the kernel-thread cost —</text>
<text x="685" y="197" text-anchor="middle" font-size="12" fill="#7c3aed">every user thread pays</text>
<text x="685" y="219" text-anchor="middle" font-size="12" fill="#7c3aed">kernel creation</text>
<text x="95" y="260" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">shared memory</text>
<text x="95" y="284" text-anchor="middle" font-size="10.5" fill="#64748b">seats 2.4 → ch.4</text>
<text x="340" y="256" text-anchor="middle" font-size="12" fill="#1e293b">speed — no kernel copies</text>
<text x="340" y="278" text-anchor="middle" font-size="12" fill="#1e293b">on the data path</text>
<text x="685" y="249" text-anchor="middle" font-size="12" fill="#dc2626">unsynchronised danger —</text>
<text x="685" y="271" text-anchor="middle" font-size="12" fill="#dc2626">two writers race on one</text>
<text x="685" y="293" text-anchor="middle" font-size="12" fill="#dc2626">datum; ch.4 owns the guard</text>
<text x="95" y="334" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">message passing</text>
<text x="95" y="358" text-anchor="middle" font-size="10.5" fill="#64748b">seat 2.4</text>
<text x="340" y="330" text-anchor="middle" font-size="12" fill="#1e293b">safety walls — the kernel</text>
<text x="340" y="352" text-anchor="middle" font-size="12" fill="#1e293b">brokers every send</text>
<text x="685" y="323" text-anchor="middle" font-size="12" fill="#7c3aed">the copies — every message</text>
<text x="685" y="345" text-anchor="middle" font-size="12" fill="#7c3aed">crosses a boundary and</text>
<text x="685" y="367" text-anchor="middle" font-size="12" fill="#7c3aed">is copied</text>
<text x="440" y="404" text-anchor="middle" font-size="11.5" fill="#059669">no entry is free — every mechanism in this unit charges one of these four prices</text>
<text x="440" y="424" text-anchor="middle" font-size="11.5" fill="#64748b">section 4 reopens each line — this ledger is the summary, not the argument</text>
</g>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'os-thread-libraries-ipc',
  number: '2.4',
  title: 'Thread Libraries, Implicit Threading and IPC',
  concepts: ['the library census: Pthreads IEEE 1003.1c, the Windows API, Java on the host library', 'the summation flagship: 15, 36, 55 and 5,050 across the libraries', 'the strategy census: asynchronous versus synchronous threading', 'the model census: many-to-one, one-to-one, many-to-many', 'the implicit census: thread pools, OpenMP, Grand Central Dispatch', 'the IPC census: shared memory, message passing, pipes half-duplex', 'the 4-slot ring walk 0-1-2-3-0'],
  objectives: ['name the three libraries and the hosts beneath them', 'walk the summation split across two threads', 'audit the three models for the blocking question', 'explain what implicit threading buys and where', 'walk the bounded-buffer ring producer-step by producer-step', 'state the pipe census, two-pipe duplex and all'],
  prerequisites: ['os-threads-sharing', 'os-fork-exec-creation', 'os-system-calls-kernel-versus-user'],
  sources: ['cs-os-osc10e-ch3-4', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

