import type { Block, Lesson } from '../../src/data/library/types'
export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'The floor plan: what lives behind the kernel door?',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 built a door. Picture a house with one very trusted room. The lock on that door is the mode bit: 0 for kernel mode, 1 for user mode. The trap family — system call, exception, interrupt — is the set of knocks the door understands. The numbered syscall census lists which knock gets which service. Together they built a trust boundary: **kernel space** on one side of the door, and **user space** on the other. But a door is not a floor plan. A door says who may come in. It does not say what the room holds. So the designer faces the question that has organized sixty years of operating-system argument: what, exactly, belongs on the kernel side of the door? Some services must live behind it. There a bug is fatal, and every change needs the care owed to the most trusted code on the machine. Other services can live outside. There a bug is merely an inconvenience, and a change is just a software update. Which services go where? That is this lesson.',
  },
  {
    kind: 'para',
    text: 'There are two extreme answers, and their tension never leaves this lesson. Picture a toy box. One answer says: put every toy inside one big locked box. The file system, the memory manager, the scheduler, every device driver — the whole operating system becomes one program running in kernel space. A service request is then nothing more than a function call inside a **single address space** — one shared playroom where everything is within reach. This buys raw speed, because the expensive boundary crossing is paid once per request and never again. But it welds the machine\'s fate to its least trustworthy component: one buggy driver, and the entire system dies. The other answer says: keep the box almost empty. The kernel shrinks to a bare minimum — interprocess communication, scheduling and basic memory management. The file systems and the drivers run outside, as ordinary user-space programs. This buys safety: a failed service can be restarted like any crashed program, like picking up a dropped toy. But every service request must now travel between separate address spaces, and travel costs time. The entire subject of operating-system structure is the territory between these poles. Performance pulls code into the kernel. Reliability pushes it out.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One axis, two pulls',
    text: 'Every structure in this lesson — monolithic, layered, microkernel, modules, hybrid — is a different spot in one tug-of-war. Picture the rope. Performance pulls one end: come inside, where a call is a plain call and nothing is ever copied. Reliability pulls the other end: stay outside, where a crash is a restart and not a funeral. No shipped system has ever chosen a pure side. By the end of this lesson you will be able to say precisely why.',
  },
  {
    kind: 'para',
    text: 'We meet the five answers in the order history met them. First the monolith, because that is where UNIX began. Then the layered approach, which first imposed discipline on the interior. Its founding monument — Dijkstra\'s THE system of 1968 — supplies this lesson\'s most quotable table. Then the microkernel, which inverted the question entirely and exiled the services to user space. Then the module discipline, which patched the monolith at run time. And finally the hybrids, which admitted what the industry had learned the hard way: purity loses. The lesson ends with a census table and a spectrum map. You should be able to rebuild both from memory. Why so much drill? Because the examination lines this book serves — GATE CSE section 8 and the UGC NET unit 5 phrase \'structure, operations and services\' — reward exactly these comparisons. By the end, Linux\'s roughly 40,000,000 lines, macOS\'s double ancestry and QNX\'s tiny kernel will each have an exact address on one map.',
  },
  {
    kind: 'para',
    text: 'A word about the neighbors before we go in. The computer-fundamentals shelf already named system software — the operating system plus utility programs plus device drivers — in its own chapter 5. This book\'s job is to take that manager apart. And this lesson is the moment the middle term acquires an interior. Digital logic design built the gates, and computer organization maps the machine beneath. Both are silently present in everything that follows, because every structure in the census is a strategy for governing exactly that machine. The standing prerequisite is lesson 1.2. Keep its door in view — the trap, the mode bit, the numbered syscalls. Every structure below is a different answer to one question: what stands behind that door?',
  },
  {
    kind: 'heading',
    text: 'The monolith: one big room, one shared fate',
  },
  {
    kind: 'para',
    text: 'A **monolithic structure** is the simplest answer to the floor-plan question — so simple that the reference texts describe it as no structure at all: all of the kernel\'s functionality is placed in a single static binary that runs in one address space. In five-year-old words: build one giant room, and put every kernel worker inside it, all sharing one shelf of toys. A **single address space** means one collection of memory regions visible to the kernel as a whole, with no internal protection walls between subsystems: the file-system code, the scheduler and the drivers all see one another\'s data directly. In five-year-old words: there are no walls inside the room, so anyone may reach anyone\'s things. The archetype is traditional UNIX, which separated cleanly into two parts — the kernel below, and the system programs (shells, compilers, the utilities whose behavior lesson 1.2 traced) running above it as ordinary user programs. Everything below the system-call interface and above the physical hardware is the kernel: file system, CPU scheduling, memory management, device drivers. That is an enormous amount of functionality to combine into a single address space. Linux inherited the UNIX design, and it is structured the same way. It runs entirely in kernel mode, in a single address space, with applications typically reaching the system-call interface through the glibc standard C library.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how much \'everything\' means, because each subsystem inside the monolith is a full course topic later in this book. The file system (chapter 7) turns unnamed disk blocks into the durable, named, protected files of lesson 1.1\'s third illusion. The CPU scheduler (chapters 2 and 3) decides which runnable program receives the processor next. The memory manager (chapter 6) hands out physical memory and upholds the endless-memory illusion. The device drivers (chapter 7 again, with the rest of I/O) speak the private register dialects of a thousand controllers. The network stack ships bytes between machines. In a monolith, all of these share one address space and call one another directly, exactly as functions in one program do. That is not a defect of the design. It is the design\'s entire thesis.',
  },
  {
    kind: 'para',
    text: 'What does the monolith buy? Speed — and the reason is worth tracing through the trap walk from lesson 1.2. A user program requesting service executes a trap instruction. The hardware switches the CPU from user mode to kernel mode — the mode bit flipping from 1 to 0 — saves the return state, and enters the kernel at a numbered entry (on x86-64 Linux, read is syscall 0, write 1, open 2, close 3). That single boundary crossing is the only expensive step in the whole request. Once inside, the kernel\'s file-system code calls the buffer cache, which calls the driver, which programs the device. Every one of those hops is a plain function call operating on shared data structures. No further mode switches. No address-space changes. No message copies. The monolith therefore has very little overhead in its system-call interface, and communication within the kernel is fast. That speed is why, despite every cost about to be listed, monolithic evidence survives in every major bloodline — UNIX, Linux and Windows all carry it.',
  },
  {
    kind: 'para',
    text: 'What does the monolith cost? Maintainability and fault tolerance — and the verdict of the operating-system canon is blunt: such kernels are difficult to maintain. The technical name for the underlying disease is **tight coupling** — a design in which a change to one part can have wide-ranging effects on other parts. In five-year-old words: pull one block out of the bottom of the tower, and blocks you never touched come tumbling down too. Inside one address space, nothing enforces modularity: any code may touch any data structure. So a redesign of, say, the buffer cache can ripple through the file system, the drivers and the network stack in a single editing session. Worse, every line of kernel code shares one fate. A buggy driver running in kernel space can take the whole machine down — the event UNIX users call a **kernel panic**, the kernel\'s discovery of a state it cannot safely repair, ending in a deliberate halt of the entire system. In five-year-old words: the boss finds a mess it cannot fix, so it switches the whole house off. The monolith\'s mistake domain is the whole machine: whatever any subsystem gets wrong, every program running on the computer pays for it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A monolith is not a small thing',
    text: 'The Linux kernel crossed roughly 40,000,000 lines of source early in 2025 — the banked census figure is 39,819,522 lines at the end of 2024 — and every one of those lines runs in kernel mode, in one address space, with full privilege. Say that number slowly: forty million lines in one room. Monolithic does not mean miniature; it means undivided. The honest question about a structure that size is not \'why is it fast?\' — a call is a call — but \'how is it maintained at all?\' Hold that question. The module discipline later in this lesson is the beginning of the answer, and it is a discipline laid on top of the structure, not a replacement for it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Monolithic is not an insult',
    text: 'Students often read \'monolithic\' as a criticism, as if the term meant badly built. It does not. The term names a property — one address space, everything kernel-side — and a brilliantly engineered system can hold that property, as Linux\'s scale and longevity prove. In five-year-old words: monolithic only says "all the workers share one room." It says nothing about how well the room was built. When an examination asks you to classify a kernel as monolithic, it is asking where the code runs, not how well it was written. Save your judgment for the trade-offs, which is where the marks live.',
  },
  {
    kind: 'para',
    text: 'Why, with costs like these, does the monolith survive everywhere? Because the costs and the benefit are paid by different people. The costs land on the maintainers — a slow, human-scale tax of care, review and regression testing. The benefit is collected by users on every single request, at machine speed. Users feel speed every day. They feel architecture only on the day something breaks — and by then the choice was made decades ago. That asymmetry explains the shape of the counter-revolution that followed. The first serious alternative did not attack the monolith\'s speed at all, since speed was its virtue. It attacked the monolith\'s discipline. The layered approach kept everything in the kernel, and instead insisted that the interior be built as an ordered stack — the subject of the next section. Before we climb that stack, fix the vocabulary.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'monolithic structure',
        def: 'All of the kernel\'s work — file system, scheduling, memory management, drivers — compiled into a single static binary that runs in one kernel address space, with the system-call interface as its only published boundary. Traditional UNIX is the archetype.',
      },
      {
        term: 'single address space',
        def: 'One shared collection of memory regions, and no protection walls inside: every component can call and change every other directly, the way functions in one program do.',
      },
      {
        term: 'tight coupling',
        def: 'A design in which a change to one component forces changes in others. It is the monolith\'s signature cost: the system becomes difficult to maintain and extend.',
      },
      {
        term: 'kernel panic',
        def: 'The moment the kernel discovers an internal state it cannot safely repair, ending in a deliberate halt of the whole system. In a monolith, it is the shared fate of every buggy kernel-side component.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.3 — section B (part-os13-b.ts, authored by the 13 seat agent)
// ----------------------------------------------------------------===========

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
    text: 'The **layered approach** keeps the monolith\'s decision to put everything in the kernel, but it imposes an interior architecture on it: the operating system is broken into a number of layers, or levels, stacked one upon another. The law of the stack is strict, and it is worth pinning verbatim because examinations quote it: the bottom layer (layer 0) is the hardware, the highest (layer N) is the user interface, and any given layer M may use only the services of lower-level layers — never the layers above, never sideways. In five-year-old words: build the kernel like a ladder of floors. Each floor may ask the floor below for help. It may never ask upstairs, and never across the hall. Each layer is an implementation of an abstract object: data plus the operations that manipulate it. A layer offers its services upward through a defined interface and hides its implementation from the layers above, exactly as a function\'s callers rely on its contract without ever reading its body.',
  },
  {
    kind: 'para',
    text: 'The payoff of that law is simplicity of construction and debugging — you get to check the tower one floor at a time. The lowest layer is debugged against nothing but the hardware, which is assumed correct. Once it works, its correctness is assumed while the next layer is debugged on top of it, and so on up the stack. If an error appears while debugging layer M, the bug must live in layer M, because everything beneath has already been proven. Debugging therefore has a direction, and system verification becomes a sequence of small arguments rather than one enormous one. The same discipline is why layered organization succeeded so spectacularly in computer networking — the TCP/IP protocol stack is the most famous layered construction in computing. And it is why layering remains a standard tool for reasoning about any complex system, even the ones that decline to ship it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first great layered system: THE',
    text: 'In 1968 Edsger W. Dijkstra published the design of the THE multiprogramming system — the paper is preserved in the EWD archive as EWD196 — and gave the layered approach its founding monument. THE organized the whole machine into six levels, numbered 0 through 5, from processor allocation at the base to the human system operator at the summit. Its construction was a proof of concept for disciplined system building: the levels were built and verified in order, one floor at a time. And the paper\'s lasting lesson is precisely that a large system can be reasoned about level by level. A cousin idea appeared in MULTICS, which generalized the layer concept into concentric protection rings — the ring 0 and ring 3 that lesson 1.2 identified as the x86 mainstream. Two readings, one idea: \'levels of privilege\' and \'levels of service\'.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. THE\'s six levels above the hardware, from Dijkstra\'s 1968 design (EWD196): level 0 processor allocation at the base up to level 5 the system operator at the top. The side rails mark the level law — each level uses only the levels below, and each offers its services upward.',
    svg: os13LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 1 climbs the ladder from the bottom, and the bottom is where the philosophy lives. Level 0 is processor allocation — the multiprogramming nucleus — and it owns the single most consequential decision in the system: which program holds the CPU right now. When the nucleus decides the current program has had its turn, it performs the CPU switch and hands the processor to another. Every higher level simply asks level 0 for execution, and lets it multiplex. Level 1 is memory management: it allocates and protects memory for the levels above, using the drum — the magnetic drum store, the 1968 ancestor of the disk — as backing store for what does not fit in core. When a running program touches a memory page that is not resident, the resulting page fault is serviced here, at level 1; chapter 6 cashes that mechanism in full. Level 2 is operator-console communication: it owns the conversation between the machine and the human at the console, converting raw device traffic into orderly streams.',
  },
  {
    kind: 'para',
    text: 'The upper half of the ladder completes the design. Level 3 is I/O and buffering: here live the device drivers and the buffers — staging areas that hold data in transit between the fast CPU and the slow devices. And here the famous inversion happens, because above level 3 no program talks to a physical device at all. Level 3 offers abstract devices upward, sanitized and uniform in behavior, with the chaotic dialects of real hardware hidden below. Level 4 is the user programs\' own home: ALGOL programs, compilers and the jobs of ordinary users execute there, calling downward for everything they need. Level 5, the summit, is the system operator — the human being, whose commands enter at the very top precisely because they are the most privileged requests the machine accepts. The placement is not decoration. The operator sits above everything because the operator may ask for anything.',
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
    text: 'The layered approach\'s honesty cuts both ways, and the reference canon states both costs plainly. First, defining the layers is genuinely hard. Nothing in the hardware tells the designer where to cut, and a misjudged boundary — two levels that cannot stop talking, or a service that really belongs one level down — poisons the very discipline it was meant to create. Second, every layer crossing costs time. A user program\'s request for input may have to walk down through the I/O layer, into the memory layer, into the scheduling layer, before it finally reaches the hardware. Each hop is a disciplined, indirect call that a monolith would have made in one function call on shared data. The verdict matches the industry\'s behavior: relatively few operating systems use a pure layered approach, and the systems that borrow layering usually adopt fewer layers with more functionality in each. THE remains the proof that the approach can be done — and the census entry for how rarely it was done purely.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Place five duties in THE\'s levels',
    steps: [
      'Take a page fault. A program touches a memory page that is not resident. Memory is level 1\'s department — allocation and backing store included — so the fault is serviced at level 1.',
      'So, a console read. The operator\'s keystrokes arrive. That is level 2\'s whole business: operator-console communication, verbatim.',
      'Now, disk buffering. Data is staged between a slow drum transfer and a fast consumer. That belongs to level 3, the I/O and buffering level.',
      'Check the upper half. An ALGOL program is an ordinary user job, and it executes at level 4. An operator command is the human\'s instruction, and it is received at level 5 itself.',
      'Hence every duty lands on the level that owns its resources — memory at 1, the console at 2, devices at 3, jobs at 4, the human at 5. That is the level law read from the demand side.',
    ],
    answer: 'Page fault → level 1 · console read → level 2 · disk buffering → level 3 · ALGOL program → level 4 · operator command → level 5.',
  },
  {
    kind: 'heading',
    text: 'The microkernel inversion: servers outside the wall',
  },
  {
    kind: 'para',
    text: 'By the mid-1980s the UNIX kernel had grown so large and so difficult to manage that researchers at Carnegie Mellon University tried the opposite settlement of the floor-plan question. Their system, Mach, is the founding **microkernel**: the approach removes all nonessential components from the kernel and implements them as user-level programs residing in separate address spaces. In five-year-old words: keep the kernel tiny — one small helper at one small desk — and let the big workers, like the file keeper and the toy mender, move out to live in their own little houses. The inversion is total — file systems, device drivers, networking, all the heavyweight services a monolith keeps inside move out to user space, where they run as server processes like any other program. What remains in the kernel is deliberately minimal: interprocess communication (usually shortened to IPC — the machinery by which processes exchange data), CPU scheduling, and basic memory management. A microkernel\'s main function is not to provide services at all. It is to carry messages between the clients that request services and the servers that provide them.',
  },
  {
    kind: 'para',
    text: 'The mechanism of that carrying is **message passing**. A client program and a server never interact directly and never share memory. The client sends a message to the kernel. The kernel relays it to the server. The server computes a reply and sends it back through the kernel, and the kernel hands it to the waiting client. It works like passing notes through one helper: nobody talks directly, and every note goes through the middle. If a client wants a file, it must talk to the file server; if the file server needs the disk, it must talk to the driver server — each conversation relayed through the kernel like diplomatic notes through an embassy. Lesson 1.2\'s syscall census already met this machinery in its communications category (send message and receive message, create pipe and delete pipe among the catalogued calls). In a microkernel those calls stop being a convenience. They become the load-bearing wall of the entire system.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The two poles of the census side by side: a monolithic kernel keeps the file system, scheduler, memory manager and drivers inside one kernel address space behind a single trap, while a microkernel keeps only IPC, scheduling and basic memory inside and runs file, driver and network servers in user space, reached by messages that cross the boundary twice.',
    svg: os13MirrorSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 2 sets the poles side by side, and reading it left to right is the whole argument of this section in one glance. On the left, the monolith: one kernel address space holding file system, scheduler, memory manager and drivers, entered by a single trap from the user applications above. After that trap, everything is a function call, and the kernel\'s roughly 40,000,000-line scale in Linux is visible as sheer interior volume. On the right, the microkernel: a small kernel keeping only IPC, scheduling and basic memory, with the file server, the driver server and the network server outside the boundary as ordinary user-space processes. Every service request crosses that boundary as messages — twice per conversation, there and back, with copies and context switches at every hop.',
  },
  {
    kind: 'para',
    text: 'What does the microkernel buy? Reliability, extensibility and portability. Reliability: since most services run as user processes rather than kernel code, a failed service leaves the rest of the operating system untouched. A crashed file server is restarted, not a reboot. The machine stays up, and the passengers riding the other servers never notice. Extensibility: new services are added to user space without modifying the kernel at all, and when the kernel does have to change, the changes tend to be few, because the kernel is small. Portability: a small kernel is a small amount of machine-dependent code to rewrite when the hardware changes. Security improves too, because the privileged attack surface shrinks to the microkernel itself — the servers, however buggy, no longer run with the machine\'s full authority behind them.',
  },
  {
    kind: 'para',
    text: 'What does the microkernel cost? Speed — and the mechanism deserves exact statement because examination questions ask for it by name. When two user-level services communicate, the message must be copied between them. They live in separate address spaces, so neither can simply read the other\'s memory. And the system may have to switch from one process to the next to deliver the exchange. A single client-to-server data move therefore costs message copies plus context switches (a **context switch** being the full saving and restoring of a running process\'s state, given its proper treatment in chapter 2). In five-year-old words: a context switch is pausing one game, packing all its pieces away, and setting up another player\'s game exactly as they left it. Multiply by every hop in a service chain — client to file server, file server to driver server — and the tax compounds. This message-passing overhead was the largest impediment to the growth of microkernel-based systems, and it is the specific reason the hybrid structures at the end of this lesson exist.',
  },
  {
    kind: 'para',
    text: 'The real census of microkernels has two famous residents. Mach itself became the ancestor at the heart of Apple\'s Darwin, the kernel environment of macOS, where it forms one of Darwin\'s two kernels — and we will trace exactly how it was hybridized when we reach XNU in the next section. The other resident is QNX, a real-time operating system for embedded systems. A **real-time system** is one that guarantees a response within fixed time bounds. QNX runs the infotainment and control systems of cars among its embedded duties — a car cannot wait, so its computer must promise an answer on time. QNX\'s Neutrino microkernel provides message passing and process scheduling and handles low-level network communication and hardware interrupts; every other service in QNX — drivers, file systems, the lot — runs outside the kernel as standard processes in user mode. It is the purest shipping example of the inversion, and it survives precisely where its determinism is worth more than the speed it gave up.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price one file read two ways',
    steps: [
      'Take the monolithic side first. The application calls read — syscall 0 on x86-64. The trap crosses the boundary exactly once, inbound.',
      'Now, inside: the kernel\'s file-system code, its buffer cache and its driver all share the one address space. The entire service is a chain of plain function calls, with no further crossings.',
      'Check the bill: one boundary crossing in, one return out, no message copies forced by the structure, and no context switches beyond the trap itself.',
      'Take the microkernel side. The application\'s read becomes a message. A trap enters the kernel, which relays the request to the file server — a copy of the message plus a context switch to run the server.',
      'The file server may need the disk: another message relayed to a driver server, another copy and switch. Then the replies climb back up the same ladder.',
      'Check the bill: at least two boundary crossings each way, message copies at every hop, and a context switch per hop — the pinned mechanism of the tax, paid on every single read.',
    ],
    answer: 'The monolith pays one crossing each way and nothing else structural; the microkernel pays multiple crossings, a message copy and a context switch at every hop — that gap is the message-passing tax.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The tax is paid on the hot path',
    text: 'Notice which work suffers most in a microkernel. Not the rare, heavy operation — copying a file once a day does not care about two extra crossings. It is the hot path: graphics, disk I/O, the calls repeated thousands of times a second. Performance-critical services are exactly the ones a pure microkernel exiles to user space, and exactly the ones for which the tax compounds. Hold that observation. It is the entire motivation for hybrid structures, in which hot services move back inside the wall.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'layered approach',
        def: 'A structure that builds the operating system as ordered layers: layer 0 is the hardware, layer N the user interface, and any layer M uses only the services of lower layers while offering its own upward.',
      },
      {
        term: 'THE system',
        def: 'Dijkstra\'s 1968 multiprogramming system (paper EWD196), the founding layered operating system: six levels, from processor allocation (level 0) to the system operator (level 5).',
      },
      {
        term: 'abstract device',
        def: 'The tidy, uniform device image that THE\'s level 3 offers to higher levels, hiding the private dialects of the physical hardware below.',
      },
      {
        term: 'microkernel',
        def: 'A structure that removes all nonessential components from the kernel — leaving IPC, scheduling and basic memory management — and runs file systems, drivers and other services as user-space server processes.',
      },
      {
        term: 'message passing',
        def: 'The microkernel\'s load-bearing mechanism: clients and servers in separate address spaces never interact directly, but exchange messages relayed through the kernel — paying a copy and possibly a context switch per hop. Like passing every note through one helper.',
      },
      {
        term: 'context switch',
        def: 'The full saving of one running process\'s state and restoration of another\'s, performed by the scheduler. It is the per-hop cost that makes microkernel message chains expensive (chapter 2 owns the details).',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.3 — section C (part-os13-c.ts, authored by the 13 seat agent)
// ----------------------------------------------------------------===========

/*
 * Seat 1.3 — The Structures Census, section C (LAST third):
 * loadable kernel modules, hybrids, the census table and map, the close,
 * the quiz (V-OS13 key [3, 0, 2, 1, 4]) and the exercises.
 */

export const blocks13c: Block[] = [
  {
    kind: 'heading',
    text: 'Modules and hybrids: discipline, then compromise',
  },
  {
    kind: 'para',
    text: 'The fourth structure is not really a floor plan at all — it is a renovation technique that every later floor plan adopted. A **loadable kernel module** (LKM) is object code that the kernel links into itself at run time: the kernel keeps a set of core components and can splice in additional services while the system is running, or at boot time, without being recompiled. In five-year-old words: the kernel is a Lego model that can snap on new pieces while you are still playing with it — no taking the whole thing apart, no rebuilding from the box. The idea answers a logistical agony of the monolith. If a new device appears and its driver is not in the kernel image, a purely static monolith must be rebuilt — recompiled, reinstalled, rebooted — before the device works at all. With modules, the missing driver is simply loaded into the running kernel, and the device works seconds later. Modern implementations of UNIX — Linux, macOS and Solaris — along with Windows, all use the technique.',
  },
  {
    kind: 'para',
    text: 'Linux\'s version of the discipline comes with a pinned trio of commands worth memorizing as a set. insmod loads a module: it takes the object file and links it into the running kernel. lsmod lists the modules currently loaded. modprobe is the clever one: given a module name, it resolves the module\'s dependencies — the other modules it requires — and loads the whole set in order. The technique was pioneered by Solaris, and Linux runs it at the largest scale in the census. Now watch it work. Plug a USB device into a running Linux machine. If the kernel lacks the driver, the module is dynamically loaded, right then and there. When hardware departs or a module is merely suspect, modules can be removed from the kernel during run time as well. Nothing about this dance requires a reboot. That is the entire point.',
  },
  {
    kind: 'para',
    text: 'What do modules buy? The best of both worlds — and the reason deserves care. A loaded module lives inside the kernel\'s address space. So once loaded, its calls are monolithic-speed function calls: no message passing, no copies, no context switches. Yet adding a service requires no rebuild and no reboot. That is the microkernel\'s logistical freedom, without the microkernel\'s tax. The design resembles a layered system in that each kernel section has defined, protected interfaces — but it is more flexible, because any module can call any other module, not only the levels below. It resembles a microkernel system in that the core keeps only central functions plus the knowledge of how to load and communicate with the rest — but it is more efficient, because modules talk by direct calls rather than by messages.',
  },
  {
    kind: 'para',
    text: 'The honest framing — and the one examination answers should state — is that modules are a discipline, not a structure. Linux remains monolithic in the strict sense: everything, all 39,819,522 lines of the end-2024 census, runs in kernel mode in a single address space, exactly as the monolith section described. What the module discipline changes is not where the code runs. It changes how the code arrives. A Linux kernel image can boot small and grow on demand. Drivers can be updated without a reboot. And the maintenance burden of an enormous code base is cut into loadable pieces small enough to reason about. Linux\'s census placement is therefore exactly two words long — monolithic, with modules — and both halves of that phrase are doing honest work: the structure is the monolith; the discipline is the modules.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. One buggy driver, three structures',
    steps: [
      'Take a disk driver with a wild pointer, and ship it three ways. In a purely monolithic system, the driver is compiled into the kernel image. When it corrupts kernel memory, the whole machine panics — and the repair means rebuilding the kernel and rebooting.',
      'Take the same driver as a loadable module. Honesty first: once loaded, the module shares the kernel\'s address space. The crash still takes the machine down — the module discipline is logistical, not a protection wall.',
      'Now the recovery differs. The fixed driver can be unloaded and reloaded into the running kernel — no rebuild, no reboot. And a merely suspect module can be pulled out before it crashes anything.',
      'Take the microkernel version: the driver runs as a user-space server. The wild write lands inside that server\'s own address space. The kernel survives, the file server keeps serving, and a supervisor simply restarts the dead driver server.',
      'Hence the blast radius shrinks monolith → module → microkernel: whole machine, whole machine with a far cheaper repair, one restartable process.',
    ],
    answer: 'Monolithic: kernel panic, repaired by a rebuild and a reboot. Modular: the same panic, but repaired by an unload and a reload. Microkernel: a crashed user-space server, restarted while the system runs on.',
  },
  {
    kind: 'para',
    text: 'The fifth structure is the industry\'s admission that purity loses. In practice very few operating systems adopt a single, strictly defined structure; they combine structures into **hybrid systems**, trading performance against security and usability case by case. In five-year-old words: a hybrid room borrows ideas from two different floor plans and keeps the best of each. The textbook specimen is Apple\'s macOS and its kernel environment, Darwin. Darwin consists of two kernels in one: the Mach microkernel — the Carnegie Mellon system of the previous section — and the BSD UNIX kernel, supplying monolithic services such as the POSIX file system and networking. Above the system-call interface Darwin offers two of them: Mach traps for Mach services, and BSD system calls for POSIX functionality. The I/O Kit is where drivers are built, and kernel extensions (kexts) are Darwin\'s loadable modules. The crucial engineering fact is the last one: Mach, BSD, the I/O Kit and the kexts all occupy a single address space. Message passing within Mach still occurs, but no copying is necessary, because sender and receiver share memory — the microkernel\'s architecture with the monolith\'s economics.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Windows NT: from microkernel to monolithic in three releases',
    text: 'Windows NT tells the same story from the other shore. Its first release shipped a layered microkernel organization and paid visibly for it: performance compared poorly with the consumer Windows of the day. Windows NT 4.0 partially corrected the problem by moving layers from user space into kernel space and integrating them closely. And by the time Windows XP was designed, the architecture had become more monolithic than microkernel. Today\'s Windows is described as largely monolithic — chosen for performance — while retaining microkernel behavior: it supports separate subsystems, known as operating-system personalities, that run as user-mode processes, and it loads kernel modules dynamically. The journey is this lesson\'s two pulls made corporate history: performance pulled NT\'s services in, and the reliability instinct keeps the personality subsystems out.',
  },
  {
    kind: 'para',
    text: 'So the hybrid is not a fence-sitting evasion; it is an engineering verdict with receipts. The microkernel tax is real and pinned: copies plus context switches per message hop. The hot paths that pay it most — graphics, disk I/O, the calls repeated thousands of times a second — are exactly the services whose slowness a user feels as a sluggish machine. The hybrids\' answer is to sort services by temperature. Performance-critical code moves inside the wall, where calls are free. The rest — personalities, restartable services, the long tail of drivers — stays outside, where failures are cheap. macOS XNU and Windows NT merely disagree about where to draw the temperature line, which is why both sit in the middle of the census map rather than at either pole.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'loadable kernel module (LKM)',
        def: 'Object code the kernel links into itself at run time (or at boot), adding a service — typically a driver or file system — with no kernel rebuild and no reboot. Linux\'s trio: insmod loads, lsmod lists, modprobe resolves dependencies. Solaris pioneered the discipline.',
      },
      {
        term: 'kernel extension (kext)',
        def: 'Darwin\'s name for its loadable kernel modules, developed alongside the I/O Kit driver framework inside macOS\'s kernel environment.',
      },
      {
        term: 'hybrid structure',
        def: 'A design that combines structures instead of choosing one: performance-critical services live in the kernel, and the rest run as user-space servers or modules. macOS XNU (Mach + BSD in one address space) and Windows NT are the canonical examples.',
      },
      {
        term: 'operating-system personality',
        def: 'A separate subsystem in Windows that runs as a user-mode process, presenting a particular operating-system interface — the microkernel habit Windows kept inside a largely monolithic design.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The census: five structures, one honest table',
  },
  {
    kind: 'para',
    text: 'Five structures, sixty years, one honest table. Table 2 prices each structure along the same axes — how much of the system lives in the kernel, how the parts talk to one another, which real system wears the structure, and what it buys and costs. Read it row by row and notice that no row wins every column. The fast structures are fragile. The safe structures are slow. The disciplined ones borrow their speed from the monolith. That pattern is not an accident of history. It is the two pulls of this lesson made permanent, and it is why the table ends with a hybrid row rather than a victor.',
  },
  {
    kind: 'table',
    caption: 'Table 2. The structures census: five answers to the floor-plan question, priced on five axes.',
    head: ['Structure', 'Kernel-side footprint', 'How parts talk', 'Real example', 'The buy', 'The cost'],
    rows: [
      [
        'Monolithic',
        'The whole OS — one static binary, one address space',
        'Plain function calls after a single trap',
        'Traditional UNIX; Linux beneath its modules',
        'Very low syscall overhead; raw speed',
        'Tightly coupled, difficult to maintain; one buggy driver can kill the machine',
      ],
      [
        'Layered',
        'The whole OS, stacked into an ordered hierarchy of levels',
        'Layer M calls only the layers below it',
        'THE (Dijkstra 1968, EWD196)',
        'Construction and debugging in slices; clean abstraction',
        'Defining the layers is hard; every crossing adds overhead',
      ],
      [
        'Microkernel',
        'Minimum — IPC, scheduling, basic memory; services in user space',
        'Message passing relayed by the kernel',
        'QNX Neutrino; Mach (inside Darwin)',
        'Failed services restart, no reboot; small kernel, small attack surface, portable',
        'The message tax — copies plus context switches on every service hop',
      ],
      [
        'Modules',
        'Everything once loaded — object code linked at run time',
        'Direct module-to-module calls, no messages',
        'Linux LKMs (insmod · lsmod · modprobe); Solaris pioneered',
        'Monolithic speed plus new services with no rebuild, no reboot',
        'A discipline, not a structure — loaded modules still share kernel space',
      ],
      [
        'Hybrid',
        'Mixed by design — critical services in, the rest out',
        'Both function calls and messages',
        'macOS XNU (Mach + BSD); Windows NT',
        'Hot-path speed with user-space flexibility where affordable',
        'Two architectures\' complexity carried inside one kernel',
      ],
    ],
  },
  {
    kind: 'figure',
    caption: 'Figure 3. The structures census as a spectrum of kernel-side footprint: Linux far left (monolithic with modules), THE left of center (layered), Windows NT and macOS mid-spectrum (hybrids), QNX far right (microkernel); performance pulls systems left, reliability pushes them right.',
    svg: os13CensusMapSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 3 arranges the same census as a map, and the placement drill is the moment of truth for everything above. The horizontal axis is kernel-side footprint: everything in the kernel at the left pole, the minimum kernel at the right. Linux sits far left — monolithic with modules. The discipline is noted, but the footprint is undivided. THE sits left of center — everything kernel-side, as in any 1968 system, but ordered into six levels. Windows NT and macOS hold the middle as hybrids, each carrying a microkernel story in its ancestry. QNX holds the right end — the purest shipping microkernel, its message tax justified by the real-time determinism its customers are paying for. Practice the placement until it is reflex. Given any system and its history, you should be able to name its address on this spectrum and defend it in one sentence.',
  },
  {
    kind: 'para',
    text: 'Why does no pure structure ship? Because the two pulls never stop working. Performance keeps hauling hot paths into the kernel — Windows NT\'s layers moved in, XNU folded Mach and BSD into one address space so messages need no copies, Linux keeps everything inside for speed. Reliability keeps exiling what it can — personalities and servers run in user space, failed services restart instead of rebooting the machine, and the module discipline cuts the maintenance mountain into loadable hills. Every shipped system is a settlement, redrawn release after release as the forces shift. The census is not a taxonomy of extinct choices. It is the map of a live negotiation, and you have just read the minutes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat pays on the examination',
    text: 'The GATE CSE syllabus (section 8, operating systems) and the UGC NET code 87 unit 5 line — \'Basics of operating systems: structure, operations and services, system calls, system boot\' — both reward structure comparisons, and the unit 5 line names \'structure\' outright. Expect questions of the form \'which statement is true of microkernels versus monolithic kernels?\' or \'match the system to its structure.\' Your answer sheet is Table 2 plus three reflexes: THE is layered, QNX is a microkernel, and Linux is monolithic with modules — while macOS and Windows are hybrids because hot paths hate messages. Every one of those facts is pinned in this lesson. None of them requires a number beyond the 39,819,522-line honesty figure.',
  },
  {
    kind: 'para',
    text: 'So the floor plan is drawn. The door from lesson 1.2 admits callers; behind it, the census says, the interior may be one open hall (the monolith), a stack of floors (THE), a tiny vestibule with outbuildings (the microkernel), a hall that grows rooms at run time (modules), or any negotiated mixture of these (the hybrids). What the census cannot show you is the building waking up — and that is the next lesson\'s privilege. In lesson 1.4 we follow a real kernel, Linux, from the instant power applies through the firmware, the bootloader, and the PID 1 that gathers the user\'s world, stage by stage, until the machine you are reading this on is alive. Bring the census with you. You will recognize every structure in motion, and you will finally see the monolith assemble itself out of nothing.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In THE, Dijkstra\'s 1968 layered system (EWD196), which level is the multiprogramming nucleus that owns processor allocation?',
        options: [
          'Level 5 — the system operator',
          'Level 2 — operator-console communication',
          'Level 3 — I/O and buffering',
          'Level 0 — processor allocation',
          'Level 1 — memory management',
        ],
        answer: 3,
        explain:
          'Level 0 is pinned verbatim as processor allocation — the multiprogramming nucleus that switches the CPU between programs. It is the foundation everything else builds on. Level 5 is the human system operator: the top of the stack, not its base. Level 2 owns the operator-console conversation. Level 3 owns device management and buffering. Level 1 owns memory management, with the drum as backing store.',
      },
      {
        q: 'Which statement places Linux honestly in the structures census?',
        options: [
          'Monolithic — everything in one kernel address space — but modular, via loadable kernel modules',
          'A pure microkernel — all services run as user-space servers',
          'A pure layered system — six levels from hardware to operator',
          'A hybrid of the Mach microkernel and BSD services inside one kernel',
          'Structureless — Linux has no kernel-side organization at all',
        ],
        answer: 0,
        explain:
          'Linux runs entirely in kernel mode in a single address space — the definition of monolithic. Its loadable kernel modules (insmod, lsmod, modprobe) make it a modular monolith: the modules are a discipline, not a different structure. Linux is not a microkernel, since its services do not run as user-space servers — which is exactly why a buggy kernel-side driver can still kill the machine. The six levels from hardware to operator describe THE, Dijkstra\'s 1968 system. The Mach-plus-BSD pairing in one kernel is Apple\'s Darwin/XNU. And \'structureless\' confuses the monolith\'s single address space with an absence of organization.',
      },
      {
        q: 'What exactly is the message-passing tax that hurt microkernel performance?',
        options: [
          'Messages must be encrypted before they may cross the kernel boundary',
          'Every message forces a kernel rebuild before it can be delivered',
          'Messages must be copied between separate address spaces, and delivering them may force process-to-process context switches',
          'Messages must traverse the network card even on a local machine',
          'Messages disable interrupts, freezing the scheduler until replies arrive',
        ],
        answer: 2,
        explain:
          'The pinned mechanism: client and server live in separate address spaces, so neither can read the other\'s memory. The message must be copied. And the system may have to switch from one process to the next to deliver the exchange. Copies plus context switches per hop, compounding across a service chain, were the largest impediment to microkernel growth. Encryption is a security measure, not a structural cost; the tax exists with or without it. A kernel rebuild is the static monolith\'s disease — the exact logistical pain that modules cure. Network hardware is irrelevant, because the tax is paid between local processes on one machine. And nothing about a message freezes the scheduler. The scheduler is precisely the machinery that performs the switches.',
      },
      {
        q: 'In Linux\'s module discipline, what does modprobe do that insmod alone does not?',
        options: [
          'It lists every module currently loaded in the kernel',
          'It resolves a module\'s dependencies and loads the whole set in order',
          'It converts object code into kernel source before linking',
          'It moves a module from kernel space to user space after loading',
          'It rebuilds the kernel image so the module becomes permanent',
        ],
        answer: 1,
        explain:
          'The pinned trio divides the labor. insmod loads a module. lsmod lists what is loaded. modprobe resolves the module\'s dependencies — the other modules it requires — and loads them in order. Listing is lsmod\'s job, not modprobe\'s. Modules are already object code, linked at run time, so no source conversion ever happens. Nothing moves a module to user space. Once loaded, it lives in the kernel\'s address space — which is exactly why modules keep monolithic speed. And no rebuild occurs: loading at run time, without rebuilding or rebooting, is the entire point of the discipline.',
      },
      {
        q: 'Why do macOS (XNU) and Windows NT keep performance-critical services inside the kernel rather than in user-space servers?',
        options: [
          'Because hardware forbids user-space device drivers on those platforms',
          'Because user-space servers cannot communicate at all once loaded',
          'Because POSIX requires a monolithic kernel for file operations',
          'Because the kernel would exceed the machine\'s memory if kept small',
          'Because the microkernel message tax on hot paths — graphics and I/O — was too high',
        ],
        answer: 4,
        explain:
          'The pinned motive: a client-to-server data move costs message copies plus context switches. The hot paths — graphics, disk I/O, calls repeated thousands of times a second — pay that tax most brutally. Darwin therefore folded Mach, BSD, the I/O Kit and the kexts into a single address space, so Mach\'s message passing survives without copying. And Windows NT moved layers into kernel space for the same reason. Hardware does not forbid user-space drivers; QNX runs them there happily. User-space servers can certainly communicate — the question is what each message costs, not whether it is possible. POSIX specifies an interface, never a kernel structure. And the memory claim is backwards: the microkernel\'s problem was speed, not size.',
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
            q: 'Name each of the five operating-system structures of this lesson and one real system that wears it.',
            solution: [
              'Take the census in the historical order of the lesson — one structure per decade of argument.',
              'Monolithic: traditional UNIX is the archetype. Everything below the system-call interface and above the hardware sits in one address space, with Linux as the modern inheritor.',
              'Layered: THE, Dijkstra\'s 1968 multiprogramming system (EWD196), with its six levels from processor allocation to the system operator.',
              'Microkernel: QNX. Its Neutrino kernel keeps message passing, scheduling and little else, while every other service runs as a user-space process. Mach is the other canonical example.',
              'Modules: Linux\'s loadable kernel modules — insmod, lsmod, modprobe — a discipline pioneered by Solaris and run at the largest scale by Linux.',
              'Hybrid: macOS. Its XNU combines the Mach microkernel with BSD\'s monolithic services in one address space. Windows NT is the other textbook hybrid.',
            ],
            answer:
              'Monolithic — traditional UNIX · layered — THE · microkernel — QNX (and Mach) · modules — Linux LKMs (pioneered by Solaris) · hybrid — macOS XNU (and Windows NT).',
          },
          {
            q: 'Assign each duty to its THE level: (a) servicing a page fault; (b) reading the operator\'s console input; (c) buffering a drum transfer; (d) running an ALGOL user program; (e) receiving the operator\'s command to start a job.',
            solution: [
              'Take (a): a page fault is a memory event. A program touched a page that is not resident. And memory management, with the drum as backing store, is pinned to level 1.',
              'So, (b): the operator console\'s traffic is level 2\'s whole department — operator-console communication, verbatim.',
              'Now, (c): buffering and device management are pinned to level 3, the level that offers abstract devices upward.',
              'Check the upper half. (d) User programs — ALGOL programs among them — execute at level 4. (e) The system operator is level 5 itself, so the operator\'s command is received at the top of the stack.',
              'Hence each duty lands on the level that owns its resources — memory at 1, the console at 2, devices at 3, jobs at 4, the human at 5 — as the placement strip below shows.',
            ],
            answer: '(a) level 1 · (b) level 2 · (c) level 3 · (d) level 4 · (e) level 5.',
            figures: [
              {
                caption:
                  'THE\'s six levels with the five duties placed: page-fault service at level 1, console read at level 2, disk buffering at level 3, the ALGOL program at level 4, and the operator command at level 5.',
                svg: os13LevelStripSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price one read() of a file two ways — once in a monolithic kernel, once in a microkernel with a user-space file server. Count boundary crossings, forced message copies and context switches, and name the difference.',
            solution: [
              'Take the monolith: the application traps — read is syscall 0 on x86-64 — and the boundary is crossed exactly once, inbound.',
              'Now, inside: the file-system code, the buffer cache and the driver all share one address space. The entire service is a chain of plain function calls — no further crossings, no forced copies, no process switches.',
              'Check the monolithic bill: one crossing in, one return out, zero forced copies, zero context switches.',
              'Take the microkernel: the read becomes a message relayed by the kernel to the file server — a copy of the message plus a context switch to run the server.',
              'If the file server needs the disk, it messages a driver server — another copy and switch — and the reply climbs back up the same ladder of relays.',
              'Check the microkernel bill: at minimum two boundary crossings each way, a message copy at every hop, and a context switch per hop.',
              'Hence the difference is the message-passing tax itself — copies plus context switches per client-server hop — which the monolith never pays, because its parts share one memory.',
            ],
            answer:
              'Monolith: one crossing each way and nothing else structural. Microkernel: multiple crossings, a copy and a context switch at every hop — the tax, paid on every read.',
          },
          {
            q: 'A USB device is plugged into a running Linux machine whose kernel lacks the driver. Walk the module trio (modprobe, insmod, lsmod), and state honestly whether the module shrinks the crash blast radius if the driver turns out to be buggy.',
            solution: [
              'Take the need: new hardware, no matching driver in the running kernel — the exact pain a static monolith would answer with a rebuild and a reboot.',
              'Now, modprobe resolves the module\'s dependencies — the other modules it requires — and prepares the whole set for loading.',
              'So, insmod links the object code into the running kernel at run time. The driver begins serving the device immediately, with monolithic-speed calls inside the one address space.',
              'Check with lsmod: it lists every module now loaded, our driver among them — the confirmation step of the trio.',
              'Now the honesty. Once loaded, the module shares the kernel\'s address space. A buggy driver can still take the whole machine down — the module discipline is logistical, not a protection wall.',
              'Hence the blast radius is unchanged by modularity; what changes is the repair — unload and reload a fixed module, with no kernel rebuild and no reboot, as the lifecycle strip below traces.',
            ],
            answer:
              'modprobe resolves dependencies, insmod links the object code into the running kernel, lsmod confirms the load — and the crash blast radius is NOT reduced: the loaded module still lives in kernel space.',
            figures: [
              {
                caption:
                  'The loadable-kernel-module lifecycle: a need arises, modprobe resolves dependencies, insmod links object code into the running kernel, lsmod lists the loaded modules, and the module can be unloaded without a reboot.',
                svg: os13LkmStripSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The same buggy disk driver ships in three systems: a purely monolithic build, a modular Linux, and a microkernel running the driver as a user-space server. For each system, state what happens when the driver corrupts memory, and what the repair costs.',
            solution: [
              'Take the monolith: the driver was compiled into the kernel image, so the corruption strikes kernel memory. The machine panics, and the repair is a kernel rebuild plus a reboot.',
              'Take the modular kernel: the loaded module shares the kernel\'s address space. The crash still panics the machine — honestly, the blast radius at the moment of failure is the same.',
              'But the repair differs: the fixed driver is unloaded and reloaded into the running kernel — no rebuild, no reboot — and a merely suspect module can be pulled before it fails.',
              'Take the microkernel: the wild write lands in the driver server\'s own user-space address space. The server dies as an ordinary failed process. The kernel and the file server survive, and a supervisor restarts the driver server while the system runs.',
              'Check the pattern: the structure decides where the failure lands — whole machine, whole machine, one process — and therefore what the repair costs: rebuild-and-reboot, unload-and-reload, restart.',
              'Hence the census\'s quiet moral: modularity buys cheaper maintenance, only the microkernel buys containment, and the monolith buys neither — it buys speed, which is why anyone ever chose it.',
            ],
            answer:
              'Monolithic: kernel panic, repaired by a rebuild and a reboot. Modular: the same panic, but repaired by unloading and reloading the module. Microkernel: a dead user-space server, restarted while everything else runs on.',
          },
          {
            q: '"No pure structure ships today." Defend this claim from this lesson\'s census, naming at least three pieces of pinned evidence.',
            solution: [
              'Take the pulls as the frame: performance drags code into the kernel, where a call is a plain function call, while reliability pushes services out, where a crash is a restart and not a funeral.',
              'Now, the evidence from Windows NT. The first release\'s layered microkernel organization performed poorly. So NT 4.0 moved layers into kernel space, and by Windows XP the design was more monolithic than microkernel — performance won the hot paths.',
              'Next, the evidence from Apple. Darwin keeps Mach\'s microkernel architecture but folds Mach, BSD, the I/O Kit and the kexts into a single address space. Message passing survives without copying — the message tax engineered away rather than paid.',
              'And the evidence from Linux. The monolith kept everything kernel-side for speed — 39,819,522 lines at the end of 2024. But it adopted the module discipline of insmod, lsmod and modprobe, because a body that large cannot be maintained as one undifferentiated mass.',
              'Check the remaining census entry: QNX, the purest microkernel, ships only where real-time determinism justifies its tax — purity survives exactly where its customer base pays for it.',
              'Hence every widely shipped system is a settlement between the two pulls, redrawn as the forces shift — which is precisely what the word \'hybrid\' records in the census.',
            ],
            answer:
              'Performance pulls in and reliability pushes out; NT moved its layers in, XNU merged two kernels into one address space, and Linux modularized its monolith — every shipped kernel is a negotiated settlement, not a pure structure.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section A (part-os14-a.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4, A Linux Boots: the Live Tour               */
/* Palette law: #2563eb #1e293b #64748b #059669 #334155 #d97706       */
/* #7c3aed #dc2626, fills #e2e8f0 #e2e8f0, #94a3b8 #94a3b8,           */
/* #ffffff only inside filled bars.                                    */
/* ------------------------------------------------------------------ */

export function os14LadderSvg(): string {
  return `<svg viewBox="0 0 740 632" role="img" aria-label="The six-stage Linux boot ladder: from firmware at the bottom through the bootloader, kernel startup, initramfs, init and PID 1, to login at the top, with each stage's blind spot on the left and each hand-off arrow on the right.">
  <defs>
    <marker id="os14arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">The six-stage boot ladder</text>
    <text x="235" y="54" text-anchor="end" font-size="11" font-style="italic" fill="#334155">what this stage does not know yet</text>

    <rect x="250" y="64" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="92" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 6 · Login</text>
    <text x="370" y="114" text-anchor="middle" font-size="11" fill="#334155">getty or a display manager logs you in</text>

    <rect x="250" y="156" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="184" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 5 · init (PID 1)</text>
    <text x="370" y="206" text-anchor="middle" font-size="11" fill="#334155">systemd walks the unit dependency graph</text>

    <rect x="250" y="248" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="276" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 4 · initramfs</text>
    <text x="370" y="298" text-anchor="middle" font-size="11" fill="#334155">early user space loads root drivers</text>

    <rect x="250" y="340" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="368" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 3 · Kernel startup</text>
    <text x="370" y="390" text-anchor="middle" font-size="11" fill="#334155">vmlinuz decompresses itself, probes</text>

    <rect x="250" y="432" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="460" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 2 · Bootloader</text>
    <text x="370" y="482" text-anchor="middle" font-size="11" fill="#334155">GRUB2 finds the kernel on /boot</text>

    <rect x="250" y="524" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="552" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 1 · Firmware</text>
    <text x="370" y="574" text-anchor="middle" font-size="11" fill="#334155">BIOS or UEFI — the first code</text>

    <text x="238" y="93" text-anchor="end" font-size="11" fill="#334155">nothing left to load —</text>
    <text x="238" y="109" text-anchor="end" font-size="11" fill="#334155">the session starts here</text>
    <text x="238" y="185" text-anchor="end" font-size="11" fill="#334155">no user yet — the machine</text>
    <text x="238" y="201" text-anchor="end" font-size="11" fill="#334155">is still being built</text>
    <text x="238" y="277" text-anchor="end" font-size="11" fill="#334155">a borrowed root — not</text>
    <text x="238" y="293" text-anchor="end" font-size="11" fill="#334155">yet THE real root</text>
    <text x="238" y="369" text-anchor="end" font-size="11" fill="#334155">its root-disk driver may</text>
    <text x="238" y="385" text-anchor="end" font-size="11" fill="#334155">live on the root itself</text>
    <text x="238" y="461" text-anchor="end" font-size="11" fill="#334155">no kernel drivers — it</text>
    <text x="238" y="477" text-anchor="end" font-size="11" fill="#334155">borrows firmware access</text>
    <text x="238" y="553" text-anchor="end" font-size="11" fill="#334155">no filesystem, no files,</text>
    <text x="238" y="569" text-anchor="end" font-size="11" fill="#334155">no kernel — run sector 0</text>

    <path d="M 490 557 L 512 557 L 512 465 L 498 465" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 465 L 512 465 L 512 373 L 498 373" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 373 L 512 373 L 512 281 L 498 281" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 281 L 512 281 L 512 189 L 498 189" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 189 L 512 189 L 512 97 L 498 97" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>

    <text x="524" y="509" font-size="11" fill="#d97706">runs the loader's first piece —</text>
    <text x="524" y="525" font-size="11" fill="#d97706">sector 0, or a .efi program</text>
    <text x="524" y="417" font-size="11" fill="#d97706">loads vmlinuz + the initramfs</text>
    <text x="524" y="433" font-size="11" fill="#d97706">into memory, then jumps</text>
    <text x="524" y="325" font-size="11" fill="#d97706">unpacks the initramfs and</text>
    <text x="524" y="341" font-size="11" fill="#d97706">mounts it as the first root</text>
    <text x="524" y="233" font-size="11" fill="#d97706">pivot_root onto the real root,</text>
    <text x="524" y="249" font-size="11" fill="#d97706">then runs the real init</text>
    <text x="524" y="141" font-size="11" fill="#d97706">activates getty or the</text>
    <text x="524" y="157" font-size="11" fill="#d97706">display manager</text>

    <text x="370" y="614" text-anchor="middle" font-size="11" fill="#d97706">power enters at the bottom: RAM is empty, the CPU knows nothing</text>
  </g>
</svg>`
}

export function os14TwoRoadsSvg(): string {
  return `<svg viewBox="0 0 740 396" role="img" aria-label="Two roads to the same door: the BIOS road through the MBR, whose 512-byte sector splits into 446 bootstrap bytes, 64 bytes of partition table and a 2-byte signature, and the UEFI road through the GPT with 128 entries and a FAT32 EFI System Partition holding dot-efi loaders; both roads end at the same door where GRUB loads vmlinuz.">
  <defs>
    <marker id="os14arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Two roads to the same door: BIOS → MBR, UEFI → GPT</text>

    <text x="190" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">ROAD A — BIOS + MBR</text>
    <text x="550" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">ROAD B — UEFI + GPT</text>

    <rect x="40" y="74" width="300" height="42" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="190" y="94" text-anchor="middle" font-size="11.5" fill="#1e293b">BIOS — the 1980s PC firmware</text>
    <text x="190" y="110" text-anchor="middle" font-size="10.5" fill="#334155">reaches disks through legacy services</text>

    <rect x="400" y="74" width="300" height="42" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="550" y="94" text-anchor="middle" font-size="11.5" fill="#1e293b">UEFI — a small firmware OS</text>
    <text x="550" y="110" text-anchor="middle" font-size="10.5" fill="#334155">navigates filesystems by itself</text>

    <path d="M 190 116 L 190 138" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 116 L 550 138" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="40" y="142" width="300" height="126" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="190" y="160" text-anchor="middle" font-size="11" fill="#1e293b">BIOS reads sector 0 — the MBR</text>
    <rect x="54" y="170" width="216" height="26" fill="#2563eb"/>
    <rect x="270" y="170" width="42" height="26" fill="#d97706"/>
    <rect x="312" y="170" width="14" height="26" fill="#7c3aed"/>
    <text x="162" y="188" text-anchor="middle" font-size="11" fill="#ffffff">446</text>
    <text x="291" y="188" text-anchor="middle" font-size="11" fill="#ffffff">64</text>
    <text x="319" y="188" text-anchor="middle" font-size="10.5" fill="#ffffff">2</text>
    <text x="54" y="212" font-size="10.5" fill="#1e293b">446 B — bootstrap code (boot.img)</text>
    <text x="54" y="226" font-size="10.5" fill="#1e293b">64 B — partition table: 4 × 16 B</text>
    <text x="54" y="240" font-size="10.5" fill="#1e293b">2 B — signature 0x55AA</text>
    <text x="54" y="258" font-size="11.5" font-weight="600" fill="#7c3aed">446 + 64 + 2 = 512 bytes</text>

    <rect x="400" y="142" width="300" height="126" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="550" y="160" text-anchor="middle" font-size="11" fill="#1e293b">UEFI boots a .efi program from the ESP</text>
    <text x="550" y="179" text-anchor="middle" font-size="10.5" fill="#334155">the ESP is a FAT32 filesystem (grubx64.efi)</text>
    <text x="550" y="198" text-anchor="middle" font-size="11" fill="#1e293b">disk format GPT — 128 partition entries</text>
    <text x="550" y="214" text-anchor="middle" font-size="10.5" fill="#334155">entries of 128 bytes sit in LBA 2…33</text>
    <text x="550" y="231" text-anchor="middle" font-size="10.5" fill="#334155">a protective MBR at LBA 0 calms old tools</text>
    <text x="550" y="248" text-anchor="middle" font-size="10.5" fill="#64748b">Secure Boot checks signatures first</text>

    <path d="M 190 268 L 190 282 L 300 282 L 300 296" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 268 L 550 282 L 440 282 L 440 296" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="200" y="296" width="340" height="58" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="318" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">the same door</text>
    <text x="370" y="338" text-anchor="middle" font-size="11" fill="#334155">GRUB loads vmlinuz and jumps — from either road</text>

    <text x="370" y="384" text-anchor="middle" font-size="11" fill="#d97706">efibootmgr lists boot entries — no EFI variables, no UEFI: you are on the BIOS road</text>
  </g>
</svg>`
}

export function os14PivotSvg(): string {
  return `<svg viewBox="0 0 740 344" role="img" aria-label="The pivot moment in two panels: before, the initramfs is mounted as the root and its init loads RAID, LVM, NVMe and filesystem drivers to reach the real root named by root=UUID; after the pivot_root call, the real root is mounted read-only first, systemd becomes the true PID 1, and the initramfs contents are freed to save memory.">
  <defs>
    <marker id="os14arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">The pivot moment: a borrowed root hands / to the real root</text>

    <rect x="16" y="48" width="304" height="252" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="168" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">before — stage 4 runs on the initramfs</text>
    <rect x="36" y="80" width="264" height="60" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="168" y="103" text-anchor="middle" font-size="11.5" fill="#1e293b">mounted at /: the initramfs</text>
    <text x="168" y="123" text-anchor="middle" font-size="10.5" fill="#334155">a compressed cpio archive in RAM</text>
    <text x="168" y="158" text-anchor="middle" font-size="10.5" fill="#64748b">its /init is PID 1 — for now</text>
    <path d="M 52 168 L 52 204" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrC)"/>
    <text x="178" y="190" text-anchor="middle" font-size="10.5" fill="#1e293b">loads RAID · LVM · NVMe · fs modules</text>
    <rect x="36" y="210" width="264" height="62" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
    <text x="168" y="234" text-anchor="middle" font-size="11" fill="#1e293b">the real root: root=UUID=…</text>
    <text x="168" y="254" text-anchor="middle" font-size="10.5" fill="#334155">on disk — not yet reachable</text>

    <rect x="420" y="48" width="304" height="252" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="572" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">after — the real root takes over</text>
    <rect x="440" y="80" width="264" height="60" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="572" y="103" text-anchor="middle" font-size="11.5" fill="#1e293b">the real root is now /</text>
    <text x="572" y="123" text-anchor="middle" font-size="10.5" fill="#334155">mounted read-only first (ro)</text>
    <text x="572" y="158" text-anchor="middle" font-size="10.5" fill="#64748b">fsck checks it, then remounts read-write</text>
    <text x="572" y="182" text-anchor="middle" font-size="11" fill="#1e293b">the real init execs — systemd as PID 1</text>
    <rect x="440" y="210" width="264" height="62" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="572" y="234" text-anchor="middle" font-size="11" fill="#1e293b">the initramfs: pivoted away</text>
    <text x="572" y="254" text-anchor="middle" font-size="10.5" fill="#334155">contents freed to save memory</text>

    <text x="370" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">pivot_root</text>
    <path d="M 330 150 L 410 150" fill="none" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#os14arrC)"/>

    <text x="370" y="330" text-anchor="middle" font-size="11" fill="#d97706">the kernel never mounts a modular machine's real root directly — the detour is the price</text>
  </g>
</svg>`
}

export function os14LogAnatomySvg(): string {
  return `<svg viewBox="0 0 740 300" role="img" aria-label="Anatomy of two boot-log lines: the kernel command line BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash with its fields labelled, and the systemd line systemd[1]: Detected architecture x86-64 with its fields labelled.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Two boot-log lines, taken apart</text>

    <rect x="30" y="52" width="680" height="32" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="44" y="72" font-size="11" fill="#1e293b">Command line: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash</text>

    <path d="M 250 84 L 250 98" stroke="#059669" stroke-width="1.5"/>
    <path d="M 425 84 L 425 98" stroke="#059669" stroke-width="1.5"/>
    <path d="M 560 84 L 560 98" stroke="#059669" stroke-width="1.5"/>
    <text x="250" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">BOOT_IMAGE — GRUB's file</text>
    <text x="425" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">root=UUID — the real root</text>
    <text x="585" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">ro · quiet · splash</text>
    <text x="250" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">the kernel image path</text>
    <text x="425" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">UUIDs never shuffle; /dev names can</text>
    <text x="600" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">read-only until fsck passes</text>

    <rect x="30" y="168" width="680" height="32" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="44" y="188" font-size="11" fill="#1e293b">systemd[1]: Detected architecture x86-64.</text>

    <path d="M 68 200 L 68 212" stroke="#059669" stroke-width="1.5"/>
    <path d="M 108 200 L 108 212" stroke="#059669" stroke-width="1.5"/>
    <path d="M 240 200 L 240 212" stroke="#059669" stroke-width="1.5"/>
    <text x="68" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">systemd speaks</text>
    <text x="160" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">[1] — PID 1</text>
    <text x="400" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">user space builds itself</text>
    <text x="155" y="250" text-anchor="middle" font-size="10.5" fill="#64748b">every orphan is re-parented to it</text>
    <text x="400" y="250" text-anchor="middle" font-size="10.5" fill="#64748b">this is init — systemd on this machine</text>

    <text x="370" y="284" text-anchor="middle" font-size="11" fill="#d97706">read the tour yourself: journalctl -b (this boot) · dmesg (the live kernel ring buffer)</text>
  </g>
</svg>`
}

export function os14StageStripSvg(): string {
  return `<svg viewBox="0 0 780 232" role="img" aria-label="The six boot stages in order as a horizontal strip: firmware, bootloader, kernel startup, initramfs, init and PID 1, then login; arrows show each stage loading only the next.">
  <defs>
    <marker id="os14arrD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The order, settled: what runs before what</text>
    <text x="25" y="50" font-size="10.5" fill="#64748b">time flows →</text>

    <g>
      <rect x="25" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="25" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="80" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 1</text>
      <text x="80" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">firmware</text>
      <text x="80" y="118" text-anchor="middle" font-size="10.5" fill="#334155">BIOS or UEFI runs</text>
      <text x="80" y="132" text-anchor="middle" font-size="10.5" fill="#334155">the first boot code</text>
      <text x="80" y="146" text-anchor="middle" font-size="10.5" fill="#334155">(sector 0 or .efi)</text>
    </g>
    <g>
      <rect x="149" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="149" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="204" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 2</text>
      <text x="204" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">bootloader</text>
      <text x="204" y="118" text-anchor="middle" font-size="10.5" fill="#334155">GRUB2 finds /boot,</text>
      <text x="204" y="132" text-anchor="middle" font-size="10.5" fill="#334155">loads vmlinuz +</text>
      <text x="204" y="146" text-anchor="middle" font-size="10.5" fill="#334155">initramfs, jumps</text>
    </g>
    <g>
      <rect x="273" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="273" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="328" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 3</text>
      <text x="328" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">kernel startup</text>
      <text x="328" y="118" text-anchor="middle" font-size="10.5" fill="#334155">self-decompresses,</text>
      <text x="328" y="132" text-anchor="middle" font-size="10.5" fill="#334155">initializes,</text>
      <text x="328" y="146" text-anchor="middle" font-size="10.5" fill="#334155">probes devices</text>
    </g>
    <g>
      <rect x="397" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="397" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="452" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 4</text>
      <text x="452" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">initramfs</text>
      <text x="452" y="118" text-anchor="middle" font-size="10.5" fill="#334155">the initramfs is</text>
      <text x="452" y="132" text-anchor="middle" font-size="10.5" fill="#334155">first root; loads</text>
      <text x="452" y="146" text-anchor="middle" font-size="10.5" fill="#334155">drivers, pivot_root</text>
    </g>
    <g>
      <rect x="521" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="521" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="576" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 5</text>
      <text x="576" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">init · PID 1</text>
      <text x="576" y="118" text-anchor="middle" font-size="10.5" fill="#334155">systemd walks the</text>
      <text x="576" y="132" text-anchor="middle" font-size="10.5" fill="#334155">unit dependency</text>
      <text x="576" y="146" text-anchor="middle" font-size="10.5" fill="#334155">graph to the target</text>
    </g>
    <g>
      <rect x="645" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="645" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="700" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 6</text>
      <text x="700" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">login</text>
      <text x="700" y="118" text-anchor="middle" font-size="10.5" fill="#334155">getty or a display</text>
      <text x="700" y="132" text-anchor="middle" font-size="10.5" fill="#334155">manager starts the</text>
      <text x="700" y="146" text-anchor="middle" font-size="10.5" fill="#334155">login session</text>
    </g>

    <path d="M 137 122 L 145 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 261 122 L 269 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 385 122 L 393 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 509 122 L 517 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 633 122 L 641 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>

    <text x="390" y="210" text-anchor="middle" font-size="11" fill="#d97706">each stage is only smart enough to load the next — nothing skips ahead</text>
  </g>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part A: the boot problem, the ladder, stage 1 firmware   */
/* ------------------------------------------------------------------ */

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 1.3 — The Structures Census (seat 1.3, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'os-the-structures-census',
  number: '1.3',
  title: 'The Structures Census',
  concepts: ['monolithic kernel', 'the layered approach', 'THE system', 'microkernel', 'message passing', 'loadable kernel modules', 'hybrid structure', 'XNU', 'the design-space trade'],
  objectives: ['name the five structures and one real OS per structure', 'explain what each buys and what each costs', 'place Linux in the census honestly (monolithic AND modular)', "say why no pure structure ships today"],
  prerequisites: ['os-system-calls-kernel-versus-user'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-web-the-systemd'],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

