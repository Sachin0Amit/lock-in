import type { Block, Lesson } from '../../src/data/library/types'
export const blocks84a: Block[] = [
  { kind: 'heading', text: 'The other pole: the same problems in a different dress' },
  {
    kind: 'para',
    text: 'Come and see the other shop. Three lessons have walked one machine. Lesson 8.1 climbed the single tree and pulled the shell lever. Lesson 8.2 opened the device files and watched a read travel to a driver. Lesson 8.3 counted the signals and wired the local channels. That is the Unix pole — the practice pole this chapter promised, and the one the syllabus weights most heavily. But the same syllabi name the other pole too. GATE CSE S8 and UGC NET U5 both carry Windows questions — its layers, its registry, its file system, its multiuser GUI. This lesson walks that other pole in the same discipline as the first three. Watch the ledger grow as we go.',
  },
  {
    kind: 'para',
    text: 'The method is not a tour. A tour lists features; we keep a ledger. Think of the ledger as a notebook with a row for every problem. An operating system, this book has insisted since chapter 1, is a small set of managers solving a fixed set of problems. It must name things. It must configure itself. It must store things durably — safely, so they survive. And it must share one machine among many users. Unix priced those problems one way — everything is a file, configuration is text, durability is a journal, users are sessions. Windows priced the same problems a different way — objects and handles, the registry, NTFS, terminal services. This lesson prices every Windows answer against the Unix answer you already own, row by row. Why row by row? Because the comparison is where the understanding — and the marks — live.',
  },
  {
    kind: 'para',
    text: 'Scope, honestly stated: Windows is enormous, and one lesson cannot walk it all. So we walk the four censuses the examination lines actually carry. The design census — the layers, from the hardware abstraction layer up to the environment subsystems, and the hybrid honesty of how they are composed. The registry census — the centralised configuration store, its five roots, its keys and values, set against the scattered text files of /etc. The NTFS census — a journaling file system whose master file table is the inode census’s cousin, with the small-file win and the metadata journal that bridges straight back to chapter 7’s durability ledger. And the terminal-services census — sessions, fast user switching, and the remote-desktop line, against Unix’s multi-seat honesty. Four walks, one lesson, every row priced.',
  },
  {
    kind: 'para',
    text: 'Windows 10 is the version the syllabi name, and the facts in this lesson are the ones that have held across the whole NT family — the design lineage that began as “new technology” and runs in one continuous line to the desktop you have probably used today. Where a fact is version-shy, we say so. Where a fact has held for three decades, that is itself the lesson: an operating system’s oldest decisions are usually its strongest ones. Old and still standing means well chosen.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger is the spine',
    text: 'Every section of this lesson ends with the same move: price the Windows answer against the Unix one. That move is not patriotism for a pole; it is the discipline of the whole book — two implementations of the same manager problems, each honest about what it centralises and what it pays. The examination lines ask the contrast directly; the ledger you build here is the answer bank. Fill in every row as you go.',
  },
  { kind: 'heading', text: 'The design census: a hybrid in layers' },
  {
    kind: 'para',
    text: 'Start with the census of goals, because the layers exist to serve them. Think of a wish list pinned above a workbench. Microsoft’s stated design goals for Windows: security, reliability, compatibility, high performance, extensibility, portability, and international support — with energy efficiency and dynamic device support added as the hardware world shifted. Read that list against Unix’s implicit goals and the family resemblance is immediate: every serious operating system wants the same seven things. So the poles differ in the prices they pay. Windows chose compatibility as a first-class constraint — a shim engine that can look bug-for-bug compatible with old versions, and thunking layers translating between bitness worlds — because its market demanded that old programs keep running. Unix, rebuilt from source for decades, could afford to break things more often.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'security — access checks on every object, exploit mitigations, digitally signed code',
      'reliability — stress testing, constant tracing, moving code out of the kernel into services',
      'compatibility — the shim engine, the thunking layers, bug-for-bug fidelity with old versions',
      'high performance — symmetric multiprocessing, per-processor data, asynchronous I/O',
      'extensibility — a layered architecture and loadable drivers for new devices and file systems',
      'portability — written in C and C++, very little assembly, and the HAL beneath it all',
      'international support — UNICODE as the native character code',
      'the newer pair — energy efficiency and dynamic device support, added as hardware shifted',
    ],
  },
  {
    kind: 'para',
    text: 'Now the layers themselves, bottom to top. The hardware abstraction layer — the HAL — is a library loaded with the kernel that hides chipset differences: how interrupts are delivered, how memory is mapped for devices, how DMA is set up, what the motherboard expects. Think of it as the translator who speaks motherboard, so the kernel never has to learn every dialect. The kernel above it is written against HAL interfaces rather than against hardware, and that is what lets one set of kernel and driver binaries serve many chipsets. The history prices the choice honestly: more than 450 HAL variants once existed to cover the PC zoo; standards and market consolidation reduced the AMD64 port of Windows 10 to a single HAL, while the ARM systems-on-chip now load HAL extensions — small libraries pulled in for the detected interrupt controller, timer, and DMA parts. The kernel layer proper is small and severe: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface. Its dispatcher core is never paged out and never preempted. Small, severe, always awake.',
  },
  {
    kind: 'para',
    text: 'Above the kernel sits the executive — the kernel-mode services that every subsystem shares. Picture one big help desk that every program shares. The census this lesson pins names five managers inside it: the object manager, which names and guards the kernel’s entities; the process manager, for processes, threads, and jobs; the virtual-memory manager, for address spaces, paging, and working sets; the I/O manager, for drivers and file systems; and the security reference monitor, which performs the access check every time a handle is opened. The honest footnote: the executive contains more than two dozen services in total — the cache manager, the configuration manager that owns the registry, the plug-and-play and power managers, the advanced local procedure-call facility — and this lesson meets several of them again by name when the registry and NTFS sections need them. Above the executive, in user mode, sit the environment subsystems: the personalities. The original charter planned several — OS/2 and POSIX were both on it — and Win32 became the native one. The subsystem model is deprecated today, with the Win32 personality the survivor, and a newer mechanism carries the idea forward: Pico Providers, the machinery under the Windows Subsystem for Linux, which loads unmodified Linux ELF binaries onto a reimplementation of the Linux kernel that shares no code with Linux.',
  },
  {
    kind: 'para',
    text: 'One executive service deserves its price now, because the whole lesson leans on it. Windows names its kernel entities — files, registry keys, devices, ports, drivers, mutexes, events, processes, threads — as objects managed by the object manager, reached through opaque handles held in a per-process handle table. It works like a coat-check ticket: hand in your bag, get a ticket, show the ticket to get the bag back. The handle is that ticket. And here is the two-pole moment of the design census: the object manager maintains the Windows internal namespace, an abstract, in-memory hierarchy of directory objects — in contrast to Unix, which roots the system namespace in the file system itself. Nothing in Windows requires the disk to name a mutex; the namespace lives in memory, visible only through specialised tools. The drive letters you type are symbolic links in that namespace: \\Global??\\C: links to a device object such as \\Device\\HarddiskVolume2, the mounted volume. When the price is finally paid — when you open C:\\foo\\bar.doc — the object manager resolves the link, finds the volume’s device object, and hands the rest of the name to the file system through the object type’s parse procedure, which is exactly the grafting move a Unix mount performs at a mount point.',
  },
  {
    kind: 'figure',
    caption: 'The Windows layers as a stack — a tower of helpers, one per job. User mode holds the applications, the environment subsystem (the Win32 personality, a user-mode server), and the system processes and services; the dashed red line is the user/kernel boundary. Kernel mode holds the executive (object, process, VM, I/O, and security reference monitor managers — plus the cache, configuration, plug-and-play, and power managers), the kernel (scheduling, context switching, interrupt and exception dispatch), and the drivers — including the window manager and GDI, the GUI that moved into the kernel in NT 4.0. Beneath sit the HAL with its extensions, then hardware. The side panel states the hybrid honesty and its Unix price.',
    svg: os84WindowsLayersSvg(),
  },
  {
    kind: 'para',
    text: 'Read the stack bottom-up and the pricing writes itself. The HAL is what portability looks like when it is a layer rather than a discipline: Unix achieves the same end with a small amount of architecture-specific code inside one kernel, written per processor family rather than per chipset. The executive is what Unix folds into its monolithic kernel without naming: the object manager, the process manager, the VM manager, the I/O manager, the security reference monitor are all present in Unix too, unnamed. The environment subsystems are the microkernel’s signature move — the personality as a user-mode server — and Unix keeps its personality (glibc, the shell) in userland as well, but never formalised it as a subsystem. And the exception that proves the pricing: since Windows NT 4.0, the window manager and the graphics device interface have run in kernel mode, bought for performance at a documented cost in reliability and security — the one place where Windows is the more monolithic pole, since Unix keeps its graphics in userland.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The VMS in the family',
    text: 'The design census has a parent, and every family has stories. In 1988 Microsoft hired Dave Cutler, the architect of DEC’s VAX/VMS, and gave him the charter for a “new technology” portable operating system — NT. The HAL, the layered executive, the object namespace: that lineage is why Windows names its entities objects, and why portability was a design goal from the first line of code. When the examination asks why Windows runs on several instruction-set families, the HAL is the one-word answer — and now you know the story standing behind it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'HAL (hardware abstraction layer)',
        def: 'The library, loaded with the kernel, that hides chipset differences — interrupt delivery, device memory mapping, DMA setup, motherboard specifics — behind one virtual hardware interface, so one kernel and one driver binary set serves many chipsets. In five-year-old words: the HAL is a translator who speaks every motherboard’s language, so the kernel never has to learn them all.',
      },
      {
        term: 'kernel (the Windows layer)',
        def: 'The small, severe layer above the HAL: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface. In five-year-old words: the kernel is the quiet boss who decides who runs next, and it never leaves its post.',
      },
      {
        term: 'executive',
        def: 'The kernel-mode services all subsystems share — the object manager, process manager, VM manager, I/O manager, and security reference monitor among more than two dozen in total, including the cache, configuration, plug-and-play, and power managers. In five-year-old words: the executive is the big help desk the whole computer shares.',
      },
      {
        term: 'environment subsystem',
        def: 'A user-mode personality that presents an operating-system interface to applications — Win32 is the survivor; OS/2 and POSIX were the original charter; Pico Providers (the Windows Subsystem for Linux) carry the idea today. In five-year-old words: it is the costume the machine wears so your programs feel at home.',
      },
      {
        term: 'hybrid (the Windows composition)',
        def: 'Microkernel-inspired layering — a user-mode personality and client-server message passing — with monolithic delivery: the executive, kernel, drivers, and (since NT 4.0) the graphics stack all load in kernel mode as one image. In five-year-old words: it is dressed like a team of small helpers, but it ships as one big block.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The layers priced against the Unix pole',
    steps: [
      'Take the bottom first: the HAL hides chipset differences behind one interface — the Unix price for the same portability is the architecture-specific code inside its own kernel, written per processor family, not per chipset.',
      'So, the kernel layer: scheduling, synchronisation, interrupt and exception dispatch, and the user/kernel switch — the piece Unix simply calls its kernel’s core, and Windows keeps deliberately small and severe.',
      'Now the executive: object, process, VM, I/O, and security reference monitor — the services Unix folds into its monolithic kernel without naming them as components. Windows names them, and the naming is the examinable census.',
      'Take the personalities: the environment subsystems run in user mode as servers, a client-server design like Mach — where Unix keeps its personality (glibc, the shell) in userland too, but never as a formal subsystem.',
      'Check the exception that proves the pricing: since NT 4.0 the window manager and GDI run in kernel mode, while Unix keeps graphics in userland — the one row where Windows is the more monolithic pole.',
      'Hence the census in one line: HAL, kernel, executive, subsystems — layered like a microkernel, delivered like a monolith, and every layer priced.',
    ],
    answer: 'The four layers are the HAL, the kernel, the executive, and the environment subsystems. The composition is hybrid — microkernel-inspired layering with monolithic delivery — and the GUI has lived inside the kernel since NT 4.0.',
  },
  { kind: 'heading', text: 'The registry: one tree for configuration' },
  {
    kind: 'para',
    text: 'Where does an operating system keep its configuration? The Unix answer, walked in lesson 8.1, is scattered text files: /etc is a directory of small files, one per service — readable with cat, editable with any editor, searchable with grep, comparable with diff — and the per-user half lives in the home directory as dotfiles. Every program that reads its configuration must parse text; every program that writes it must format it; nothing enforces a schema — a schema is the agreed shape of the data — and nothing sends a notification when a file changes. The Windows answer is the registry: a centralised configuration store, managed by the executive’s configuration manager, holding the state in hive files — separate hives for system information, for each user’s preferences, for software, for security, and for boot options, with packaged applications carrying their own application hives since Windows 8. One big binder instead of notes pinned everywhere.',
  },
  {
    kind: 'para',
    text: 'The shape of the store is a tree, and the word is exact. Keys are the directories of that tree; each key can hold values, and the values are typed at the Win32 API layer: a UNICODE string, a 32-bit integer, untyped binary data. Here is the small print worth a mark: the registry itself treats all values the same — the typing is a convention of the API layers above it, which is why nothing technically prevents a “32-bit integer” from being a 999-byte string — and the honest abuse follows: in practice the registry is often used as a general-purpose database and even as an interprocess-communication mechanism, because it is there, it is central, and it is typed. A store this convenient accumulates uses its designers never wrote on the charter.',
  },
  {
    kind: 'para',
    text: 'The five roots — the repeat marks — are the exam census of this section. Windows presents the registry as exactly five top-level keys, and every path you will ever be asked about starts with one of them. Learn them like five friends’ names.',
  },
  {
    kind: 'table',
    caption: 'The registry census: the five roots with their honest one-liners.',
    head: ['the root', 'the honest one-liner'],
    rows: [
      ['HKEY_CLASSES_ROOT', 'file associations and COM class registrations — which program owns which file type'],
      ['HKEY_CURRENT_USER', 'the preferences of the logged-on user — the per-user branch'],
      ['HKEY_LOCAL_MACHINE', 'machine-wide settings — they apply to every user and to the boot itself'],
      ['HKEY_USERS', 'the profile hives of all loaded users — HKEY_CURRENT_USER is the current user’s window into it'],
      ['HKEY_CURRENT_CONFIG', 'the current hardware profile — the dress the machine is wearing today'],
    ],
  },
  {
    kind: 'para',
    text: 'Two properties complete the census, both priced against /etc. First, registry keys are objects — the object manager from the design census manages them — and a key exposes an event, so a thread can register for change notification and wait: when the key or any of its values is modified, the configuration manager signals the event, and the program adapts without a restart. No text file in /etc sends an event; the Unix program must poll or reload. Second, the store is guarded: a two-phase commit transactional algorithm protects individual keys and values as they are updated, self-healing routines detect certain corruptions, and before significant changes — an operating-system update, a driver install — Windows writes a system restore point, a copy of the hives that can be rolled back to. The registry’s recovery story is engineered; /etc’s recovery story is a backup and good habits.',
  },
  {
    kind: 'figure',
    caption: 'The two configuration trees side by side. Left: the registry — one tree under the configuration manager, five roots (CLASSES_ROOT, CURRENT_USER, LOCAL_MACHINE, USERS, CURRENT_CONFIG), keys nesting like directories and holding typed values in hive files. Right: the Unix answer — /etc with one text file per service (fstab, passwd, sshd_config) and the home directory’s dotfiles. The price panel prices both: centralised typing, events, and transactions against transparency and toolability.',
    svg: os84RegistryTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Now the price, both ways, because the ledger demands it. The registry centralises: one API, typed values, change notifications, transactions, one tree to search. It pays in opacity — the on-disk format is a binary hive, not a text file; you cannot grep a hive, you cannot read one with cat, and a corrupted hive can take the boot with it, which is why the restore points exist. The Unix answer pays the mirror image: every configuration file is transparent, toolable, diffable — and independently corruptible, unschemed, and silent. A mangled fstab breaks mounting but nothing else, and the file is its own documentation, comments and all. So: centralise and type, or scatter and stay readable. This is the syllabus’s favourite contrast in both directions, and the honest answer is that each pole chose what its ecosystem needed.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The single point of failure, priced',
    text: 'The registry’s centralisation has a failure mode /etc does not: everything in one store means one corruption point for everything. Windows answers with restore points, self-healing, and transactional updates — but the honest line is that a damaged hive is a boot-time event, while a damaged text file in /etc is a one-service event. When a question asks why Unix kept text files, this asymmetry is half the answer. The other half is the tool ecosystem — grep, diff, and friends — that presupposes text. Tools need plain text the way you need readable handwriting.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The registry, walked: where a setting lives',
    steps: [
      'Take a machine-wide fact — a driver’s start configuration, which must apply to every user of the PC and to the boot itself: it lives under HKEY_LOCAL_MACHINE, the machine-wide root.',
      'So, a per-user fact — the desktop’s wallpaper, the chosen theme: HKEY_CURRENT_USER, the logged-on user’s branch, stored in that user’s hive under HKEY_USERS.',
      'Now a file-association fact — which program opens a .txt file: HKEY_CLASSES_ROOT, the file-association and COM root.',
      'Check the Unix prices for the same three facts: the driver is a line in a text file under /etc; the wallpaper is a dotfile in the home directory; the association is a desktop-environment setting — scattered, textual, per-service.',
      'Hence the rule you can carry to any question: machine-wide and boot-critical goes to HKEY_LOCAL_MACHINE; per-user goes to HKEY_CURRENT_USER; and the two roots questions ask about least — HKEY_USERS and HKEY_CURRENT_CONFIG — hold the loaded profiles and the current hardware profile.',
    ],
    answer: 'Machine-wide settings live under HKEY_LOCAL_MACHINE; per-user preferences under HKEY_CURRENT_USER, the current user’s window into HKEY_USERS; file associations under HKEY_CLASSES_ROOT; the current hardware profile under HKEY_CURRENT_CONFIG — against Unix’s /etc text files and home-directory dotfiles.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The five roots are repeat marks',
    text: 'GATE CSE S8 and UGC NET U5 have asked the registry roots as a one-liner for years: name all five, and know which one a given setting belongs under. The pairing that carries the most marks is HKEY_LOCAL_MACHINE (machine-wide) against HKEY_CURRENT_USER (the logged-on user) — everything else in the census hangs off that distinction. Say them like five friends’ names, and place any setting in seconds.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'registry',
        def: 'The centralised configuration store: a hierarchical namespace of keys holding values, managed by the executive’s configuration manager and persisted in hive files — against Unix’s scattered text files in /etc. In five-year-old words: one big binder where the whole computer keeps its settings, instead of notes pinned all over the school.',
      },
      {
        term: 'hive',
        def: 'One on-disk file of registry data — separate hives for system information, each user’s preferences, software, security, and boot options, plus per-application hives for packaged applications. In five-year-old words: a hive is one drawer of the binder — the whole drawer lives in one file.',
      },
      {
        term: 'key (registry)',
        def: 'A node of the registry tree — the directory analogue; keys nest, and each can hold values. In five-year-old words: a key is a folder inside the binder, and folders can hold smaller folders.',
      },
      {
        term: 'value (registry)',
        def: 'A typed piece of configuration data under a key — UNICODE string, 32-bit integer, or untyped binary at the Win32 API layer; the registry itself treats all values alike. In five-year-old words: a value is one index card in the folder, with the kind of writing stamped on its corner.',
      },
    ],
  },
]

// ==================== seat 84 — part-os84-b.ts ====================

// ==================== seat 8.4, part b — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builders: THE MFT ROW + THE TWO-POLE LEDGER (both used in this part, self-contained).

function os84MftRowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    'record 0 — the MFT itself',
    'record 1 — the MFT mirror',
    'record 2 — the log file',
    'volume · bitmap · boot · root dir…',
    '— more metadata files —',
    '· · ·',
    'record n — bigvid.mkv',
    'record n+1 — note.txt',
  ]
  const tableRows = rows
    .map((t, i) => {
      const topY = 90 + i * 30
      const textY = topY + 19
      const isNote = i === 7
      const fill = isNote ? `<rect x="24" y="${topY}" width="240" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>` : ''
      const sep = i === 0 || isNote ? '' : `<line x1="24" y1="${topY}" x2="264" y2="${topY}" stroke="#94a3b8" stroke-width="1"/>`
      const color = i === 4 || i === 5 ? '#64748b' : '#1e293b'
      return `${sep}
  ${fill}
  <text x="36" y="${textY}" font-size="10.5" fill="${color}" ${F}>${t}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The master file table: an array of records, one row per file. The left table shows record 0 the MFT itself, record 1 the MFT mirror, record 2 the log file, the volume, bitmap, boot and root-directory metadata files, then record n for a large video and record n+1 for a small note. Zoomed right: the large file’s record holds header, standard info, file name, and a DATA pointer cell — the bytes live in extents on the volume; the small file’s record holds header, standard info, file name, and the DATA itself, resident, the small-file win. The margin chip states the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84mA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE MASTER FILE TABLE — ONE ROW PER FILE</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#334155" ${F}>the inode census’s cousin — even the metadata lives in files</text>

  <rect x="24" y="60" width="240" height="276" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="24" y="60" width="240" height="30" rx="8" fill="#2563eb"/>
  <text x="144" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the master file table</text>
  ${tableRows}

  <rect x="24" y="352" width="240" height="64" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="144" y="370" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>the file reference:</text>
  <text x="144" y="386" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>64-bit = 48-bit record number</text>
  <text x="144" y="402" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>+ 16-bit sequence number</text>

  <path d="M 264 289 L 288 289 L 288 122 L 294 122" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>
  <path d="M 264 319 L 278 319 L 278 292 L 294 292" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>

  <rect x="300" y="60" width="436" height="124" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="518" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>bigvid.mkv — the data does NOT fit: a pointer row</text>
  <rect x="312" y="92" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>header</text>
  <rect x="410" y="92" width="104" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>standard info</text>
  <rect x="522" y="92" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="113" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>file name</text>
  <rect x="620" y="92" width="104" height="34" rx="5" fill="#2563eb"/>
  <text x="672" y="113" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — pointer</text>
  <text x="518" y="144" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the record holds pointers to the extents (LCN runs) on the volume</text>
  <text x="518" y="162" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>fragmented files grow overflow records the base row points to</text>

  <rect x="300" y="228" width="436" height="124" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="518" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>note.txt — small file: the data RESIDES in the record</text>
  <rect x="312" y="260" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>header</text>
  <rect x="410" y="260" width="104" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>standard info</text>
  <rect x="522" y="260" width="90" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="281" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>file name</text>
  <rect x="620" y="260" width="104" height="34" rx="5" fill="#7c3aed"/>
  <text x="672" y="281" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — resident</text>
  <text x="518" y="312" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the bytes themselves fit inside the record — one row, one read</text>
  <text x="518" y="330" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>no extents to follow, no second seek to pay</text>

  <rect x="300" y="368" width="436" height="48" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="518" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>THE SMALL-FILE WIN — when the data fits, the record holds it directly</text>
  <text x="518" y="404" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>the MFT row is the file’s storage — one read, no extents</text>
</svg>`
}

function os84TwoPoleLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const ledger: [string, string, string[], string, string[]][] = [
    [
      'naming',
      'what things are',
      ['everything is a file', 'devices, processes, the pipe — one verb', 'set: open · read · write · close'],
      'the object namespace',
      ['typed objects reached by handles; the', 'namespace is in memory — drive letters', 'are symbolic links into it'],
    ],
    [
      'configuration',
      'where state lives',
      ['text configuration', 'scattered through /etc — one service,', 'one file; greppable, diffable, no schema'],
      'the registry',
      ['one tree, five roots, typed values in hives —', 'centralised, transactional, notifiable, but', 'opaque on disk'],
    ],
    [
      'the user seat',
      'how users are served',
      ['the terminal and the pipe', 'small tools wired by |; graphics lives in', 'userland — the shell is a program'],
      'the graphical subsystem',
      ['the window manager and GDI in the kernel', 'since NT 4.0; the API surface is Win32,', 'the sessions are the users’ seats'],
    ],
    [
      'composition',
      'how it ships',
      ['the monolithic kernel', 'one image, one fault domain — the', 'personality (glibc, the shell) in userland'],
      'the hybrid, honestly',
      ['HAL · kernel · executive · user-mode', 'subsystems — layered like a microkernel,', 'shipped as one kernel-mode image'],
    ],
  ]
  const rowBlocks = ledger
    .map(([label, sub, unixL, winT, winL], i) => {
      const y = 78 + i * 82
      const mid = y + 37
      return `<rect x="24" y="${y}" width="110" height="74" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="79" y="${y + 30}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>${label}</text>
  <text x="79" y="${y + 48}" text-anchor="middle" font-size="10" fill="#334155" ${F}>${sub}</text>
  <rect x="138" y="${y}" width="290" height="74" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="283" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${F}>${unixL[0]}</text>
  <text x="283" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${unixL[1]}</text>
  <text x="283" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${unixL[2]}</text>
  <rect x="436" y="${y}" width="300" height="74" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="586" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${F}>${winT}</text>
  <text x="586" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${winL[0]}</text>
  <text x="586" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${winL[1]}</text>
  <line x1="428" y1="${mid}" x2="436" y2="${mid}" stroke="#d97706" stroke-width="1.4"/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The two-pole ledger as a table with four rows. Naming: everything is a file, one verb set, against the object namespace — typed objects reached by handles, drive letters as symbolic links. Configuration: text configuration scattered through /etc against the registry — one tree, five roots, typed values in hives. The user seat: the terminal and the pipe, graphics in userland, against the graphical subsystem — the window manager and GDI in the kernel since NT 4.0, the Win32 API surface. Composition: the monolithic kernel against the hybrid — HAL, kernel, executive, user-mode subsystems, layered like a microkernel shipped as one kernel-mode image. The bottom band: neither column is a rebuttal — the same manager problems, two disciplined answers." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TWO-POLE LEDGER — TWO DISCIPLINED ANSWERS</text>
  <rect x="24" y="44" width="712" height="26" rx="6" fill="#334155"/>
  <text x="79" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the problem</text>
  <text x="283" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE UNIX POLE — lessons 8.1 to 8.3</text>
  <text x="586" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE WINDOWS POLE — this lesson</text>
  ${rowBlocks}
  <rect x="24" y="414" width="712" height="44" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="432" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>NEITHER COLUMN IS A REBUTTAL — the same manager problems, two disciplined answers</text>
  <text x="380" y="448" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>price both: what each centralises, what each leaves to tools, where each puts the fault domain</text>
</svg>`
}

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'NTFS: the inode’s cousin, journalled' },
  {
    kind: 'para',
    text: 'The native file system for local Windows volumes is NTFS, and the first honest sentence about it is that it is a journaling file system — the durability design chapter 7 built returns wearing different clothes. The feature census before the depth: NTFS controls access with ACLs on individual files, where the older FAT file system — still common on removable media precisely because cameras and every other device can read it — cannot restrict access at all. NTFS adds multiple data streams, UNICODE names, sparse files, compression, volume shadow copies, and very large files and file systems. The two features that carry the marks, though, are the master file table and the log. This section walks them in that order: one row first, then one promise notebook.',
  },
  {
    kind: 'para',
    text: 'Ground terms first, like learning the names of things in a new classroom. The fundamental NTFS entity is the volume — created by the logical disk management utility on a partition, occupying a device, a portion of one, or several. NTFS does not see sectors; it allocates in clusters. Think of clusters as little boxes of storage, all the same size. The cluster size is a power of two, fixed at format time — the default is 4 KB on volumes larger than 2 GB — addressed by logical cluster numbers running from the beginning of the device. Then the sentence every Unix hand should read twice: a file in NTFS is not a simple byte stream — it is a structured object consisting of typed attributes, each attribute an independent byte stream that can be created, read, written, and deleted. Standard attributes include the file name (or names, if the file has aliases such as an MS-DOS short name), the creation time, and the security descriptor; user data lives in data attributes — most files carry one unnamed data attribute, and additional named data streams can hold things like image thumbnails. Unix’s inode-plus-data model is right there underneath; the difference is that the attributes are named streams rather than fixed slots.',
  },
  {
    kind: 'para',
    text: 'The master file table — the MFT — is the inode census’s cousin, and the family resemblance is the exam’s favourite fact. Picture a class register: one row per child, every child accounted for. Every file on the volume is described by one or more records in an array: the MFT, one row per file, with the record size chosen when the file system is created (records range from 1 to 4 KB). Small attributes are resident — they live inside the MFT record itself. Large attributes are nonresident — they occupy extents on the device, and the record holds pointers to the extents, like a row that holds a map to the cubby instead of the coat. And the small-file win, stated exactly as the census pins it: for a small file, even the data attribute fits inside the record — the record holds the data directly, so reading the row returns the file, with no extents to follow and no second seek to pay. A file with many attributes, or one fragmented enough to need many pointers, outgrows a single record; it is then described by a base file record that points to overflow records holding the rest.',
  },
  {
    kind: 'figure',
    caption: 'One MFT row, zoomed twice — the class register, up close. The left table is the array — one row per file, and the first rows are the metadata itself: record 0 the MFT, record 1 the mirror, record 2 the log file. Top right: bigvid.mkv’s record holds a DATA pointer — the bytes live in extents on the volume. Bottom right: note.txt’s record holds the DATA itself, resident — the small-file win. The margin chip gives the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number.',
    svg: os84MftRowSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure’s margin with the examiner’s eye. Each file on the volume has a unique file reference: a 64-bit quantity made of a 48-bit file number — which is the record number, the array slot in the MFT — and a 16-bit sequence number, incremented every time an MFT entry is reused. Why a sequence number? It is the honesty mechanism: it lets NTFS catch a stale reference to a deleted file after the slot has been recycled for a new one. It is an internal consistency check, and the cousin is exact — the same job the inode table’s generation counters do on the Unix side. Two families, one trick.',
  },
  {
    kind: 'para',
    text: 'Now the fact that delights every census-taker: NTFS’s own metadata are stored in files. Yes — even the bookkeeping is files. The first file is the MFT itself. The second file is a copy of the first 16 entries of the MFT, the recovery spare used if the MFT is damaged. The log file — the third metadata file — records all metadata updates, and it is the bridge back to chapter 7. The next few files are special in purpose too, and the table below keeps the census. The elegance is quiet but real: because all the metadata live in actual files, the cache manager caches them with the same machinery it uses for ordinary data — one caching path, no special cases. And the directories? Each directory keeps a B+ tree index of the file names in it — every root-to-leaf path the same length — with each entry holding the name, the file reference, and a cached copy of the update timestamp and file size, so a directory listing can be generated without visiting each file’s MFT record. A tidy register makes roll call quick.',
  },
  {
    kind: 'table',
    caption: 'The NTFS metadata census — the files that describe the file system.',
    head: ['the metadata file', 'its job'],
    rows: [
      ['the MFT (record 0)', 'the table itself — one row per file on the volume'],
      ['the MFT mirror (record 1)', 'a copy of the first 16 entries — the recovery spare'],
      ['the log file (record 2)', 'records all metadata updates — the journal, the bridge to chapter 7'],
      ['the volume file', 'the volume’s name, the NTFS version, the dirty bit that summons a consistency check'],
      ['the attribute-definition table', 'which attribute types the volume uses, and what may be done to each'],
      ['the root directory', 'the top of the namespace’s B+ tree'],
      ['the bitmap file', 'which clusters are allocated and which are free'],
      ['the boot file', 'the startup code, at a fixed address, holding the physical address of the MFT'],
      ['the bad-cluster file', 'the ledger of bad areas, used in error recovery'],
    ],
  },
  {
    kind: 'para',
    text: 'The recovery design, and the bridge. In NTFS, all file-system data-structure updates are performed inside transactions. Before a metadata structure is altered, the transaction writes a log record carrying redo and undo information; after the change, it writes a commit record. Periodically — usually every five seconds — a checkpoint record is written, and records before the checkpoint can be discarded, so the log does not grow without bounds. After a crash, the first time the volume is accessed, NTFS recovers by processing the log: redo the operations of committed transactions, undo the operations of transactions that never committed. The log itself is a metadata file of fixed maximum size with two sections — the logging area, a circular queue of records, like a ring of cards that wraps around, and the restart area, holding two copies of the recovery context so that even the instructions for recovery survive a crash that damages one of them.',
  },
  {
    kind: 'algorithm',
    title: 'NTFS metadata recovery — the log walk',
    lines: [
      { code: 'before altering a metadata structure: write the log record (redo + undo)', note: 'the write-ahead promise — the record precedes the change' },
      { code: 'alter the structure — the MFT row, the bitmap, the directory index', note: 'the files NTFS keeps about files' },
      { code: 'write the commit record', note: 'the transaction succeeded; its changes must survive' },
      { code: 'checkpoint — usually every five seconds', note: 'records before the checkpoint are discardable; the log stays bounded' },
      { code: 'after a crash, at first access: scan from the restart area', note: 'recovery happens the first time the volume is touched' },
      { code: 'redo committed transactions; undo uncommitted ones', note: 'the metadata returns to a consistent state' },
    ],
    note: 'Compare fsck’s approach — check every structure on the volume, slowly, deleting what does not parse — against replaying a bounded log in seconds. Chapter 7 priced this exact trade; NTFS is the other pole’s answer on the same card.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 7 returns, wearing different clothes',
    text: 'The durability ledger of lesson 7.4 — journal the metadata changes, replay after a crash, and never promise the user data — is NTFS’s log file almost clause for clause: write-ahead records, commit markers, checkpoints, redo-then-undo. Two ecosystems that disagree about nearly everything else agreed about durability. Sit with that a moment. Given the same problem, two very different design houses wrote nearly the same answer. That convergence is the strongest evidence in this chapter that the manager problems are real.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the journal does NOT promise',
    text: 'The guarantee is honest and narrow: after recovery, the file-system metadata is consistent — the structures NTFS keeps about files. User-file contents are not guaranteed; a document mid-write at the moment of the crash may be stale or partial, with its metadata perfectly intact. The promise was the ledger, not the page. The other disambiguation the exam likes: the change journal is a different mechanism — it notifies services such as the search indexer and the file-replication service of file changes; the log file is the one that survives crashes. Two journals, two jobs. Do not mix them up.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'master file table (MFT)',
        def: 'The array of records, one row per file, that describes every file on an NTFS volume — the inode census’s cousin; the first files in the table are the file system’s own metadata. In five-year-old words: the class register of the whole volume — one row for every file, even for the register itself.',
      },
      {
        term: 'resident attribute',
        def: 'An attribute small enough to live inside the MFT record — including, for a small file, the data itself: the small-file win, the whole file returned in one read of its row. In five-year-old words: small things fit right in their row — open the row and there is the whole file.',
      },
      {
        term: 'log file',
        def: 'The metadata file that records all metadata updates with redo and undo information, commit records, and checkpoints — the write-ahead journal that makes NTFS recoverable. In five-year-old words: the promise notebook — write the plan first, and after a crash, replay the plans.',
      },
      {
        term: 'change journal',
        def: 'The other journal — a record of file changes for user-mode services such as indexing and replication; it is not the crash-recovery mechanism. In five-year-old words: a doorbell list for helper programs, not the recovery notebook.',
      },
    ],
  },
  { kind: 'heading', text: 'Terminal services: the session architecture' },
  {
    kind: 'para',
    text: 'The last census is the multiuser one, and it begins with a confession: the PC was envisioned as a personal computer — an inherently single-user machine, like one toothbrush for one mouth — yet Windows 10 is a multiuser operating system, supporting simultaneous access through distributed services or through multiple instances of the GUI via Windows Terminal Services. The unit is the session: each user logged on with the GUI has a session created to represent the environment they will use and to contain all the processes needed to run their applications. Multiple sessions exist at once on one machine — several parties in one house, each behind its own door. On client editions, though, there is a single console — all the monitors, keyboards, and mice attached to the PC — and only one session can be connected to that console at a time.',
  },
  {
    kind: 'para',
    text: 'From the logon screen displayed on that console, users create new sessions or attach to an existing one — and this is fast user switching: users preempt each other at the console of a PC without having to log off and log on. Picture one swing shared politely: you hop off mid-game, and the game keeps playing for you while the next child sits. The machine multiplexes the keyboard, mouse, and monitor between the live sessions; the first user’s processes keep running, their session intact, while the second user works. Price it against the Unix pole, where multiuser is the cradle heritage: a Unix login is a session with a controlling terminal — the timesharing design chapter 2 sketched — and sharing a Unix box traditionally meant logging out, opening another virtual terminal, or carrying the session over the network. Windows made the same capability a GUI-first object: the session, with its own subsystem instance, its own input state, its own desktop.',
  },
  {
    kind: 'para',
    text: 'The remote-desktop line extends the session across the network. A user on one PC can create a new session or connect to an existing session on another computer — the remote desktop — through the Remote Desktop Protocol, RDP. It is like a video call to another computer: its screen appears, and you may play in it. Users employ it to reach a session on a work PC from a home PC; support employs its mirroring feature, where a remote helper shares the same session as the console user — watching the actions, or taking control to resolve a problem. And the corporate form: machines dedicated as terminal servers, each handling hundreds of remote-desktop sessions — thin-client computing, where the desktop lives in the data centre and the client is a viewport. The Unix cousin is ssh — the network returns a shell — and before it the serial line; both poles answer the same manager problem, many users on one machine, with a session abstraction and a protocol to carry it.',
  },
  {
    kind: 'para',
    text: 'Session 0 is the honesty footnote that makes the architecture precise. The first session is not a user’s at all: it runs the system-wide background processes — the security subsystem, the service control manager and its services. Each session gets its own instance of the subsystem machinery, and the Win32 environment subsystem process runs in every session precisely because mouse and keyboard input must be handled per user. The session manager — the init cousin, created by the kernel at boot — establishes the sessions. So when the examination asks what is per-session, the census answers: the GUI environment, the processes, the input state, one subsystem instance; and what is shared: session 0’s services, the kernel, the executive, the one machine. Your room, your things — but one shared roof.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Sessions, priced against ttys',
    text: 'The examination line on this census is usually a two-mark statement: fast user switching keeps multiple sessions alive while only one attaches to the console, and a remote desktop is a session on another machine carried by RDP. Say those two lines and the marks are yours. For a longer answer, volunteer the Unix contrast: every Unix login is a session too — the controlling terminal, the process group — and ssh carries it over the network; Windows simply made the GUI the first-class citizen of the session rather than a program running inside it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'session',
        def: 'The per-user GUI environment on a Windows machine — the environment plus all the processes needed to run the user’s applications; multiple sessions live at once, and one console attaches to one at a time. In five-year-old words: your own room at school — your desk, your projects — inside a building everyone shares.',
      },
      {
        term: 'fast user switching',
        def: 'The console’s multiplexing of keyboard, mouse, and monitor between live sessions — users preempt each other at the console without logging off. In five-year-old words: taking turns on one swing without ending anyone’s game.',
      },
      {
        term: 'Remote Desktop Protocol (RDP)',
        def: 'The protocol that carries a session to another machine — the remote-desktop line of terminal services. In five-year-old words: the video call that shows you another computer’s room and lets you play in it.',
      },
      {
        term: 'terminal server',
        def: 'A machine dedicated to hosting many remote-desktop sessions — hundreds per server, the thin-client corporate form. In five-year-old words: one big computer that lends its room to many visitors at once.',
      },
    ],
  },
  { kind: 'heading', text: 'The two-pole ledger, closed' },
  {
    kind: 'para',
    text: 'Now draw the ledger this lesson has been keeping all along. The Unix pole, as lessons 8.1 through 8.3 walked it: everything is a file — devices, processes, the pipe. One tree rooted at /, grafted by mount, resolved from the root down. Configuration is text, scattered through /etc and the dotfiles. The tools are small and piped, the vertical bar wiring one command’s stdout into the next command’s stdin. And the composition is one monolithic kernel with its personality in userland. The Windows pole, as this lesson walked it: the object namespace — kernel entities as typed objects reached by handles, the namespace in memory, drive letters as symbolic links into it. The registry — one centralised, typed, transactional tree. The graphical subsystem — the window manager and GDI in the kernel, the Win32 API surface above. And the hybrid composition — layered like a microkernel, delivered as one kernel-mode image.',
  },
  {
    kind: 'figure',
    caption: 'The two-pole ledger drawn: four rows — naming (everything is a file against the object namespace), configuration (text in /etc against the registry), the user seat (terminal and pipe against the graphical subsystem), composition (monolithic kernel against the hybrid). The bottom band states the lesson’s thesis: neither column is a rebuttal — two disciplined answers to the same manager problems.',
    svg: os84TwoPoleLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Price the rows, one by one. Naming: Unix’s one verb set — open, read, write, close — against Windows’s typed objects and handles; the Unix namespace is the file system itself, the Windows namespace is the object manager’s in-memory tree, and the two meet exactly at the parse procedure, where a device object hands a path to the file system that owns it — Unix’s mount point, the same graft in a different dress. Configuration: scattered text against the centralised registry, each paying the other’s price — transparency against typing. The user seat: Unix’s terminal and pipe against Windows’s session and GUI, with the striking asymmetry that Unix keeps graphics in userland while Windows carried its GUI into the kernel for speed. Composition: the monolith against the hybrid, each honest about the fault domain it chose. Two disciplined answers to the same manager problems — that sentence is the lesson, and the ledger is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The two-pole ledger drawn: open a file, both ways',
    steps: [
      'Take the Unix walk first, from lesson 8.1: open /var/log/syslog, and the path resolves from the single root down — root, var, its log child, the file. Each component is a directory lookup, and the mount grafts stay invisible because the tree is one.',
      'So, the Windows walk: an application asks to open C:\\foo\\bar.doc — and the first step is a link, not a directory: \\Global??\\C: is a symbolic link to the device object \\Device\\HarddiskVolume2.',
      'Now the object manager resolves that link, finds the volume’s device object, and looks up the object type’s parse procedure — the graft point where the file system takes over the rest of the name.',
      'So, the file system parses \\foo\\bar.doc on that volume — its directory B+ tree, its MFT records — allocates a file object, and returns it. The object manager allocates an entry in the process’s handle table, and the application receives the handle.',
      'Check the census of differences on one walk: link-then-parse against mount-then-descend; handles against file descriptors; typed objects against byte-stream files; the namespace in memory against the namespace on disk.',
      'Hence the ledger’s naming row, proven: the same operation — open a file by name — prices the two poles more sharply than any feature list could.',
    ],
    answer: 'Unix: the path resolves from the single root down through directories, ending in a file descriptor. Windows: the drive letter resolves as a symbolic link to a device object, the parse procedure hands the remaining path to the file system, and the open returns a handle — mount-and-descend against link-and-parse.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger, not the trophy',
    text: 'The examination lines sometimes frame the two poles as a contest — which design is “better”. Resist the frame. Every row of the ledger is a priced choice. Centralisation buys typing, notifications, and transactions at the cost of opacity. Scattering buys transparency at the cost of parsing. The kernel GUI buys speed at the cost of a bigger fault domain. The disciplined answer names both prices — and that answer is the one the examiner cannot mark wrong.',
  },
]

// ==================== seat 84 — part-os84-c.ts ====================

// ==================== seat 8.4, part c — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builder: THE JOURNAL BRIDGE (used as this part’s body figure and in three exercise solutions).

function os84JournalBridgeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cells = (xs: number, labels: string[]) =>
    labels
      .map((t, i) => {
        const x = xs + i * 70
        return `<rect x="${x}" y="118" width="64" height="34" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.1"/>
  <text x="${x + 32}" y="139" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>${t}</text>`
      })
      .join('\n  ')
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The journal bridge: chapter 7’s durability ledger and NTFS’s log file, side by side. Left panel, the ext4 journal — the Unix cousin: cells for tx begin, redo plus undo, commit, checkpoint; the write-ahead promise, the record hits the journal before the change; crash, replay the journal, then mount; the checkpoint trims what replay needs. Right panel, NTFS’s log file — the third metadata file, record 2 of the MFT: cells for log record, alter MFT, commit, checkpoint; before a metadata structure changes, the record with redo and undo is written first; checkpoint usually every five seconds; bounded by a circular logging area and two restart copies. A double arrow between the panels marks the SAME write-ahead pattern. The recovery band: after a crash, at first access to the volume, the log is replayed — redo the committed transactions, undo the uncommitted, the metadata returns to a consistent state. The honesty band: the file-system structures are the guarantee, the user-file contents are not — chapter 7 never promised your document, only its ledger of it, and NTFS signs the same clause." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84jA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE JOURNAL BRIDGE — ch.7’s LEDGER AND NTFS’s LOG</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#334155" ${F}>the durability design of lesson 7.4 returns in Windows clothes</text>

  <rect x="24" y="58" width="330" height="248" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="189" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>ch.7’s durability ledger</text>
  <text x="189" y="94" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the ext4 journal — the Unix cousin</text>
  <rect x="44" y="106" width="290" height="58" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  ${cells(56, ['tx begin', 'redo + undo', 'commit', 'checkpoint'])}
  <text x="189" y="186" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the write-ahead promise: the record</text>
  <text x="189" y="202" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>hits the journal BEFORE the change</text>
  <text x="189" y="220" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>crash → replay the journal, then mount</text>
  <text x="189" y="240" text-anchor="middle" font-size="10" fill="#334155" ${F}>the checkpoint trims what replay needs</text>

  <rect x="406" y="58" width="330" height="248" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="571" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${F}>NTFS’s log file</text>
  <text x="571" y="94" text-anchor="middle" font-size="11" fill="#64748b" ${F}>the third metadata file — record 2 of the MFT</text>
  <rect x="426" y="106" width="290" height="58" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  ${cells(438, ['log record', 'alter MFT', 'commit', 'checkpoint'])}
  <text x="571" y="186" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>before a metadata structure changes,</text>
  <text x="571" y="202" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>the record (redo + undo) is written first</text>
  <text x="571" y="220" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>checkpoint usually every five seconds</text>
  <text x="571" y="240" text-anchor="middle" font-size="10" fill="#334155" ${F}>bounded: a circular logging area, two restart copies</text>

  <line x1="356" y1="182" x2="404" y2="182" stroke="#d97706" stroke-width="2" marker-start="url(#os84jA)" marker-end="url(#os84jA)"/>
  <text x="380" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo} ${F}>the SAME</text>
  <text x="380" y="206" text-anchor="middle" font-size="10" fill="#d97706" ${halo} ${F}>pattern</text>

  <rect x="24" y="322" width="712" height="50" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="342" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${F}>AFTER A CRASH — at first access to the volume, the log is replayed:</text>
  <text x="380" y="360" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>redo the committed transactions, undo the uncommitted — the metadata returns to a consistent state</text>

  <rect x="24" y="384" width="712" height="44" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="402" text-anchor="middle" font-size="11" fill="#334155" ${F}>THE HONESTY, KEPT BY BOTH — the file-system structures are the guarantee; the user-file contents are not</text>
  <text x="380" y="418" text-anchor="middle" font-size="11" fill="#1e293b" ${F}>ch.7 never promised your document, only its ledger of it — and NTFS signs the same clause</text>
</svg>`
}

export const blocks84c: Block[] = [
  {
    kind: 'para',
    text: 'One bridge deserves its own figure before the ledger closes, because it is the chapter’s thesis in miniature. Lesson 7.4 built the durability ledger — journal the metadata, replay after a crash — and priced ext4’s journal as the Unix answer. NTFS’s log file is the other pole’s answer to the same problem, and the figure below sets the two walks side by side: the same records, in the same order, making the same promise, and keeping the same honest limit. Two notebooks, one rule.',
  },
  {
    kind: 'figure',
    caption: 'The journal bridge. Left: chapter 7’s durability ledger — the ext4 journal’s cells (tx begin, redo + undo, commit, checkpoint) and the write-ahead promise. Right: NTFS’s log file — the third metadata file — with its cells (log record, alter MFT, commit, checkpoint) and the five-second checkpoint. The double arrow marks the shared write-ahead pattern; the red band gives the recovery rule — redo the committed, undo the uncommitted — and the teal band the honest limit of the guarantee.',
    svg: os84JournalBridgeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as the examiner will. The write-ahead promise — the record precedes the change — is the clause both poles kept. The checkpoint — usually every five seconds on the NTFS side — is the clause that keeps both journals bounded. And the honesty clause — the metadata is consistent after recovery, the user data is not guaranteed — is the line the examination turns into a true/false item almost every year it visits the topic. Chapter 7 gave you the pattern; this lesson has now given you the pattern twice, in two vendors’ clothes — which is the strongest kind of owning an idea: you can no longer be surprised by a third file system that journals, because you know exactly which clauses any journaling design must contain.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the five registry roots — name them cold, and place a setting under the right one',
      'the MFT facts — one row per file; resident attributes; the small-file win; the 48-bit record number plus 16-bit sequence number reference',
      'the journal clauses — write-ahead log record, commit, checkpoint, redo the committed and undo the uncommitted at first access; metadata consistent, user data not guaranteed',
      'the layers census — HAL, kernel, executive (object, process, VM, I/O, security reference monitor), environment subsystems; the hybrid honesty',
      'the session census — one console, one attached session; fast user switching keeps the others alive; RDP carries a session to another machine',
      'the two-pole contrasts — the single tree against the object namespace; /etc text against the registry; graphics in userland against graphics in the kernel',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'The registry roots and the NTFS/MFT facts are this seat’s repeat marks — the questions that return with small costume changes. The five roots appear as “which hive holds a per-user setting”; the MFT appears as “where does a small file’s data live”; the journal appears as “what is guaranteed after recovery”. Every one of those is a one-line answer once this lesson’s census is yours, and every one has walked through this lesson in exactly the form the examination uses. No costume can surprise you now.',
  },
  {
    kind: 'para',
    text: 'Both poles walked, the practice ground is complete. Chapter 8 opened with a promise — the theory of chapters 1 through 7 returned as craft you can run — and it kept the promise twice. First on the Unix side, where the tree, the device files, the signals, and the pipe all turned out to be machinery you already owned. And now on the Windows side, where the same manager problems were priced in a different dress — objects for files, the registry for /etc, the MFT for the inode table, the log for the journal, sessions for ttys. The book’s arc continues into protection and security next: chapter 9 asks who may open what, and the ground is already laid — you have met the security reference monitor’s access check at every handle, the security token, the ACL on an NTFS file, and the registry key as a securable object.',
  },
  {
    kind: 'para',
    text: 'Close the census the way this book closes every census. Windows is a hybrid in layers — HAL, kernel, executive, subsystems — microkernel-inspired, monolithically delivered. Its configuration is one tree with five roots: typed values in hives, transactional and notifiable, against scattered text. Its file system is journalled: one row per file in the master file table, the small-file win, and the durability ledger of chapter 7 built in as the log. Its users are sessions — switched at the console, carried over RDP. And the two-pole ledger is the lesson’s real deliverable: not a winner, but the priced comparison — two disciplined answers to the same manager problems, and a reader who can defend either pole’s design choices on demand. That reader is you.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement about the Windows layering is the honest one?',
        options: [
          'Windows is a pure microkernel: the file system, the I/O manager, and the graphics stack all run as user-mode servers, so a driver crash can never take the system down.',
          'The HAL is the graphical subsystem — the window manager and GDI — which is why the display survives driver failures.',
          'The environment subsystems sit below the executive in kernel mode, translating Win32 calls into hardware instructions directly.',
          'The executive sits below the kernel: the object, process, VM, I/O, and security managers run in user mode underneath the kernel layer.',
          'The layers are the HAL, the kernel, the executive, and user-mode environment subsystems — microkernel-inspired layering, monolithic delivery: the executive loads in kernel mode, and since NT 4.0 so does the GUI.',
        ],
        answer: 4,
        explain:
          'Option 4 is the census as pinned — four layers, hybrid composition, with the honest note that the executive (and since NT 4.0 the window manager and GDI) loads in kernel mode as one image. Option 0 is the classic false friend. The layering is microkernel-inspired, but the delivery is monolithic — drivers, file systems, and the graphics stack do run in kernel mode, so a driver crash very much can take the system down. Option 1 misnames the HAL: the hardware abstraction layer hides chipset differences — interrupt delivery, DMA, device memory mapping — and has nothing to do with graphics. Option 2 inverts the design: the environment subsystems are user-mode personalities above the executive, not kernel-mode code below it. Option 3 inverts the stack: the executive sits above the kernel, and its managers run in kernel mode, not user mode.',
      },
      {
        q: 'An installer must record a machine-wide driver setting — one that must apply to every user of the PC and to the boot itself. Under which registry root does it belong?',
        options: [
          'HKEY_CURRENT_USER — every setting an installer writes goes under the logged-on user’s root.',
          'HKEY_LOCAL_MACHINE — the machine-wide root: settings that apply to every user and to the boot live there.',
          'HKEY_CLASSES_ROOT — driver settings are class registrations, and classes are what that root holds.',
          'HKEY_CURRENT_CONFIG — the current hardware profile is where every driver setting belongs.',
          'HKEY_USERS — machine-wide settings are stored once for all users under the profiles root.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census line: HKEY_LOCAL_MACHINE holds machine-wide settings, and a driver’s start configuration is the canonical example. Option 0 is the classic trap — HKEY_CURRENT_USER is the logged-on user’s preferences (a wallpaper, a theme), and a setting written there vanishes for every other user. Option 2 confuses the roots: HKEY_CLASSES_ROOT holds file associations and COM class registrations — which program owns which file type — not driver settings. Option 3 over-reads the name: HKEY_CURRENT_CONFIG holds the current hardware profile, the dress the machine is wearing today, not the driver store. Option 4 misses the census: HKEY_USERS holds the loaded per-user profile hives — the current user’s branch is a window into it — so it is still per-user state, not machine-wide state. Machine-wide means every user, and the boot too.',
      },
      {
        q: 'A 610-byte note.txt is saved on an NTFS volume. What does its master file table record hold?',
        options: [
          'Only a pointer — the MFT never stores data; it stores file names and nothing else.',
          'Nothing — NTFS cannot store a file smaller than one cluster, so the file is padded to a full cluster first.',
          'The 610 bytes themselves: the data attribute is resident, and when the data fits, the record holds it directly — the small-file win.',
          'A B+ tree of extents, because every file’s data is indexed as a tree of name entries.',
          'A log record only — the bytes wait in the log file until the next checkpoint moves them into a cluster.',
        ],
        answer: 2,
        explain:
          'Option 2 is the small-file win exactly as pinned: small attributes are resident inside the MFT record, and for a small file that includes the data attribute itself — one row, one read, no extents to follow. Option 0 denies residency: names, timestamps, and security descriptors are small attributes too, and they live in the record. Option 1 invents a minimum: NTFS happily stores files far smaller than a cluster — that is precisely the case the resident design serves. A cluster is the allocation unit for nonresident data, not a floor on file size. Option 3 confuses the machinery: the B+ tree is the directory’s index of names and file references, not a storage map for a file’s own bytes. Option 4 misplaces the log: the log file journals metadata updates for crash recovery; it never queues file data for checkpoints.',
      },
      {
        q: 'The power fails mid-transaction on an NTFS volume. After the crash, at first access, what does the log’s replay guarantee?',
        options: [
          'The file-system metadata returns to a consistent state — committed transactions redone, uncommitted ones undone; user-file contents are not guaranteed.',
          'Every user file’s last completed write is recovered intact, because the journal covers user data as well as metadata.',
          'The whole volume is rolled back to the most recent shadow copy, which is why snapshots are taken at every checkpoint.',
          'The registry hives are rebuilt from the log, restoring the configuration store alongside the file system.',
          'Nothing — the volume must be scanned structure by structure, fsck-style, before it can be mounted at all.',
        ],
        answer: 0,
        explain:
          'Option 0 is the honest clause as pinned: redo the committed, undo the uncommitted, and the metadata — the structures NTFS keeps about files — is consistent; the user data was never the promise. Option 1 over-guarantees: journaling the metadata is what makes recovery fast, and the census line is metadata only. Extending transactions to user data was left as a later possibility, not the design. Option 2 confuses mechanisms: shadow copies are copy-on-write snapshots for backup and previous versions, not the crash-recovery path, and they are not taken at checkpoints. Option 3 crosses subsystems: the registry keeps its own transactional protections and restore points; the NTFS log says nothing about hives. Option 4 describes the fsck world — the slow whole-volume scan that redundant-metadata file systems used — which is precisely the design NTFS’s log replaced.',
      },
      {
        q: 'Two users share one home PC running a client edition of Windows. The second user arrives and takes the console while the first user’s programs keep running. What has the system done?',
        options: [
          'Logged the first user off entirely — their processes are terminated, because only one session may exist at a time.',
          'Split the console — both desktops are displayed side by side, each attached to the console simultaneously.',
          'Migrated the first user’s session to a remote desktop on the network, freeing the console for the new user.',
          'Fast user switching — both sessions stay alive, and the console (the monitors, keyboard, mouse) is multiplexed between them; only one session is attached at a time.',
          'Hibernated the first user’s session to secondary storage, restoring it from the log file when they return.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census as pinned: fast user switching keeps every logged-on user’s session alive and multiplexes the keyboard, mouse, and monitor between them, with only one session attached to the console at a time — no logoff required. Option 0 contradicts the design’s whole point: sessions persist precisely so the returning user resumes where they left off. Option 1 violates the one-console rule: a client edition has a single console and only one session may be connected to it; side-by-side desktops are not what the mechanism does. Option 2 describes the remote-desktop line — creating or attaching to a session on another machine over RDP. That is a different feature from console switching. Option 4 mixes recovery machinery into session state: hibernation saves memory for power, and the log file is NTFS’s journal — neither is the session store. One swing, many games still alive.',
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
            q: 'Walk the design census cold: name the Windows layers from the hardware up, with each layer’s honest one-liner, and state the hybrid honesty in one sentence.',
            solution: [
              'Take the bottom: the hardware abstraction layer — it hides chipset differences (interrupt delivery, DMA, device memory mapping) behind one virtual hardware interface.',
              'So, the kernel: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the user/kernel switch.',
              'Now the executive: the shared kernel-mode services — object manager, process manager, VM manager, I/O manager, security reference monitor, among more than two dozen in total.',
              'Take the top: the environment subsystems — user-mode personalities; Win32 is the survivor, OS/2 and POSIX were the charter, Pico Providers carry the idea today.',
              'Check the composition: microkernel-inspired layering (a user-mode personality, client-server message passing) with monolithic delivery (executive, kernel, drivers — and since NT 4.0 the GUI — in kernel mode, one image).',
              'Hence the one-sentence honesty: Windows is a hybrid — layered like a microkernel, shipped as a monolith.',
            ],
            answer:
              'HAL, kernel, executive, environment subsystems — with the hybrid composition: microkernel-inspired layering, monolithic delivery.',
          },
          {
            q: 'Walk the registry census cold: name the five roots with their honest one-liners, place (a) a machine-wide driver setting and (b) the logged-on user’s wallpaper, and give the Unix answers for the same two facts.',
            solution: [
              'Take the machine-wide root: HKEY_LOCAL_MACHINE — settings that apply to every user and to the boot itself; the driver setting lives there.',
              'So, the per-user root: HKEY_CURRENT_USER — the logged-on user’s preferences; the wallpaper lives there.',
              'Now the remaining three: HKEY_CLASSES_ROOT (file associations and COM registrations), HKEY_USERS (the loaded profiles, with HKEY_CURRENT_USER as its window), HKEY_CURRENT_CONFIG (the current hardware profile).',
              'Check the shape underneath: keys are the directories, and values are the typed leaves — UNICODE string, 32-bit integer, binary — in hive files the configuration manager owns.',
              'Hence the Unix prices for the same facts: the driver is a line in a text file under /etc, the wallpaper a dotfile in the home directory — scattered, readable, no schema, no notification.',
            ],
            answer:
              'HKEY_LOCAL_MACHINE: machine-wide; HKEY_CURRENT_USER: the logged-on user’s preferences; HKEY_CLASSES_ROOT: file associations; HKEY_USERS: the loaded profiles; HKEY_CURRENT_CONFIG: the current hardware profile — against /etc text files and home-directory dotfiles.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the MFT row: what lives in record n for (a) a 610-byte note.txt and (b) a multi-gigabyte recording? Name the small-file win, and say what happens when a file outgrows a single record.',
            solution: [
              'Take note.txt: every file is described by one or more MFT records, one row per file — and its 610-byte data attribute is small enough to be resident, living inside the record itself.',
              'So, the win, named: the small-file win — when the data fits, the record holds it directly; reading the row returns the file, with no extents and no second seek.',
              'Now the recording: its data attribute cannot fit, so it is nonresident — the bytes live in extents on the volume, and the record holds the pointers (the LCN runs).',
              'Check the growth case: a file with many attributes, or one fragmented enough to need many pointers, outgrows one record; it is described by a base file record pointing to overflow records that hold the rest.',
              'Hence the cousin, named: the MFT is the inode census’s cousin — one row per file, with residency exactly where an inode table would point outward; and the file reference (a 48-bit record number plus a 16-bit sequence number) is the row’s durable address.',
            ],
            answer:
              '(a) the 610 bytes reside in the record — a resident data attribute; (b) the record holds pointers to nonresident extents; outgrowing one record means a base file record plus overflow records.',
          },
          {
            q: 'The crash walk: an NTFS metadata transaction has written its log record but not its commit record when the power fails. Trace the recovery, and state exactly what is and is not guaranteed.',
            solution: [
              'Take the state at the crash: the log record (redo + undo information) is on disk, the metadata structure may be half-altered, and no commit record was written.',
              'So, at first access after the restart, NTFS scans from the restart area of the log file — which keeps two copies of the recovery context — and replays.',
              'Now the uncommitted transaction: its operations are undone — the metadata returns to the pre-transaction state, as if the change never began.',
              'Check a committed neighbour: a transaction whose commit record did reach the log is redone — its changes are driven home into the structures.',
              'So, the checkpoint clause: records before the last checkpoint (written usually every five seconds) are discardable, and the log stays bounded.',
              'Hence the guarantee, exactly: the metadata is consistent after recovery; the user-file contents are not guaranteed — the promise is the ledger of files, not the files.',
            ],
            answer:
              'Uncommitted: undone, as if it never began; committed: redone; the metadata ends consistent, with the log bounded by the checkpoint; user data was never the promise.',
            figures: [
              {
                caption:
                  'The journal bridge for this walk: NTFS’s log cells — record (redo + undo), alter MFT, commit, checkpoint — with the recovery band’s rule (redo the committed, undo the uncommitted) and the honesty band marking the limit of the guarantee.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Draw the two-pole ledger from memory: the four rows — naming, configuration, the user seat, composition — with each pole’s answer and one honest price per row.',
            solution: [
              'Take naming: Unix — everything is a file, one tree rooted at /, grafted by mount; Windows — the object namespace, typed objects reached by handles, drive letters as symbolic links. Price: one verb set against one type system.',
              'So, configuration: Unix — text files scattered through /etc and the dotfiles, greppable and diffable, no schema; Windows — the registry, one tree, five roots, typed values, transactions, notifications. Price: transparency against centralisation.',
              'Now the user seat: Unix — the terminal and the pipe, small tools wired by |, graphics in userland; Windows — the session and the graphical subsystem, the window manager and GDI in the kernel since NT 4.0. Price: the shell’s composability against the GUI’s integration.',
              'Take composition: Unix — the monolithic kernel, personality (glibc, the shell) in userland; Windows — the hybrid, microkernel-inspired layering delivered as one kernel-mode image. Price: simplicity against fault-domain honesty.',
              'Check the spine: every row is the same manager problem priced twice — two disciplined answers, neither a rebuttal.',
              'Hence the deliverable: not a winner, but the priced comparison you can defend from either side.',
            ],
            answer:
              'Naming: the single tree against the object namespace; configuration: /etc text against the registry; user seat: terminal and pipe against session and kernel GUI; composition: monolith against hybrid — each row priced both ways.',
            figures: [
              {
                caption:
                  'The durability row’s evidence on the journal-bridge figure: both poles kept the same write-ahead clauses — record before change, commit, checkpoint — the converged answer that the ledger prices as a tie.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
          {
            q: 'Trace the sessions: user A is logged on at the console; user B takes the console by fast user switching; user C then connects from another PC by remote desktop. At the end, how many sessions exist, who holds the console, and what carries C’s session?',
            solution: [
              'Take the start: user A logs on with the GUI and receives a session — the environment plus all the processes needed to run their applications — attached to the single console.',
              'So, user B’s arrival at the console: fast user switching — B’s session is created or attached, and the console (the monitors, keyboard, mouse) is multiplexed to it; A’s session stays alive with its processes intact, detached but not logged off.',
              'Now, user C: the remote-desktop line — C creates or attaches to a session on this machine from another PC, carried by the Remote Desktop Protocol.',
              'Check the console rule: a client edition has one console and only one session attached at a time — B holds it; A and C are attached to no console.',
              'Check the shared ground: session 0 runs the system-wide background processes, and each session carries its own subsystem instance because input is per-user.',
              'Hence the census: three user sessions — A alive and detached, B on the console, C over RDP — plus session 0: one machine, many users, solved by the session abstraction.',
            ],
            answer:
              'Three user sessions — A alive but detached, B attached to the console, C carried by RDP — plus session 0 for the system; only B holds the console.',
          },
          {
            q: 'The durability cousin, clause by clause: set lesson 7.4’s journal ledger beside NTFS’s log file, name each shared clause, and give the one-line honesty both designs keep.',
            solution: [
              'Take clause one, the write-ahead promise: the log record (redo + undo) is written before the metadata structure changes — the ext4 journal and the NTFS log file both keep it.',
              'So, clause two, the commit: a transaction’s success is marked — the commit record — so recovery can tell finished work from abandoned work.',
              'Now, clause three, the checkpoint: a marker that makes older records discardable, bounding the journal — NTFS writes one usually every five seconds.',
              'Take clause four, the replay: after a crash, redo the committed, undo the uncommitted — the metadata returns to a consistent state at first access.',
              'Check the honesty both keep: the guarantee covers the metadata — the structures about files — never the user-file contents.',
              'Hence the cousin, named: write-ahead logging, arrived at independently by both poles — the same answer to the same durability problem, which is chapter 7’s thesis proven twice.',
            ],
            answer:
              'Shared clauses: the write-ahead record, the commit marker, the checkpoint bound, and the redo-then-undo replay; shared honesty: metadata consistent, user data not guaranteed.',
            figures: [
              {
                caption:
                  'The bridge as the figure draws it: ch.7’s ext4 journal walk and NTFS’s log walk side by side — the same write-ahead cells, the same recovery rule, the same honest limit — the durability ledger in two vendors’ clothes.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 8R — part-os8R-a.ts ====================

// =====================================================================
// Seat 8.R — 'Unit 8 Completion Review' — part A
// (builders for the two body figures — THE UNIT MAP and THE THREE
// BLOODLINES — plus the FIRST third of the lesson: the opening, the
// unit census of the four engine-verified flagships, the concept map
// with every bridge named, and the three bloodlines.
// Pinned ground: pins-os8.txt sections A-D, quoted exactly; quiz key
// V-OS8R [0, 1, 2, 3, 4] lives in part C.)
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE UNIT MAP. The practice-pole unit as one chain:
// ch.1's boot tour at the left doorpost, the shell lever, the single
// tree, the device files, the signals, the pipeline, the Windows pole,
// ch.9 at the right doorpost — seven numbered bridges, named below.
// ---------------------------------------------------------------------
function os8RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const boxes = [
    {
      x: 20, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 1 · THE BOOT TOUR',
      lines: ['the tour ended at the', 'login prompt — a cursor', 'blinking at a shell;', 'the question it left:', 'what is the person at', 'the keyboard holding?'],
    },
    {
      x: 260, fill: '#e2e8f0', stroke: '#2563eb', title: '8.1 · THE SHELL LEVER',
      lines: ['the REPL: read, expand,', 'resolve through PATH,', 'fork, exec in the child,', 'wait for the status —', 'ch.2’s fork and exec', 'back wearing work clothes'],
    },
    {
      x: 500, fill: '#e2e8f0', stroke: '#2563eb', title: 'THE SINGLE TREE',
      lines: ['one root, no drive', 'letters; mount grafts', 'volumes in at mount', 'points; the census:', '/bin /etc /home /var', '/usr /tmp /proc /dev'],
    },
    {
      x: 740, fill: '#e2e8f0', stroke: '#2563eb', title: '8.2 · THE DEVICE FILES',
      lines: ['the census promise kept:', '/dev the devices; block', 'disks vs character streams;', 'major 8 the sd family,', 'the minor the instance;', 'dd, mount/fstab, udev'],
    },
    {
      x: 980, fill: '#e2e8f0', stroke: '#2563eb', title: '8.3 · THE SIGNALS',
      lines: ['2 SIGINT the catchable', 'Ctrl-C; 9 SIGKILL the', 'uncatchable; 15 SIGTERM', 'the polite default; 18/19', 'resume/stop; Ctrl-Z the', 'SIGTSTP cousin'],
    },
    {
      x: 1220, fill: '#e2e8f0', stroke: '#2563eb', title: 'THE PIPELINE',
      lines: ['the shell creates the', 'pipe, forks the children,', 'wires stdout to stdin;', '4,096 bytes cross in', '1 write; 7 matches;', 'the LAST status reported'],
    },
    {
      x: 1460, fill: '#e2e8f0', stroke: '#2563eb', title: '8.4 · THE WINDOWS POLE',
      lines: ['the five registry roots', 'against /etc’s text files;', 'the MFT — the inode’s', 'cousin, the small-file', 'win; the two-pole ledger:', 'two disciplined answers'],
    },
    {
      x: 1700, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 9 · AT THE DOOR',
      lines: ['Protection, Security and', 'Virtual Machines — the', 'trust boundary formalised;', 'the permission arithmetic', 'returns as the protection', 'matrix at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 100
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${152 + i * 22}" font-size="11" fill="#1e293b">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="200" height="214" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" ${halo}>${b.title}</text>${lines}`
  }
  let bridges = ''
  for (let i = 0; i < 7; i++) {
    const x1 = boxes[i].x + 202
    const x2 = boxes[i + 1].x - 6
    const mid = boxes[i].x + 220
    bridges += `
<line x1="${x1}" y1="203" x2="${x2 - 8}" y2="203" stroke="#d97706" stroke-width="1.8"/>
${head(x2, 203, 1, 0, '#d97706')}
<circle cx="${mid}" cy="172" r="11" fill="#d97706"/>
<text x="${mid}" y="176.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${i + 1}</text>`
  }
  return `<svg viewBox="0 0 1920 404" role="img" aria-label="The Linux Practice Pole unit as one chain: chapter 1’s boot tour ends at the prompt and hands off to the shell lever; the PATH carries the lever to the single tree with the FHS census of eight directories; the /dev promise carries the tree to the device files; the terminal carries the devices to the signals, where Ctrl-C becomes signal 2; the fork carries the signals to the pipeline, where 4,096 bytes cross in 1 write and the LAST command’s status is reported; the ledger carries the pipeline to the Windows pole with its five registry roots and the MFT; and the boundary stands at chapter 9’s door — Protection, Security and Virtual Machines." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="140" cy="80" r="2"/><circle cx="470" cy="74" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1300" cy="72" r="2"/><circle cx="1650" cy="84" r="2"/><circle cx="1856" cy="76" r="2"/>
    <circle cx="90" cy="330" r="2"/><circle cx="620" cy="336" r="2"/><circle cx="1080" cy="326" r="2"/><circle cx="1500" cy="334" r="2"/><circle cx="360" cy="330" r="2"/><circle cx="1810" cy="328" r="2"/>
  </g>
  <text x="960" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>THE PRACTICE POLE AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="960" y="64" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the bridges carry the fact the next station could not have worked without</text>${body}${bridges}
  <text x="960" y="336" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>① the prompt — the tour’s last screen becomes the lever’s first read · ② the PATH — bare names resolved on the tree, the first match wins</text>
  <text x="960" y="358" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>③ the promise — /dev’s one-liner cashed: the file verbs meet drivers · ④ the terminal — the keystrokes become signals: 2, and the SIGTSTP cousin</text>
  <text x="960" y="380" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>⑤ the fork — the machinery that runs one command wires two · ⑥ the ledger — piped tools priced against the registry pole · ⑦ the boundary — ch.9’s door</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE THREE BLOODLINES. Three swim lanes (the
// everything-is-a-file line, the resolution line, the discipline line)
// walked the full width of the four seats, each lane read left to
// right — one design commitment, inherited and re-priced at every seat.
// ---------------------------------------------------------------------
function os8RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const lanes = [
    {
      y: 68, fill: '#e2e8f0', name: ['THE', 'EVERYTHING-', 'IS-A-FILE LINE'],
      cells: [
        ['the /proc one-liner: a', 'live kernel view shown', 'as files — read, not stored'],
        ['/dev: the file verbs', '— open, read, write, close —', 'routed to drivers'],
        ['the unix domain socket:', 'a rendezvous wearing', 'a path in the tree'],
        ['the other pole’s bet:', 'the object namespace —', 'objects, not files'],
      ],
    },
    {
      y: 206, fill: '#e2e8f0', name: ['THE', 'RESOLUTION', 'LINE'],
      cells: [
        ['the PATH walk: a bare', 'name walked to /usr/bin', '— the first match wins'],
        ['the mount point: a volume', 'grafted into the one tree', '— never a second'],
        ['the FIFO: a pipe that', 'grew a filename — openable', 'by any process'],
        ['the registry path: five', 'roots, keys and values —', 'resolution, centralised'],
      ],
    },
    {
      y: 344, fill: '#e2e8f0', name: ['THE', 'DISCIPLINE', 'LINE'],
      cells: [
        ['the permission arithmetic:', 'r = 4, w = 2, x = 1 —', 'user, group, other'],
        ['the mode on the device:', 'brw-rw---- — root and', 'the disk group only'],
        ['the dispositions: default,', 'catch, block, ignore —', '9 and 19 excepted'],
        ['the journal: NTFS writes', 'its metadata first — the', 'recoverable write'],
      ],
    },
  ]
  const colX = [166, 392, 618, 844]
  const colW = 200
  const colHeads = ['8.1 · THE TREE', '8.2 · THE DEVICES', '8.3 · THE SIGNALS', '8.4 · THE POLE']
  let headers = ''
  for (let i = 0; i < 4; i++) {
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Linux Practice Pole unit traced across the four seats. The everything-is-a-file line runs from /proc’s live kernel view through /dev’s driver-routed leaves and the unix domain socket’s path-addressed rendezvous to the object namespace’s opposite bet. The resolution line runs from the PATH walk through the mount point and the FIFO’s filename to the registry path. The discipline line runs from the permission arithmetic through the device mode brw-rw dash dash and the disposition census to NTFS’s journal. Each lane is read left to right." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE THREE BLOODLINES — the file line · the resolution line · the discipline line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#94a3b8" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#059669" ${halo}>read each lane left to right — one design commitment, inherited and re-priced at every seat</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson84: Lesson = {
  id: 'os-windows-pole',
  number: '8.4',
  title: 'The Windows Pole: Registry, NTFS, Terminal Services',
  concepts: ['the design census: HAL, kernel, executive, subsystems — the hybrid honesty', 'the registry: five HKEY roots, keys and values, against /etc scattered text', 'NTFS: the MFT, the small-file win, the journaling bridge to ch.7', 'terminal services: sessions, fast user switching, the remote-desktop line', 'the two-pole ledger: file-tree-text-pipes against object-registry-graph'],
  objectives: ['say from memory the Windows layers and the five executive managers', 'walk the registry tree and give /etc its honest contrast', 'explain the MFT one-row-per-file and the small-file win', 'connect NTFS journaling back to the ch.7 durability ledger', 'price the two poles as disciplined answers to the same problems'],
  prerequisites: ['os-durability-journaling-recovery', 'os-unit-7-completion-review'],
  sources: ['cs-os-osc10e-ch21', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks84a, ...blocks84b, ...blocks84c],
}

