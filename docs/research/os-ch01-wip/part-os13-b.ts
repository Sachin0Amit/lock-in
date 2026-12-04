import type { Block } from '../../../src/data/library/types'
import { os13LadderSvg, os13MirrorSvg } from './part-os13-a'

/*
 * Seat 1.3 — The Structures Census, section B (MIDDLE third):
 * the layered approach and THE system, then the microkernel inversion.
 */

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The layered answer: THE and the level law',
  },
  {
    kind: 'para',
    text: 'The **layered approach** keeps the monolith\'s decision to put everything in the kernel but imposes an interior architecture on it: the operating system is broken into a number of layers, or levels, stacked one upon another. The law of the stack is strict, and it is worth pinning verbatim because examinations quote it: the bottom layer (layer 0) is the hardware, the highest (layer N) is the user interface, and any given layer M may use only the services of lower-level layers — never the layers above, never sideways. Each layer is an implementation of an abstract object, data plus the operations that manipulate it. A layer offers its services upward through a defined interface and hides its implementation from the layers above, exactly as a function\'s callers rely on its contract without ever reading its body.',
  },
  {
    kind: 'para',
    text: 'The payoff of that law is simplicity of construction and debugging — verification in slices. The lowest layer is debugged against nothing but the hardware, which is assumed correct; once it works, its correctness is assumed while the next layer is debugged on top of it, and so on up the stack. If an error appears while debugging layer M, the bug must live in layer M, because everything beneath has already been proven. Debugging therefore has a direction, and system verification becomes a sequence of small arguments rather than one enormous one. The same discipline is why layered organization succeeded so spectacularly in computer networking — the TCP/IP protocol stack is the most famous layered construction in computing — and why layering remains a standard tool for reasoning about any complex system, even the ones that decline to ship it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first great layered system: THE',
    text: 'In 1968 Edsger W. Dijkstra published the design of the THE multiprogramming system — the paper is preserved in the EWD archive as EWD196 — and gave the layered approach its founding monument. THE organized the whole machine into six levels, numbered 0 through 5, from processor allocation at the base to the human system operator at the summit, and its construction was a proof of concept for disciplined system building: the levels were built and verified in order, and the paper\'s lasting lesson is precisely that a large system can be reasoned about level by level. A cousin idea appeared in MULTICS, which generalized the layer concept into concentric protection rings — the ring 0 and ring 3 that lesson 1.2 identified as the x86 mainstream — showing that \'levels of privilege\' and \'levels of service\' are two readings of one idea.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. THE\'s six levels above the hardware, from Dijkstra\'s 1968 design (EWD196): level 0 processor allocation at the base up to level 5 the system operator at the top, with side rails marking the level law — each level uses only the levels below and offers services upward.',
    svg: os13LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 1 climbs the ladder from the bottom, and the bottom is where the philosophy lives. Level 0 is processor allocation — the multiprogramming nucleus — and it owns the single most consequential decision in the system: which program holds the CPU right now. When the nucleus decides the current program has had its turn, it performs the CPU switch that hands the processor to another; every higher level simply asks level 0 for execution and lets it multiplex. Level 1 is memory management: it allocates and protects memory for the levels above, using the drum — the magnetic drum store, the 1968 ancestor of the disk — as backing store for what does not fit in core. When a running program touches a memory page that is not resident, the resulting page fault is serviced here, at level 1; chapter 6 cashes that mechanism in full. Level 2 is operator-console communication: it owns the conversation between the machine and the human at the console, converting raw device traffic into orderly streams.',
  },
  {
    kind: 'para',
    text: 'The upper half of the ladder completes the design. Level 3 is I/O and buffering: here live the device drivers and the buffers — staging areas that hold data in transit between the fast CPU and the slow devices — and here the famous inversion happens, because above level 3 no program talks to a physical device at all. Level 3 offers abstract devices upward, sanitized and uniform in behavior, with the chaotic dialects of real hardware hidden below. Level 4 is the user programs\' own home: ALGOL programs, compilers and the jobs of ordinary users execute there, calling downward for everything they need. Level 5, the summit, is the system operator — the human being, whose commands enter at the very top precisely because they are the most privileged requests the machine accepts. The placement is not decoration: the operator sits above everything because the operator may ask for anything.',
  },
  {
    kind: 'table',
    caption: 'Table 1. THE\'s six levels, bottom to top, with the service each level offers upward.',
    head: ['Level', 'Pinned duty', 'What it offers upward'],
    rows: [
      ['0', 'Processor allocation — the multiprogramming nucleus', 'The CPU itself: level 0 multiplexes the processor among everyone above'],
      ['1', 'Memory management (allocation; the drum as backing store)', 'Private, protected memory and page-fault service for the levels above'],
      ['2', 'Operator-console communication', 'Orderly reading and writing of the operator-console streams'],
      ['3', 'I/O and buffering (drivers and buffers below)', 'Abstract devices — uniform, sanitized devices with real hardware hidden'],
      ['4', 'User programs', 'A home for user jobs — ALGOL programs among them — to execute'],
      ['5', 'The system operator', 'The command post: the human whose requests outrank every program'],
    ],
  },
  {
    kind: 'para',
    text: 'The layered approach\'s honesty cuts both ways, and the reference canon states both costs plainly. First, defining the layers is genuinely hard: nothing in the hardware tells the designer where to cut, and a misjudged boundary — two levels that cannot stop talking, or a service that really belongs one level down — poisons the discipline it was meant to create. Second, every layer crossing costs time. A user program\'s request for input may have to walk down through the I/O layer, into the memory layer, into the scheduling layer, before it finally reaches the hardware — each hop a disciplined, indirect call that a monolith would have made in one function call on shared data. The verdict matches the industry\'s behavior: relatively few operating systems use a pure layered approach, and the systems that borrow layering usually adopt fewer layers with more functionality in each. THE remains the proof that the approach can be done — and the census entry for how rarely it was done purely.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Place five duties in THE\'s levels',
    steps: [
      'Take a page fault — a program touches a memory page that is not resident. Memory is level 1\'s department, allocation and backing store included, so the fault is serviced at level 1.',
      'So, a console read — the operator\'s keystrokes arriving — is level 2\'s whole business: operator-console communication, verbatim.',
      'Now, disk buffering — data staged between a slow drum transfer and a fast consumer — belongs to level 3, the I/O and buffering level.',
      'Check the upper half: an ALGOL program, an ordinary user job, executes at level 4; an operator command, the human\'s instruction, is received at level 5 itself.',
      'Hence every duty lands on the level that owns its resources — memory at 1, the console at 2, devices at 3, jobs at 4, the human at 5 — which is the level law read from the demand side.',
    ],
    answer: 'Page fault → level 1 · console read → level 2 · disk buffering → level 3 · ALGOL program → level 4 · operator command → level 5.',
  },
  {
    kind: 'heading',
    text: 'The microkernel inversion: servers outside the wall',
  },
  {
    kind: 'para',
    text: 'By the mid-1980s the UNIX kernel had grown so large and difficult to manage that researchers at Carnegie Mellon University tried the opposite settlement of the floor-plan question. Their system, Mach, is the founding **microkernel**: the approach removes all nonessential components from the kernel and implements them as user-level programs residing in separate address spaces. The inversion is total — file systems, device drivers, networking, all the heavyweight services a monolith keeps inside move out to user space, where they run as server processes like any other program. What remains in the kernel is deliberately minimal: interprocess communication (usually shortened to IPC — the machinery by which processes exchange data), CPU scheduling, and basic memory management. A microkernel\'s main function is not to provide services at all; it is to carry messages between the clients that request services and the servers that provide them.',
  },
  {
    kind: 'para',
    text: 'The mechanism of that carrying is **message passing**. A client program and a server never interact directly and never share memory: the client sends a message to the kernel, the kernel relays it to the server, the server computes a reply and sends it back through the kernel, and the kernel hands it to the waiting client. If a client wants a file, it must talk to the file server; if the file server needs the disk, it must talk to the driver server — each conversation relayed through the kernel like diplomatic notes through an embassy. Lesson 1.2\'s syscall census already met this machinery in its communications category (send message and receive message, create pipe and delete pipe among the catalogued calls); in a microkernel those calls stop being a convenience and become the load-bearing wall of the entire system.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The two poles of the census side by side: a monolithic kernel keeps the file system, scheduler, memory manager and drivers inside one kernel address space behind a single trap, while a microkernel keeps only IPC, scheduling and basic memory inside and runs file, driver and network servers in user space, reached by messages that cross the boundary twice.',
    svg: os13MirrorSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 2 sets the poles side by side, and reading it left to right is the whole argument of this section in one glance. On the left, the monolith: one kernel address space holding file system, scheduler, memory manager and drivers, entered by a single trap from the user applications above — after which everything is a function call, and the kernel\'s roughly 40,000,000-line scale in Linux is visible as sheer interior volume. On the right, the microkernel: a small kernel keeping only IPC, scheduling and basic memory, with the file server, the driver server and the network server outside the boundary as ordinary user-space processes, and every service request crossing that boundary as messages — twice per conversation, there and back, with copies and context switches at every hop.',
  },
  {
    kind: 'para',
    text: 'What the microkernel buys is reliability, extensibility and portability. Reliability: since most services run as user processes rather than kernel code, a failed service leaves the rest of the operating system untouched — a crashed file server is restarted, not a reboot; the machine stays up, and the passengers riding the other servers never notice. Extensibility: new services are added to user space without modifying the kernel at all, and when the kernel does have to change, the changes tend to be few, because the kernel is small. Portability: a small kernel is a small amount of machine-dependent code to rewrite when the hardware changes. Security improves too, because the privileged attack surface shrinks to the microkernel itself — the servers, however buggy, no longer run with the machine\'s full authority behind them.',
  },
  {
    kind: 'para',
    text: 'What the microkernel costs is speed, and the mechanism deserves exact statement because examination questions ask for it by name. When two user-level services communicate, the message must be copied between them — they live in separate address spaces, so neither can simply read the other\'s memory — and the system may have to switch from one process to the next to deliver the exchange. A single client-to-server data move therefore costs message copies plus context switches (a **context switch** being the full saving and restoring of a running process\'s state, given its proper treatment in chapter 2). Multiply by every hop in a service chain — client to file server, file server to driver server — and the tax compounds. This message-passing overhead was the largest impediment to the growth of microkernel-based systems, and it is the specific reason the hybrid structures at the end of this lesson exist.',
  },
  {
    kind: 'para',
    text: 'The real census of microkernels has two famous residents. Mach itself became the ancestor at the heart of Apple\'s Darwin, the kernel environment of macOS, where it forms one of Darwin\'s two kernels — and we will trace exactly how it was hybridized when we reach XNU in the next section. The other resident is QNX, a real-time operating system for embedded systems: a **real-time system** is one that guarantees a response within fixed time bounds, and QNX runs the infotainment and control systems of cars among its embedded duties. QNX\'s Neutrino microkernel provides message passing and process scheduling and handles low-level network communication and hardware interrupts; every other service in QNX — drivers, file systems, the lot — runs outside the kernel as standard processes in user mode. It is the purest shipping example of the inversion, and it survives precisely where its determinism is worth more than the speed it gave up.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price one file read two ways',
    steps: [
      'Take the monolithic side first. The application calls read — syscall 0 on x86-64 — and the trap crosses the boundary exactly once inbound.',
      'Now, inside, the kernel\'s file-system code, its buffer cache and its driver all share the one address space, so the entire service is a chain of plain function calls with no further crossings.',
      'Check the bill: one boundary crossing in, one return out, no message copies forced by the structure, no context switches beyond the trap itself.',
      'Take the microkernel side. The application\'s read becomes a message: a trap into the kernel, which relays the request to the file server — a copy of the message plus a context switch to run the server.',
      'The file server may need the disk: another message relayed to a driver server, another copy and switch, and then the replies climb back up the same ladder.',
      'Check the bill: at least two boundary crossings each way, message copies at every hop, and a context switch per hop — the pinned mechanism of the tax, paid on every single read.',
    ],
    answer: 'The monolith pays one crossing each way and nothing else structural; the microkernel pays multiple crossings, a message copy and a context switch at every hop — that gap is the message-passing tax.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The tax is paid on the hot path',
    text: 'Notice what kind of work suffers most in a microkernel. Not the rare, heavy operation — copying a file once a day does not care about two extra crossings — but the hot path: graphics, disk I/O, the calls repeated thousands of times a second. Performance-critical services are exactly the ones a pure microkernel exiles to user space, and exactly the ones for which the tax compounds. Hold that observation; it is the entire motivation for hybrid structures, in which hot services move back inside the wall.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'layered approach',
        def: 'A structure that breaks the operating system into ordered layers: layer 0 is the hardware, layer N the user interface, and any layer M uses only the services of lower layers while offering its own upward.',
      },
      {
        term: 'THE system',
        def: 'Dijkstra\'s 1968 multiprogramming system (paper EWD196), the founding layered operating system: six levels from processor allocation (level 0) to the system operator (level 5).',
      },
      {
        term: 'abstract device',
        def: 'The sanitized, uniform device image that THE\'s level 3 offers to higher levels, hiding the private dialects of the physical hardware below.',
      },
      {
        term: 'microkernel',
        def: 'A structure that removes all nonessential components from the kernel — leaving IPC, scheduling and basic memory management — and runs file systems, drivers and other services as user-space server processes.',
      },
      {
        term: 'message passing',
        def: 'The microkernel\'s load-bearing mechanism: clients and servers in separate address spaces never interact directly, but exchange messages relayed through the kernel — paying a copy and possibly a context switch per hop.',
      },
      {
        term: 'context switch',
        def: 'The full saving of one running process\'s state and restoration of another\'s, performed by the scheduler; the per-hop cost that makes microkernel message chains expensive (chapter 2 owns the details).',
      },
    ],
  },
]
