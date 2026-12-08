import type { Block } from '../../../src/data/library/types'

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
    out += `<text x="${p.x + 116}" y="22" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="#0f766e">${p.title}</text>`
    out += `<rect x="${p.x}" y="32" width="232" height="80" rx="6" fill="#fef3c7" fill-opacity="0.4" stroke="#fcd34d" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="50" ${font} font-size="12" fill="#0d9488">user space</text>`
    out += `<rect x="${p.x}" y="168" width="232" height="80" rx="6" fill="#ffedd5" fill-opacity="0.4" stroke="#fcd34d" stroke-width="1"/>`
    out += `<text x="${p.x + 10}" y="186" ${font} font-size="12" fill="#0d9488">kernel space</text>`
    for (const u of p.users) {
      out += `<rect x="${u.cx - userW / 2}" y="78" width="${userW}" height="24" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
      out += `<text x="${u.cx}" y="94" text-anchor="middle" ${font} font-size="12" fill="#166534">${u.label}</text>`
    }
    for (const k of p.kernels) {
      out += `<rect x="${k.cx - kernelW / 2}" y="210" width="${kernelW}" height="24" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`
      out += `<text x="${k.cx}" y="226" text-anchor="middle" ${font} font-size="12" fill="#166534">${k.label}</text>`
    }
    for (const a of p.arrows) {
      out += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24model)"/>`
    }
    out += `<text x="${p.x + 116}" y="272" text-anchor="middle" ${font} font-size="12" fill="${p.danger ? '#dc2626' : '#166534'}">${p.note1}</text>`
    out += `<text x="${p.x + 116}" y="288" text-anchor="middle" ${font} font-size="12" fill="#0f766e">${p.note2}</text>`
  }
  out += '</svg>'
  return out
}

export function os24IpcCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const slotX = [41, 119, 197, 275]
  let slots = ''
  for (let i = 0; i < 4; i++) {
    slots += `<rect x="${slotX[i]}" y="140" width="64" height="44" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`
    slots += `<text x="${slotX[i] + 32}" y="166" text-anchor="middle" ${font} font-size="12" fill="#166534">slot ${i}</text>`
  }
  const chipY = [156, 182, 208]
  let chips = ''
  for (let i = 0; i < 3; i++) {
    chips += `<rect x="542" y="${chipY[i]}" width="56" height="20" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>`
    chips += `<text x="570" y="${chipY[i] + 14}" text-anchor="middle" ${font} font-size="12" fill="#166534">m${i}</text>`
  }
  return `<svg viewBox="0 0 760 312" role="img" aria-label="The IPC census: a producer and a consumer share a bounded ring of four slots, with the producer walking slots 0, 1, 2, 3 and wrapping back to 0; beside it, two processes exchange messages indirectly through a shared mailbox holding three queued messages.">
  <defs>
    <marker id="m24ipcA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d97706"/></marker>
    <marker id="m24ipcO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ea580c"/></marker>
  </defs>
  <text x="190" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#0f766e">shared memory — the bounded ring</text>
  <rect x="24" y="44" width="110" height="30" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="79" y="63" text-anchor="middle" ${font} font-size="12" fill="#166534">producer</text>
  <rect x="246" y="44" width="110" height="30" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="301" y="63" text-anchor="middle" ${font} font-size="12" fill="#166534">consumer</text>
  <line x1="79" y1="74" x2="73" y2="136" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="95" y="106" ${font} font-size="12" fill="#0d9488">writes at in</text>
  <line x1="307" y1="136" x2="301" y2="74" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="283" y="106" text-anchor="end" ${font} font-size="12" fill="#0d9488">reads at out</text>
  ${slots}
  <line x1="106" y1="162" x2="117" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="184" y1="162" x2="195" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <line x1="262" y1="162" x2="273" y2="162" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <path d="M 307 184 L 307 206 Q 307 214 299 214 L 81 214 Q 73 214 73 206 L 73 186" fill="none" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="190" y="232" text-anchor="middle" ${font} font-size="12" fill="#ea580c">wrap: (3 + 1) mod 4 = 0</text>
  <text x="190" y="258" text-anchor="middle" ${font} font-size="12" fill="#0d9488">empty: in == out · full: (in + 1) mod 4 == out</text>
  <text x="190" y="278" text-anchor="middle" ${font} font-size="12" fill="#0d9488">the classic ring holds at most 3 items</text>
  <text x="570" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="#0f766e">message passing — mailboxes</text>
  <rect x="400" y="56" width="104" height="32" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="452" y="76" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="636" y="56" width="104" height="32" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="688" y="76" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="530" y="128" width="80" height="124" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="570" y="146" text-anchor="middle" ${font} font-size="12" fill="#166534">mailbox A</text>
  ${chips}
  <path d="M452,88 L452,112 L560,112 L560,127" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#m24ipcA)"/>
  <text x="506" y="104" text-anchor="middle" ${font} font-size="12" fill="#0d9488">send(A, message)</text>
  <path d="M580,128 L580,100 L688,100 L688,90" fill="none" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24ipcO)"/>
  <text x="640" y="122" text-anchor="middle" ${font} font-size="12" fill="#0d9488">receive(A, message)</text>
  <text x="570" y="278" text-anchor="middle" ${font} font-size="12" fill="#0d9488">a link exists only if both share the mailbox</text>
  <text x="570" y="298" text-anchor="middle" ${font} font-size="12" fill="#0d9488">direct variant: send(P, message) names the peer</text>
  <text x="570" y="258" text-anchor="middle" ${font} font-size="12" fill="#0d9488">buffering: zero · bounded · unbounded</text>
</svg>`
}

export const blocks24a: Block[] = [
  {
    kind: 'para',
    text: 'Threads do not spring into existence on their own, and processes do not talk by accident. Lesson 2.3 closed with an anatomy: one process owns a single address space — its code section, its data section, its heap, its open files, its signals — while each thread inside it owns only the private gear it needs to run: a stack, a register set, a program counter, a stack pointer. Anatomy, however, is not practice. Somebody has to create these lightweight execution units, point each one at a function to run, wait for the work to finish, and collect what the workers produced — and that somebody is a thread library, the first of this lesson\u2019s two censuses.',
  },
  {
    kind: 'para',
    text: 'The second census answers a question that fork() left open. Lesson 2.2 watched fork() hand the child a copy of the parent\u2019s address space — a copy, not a share — so two processes are strangers to each other\u2019s memory precisely because the kernel works to keep them apart. Yet cooperating is the point of half the software in the world: a compiler produces assembly code for an assembler to consume, a web server produces content for a client browser to read, a shell hands a directory listing to a pager one screen at a time. When strangers must cooperate, the operating system has to build the bridge, and interprocess communication — IPC — is the census of those bridges: memory made common, and messages made explicit.',
  },
  {
    kind: 'para',
    text: 'The route has five stops, and two boundary stones stand along it. The library census names the three APIs and walks them all on the same flagship program; the model census audits how user threads map onto kernel threads; the implicit census hands the herding over to the system; the IPC census builds the bridges; and the close re-counts the chapter. The boundary stones: the CPU scheduler\u2019s discipline belongs to chapter 3, so whenever a thread becomes eligible to run we stop at the ready queue\u2019s edge and name the queue; and the synchronization of shared data belongs to chapter 4, so whenever two hands reach for the same slot we name the rendezvous and move on. The Java-side craft of writing concurrent programs belongs to the Java Programming course on this shelf — the present lesson borrows its API as a census entry, not as a tutorial, just as it borrows the machine beneath from Computer Organization and Architecture and the gates from Digital Logic Design.',
  },
  { kind: 'heading', text: 'The library census: three ways to create a thread' },
  {
    kind: 'para',
    text: 'A thread library provides the programmer with an API for creating and managing threads — the same idea at library level that 1.2\u2019s system calls were at kernel level: a fixed doorway through which a program asks for a service. Behind the quiet definition hides the first fork in the road, because there are two primary ways of implementing such a library. The first is to provide it entirely in user space with no kernel support: all of its code and data structures live in user space, so invoking a function in the library is a local function call, not a system call. The second is to implement a kernel-level library supported directly by the operating system: code and data structures live in kernel space, and invoking a function in the library\u2019s API typically results in a system call to the kernel. Keep the pair in view — it decides who manages the threads and, in the next section, who stalls when one of them waits.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'thread library', def: 'An API for creating and managing threads — the doorway through which a program asks for concurrency.' },
      { term: 'user-level library', def: 'A thread library implemented entirely in user space: invoking one of its functions is a local function call, not a system call.' },
      { term: 'kernel-level library', def: 'A thread library whose code and data structures live in kernel space: invoking one of its API functions typically results in a system call.' },
    ],
  },
  {
    kind: 'para',
    text: 'One piece of vocabulary must be settled before the census itself, because the two implementation levels lean on it. A user thread is supported above the kernel and managed without kernel support — by a thread library, in user space. A kernel thread is supported and managed directly by the operating system. Virtually all contemporary operating systems — Windows, Linux and macOS among them — support kernel threads, so the interesting question is never whether kernel threads exist; it is how the user threads a program creates reach the kernel threads the kernel schedules. That relationship is the model census of the next section, and every library in the present census must answer it one way or another.',
  },
  {
    kind: 'para',
    text: 'Three main thread libraries are in use today. POSIX Pthreads — the threads extension of the POSIX standard, specified as IEEE 1003.1c — defines an API for thread creation and synchronization; it is a specification for thread behavior, not an implementation, and operating-system designers may implement it in any way they wish, as either a user-level or a kernel-level library. Numerous systems implement the specification; most are UNIX-type systems, including Linux and macOS. The Windows thread library is a kernel-level library available on Windows systems. The Java thread API allows threads to be created and managed directly in Java programs; but because in most instances the JVM is running on top of a host operating system, the Java API is generally implemented using a thread library available on the host — the Windows API under a JVM on Windows, Pthreads on UNIX, Linux and macOS. That tenant-landlord relationship is worth a callout of its own.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A specification, not a product',
    text: 'IEEE 1003.1c is one of the places where the systems world uses the word standard in its strict sense: thread behavior is pinned down, and the implementation is left open. Linux and macOS ship implementations; Windows does not support Pthreads natively, though third-party implementations for Windows exist. The exam line loves the distinction — Pthreads names the specification, and the library a program links against is somebody\u2019s answer to it.',
  },
  {
    kind: 'para',
    text: 'Each library also carries a rule about sharing, and the rules differ in one sharp place. For POSIX and Windows threading, any data declared globally — declared outside of any function — is shared among all threads belonging to the same process: one declaration, every thread\u2019s variable. Java, a pure object-oriented language, has no equivalent notion of global data, so access to shared data must be explicitly arranged between threads — parameters passed into the task, and results carried back through the concurrency library. The summation flagship below leans on exactly this rule: in C the shared total is a single global; in Java it must be handed over and returned by explicit arrangement.',
  },
  {
    kind: 'para',
    text: 'The Java entry deserves its own walk, because its creation choreography is the most indirect of the three. Every Java program comprises at least a single thread of control — even a program consisting only of a main() method runs as a thread in the JVM. Two techniques create more: define a new class derived from Thread and override its run() method, or — more commonly — define a class that implements the Runnable interface, whose single abstract method is run(). Thread creation then means constructing a Thread object around the task and invoking start() — never calling run() directly — and start() does two things: it allocates memory and initializes the new thread in the JVM, and it calls run(), making the thread eligible to be run. To wait, Java offers the join() method, the moral equivalent of pthread_join() and of the Windows wait call. Beyond the raw pair, the java.util.concurrent package organizes creation around the Executor interface: rather than constructing Thread objects, a program submits Runnable tasks with execute(), or Callable tasks with submit() — the difference being that a Callable can return its result, wrapped in a Future whose get() method waits until the result is ready.',
  },
  {
    kind: 'para',
    text: 'The Windows entry walks the same steps in its own vocabulary. The shared total is again a global — DWORD Sum, an unsigned 32-bit integer — and the worker is again a named function, Summation(), that receives its parameter through a pointer. Threads are created with CreateThread(), which is passed a set of attributes for the thread — security information, the size of its stack, a flag that can leave it suspended at birth — together with the function to run, the parameter to pass, creation flags, and a slot for the returned thread identifier. The parent then waits with WaitForSingleObject(ThreadHandle, INFINITE), which blocks the creating thread until the summation thread exits; CloseHandle() retires the handle afterwards. Where several children must be waited on, WaitForMultipleObjects() takes the number of objects to wait for, a pointer to the array of handles, a flag indicating whether all objects must be signalled, and a timeout duration — INFINITE to wait forever.',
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
    text: 'Notice what the census has quietly assumed: threads get created, so somebody must schedule them, and libraries may live above the kernel, so somebody must map user threads onto kernel threads. The first assumption stops at a boundary stone — chapter 3 owns the scheduling discipline, and we name its ready queue and move on. The second is this lesson\u2019s own to audit, and the model census takes it up next; first, though, the libraries deserve a flagship — one small program all three of them can be shown on.',
  },
  { kind: 'heading', text: 'The summation flagship: 1 to N in a separate thread' },
  {
    kind: 'para',
    text: 'Every library in the census is shown on the same small program, and we adopt it as this lesson\u2019s flagship: a multithreaded program that performs the summation of a non-negative integer in a separate thread.',
  },
  {
    kind: 'equation',
    latex: 'sum \\;=\\; \\sum_{i=1}^{N} i',
    note: 'The flagship\u2019s witnesses: $N = 5$ sums to 15; $N = 8$ sums to 36; our own extensions run $N = 10$ to 55 and $N = 100$ to 5,050.',
  },
  {
    kind: 'para',
    text: 'The upper bound $N$ is entered on the command line — the user supplies 8, and the program outputs the summation of the integer values from 1 to 8. Small as it looks, the flagship exercises every move that matters: creating the worker, passing it a parameter, sharing the result variable, waiting for completion, printing the total. We walk it in Pthreads — the census\u2019s specification-born entry — and the other two libraries perform the same steps in the vocabulary just met.',
  },
  {
    kind: 'para',
    text: 'In C, the shared total is declared outside every function — int sum — so it is shared by the process\u2019s threads, exactly as the POSIX rule promises. The parent declares a thread identifier and an attribute set, initializes the attributes to their defaults (stack size and scheduling information among them), creates the worker, and waits:',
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
    text: 'Read the walk as choreography. The program begins with a single thread of control in main(); after some initialization, main() creates a second thread that begins control in the runner() function, with the command-line bound riding in as its parameter. Both threads share the global data sum. The parent proceeds immediately to pthread_join() and waits there; the worker converts its parameter, sums 1 through $N$ into the shared global, and terminates with pthread_exit(); the join returns; only then does the parent print the total. Create the worker, the worker sums, join collects — the create/join strategy in one breath.',
  },
  {
    kind: 'para',
    text: 'That breath has a name, because thread creation comes in two general strategies. In asynchronous threading, the parent resumes its execution as soon as it has created the child, so parent and child execute concurrently and independently of one another; because the threads are independent, there is typically little data sharing between them. This is the strategy of the multithreaded server that spawns a thread per request, and it is commonly used for designing responsive user interfaces — the UI thread keeps painting while worker threads fetch and compute, exactly the responsiveness benefit 2.3\u2019s census counted. In synchronous threading, the parent creates one or more children and then must wait for all of them to terminate before it resumes; the children perform their work concurrently, but the parent cannot continue until the work is done, and once each child has finished it joins with the parent — typically after significant data sharing, since the parent usually combines the children\u2019s results. The summation flagship is synchronous: nothing sensible can be printed until the worker joins. Waiting on several workers is the same call in a loop — an array of worker identifiers, a for loop of pthread_join(workers[i], NULL) calls, and the parent resumes only after the last join returns.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The strategy census on the exam line',
    text: 'The GATE CSE S8 operating-systems line and the UGC NET U5 systems units both ask the classification question. Parent resumes immediately after the create — asynchronous, and typically little sharing. Parent waits for all children to join before resuming — synchronous, with significant data sharing. Tag the flagship synchronous before reading the options, and let the totals travel with it: 15 for $N = 5$, 36 for $N = 8$, 55 for $N = 10$, 5,050 for $N = 100$.',
  },
  {
    kind: 'para',
    text: 'The flagship also scales in a direction the single-worker version hides: the range can be split across workers, each owning a slice, with the parent joining all of them and combining — the shape every parallel summation has worn since. The split this lesson keeps returning to is the two-thread split of the $N = 5$ run.',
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
    text: 'One of the four witnesses deserves a derivation rather than a tally — the one examiners quote, and the one that generalizes.',
  },
  {
    kind: 'derivation',
    title: 'Why N = 100 gives 5,050',
    statement: 'The fourth witness of the flagship, derived rather than added out.',
    steps: [
      { label: 'Pair the ends', formula: '1 + 100 = 101', explanation: 'The first and last terms of the range 1..100 pair to a constant sum.' },
      { label: 'Count the pairs', formula: '50 \\text{ pairs}', explanation: 'The range 1..100 folds into 50 such pairs, each worth 101.' },
      { label: 'Multiply', formula: '50 \\times 101 = 5050', explanation: 'Fifty pairs at 101 apiece give the total.' },
      { label: 'State the closed form', formula: '\\sum_{i=1}^{N} i = \\frac{N(N+1)}{2}', explanation: 'The same arithmetic in general form — the formula the flagship verifies for every bound it is run with.' },
    ],
    result: 'Hence $\\sum_{i=1}^{100} i = 100 \\times 101 / 2 = 5{,}050$ — the extension our own flagship runs when the command line says 100.',
  },
  {
    kind: 'para',
    text: 'The flagship has shown the libraries\u2019 craft — create, run, join — but it has also hidden a machinery question. On which kernel thread did that worker run? What would have happened to the parent had the worker blocked halfway through its loop? The answers form a census of mappings, and they open the lesson\u2019s second act.',
  },
]
