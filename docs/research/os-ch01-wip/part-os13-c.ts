import type { Block } from '../../../src/data/library/types'
import { os13CensusMapSvg, os13LevelStripSvg, os13LkmStripSvg } from './part-os13-a'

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
    text: 'The fourth structure is not really a floor plan at all — it is a renovation technique that every later floor plan adopted. A **loadable kernel module** (LKM) is object code that the kernel links into itself at run time: the kernel keeps a set of core components and can splice in additional services while the system is running, or at boot time, without being recompiled. The idea answers a logistical agony of the monolith. If a new device appears and its driver is not in the kernel image, a purely static monolith must be rebuilt — recompiled, reinstalled, rebooted — before the device works. With modules, the missing driver is simply loaded into the running kernel and the device works seconds later. Modern implementations of UNIX — Linux, macOS and Solaris — along with Windows, all use the technique.',
  },
  {
    kind: 'para',
    text: 'Linux\'s version of the discipline comes with a pinned trio of commands worth memorizing as a set. insmod loads a module: it takes the object file and links it into the running kernel. lsmod lists the modules currently loaded. modprobe is the clever one: given a module name, it resolves the module\'s dependencies — the other modules it requires — and loads the whole set in order. The technique was pioneered by Solaris, and Linux runs it at the largest scale in the census. Plug a USB device into a running Linux machine, and if the kernel lacks the driver, the module is dynamically loaded; when hardware departs or a module is merely suspect, modules can be removed from the kernel during run time as well. Nothing about this dance requires a reboot, which is the entire point.',
  },
  {
    kind: 'para',
    text: 'What modules buy is the best of both worlds, and the reason deserves care. A loaded module lives inside the kernel\'s address space, so once loaded, its calls are monolithic-speed function calls — no message passing, no copies, no context switches. Yet adding a service requires no rebuild and no reboot, which is the microkernel\'s logistical freedom without the microkernel\'s tax. The design resembles a layered system in that each kernel section has defined, protected interfaces — but it is more flexible, because any module can call any other module, not only the levels below. It resembles a microkernel system in that the core keeps only central functions plus the knowledge of how to load and communicate with the rest — but it is more efficient, because modules talk by direct calls rather than by messages.',
  },
  {
    kind: 'para',
    text: 'The honest framing — and the one examination answers should state — is that modules are a discipline, not a structure. Linux remains monolithic in the strict sense: everything, all 39,819,522 lines of the end-2024 census, runs in kernel mode in a single address space, exactly as the monolith section described. What the module discipline changes is not where code runs but how it arrives: a Linux kernel image can boot small and grow on demand, drivers can be updated without a reboot, and the maintenance burden of an enormous code base is cut into loadable pieces small enough to reason about. Linux\'s census placement is therefore exactly two words long — monolithic, with modules — and both halves of that phrase are doing honest work: the structure is the monolith; the discipline is the modules.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. One buggy driver, three structures',
    steps: [
      'Take a disk driver with a wild pointer, and ship it three ways. In a purely monolithic system the driver is compiled into the kernel image; when it corrupts kernel memory, the whole machine panics — and the repair means rebuilding the kernel and rebooting.',
      'Take the same driver as a loadable module. Honesty first: once loaded, the module shares the kernel\'s address space, so the crash still takes the machine down — the module discipline is logistical, not a protection wall.',
      'Now the recovery differs: the fixed driver can be unloaded and reloaded into the running kernel — no rebuild, no reboot — and a merely suspect module can be pulled out before it crashes anything.',
      'Take the microkernel version: the driver runs as a user-space server. The wild write lands inside that server\'s own address space; the kernel survives, the file server keeps serving, and a supervisor simply restarts the dead driver server.',
      'Hence the blast radius shrinks monolith → module → microkernel: whole machine, whole machine with a far cheaper repair, one restartable process.',
    ],
    answer: 'Monolithic: kernel panic, repaired by a rebuild and a reboot. Modular: the same panic, but repaired by an unload and a reload. Microkernel: a crashed user-space server, restarted while the system runs on.',
  },
  {
    kind: 'para',
    text: 'The fifth structure is the industry\'s admission that purity loses. In practice very few operating systems adopt a single, strictly defined structure; they combine structures into **hybrid systems**, trading performance against security and usability case by case. The textbook specimen is Apple\'s macOS and its kernel environment, Darwin. Darwin consists of two kernels in one: the Mach microkernel — the Carnegie Mellon system of the previous section — and the BSD UNIX kernel, supplying monolithic services such as the POSIX file system and networking. Above the system-call interface Darwin offers two of them: Mach traps for Mach services, and BSD system calls for POSIX functionality. The I/O Kit is where drivers are built, and kernel extensions (kexts) are Darwin\'s loadable modules. The crucial engineering fact is the last one: Mach, BSD, the I/O Kit and the kexts all occupy a single address space. Message passing within Mach still occurs, but no copying is necessary, because sender and receiver share memory — the microkernel\'s architecture with the monolith\'s economics.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Windows NT: from microkernel to monolithic in three releases',
    text: 'Windows NT tells the same story from the other shore. Its first release shipped a layered microkernel organization and paid visibly for it: performance compared poorly with the consumer Windows of the day. Windows NT 4.0 partially corrected the problem by moving layers from user space into kernel space and integrating them closely, and by the time Windows XP was designed, the architecture had become more monolithic than microkernel. Today\'s Windows is described as largely monolithic — chosen for performance — while retaining microkernel behavior: it supports separate subsystems, known as operating-system personalities, that run as user-mode processes, and it loads kernel modules dynamically. The journey is this lesson\'s two pulls made corporate history: performance pulled NT\'s services in, and the reliability instinct keeps the personality subsystems out.',
  },
  {
    kind: 'para',
    text: 'So the hybrid is not a fence-sitting evasion; it is an engineering verdict with receipts. The microkernel tax is real and pinned: copies plus context switches per message hop. The hot paths that pay it most — graphics, disk I/O, the calls repeated thousands of times a second — are exactly the services whose slowness a user feels as a sluggish machine. The hybrids\' answer is to sort services by temperature: performance-critical code moves inside the wall where calls are free, while the rest — personalities, restartable services, the long tail of drivers — stays outside where failures are cheap. macOS XNU and Windows NT merely disagree about where to draw the temperature line, which is why both sit in the middle of the census map rather than at either pole.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'loadable kernel module (LKM)',
        def: 'Object code that the kernel links into itself at run time (or at boot), adding a service — typically a driver or file system — with no kernel rebuild and no reboot. Linux\'s trio: insmod loads, lsmod lists, modprobe resolves dependencies; Solaris pioneered the discipline.',
      },
      {
        term: 'kernel extension (kext)',
        def: 'Darwin\'s name for its loadable kernel modules, developed alongside the I/O Kit driver framework inside macOS\'s kernel environment.',
      },
      {
        term: 'hybrid structure',
        def: 'A design that combines structures instead of choosing one: performance-critical services live in the kernel, the rest run as user-space servers or modules. macOS XNU (Mach + BSD in one address space) and Windows NT are the canonical examples.',
      },
      {
        term: 'operating-system personality',
        def: 'A separate subsystem in Windows that runs as a user-mode process, presenting a particular operating-system interface — the microkernel habit Windows retained inside a largely monolithic design.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The census: five structures, one honest table',
  },
  {
    kind: 'para',
    text: 'Five structures, sixty years, one honest table. Table 2 prices each structure along the same axes — how much of the system lives in the kernel, how the parts talk to one another, which real system wears the structure, and what it buys and costs. Read it row by row and notice that no row wins every column: the fast structures are fragile, the safe structures are slow, and the disciplined ones borrow their speed from the monolith. That pattern is not an accident of history; it is the two pulls of this lesson made permanent, and it is why the table ends with a hybrid row rather than a victor.',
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
    text: 'Figure 3 arranges the same census as a map, and the placement drill is the moment of truth for everything above. The horizontal axis is kernel-side footprint: everything in the kernel at the left pole, the minimum kernel at the right. Linux sits far left — monolithic with modules, the discipline noted but the footprint undivided. THE sits left of center — everything kernel-side, as in any 1968 system, but ordered into six levels. Windows NT and macOS hold the middle as hybrids, each carrying a microkernel story in its ancestry. QNX holds the right end — the purest shipping microkernel, its message tax justified by the real-time determinism its customers are paying for. Practice the placement until it is reflex: given any system and its history, you should be able to name its address on this spectrum and defend it in one sentence.',
  },
  {
    kind: 'para',
    text: 'Why does no pure structure ship? Because the two pulls never stop working. Performance keeps hauling hot paths into the kernel — Windows NT\'s layers moved in, XNU folded Mach and BSD into one address space so messages need no copies, Linux keeps everything inside for speed. Reliability keeps exiling what it can — personalities and servers run in user space, failed services restart instead of rebooting the machine, and the module discipline cuts the maintenance mountain into loadable hills. Every shipped system is a settlement, redrawn release after release as the forces shift. The census is not a taxonomy of extinct choices; it is the map of a live negotiation, and you have just read the minutes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat pays on the examination',
    text: 'The GATE CSE syllabus (section 8, operating systems) and the UGC NET code 87 unit 5 line — \'Basics of operating systems: structure, operations and services, system calls, system boot\' — both reward structure comparisons, and the unit 5 line names \'structure\' outright. Expect questions of the form \'which statement is true of microkernels versus monolithic kernels?\' or \'match the system to its structure.\' Your answer sheet is Table 2 plus three reflexes: THE is layered, QNX is a microkernel, and Linux is monolithic with modules — while macOS and Windows are hybrids because hot paths hate messages. Every one of those facts is pinned in this lesson; none of them requires a number beyond the 39,819,522-line honesty figure.',
  },
  {
    kind: 'para',
    text: 'So the floor plan is drawn. The door from lesson 1.2 admits callers; behind it, the census says, the interior may be one open hall (the monolith), a stack of floors (THE), a tiny vestibule with outbuildings (the microkernel), a hall that grows rooms at run time (modules), or any negotiated mixture of these (the hybrids). What the census cannot show you is the building waking up — and that is the next lesson\'s privilege. In lesson 1.4 we follow a real kernel, Linux, from the instant power applies through the firmware, the bootloader, and the PID 1 that gathers the user\'s world, stage by stage, until the machine you are reading this on is alive. Bring the census with you: you will recognize every structure in motion, and you will finally see the monolith assemble itself out of nothing.',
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
          'Level 0 is pinned verbatim as processor allocation — the multiprogramming nucleus that switches the CPU between programs — making it the foundation everything else builds on. Level 5 is the human system operator, the top of the stack rather than its base. Level 2 owns the operator-console conversation. Level 3 owns device management and buffering. Level 1 owns memory management, with the drum as backing store.',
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
          'Linux runs entirely in kernel mode in a single address space — the definition of monolithic — while its loadable kernel modules (insmod, lsmod, modprobe) make it a modular monolith: the modules are a discipline, not a different structure. Linux is not a microkernel, since its services do not run as user-space servers — which is exactly why a buggy kernel-side driver can still kill the machine. The six levels from hardware to operator describe THE, Dijkstra\'s 1968 system. The Mach-plus-BSD pairing in one kernel is Apple\'s Darwin/XNU. And \'structureless\' confuses the monolith\'s single address space with an absence of organization.',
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
          'The pinned mechanism: client and server live in separate address spaces, so neither can read the other\'s memory — the message must be copied — and the system may have to switch from one process to the next to deliver the exchange. Copies plus context switches per hop, compounding across a service chain, were the largest impediment to microkernel growth. Encryption is a security measure, not a structural cost; the tax exists with or without it. A kernel rebuild is the static monolith\'s disease — the exact logistical pain that modules cure. Network hardware is irrelevant, because the tax is paid between local processes on one machine. And nothing about a message freezes the scheduler; the scheduler is precisely the machinery that performs the switches.',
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
          'The pinned trio divides the labor: insmod loads a module, lsmod lists what is loaded, and modprobe resolves the module\'s dependencies — the other modules it requires — loading them in order. Listing is lsmod\'s job, not modprobe\'s. Modules are already object code, linked at run time, so no source conversion ever happens. Nothing moves a module to user space once loaded it lives in the kernel\'s address space, which is exactly why modules keep monolithic speed. And no rebuild occurs: loading at run time, without rebuilding or rebooting, is the entire point of the discipline.',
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
          'The pinned motive: a client-to-server data move costs message copies plus context switches, and the hot paths — graphics, disk I/O, calls repeated thousands of times a second — pay that tax most brutally. Darwin therefore folded Mach, BSD, the I/O Kit and the kexts into a single address space so Mach\'s message passing survives without copying, and Windows NT moved layers into kernel space for the same reason. Hardware does not forbid user-space drivers; QNX runs them there happily. User-space servers can certainly communicate — the question is what each message costs, not whether it is possible. POSIX specifies an interface, never a kernel structure. And the memory claim is backwards: the microkernel\'s problem was speed, not size.',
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
              'Take the census in the historical order of the lesson, one structure per decade of argument.',
              'Monolithic: traditional UNIX is the archetype — everything below the system-call interface and above the hardware in one address space, with Linux as the modern inheritor.',
              'Layered: THE, Dijkstra\'s 1968 multiprogramming system (EWD196), with its six levels from processor allocation to the system operator.',
              'Microkernel: QNX, whose Neutrino kernel keeps message passing, scheduling and little else while every other service runs as a user-space process; Mach is the other canonical example.',
              'Modules: Linux\'s loadable kernel modules — insmod, lsmod, modprobe — a discipline pioneered by Solaris and run at the largest scale by Linux.',
              'Hybrid: macOS, whose XNU combines the Mach microkernel with BSD\'s monolithic services in one address space; Windows NT is the other textbook hybrid.',
            ],
            answer:
              'Monolithic — traditional UNIX · layered — THE · microkernel — QNX (and Mach) · modules — Linux LKMs (pioneered by Solaris) · hybrid — macOS XNU (and Windows NT).',
          },
          {
            q: 'Assign each duty to its THE level: (a) servicing a page fault; (b) reading the operator\'s console input; (c) buffering a drum transfer; (d) running an ALGOL user program; (e) receiving the operator\'s command to start a job.',
            solution: [
              'Take (a): a page fault is a memory event — a program touched a page that is not resident — and memory management, with the drum as backing store, is pinned to level 1.',
              'So, (b): the operator console\'s traffic is level 2\'s whole department — operator-console communication, verbatim.',
              'Now, (c): buffering and device management are pinned to level 3, the level that offers abstract devices upward.',
              'Check the upper half: (d) user programs — ALGOL programs among them — execute at level 4; (e) the system operator is level 5 itself, so the operator\'s command is received at the top of the stack.',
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
              'Take the monolith: the application traps — read is syscall 0 on x86-64 — and the boundary is crossed exactly once inbound.',
              'Now, inside, the file-system code, the buffer cache and the driver all share one address space, so the entire service is a chain of plain function calls: no further crossings, no forced copies, no process switches.',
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
              'So, insmod links the object code into the running kernel at run time; the driver begins serving the device immediately, with monolithic-speed calls inside the one address space.',
              'Check with lsmod: it lists every module now loaded, our driver among them — the confirmation step of the trio.',
              'Now the honesty: once loaded, the module shares the kernel\'s address space, so a buggy driver can still take the whole machine down — the module discipline is logistical, not a protection wall.',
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
              'Take the monolith: the driver was compiled into the kernel image, so the corruption strikes kernel memory — the machine panics, and the repair is a kernel rebuild plus a reboot.',
              'Take the modular kernel: the loaded module shares the kernel\'s address space, so the crash still panics the machine — honestly, the blast radius at the moment of failure is the same.',
              'But the repair differs: the fixed driver is unloaded and reloaded into the running kernel — no rebuild, no reboot — and a merely suspect module can be pulled before it fails.',
              'Take the microkernel: the wild write lands in the driver server\'s own user-space address space; the server dies as an ordinary failed process, the kernel and the file server survive, and a supervisor restarts the driver server while the system runs.',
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
              'Now, the evidence from Windows NT: the first release\'s layered microkernel organization performed poorly, so NT 4.0 moved layers into kernel space, and by Windows XP the design was more monolithic than microkernel — performance won the hot paths.',
              'Next, the evidence from Apple: Darwin keeps Mach\'s microkernel architecture but folds Mach, BSD, the I/O Kit and the kexts into a single address space, so message passing survives without copying — the message tax engineered away rather than paid.',
              'And the evidence from Linux: the monolith kept everything kernel-side for speed — 39,819,522 lines at the end of 2024 — but adopted the module discipline of insmod, lsmod and modprobe, because a body that large cannot be maintained as one undifferentiated mass.',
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
