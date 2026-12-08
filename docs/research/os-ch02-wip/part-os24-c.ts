import type { Block } from '../../../src/data/library/types'

export function os24PipeDuplexSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 640 274" role="img" aria-label="The two-pipe duplex panel: above, a single ordinary pipe carries data only from process A's write end fd[1] to process B's read end fd[0], with no reply path; below, two pipes — one from A to B, one from B to A — carry the full bidirectional conversation.">
  <defs>
    <marker id="m24dupO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ea580c"/></marker>
    <marker id="m24dupR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#dc2626"/></marker>
  </defs>
  <text x="320" y="30" text-anchor="middle" ${font} font-size="12" fill="#0d9488">one ordinary pipe — unidirectional (half-duplex)</text>
  <rect x="24" y="36" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="76" y="58" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="512" y="36" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="564" y="58" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="128" y="44" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="136" y1="54" x2="496" y2="54" stroke="#ea580c" stroke-width="1.5" marker-end="url(#m24dupO)"/>
  <text x="146" y="78" ${font} font-size="12" fill="#0f766e">write end fd[1]</text>
  <text x="494" y="78" text-anchor="end" ${font} font-size="12" fill="#0f766e">read end fd[0]</text>
  <line x1="556" y1="96" x2="84" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5" marker-end="url(#m24dupR)"/>
  <text x="320" y="114" text-anchor="middle" ${font} font-size="12" fill="#dc2626">no reply path — the pipe carries one direction only</text>
  <line x1="24" y1="132" x2="616" y2="132" stroke="#fcd34d" stroke-width="1"/>
  <rect x="24" y="160" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="76" y="182" text-anchor="middle" ${font} font-size="12" fill="#166534">process A</text>
  <rect x="512" y="160" width="104" height="36" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="564" y="182" text-anchor="middle" ${font} font-size="12" fill="#166534">process B</text>
  <rect x="128" y="150" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="164" text-anchor="middle" ${font} font-size="12" fill="#166534">pipe 1 · A → B · fd[1] to fd[0]</text>
  <path d="M504,155 L512,160 L504,165 z" fill="#ea580c"/>
  <rect x="128" y="186" width="384" height="20" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="320" y="200" text-anchor="middle" ${font} font-size="12" fill="#166534">pipe 2 · B → A · fd[1] to fd[0]</text>
  <path d="M136,191 L128,196 L136,201 z" fill="#ea580c"/>
  <text x="320" y="240" text-anchor="middle" ${font} font-size="12" fill="#0d9488">two pipes — one per direction — carry the full conversation</text>
  <text x="320" y="260" text-anchor="middle" ${font} font-size="12" fill="#0d9488">each side closes the end it does not use</text>
</svg>`
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'The IPC census: shared memory, messages, pipes and signals' },
  {
    kind: 'para',
    text: 'Processes executing concurrently in the operating system may be either independent or cooperating. A process is independent if it does not share data with any other processes executing in the system; it is cooperating if it can affect, or be affected by, the other processes executing in the system — and clearly any process that shares data is a cooperating one. Cooperation is wanted for three reasons: information sharing, because several applications may be interested in the same piece of information; computation speedup, because a task broken into subtasks can execute in parallel — a speedup achievable only if the computer has multiple processing cores; and modularity, because constructing the system from separate processes or threads keeps its functions cleanly divided. Cooperating processes require an interprocess communication mechanism — IPC — that will allow them to exchange data, and there are two fundamental models of it: shared memory and message passing.',
  },
  {
    kind: 'para',
    text: 'The two models trade blows honestly. Message passing is useful for exchanging smaller amounts of data, because no conflicts need be avoided, and it is easier to implement in a distributed system, where the communicating processes may reside on different computers connected by a network. Shared memory can be faster than message passing, because message-passing systems are typically implemented using system calls and thus require the more time-consuming task of kernel intervention, whereas a shared-memory region needs system calls only to be established — once it exists, all accesses are treated as routine memory accesses, and no assistance from the kernel is required. Both models are common in operating systems, and many systems implement both; the census below draws the two families side by side.',
  },
  {
    kind: 'figure',
    caption: 'The IPC census: on the left, a producer and a consumer share a bounded ring of four slots, with the producer\u2019s in pointer walking 0→1→2→3→0 and wrapping by (3 + 1) mod 4 = 0; on the right, two processes exchange messages indirectly through a shared mailbox holding three queued messages.',
    svg: os24IpcCensusSvg(),
  },
  {
    kind: 'para',
    text: 'In the shared-memory model, a region of memory shared by the cooperating processes is established — typically residing in the address space of the process that creates the shared-memory segment, with the other processes then attaching it to their own address spaces. Recall that the operating system\u2019s normal work is the opposite: it prevents one process from accessing another\u2019s memory. Shared memory requires two or more processes to agree to remove this restriction; once they do, the form of the data and its location are determined by the processes themselves, and not under the operating system\u2019s control. That freedom is the model\u2019s danger as much as its speed: the processes are also responsible for ensuring that they are not writing to the same location simultaneously — the race discipline, which chapter 4 owns and which this lesson names at every appearance without solving. The classic illustration is the producer-consumer problem: a producer process produces information that a consumer process consumes — a compiler producing assembly code for an assembler, or a web server producing content for a client browser. To let the two run concurrently, a buffer of items sits in the shared region, filled by the producer and emptied by the consumer; the buffer is unbounded (the consumer may have to wait for new items, but the producer can always produce more) or bounded (the consumer must wait when the buffer is empty, and the producer must wait when it is full).',
  },
  {
    kind: 'para',
    text: 'Our own bounded buffer is a ring of four slots, walked by two logical pointers: in points to the next free slot, and out points to the first full one. The producer writes the item that in points at, then advances; the consumer reads at out, then advances; and both advances use the same modular arithmetic.',
  },
  {
    kind: 'formula',
    name: 'The ring advance (4 slots)',
    latex: 'in \\leftarrow (in + 1) \\bmod 4 \\qquad out \\leftarrow (out + 1) \\bmod 4',
    note: 'The producer\u2019s walk on our 4-slot ring is 0→1→2→3→0. The ring is empty when $in = out$, and full when $(in + 1) \\bmod 4 = out$ — the classic scheme keeps at most 3 items resident.',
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
    title: 'Illustration 3. Walk the 4-slot ring producer-step by producer-step',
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
    text: 'The second family needs no shared address space at all: a message-passing facility lets processes communicate — and synchronize their actions — by exchanging messages, which makes it particularly useful in a distributed environment. The facility provides at least two operations, send(message) and receive(message); messages may be fixed or variable in size, a familiar kind of trade (fixed sizes make the system-level implementation straightforward but the programming harder; variable sizes do the reverse). If processes P and Q want to communicate, a communication link must exist between them, and three design axes define the link\u2019s logic: how the parties are named, whether the primitives block, and how the messages are buffered.',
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
    text: 'The first axis is naming. Under direct communication, each process that wants to communicate must explicitly name the recipient or sender of the communication: send(P, message) and receive(Q, message). A link is established automatically between every pair of processes that want to communicate, a link is associated with exactly two processes, and between each pair of processes there exists exactly one link. The scheme has symmetry — both parties must name each other; a variant employs asymmetry, where only the sender names the recipient, and receive(id, message) accepts a message from any process and reports the sender in id. The disadvantage of both is limited modularity: change a process\u2019s identifier and every reference to it must be found and fixed — hard-coding is less desirable than indirection. Under indirect communication, messages are sent to and received from mailboxes, also called ports. A mailbox can be viewed as an object into which messages can be placed and from which they can be removed, and each mailbox has a unique identification; two processes can communicate only if they share a mailbox, a link may be associated with more than two processes, and between each pair of communicating processes there may exist several links, one per mailbox. If processes P1, P2 and P3 all share mailbox A, and P1 sends to A while P2 and P3 both execute receive() — the system must say who wins, and it may choose arbitrarily, one receiver and not both. A mailbox may be owned by a process — in which case the owner only receives, the users only send, and when the owner terminates the mailbox disappears, so later senders must be notified it no longer exists — or owned by the operating system, in which case it has an existence of its own, and the system provides calls to create it, send and receive through it, and delete it, with ownership and receiving privilege transferable to other processes.',
  },
  {
    kind: 'para',
    text: 'The second axis is synchronization, and its census has four cells. A blocking send blocks the sending process until the message is received by the receiving process or by the mailbox; a nonblocking send dispatches the message and resumes operation immediately. A blocking receive blocks the receiver until a message is available; a nonblocking receive retrieves either a valid message or a null. When both send and receive are blocking, the meeting has a name — a rendezvous between sender and receiver — and the producer-consumer problem becomes almost trivial on top of it: the producer invokes the blocking send and waits until delivery, the consumer invokes the blocking receive and waits until a message arrives. The third axis is buffering: whether communication is direct or indirect, exchanged messages reside in a temporary queue, and such queues come in three capacities. Zero capacity — the queue has maximum length zero, no message can wait in it, and the sender must block until the recipient receives; this is the case called no buffering at all. Bounded capacity — the queue has finite length, at most that many messages can reside in it, the sender continues while there is room and blocks when the link is full. Unbounded capacity — the queue\u2019s length is potentially infinite, and the sender never blocks. The latter two are known as automatic buffering.',
  },
  {
    kind: 'para',
    text: 'Pipes are the UNIX-born bridge and one of the earliest IPC mechanisms. An ordinary pipe allows two processes to communicate in standard producer-consumer fashion: the producer writes to one end of the pipe — the write end — and the consumer reads from the other — the read end. As a result, ordinary pipes are unidirectional, allowing only one-way communication; if two-way communication is required, two pipes must be used, with each pipe sending data in a different direction. On UNIX systems, the pipe is created with pipe(int fd[]) and accessed through two file descriptors: fd[0] is the read end of the pipe and fd[1] the write end. UNIX treats a pipe as a special type of file, so the ordinary read() and write() system calls do the carrying — and because a pipe is a file, the child a parent creates with fork() inherits it, exactly as it inherits any open file. Each side closes the end it does not use, an important step: it lets a process reading from the pipe detect end-of-file — read() returns 0 — when the writer has closed its end. An ordinary pipe cannot be accessed from outside the process that created it, which is why the parent-child choreography is the standard one.',
  },
  {
    kind: 'para',
    text: 'On Windows systems the same animal is called an anonymous pipe, and it behaves like its UNIX counterpart: unidirectional, and employing a parent-child relationship between the communicating processes. It is created with CreatePipe(), which is passed four parameters — separate handles for reading and for writing, a security-attributes structure used to specify that the child process is to inherit the handles, and the size of the pipe in bytes — and reading and writing are done with the ordinary ReadFile() and WriteFile() functions. Unlike UNIX, where the child automatically inherits, the Windows programmer must specify which attributes the child will inherit, redirecting the child\u2019s standard input to the read handle. Ordinary pipes thus require a parent-child relationship on both systems, which means they can be used only for communication between processes on the same machine. Named pipes outlive the conversation: on UNIX they are FIFOs, created with mkfifo(), appearing as typical files in the file system and persisting until explicitly deleted — though a FIFO still permits only half-duplex transmission, so two FIFOs are typically used for traffic in both directions. Windows named pipes are richer: they allow full-duplex communication, and the communicating processes may reside on either the same or different machines. The shell uses the idea daily — the command ls | less constructs a pipe between two processes, the listing of ls flowing into the pager less: one producer, one consumer, one unidirectional pipe, typed as a single vertical bar.',
  },
  {
    kind: 'para',
    text: 'The census\u2019s last member was already named in chapter 1: a signal, in UNIX systems, is used to notify a process that a particular event has occurred — the trap census of 1.2 returning at process level. All signals follow the same pattern: a signal is generated by the occurrence of a particular event, the signal is delivered to a process, and once delivered it must be handled — by the default signal handler the kernel runs, or by a user-defined handler that overrides it. Synchronous signals are delivered to the same process that performed the operation — an illegal memory access, a division by 0. Asynchronous signals arrive from outside the running process — the keystroke combination that terminates a process, or the expiry of a timer. Handling signals in single-threaded programs is straightforward, because signals are always delivered to a process; delivering them is more complicated in multithreaded programs, where a process has several threads, and the question sharpens to: where should the signal be delivered?',
  },
  {
    kind: 'para',
    text: 'In general, four options exist: deliver the signal to the thread to which the signal applies; deliver it to every thread in the process; deliver it to certain threads; or assign one specific thread to receive all signals for the process. The method depends on the signal — a synchronous signal, such as an illegal memory access, belongs to the thread that caused it, while a process-terminating keystroke should reach all threads. The standard UNIX function kill(pid, signal) delivers to a named process; POSIX Pthreads adds pthread_kill(tid, signal), which delivers to a specified thread; and on Linux systems thread cancellation itself is handled through signals. Windows does not explicitly provide support for signals — it emulates them with asynchronous procedure calls, which are delivered to a particular thread rather than to a process, and so dodge the delivery question by construction. Lesson 2.3\u2019s own/share census already said where signals live: among the shared — the signals belong to the process, and every thread inherits the conversation.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The boundary we do not cross',
    text: 'The bounded ring\u2019s walk is honest about arithmetic, not about races. Two producers — or a producer and a consumer touching the same slot — need a discipline for simultaneous access, and that discipline is chapter 4\u2019s synchronization: the rendezvous named in the message census is its first shape. This lesson names the problem at every appearance; it does not solve it here.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'cooperating process', def: 'A process that can affect, or be affected by, other processes executing in the system — any process that shares data is one.' },
      { term: 'mailbox (port)', def: 'The indirect-communication object into which messages are placed and from which they are removed; only processes sharing a mailbox are linked.' },
      { term: 'rendezvous', def: 'The meeting of a blocking send with a blocking receive — both parties wait until the exchange happens. Chapter 4 owns the discipline.' },
      { term: 'ordinary pipe', def: 'A unidirectional channel with a write end and a read end; two pipes are needed for bidirectional flow.' },
    ],
  },
  { kind: 'heading', text: 'The chapter\u2019s census' },
  {
    kind: 'para',
    text: 'Count the chapter\u2019s inventory. Lesson 2.1 defined the process — an active entity, a program counter plus the resources it holds — with its five states and six named transitions, everything the manager needs kept in one repository, the PCB (on Linux, the task_struct, with systemd at the tree\u2019s root where the boot tour of 1.4 left it). Lesson 2.2 watched processes be born: fork() copying the address space, parent and child continuing at the instruction after the call with only the return code to tell them apart — 0 in the child, the child\u2019s pid in the parent, −1 on error — exec() overlaying the child with a new program, wait() and exit() pairing the generations, and the arithmetic of plain forks: $n$ of them giving $2^{n}$ processes in all, $2^{n} - 1$ of them children, collapsing to $n + 1$ when a wait() stands between every two forks. Lesson 2.3 split the process into threads and drew the own/share census — each thread owning its stack and registers, all threads sharing code, data, heap, open files and signals. And this lesson herded the threads — three libraries, three models, three implicit heads — and built the bridges: a shared ring, a mailbox, a pipe, a signal.',
  },
  {
    kind: 'para',
    text: 'Two chapters now take the baton. Chapter 3 owns the CPU scheduling discipline: every thread this lesson left eligible to run — the joined worker, the awakened pool thread, the descheduled kernel thread — waits at a queue whose ordering chapter 3 will decide. Chapter 4 owns synchronization: the shared ring\u2019s race, the rendezvous, the bounded buffer\u2019s full and empty waits — named twice in this lesson, solved there. The pattern is the chapter\u2019s own honesty: name the boundary, cross nothing, and hand the next lesson a census it can trust.',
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
          'Option 1 is the census: IEEE 1003.1c specifies behavior and leaves the implementation open — most UNIX-type systems such as Linux and macOS supply implementations. Option 0 confuses the specification with an implementation — Pthreads is the standard, not a library inside the kernel. Option 2 inverts the Windows truth: the Windows thread library is kernel-level, so creating a thread is a system call. Options 3 and 4 contradict the host note — the Java thread API is generally implemented on the host\u2019s library, the Windows API under a JVM on Windows and Pthreads on UNIX, Linux and macOS.',
      },
      {
        q: 'The summation flagship is run with the bound N = 8 entered on the command line. What does the parent print once the worker joins?',
        options: ['15', '8', '36', '55', '5,050'],
        answer: 2,
        explain:
          'The worker sums the integers from 1 through 8, which is 36 — option 2. Option 0 is the $N = 5$ run; option 1 mistakes the bound for the sum; option 3 is the $N = 10$ extension; option 4 is the $N = 100$ extension. The strategy is synchronous, so the parent prints only after pthread_join() returns.',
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
          'Linux and Windows implement the one-to-one model — option 0: creating a user thread creates its kernel thread, so another thread can run when one blocks, at the cost of kernel threads burdening the system when they multiply. Option 1 is many-to-one, whose single kernel thread blocks the whole process on one blocking call. Option 2 is many-to-many — flexible but difficult to implement, and most operating systems moved to one-to-one as cores multiplied. Option 3 names the two-level variation, many-to-many plus a bound thread. Option 4 names green threads, the many-to-one library of early Java and Solaris that few systems still use.',
      },
      {
        q: 'On our 4-slot bounded ring the producer holds in = 3 and the consumer holds out = 0. What does the test (in + 1) mod 4 == out report, and what follows?',
        options: [
          'the ring is empty, so the producer writes slot 3',
          'the ring is full with four items, so the consumer must drain everything',
          'the ring holds one item, so the producer writes slot 0',
          'the ring is full with three items, so the producer must wait',
          'the test is meaningless — the counter variant never uses mod arithmetic',
        ],
        answer: 3,
        explain:
          'The test computes $(3 + 1) \\bmod 4 = 0$, which equals $out = 0$: the ring is full and the producer must wait — option 3. The classic ring keeps one slot out of use, holding at most $4 - 1 = 3$ items in slots 0, 1 and 2, which is why option 1 overcounts by one. Option 0 misreads the empty test, which is $in = out$. Option 2 confuses the walk — in sits at 3 precisely because slots 0 through 2 are taken. Option 4 is backwards: the counter variant distinguishes empty from full by a count running 0..4, recovering the fourth slot at the price of maintaining the count.',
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
          'Option 4 is the census: an ordinary pipe carries data one way, from the write end to the read end, so bidirectional flow needs two pipes, each sending data in a different direction. Option 0 contradicts the half-duplex law; option 1 is false on both sides — ordinary pipes are unidirectional on UNIX, and Windows anonymous pipes behave the same; option 2 mistakes the design rationale, since the second pipe is a direction, not a spare; option 3 invents a restriction, when the honest limits are that ordinary pipes live inside a parent-child pair on the same machine.',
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
            q: 'Run the summation flagship by hand for the four pinned bounds: $N = 5$, $N = 8$, $N = 10$ and $N = 100$. Verify each total, and state which strategy the parent follows.',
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
              'So the Windows API is a kernel-level library: its code and data structures live in kernel space, and a creation call such as CreateThread() is a system call; sharing follows the same global-data rule.',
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
            q: 'Split the $N = 5$ flagship across two workers — three terms to worker A, two to worker B — and walk the create/join choreography the figure draws. Which strategy is this?',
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
