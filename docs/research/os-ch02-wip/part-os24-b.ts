import type { Block } from '../../../src/data/library/types'

export function os24SummationSplitSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 560 326" role="img" aria-label="The summation split across two threads: the task sums 1 to 5 with a 3 plus 2 split; worker A sums 1, 2 and 3 for the partial sum 6; worker B sums 4 and 5 for the partial sum 9; the parent joins both workers and combines 6 plus 9 to get 15 — the synchronous strategy.">
  <defs>
    <marker id="m24sum" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="180" y="14" width="200" height="36" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="280" y="37" text-anchor="middle" ${font} font-size="13" fill="#166534">the task: sum 1 .. 5 (split 3 + 2)</text>
  <line x1="238" y1="50" x2="158" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="322" y1="50" x2="402" y2="106" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="74" text-anchor="end" ${font} font-size="12" fill="#0d9488">pthread_create</text>
  <text x="414" y="74" ${font} font-size="12" fill="#0d9488">pthread_create</text>
  <rect x="60" y="108" width="190" height="76" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="155" y="130" text-anchor="middle" ${font} font-size="12" fill="#166534">worker A — sums 1 .. 3</text>
  <text x="155" y="152" text-anchor="middle" ${font} font-size="13" fill="#166534">1 + 2 + 3 = <tspan fill="#ea580c" font-weight="600">6</tspan></text>
  <text x="155" y="170" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the partial sum</text>
  <rect x="310" y="108" width="190" height="76" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="405" y="130" text-anchor="middle" ${font} font-size="12" fill="#166534">worker B — sums 4 .. 5</text>
  <text x="405" y="152" text-anchor="middle" ${font} font-size="13" fill="#166534">4 + 5 = <tspan fill="#ea580c" font-weight="600">9</tspan></text>
  <text x="405" y="170" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the partial sum</text>
  <line x1="155" y1="184" x2="235" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <line x1="405" y1="184" x2="325" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24sum)"/>
  <text x="146" y="216" text-anchor="end" ${font} font-size="12" fill="#0d9488">pthread_join</text>
  <text x="414" y="216" ${font} font-size="12" fill="#0d9488">pthread_join</text>
  <rect x="155" y="236" width="250" height="52" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="280" y="258" text-anchor="middle" ${font} font-size="12" fill="#166534">the parent joins both workers</text>
  <text x="280" y="280" text-anchor="middle" ${font} font-size="14" fill="#166534">6 + 9 = <tspan fill="#ea580c" font-weight="600">15</tspan></text>
  <text x="280" y="312" text-anchor="middle" ${font} font-size="12" fill="#0d9488">synchronous strategy — the parent waits for both joins</text>
</svg>`
}

export function os24LibraryStackSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 340" role="img" aria-label="The library stack: a Java program's threads run in the JVM, which implements the Java thread API on the host's library — Pthreads on Linux, macOS and UNIX; the Windows API on Windows — beneath which each user thread maps to one kernel thread inside the host kernel.">
  <defs>
    <marker id="m24lib" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
  </defs>
  <rect x="120" y="16" width="400" height="38" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="39" text-anchor="middle" ${font} font-size="12" fill="#166534">a Java program — Thread objects · Runnable tasks</text>
  <line x1="320" y1="54" x2="320" y2="72" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="74" width="400" height="38" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="97" text-anchor="middle" ${font} font-size="12" fill="#166534">the JVM — hides the host beneath</text>
  <line x1="240" y1="112" x2="216" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="400" y1="112" x2="424" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="132" width="192" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="216" y="152" text-anchor="middle" ${font} font-size="12" fill="#166534">Linux · macOS · UNIX</text>
  <text x="216" y="170" text-anchor="middle" ${font} font-size="12" fill="#0f766e">→ Pthreads</text>
  <rect x="328" y="132" width="192" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="424" y="152" text-anchor="middle" ${font} font-size="12" fill="#166534">Windows</text>
  <text x="424" y="170" text-anchor="middle" ${font} font-size="12" fill="#0f766e">→ the Windows API</text>
  <line x1="216" y1="176" x2="240" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <line x1="424" y1="176" x2="400" y2="194" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="196" width="400" height="38" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="219" text-anchor="middle" ${font} font-size="12" fill="#166534">kernel threads — one per user thread (one-to-one)</text>
  <line x1="320" y1="234" x2="320" y2="252" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24lib)"/>
  <rect x="120" y="254" width="400" height="38" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="277" text-anchor="middle" ${font} font-size="12" fill="#166534">the host kernel — scheduling and services</text>
  <text x="320" y="308" text-anchor="middle" ${font} font-size="12" fill="#0d9488">Pthreads is the IEEE 1003.1c specification — the host supplies the implementation</text>
  <text x="320" y="326" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the Windows API is kernel-level — its calls cross into the kernel</text>
</svg>`
}

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'The model census: mapping user threads onto kernel threads' },
  {
    kind: 'para',
    text: 'User threads and kernel threads must be related. A thread created by a library above the kernel cannot run on a core by itself — it has no kernel existence; and a kernel thread with no user thread attached is idle overhead. Three relationships are common enough to have names, and the whole census fits in one panel.',
  },
  {
    kind: 'figure',
    caption: 'The model census panel: many-to-one maps several user threads onto one kernel thread; one-to-one gives each user thread its own kernel thread; many-to-many multiplexes a pool of user threads onto a smaller or equal pool of kernel threads. User threads live in user space, kernel threads in kernel space, and the amber arrows are the mapping.',
    svg: os24ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The many-to-one model maps many user-level threads to one kernel thread. Thread management is done by the thread library in user space — no system call, no kernel involvement — so it is efficient. The price is brutal: because only one thread can access the kernel at a time, the entire process will block if a thread makes a blocking system call, and multiple threads are unable to run in parallel on multicore systems. Green threads — the thread library available for Solaris systems and adopted in early versions of Java — used this model; very few systems continue to use it, because it cannot take advantage of the multiple processing cores that have now become standard on most computer systems.',
  },
  {
    kind: 'para',
    text: 'The one-to-one model maps each user thread to a kernel thread. It provides more concurrency than many-to-one by allowing another thread to run when a thread makes a blocking system call, and it allows multiple threads to run in parallel on multiprocessors. The only drawback is that creating a user thread requires creating the corresponding kernel thread, and a large number of kernel threads may burden the performance of a system — the developer has to be careful not to create too many threads within an application, and on some systems may be limited in the number that can be created at all. Linux, along with the family of Windows operating systems, implements the one-to-one model.',
  },
  {
    kind: 'para',
    text: 'The many-to-many model multiplexes many user-level threads to a smaller or equal number of kernel threads. The number of kernel threads may be specific to the application or to the machine — an application may be allocated more kernel threads on a system with eight processing cores than on a system with four. The developer creates as many user threads as the work needs; the corresponding kernel threads run in parallel on the multiprocessor; and when a thread performs a blocking system call, the kernel can schedule another thread for execution. One variation — the two-level model — keeps the multiplexing but also allows a user-level thread to be bound to a kernel thread. The honest trade: the model appears the most flexible of the three, but in practice it is difficult to implement, and with an increasing number of processing cores on most systems, limiting the number of kernel threads has become less important — most operating systems now use the one-to-one model. Yet the idea returns in modern dress: as the next section shows, some contemporary concurrency libraries have developers identify tasks that are then mapped to threads using the many-to-many model.',
  },
  {
    kind: 'para',
    text: 'Where does a JVM sit in this census? On a host that uses the one-to-one model — Windows, Linux — each Java thread of a JVM maps to a kernel thread, reached through the host\u2019s library: the Windows API on Windows, Pthreads on Linux and macOS. The Java API is a tenant on every model the host chooses; the specification of the JVM simply does not indicate how Java threads are to be mapped to the underlying operating system, and leaves that decision to the particular implementation of the JVM. The library census\u2019s host note and the model census meet exactly here, and the exercises walk the full stack.',
  },
  {
    kind: 'para',
    text: 'So the census trades one honesty for another, and the trade is worth stating plainly. One-to-one buys blocking immunity at the risk of unbounded kernel threads — every user thread drags a kernel thread into existence, and thousands of user threads mean thousands of kernel ones burdening the system. Many-to-many buys boundedness and flexibility at the cost of the multiplexing — some structure in the library must keep reassigning user threads to kernel threads as they block and wake. Many-to-one buys cheapness at the cost of everything else: no parallelism, and one blocking call stalls the whole process. No model wins all three arguments, and that is why the exam line loves the census.',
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
      { term: 'user thread', def: 'A thread supported above the kernel and managed without kernel support — by a thread library, in user space.' },
      { term: 'kernel thread', def: 'A thread supported and managed directly by the operating system — the unit the kernel schedules onto a core.' },
      { term: 'two-level model', def: 'The many-to-many variation that also allows one user-level thread to be bound to a kernel thread.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The model census is a repeat mark',
    text: 'On the GATE CSE S8 operating-systems line and in the UGC NET U5 systems units, the three mappings arrive with three tags: many-to-one — the whole process blocks on one blocking call, no parallelism on multicore; one-to-one — Linux and Windows, another thread runs when one blocks; many-to-many — the flexible multiplexing onto a smaller-or-equal pool. Attach each model to its failure mode and the question answers itself.',
  },
  { kind: 'heading', text: 'The implicit census: name the work, not the threads' },
  {
    kind: 'para',
    text: 'With the continued growth of multicore processing has come ambition: applications containing hundreds — even thousands — of threads are looming on the horizon, and designing such applications is not a trivial undertaking. One way to address the difficulty is to transfer the creation and management of threading from application developers to compilers and run-time libraries. The strategy is termed implicit threading, and its census has three heads. The naming is the point: the developer identifies tasks — not threads — that can run in parallel; a task is usually written as a function, and the run-time library then maps tasks to separate threads, typically using the many-to-many model of the previous section. The developer names the work; the system herds the threads.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Tasks, not threads',
    text: 'The whole implicit movement in one sentence: the programmer writes what may run in parallel, and the library decides how many threads run it, when each is born, and when each retires. The correctness questions this raises — which task sees which data, and when — belong to chapter 4\u2019s synchronization discipline, named here and solved there.',
  },
  {
    kind: 'para',
    text: 'The first head is the thread pool, and it answers a failure of the create-per-request habit. Recall the multithreaded server: whenever the server receives a request, it creates a separate thread to service it — superior, certainly, to creating a separate process, but still flawed twice over. The first issue is the cost: the time required to create the thread, together with the fact that the thread will be discarded once it has completed its work — born once, used once, thrown away. The second issue is more troublesome: allowing each concurrent request to be serviced in a new thread places no bound on the number of threads concurrently active in the system, and unlimited threads could exhaust system resources such as CPU time or memory. The pool does the opposite: create a number of threads at start-up and place them into a pool, where they sit and wait for work. When a request arrives, the server submits it to the pool and resumes waiting; if a thread is available, it is awakened and the request is serviced immediately; if the pool contains no available thread, the task is queued until one becomes free; once a thread completes its service, it returns to the pool and awaits more work. Thread pools work well when the tasks submitted to them can be executed asynchronously.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Servicing a request with an existing thread is often faster than waiting to create one.',
      'A pool limits the number of threads that exist at any one point — the bound the create-per-request habit lacked, and a lifeline on systems that cannot support a large number of concurrent threads.',
      'Separating the task to be performed from the mechanics of creating it allows different strategies for running the task — after a time delay, or periodically.',
    ],
  },
  {
    kind: 'para',
    text: 'How large should the pool be? The honest answer is a heuristic: the number of threads can be set from factors such as the number of CPUs in the system, the amount of physical memory, and the expected number of concurrent client requests — and more sophisticated architectures adjust the count dynamically according to usage patterns, keeping a smaller pool, and consuming less memory, when the load is low. The APIs wear the idea openly. Windows offers a thread-pool API in the image of CreateThread(): a function that is to run as a separate thread is defined, and a pointer to it is passed to QueueUserWorkItem() together with a parameter and flags — a thread from the pool then invokes the function on the programmer\u2019s behalf. Java\u2019s java.util.concurrent offers three pool factories — newSingleThreadExecutor() for a pool of size 1, newFixedThreadPool(size) for a pool of a specified size, and newCachedThreadPool() for an unbounded pool that reuses threads — and Apple\u2019s Grand Central Dispatch, below, manages its pool so actively that the number of threads grows and shrinks with application demand and system capacity.',
  },
  {
    kind: 'para',
    text: 'Return to the flagship to see the change of register. The explicit version created two workers for the $3 + 2$ split and joined them; the pooled version names the same work as two tasks — sum 1..3, sum 4..5 — and submits both. Two pool threads take them, produce the partials 6 and 9, and return to the pool, where they wait — already created — for the next submission. No thread is born per task, none is discarded after one use; the parent still collects $6 + 9 = 15$, because the strategy remains synchronous from the parent\u2019s point of view. The library did the herding, and the developer only named the work — the whole implicit idea in one small program.',
  },
  {
    kind: 'para',
    text: 'The second head is OpenMP — a set of compiler directives as well as an API for programs written in C, C++ or FORTRAN that provides support for parallel programming in shared-memory environments. OpenMP identifies parallel regions as blocks of code that may run in parallel; application developers insert compiler directives into their code at those regions, and the directives instruct the OpenMP run-time library to execute the region in parallel. The core directive, #pragma omp parallel, creates as many threads as there are processing cores in the system — two on a dual-core system, four on a quad-core — and all the threads then simultaneously execute the parallel region; as each thread exits the region, it is terminated. A companion directive parallelizes loops: #pragma omp parallel for divides the iterations of a for loop among the threads it has created. Developers may also choose among levels of parallelism — setting the number of threads manually, and identifying whether data are shared between threads or private to one — the same sharing vocabulary the explicit libraries taught, spoken in directives instead of calls. OpenMP is available on several open-source and commercial compilers for Linux, Windows and macOS systems.',
  },
  {
    kind: 'para',
    text: 'The third head is Grand Central Dispatch — Apple\u2019s technology for the macOS and iOS operating systems: a combination of a run-time library, an API and language extensions that allow developers to identify sections of code (tasks) to run in parallel. Like OpenMP, GCD manages most of the details of threading. Its mechanism is the queue: GCD schedules tasks for run-time execution by placing them on a dispatch queue, and when it removes a task from a queue, it assigns the task to an available thread from a pool of threads that it manages. Two types of dispatch queues exist. Serial queues remove tasks in FIFO order, and once a task has been removed it must complete execution before another is removed — each process has its own main queue, developers can create additional serial queues local to a process (which is why they are also called private dispatch queues), and they are useful for ensuring the sequential execution of several tasks. Concurrent queues also remove tasks in FIFO order, but several may be removed at a time and run in parallel; the system-wide queues — the global dispatch queues — are divided into four quality-of-service classes: user-interactive, for the interface and event handling that must stay responsive; user-initiated, for work the user has asked to see finished, such as opening a file or a URL; utility, for longer work without a deadline, such as importing data; and background, for work that is invisible and untimed, such as indexing a mailbox or performing backups. The tasks themselves are expressed as blocks — for C, C++ and Objective-C, a self-contained unit of work written inside a pair of braces behind a caret — or, in Swift, as closures, the same idea without the caret. GCD\u2019s thread pool is composed of POSIX threads, actively managed so that the number grows and shrinks according to demand and capacity; the machinery ships as the libdispatch library, since ported beyond Apple to FreeBSD.',
  },
  {
    kind: 'para',
    text: 'Intel\u2019s Threading Building Blocks deserves a name in the same breath: a template library for parallel C++ that requires no special compiler or language support, in which developers specify tasks and the TBB scheduler maps them onto threads with load balancing. With the whole census on the table, the honest close is a list of questions this chapter names but does not solve — each one belongs to chapter 4\u2019s discipline, and each is a door the next chapter opens.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Named, not solved: the threading-issues census',
    text: 'Five open questions, one honest sentence each. First, fork() and exec() semantics with threads in play: some UNIX systems ship two versions of fork(), one duplicating all threads and one only the calling thread, while exec() still replaces the entire process, threads and all. Second, signal delivery: which of a process\u2019s threads catches an event — the options appear in the IPC census below. Third, thread cancellation: deferred, at a checked cancellation point, or asynchronous and immediate — with orderly shutdown traded against reclaimed-but-leaking resources. Fourth, thread-local storage: data each thread owns privately inside the shared address space, visible across function invocations. Fifth, scheduler activations: the upcall protocol by which a kernel informs a many-to-many library that a thread is about to block, so the library can adjust. Chapter 4 owns every resolution; this lesson only takes the roll.',
  },
  {
    kind: 'para',
    text: 'The herding is now the system\u2019s; the talking is still nobody\u2019s. Processes remain strangers to each other\u2019s memory — fork() saw to that — and the lesson\u2019s second census builds the bridges: a ring of shared slots, a mailbox, a pipe, a signal. That census is next, and it is where the chapter\u2019s honesty about boundaries gets its sternest test.',
  },
]
