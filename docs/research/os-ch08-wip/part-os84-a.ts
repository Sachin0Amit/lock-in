import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.4, part a — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builders: THE WINDOWS LAYERS + THE REGISTRY TREE (both used in this part, self-contained).

function os84WindowsLayersSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 540" role="img" aria-label="The Windows layers drawn as a stack. User mode holds applications, the environment subsystem — the Win32 personality — and system processes and services. A dashed red line marks the user to kernel boundary. Kernel mode holds the executive — the object, process, VM, I/O, and security reference monitor managers, plus the cache, configuration, plug-and-play, and power managers — then the kernel itself — scheduling, context switching, interrupt and exception dispatch — then device drivers, including the window manager and GDI, the GUI that moved into kernel mode since NT 4.0. Below sit the hardware abstraction layer, the HAL, with its extensions, and hardware. A side panel states the hybrid honesty: microkernel-inspired layering, a user-mode personality reached by message passing like Mach, but monolithic delivery, one kernel-mode image with the GUI inside it, against the Unix price of one monolithic kernel whose personality lives in userland." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE WINDOWS LAYERS — THE HYBRID STACK</text>

  <rect x="24" y="44" width="460" height="136" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#ea580c" ${halo} ${F}>user mode</text>
  <rect x="36" y="74" width="436" height="30" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="254" y="93" text-anchor="middle" font-size="12" fill="#166534" ${halo} ${F}>applications — the programs</text>
  <rect x="36" y="110" width="436" height="30" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="254" y="129" text-anchor="middle" font-size="11.5" fill="#166534" ${halo} ${F}>the environment subsystem — the Win32 personality (user mode)</text>
  <rect x="36" y="146" width="436" height="28" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="254" y="164" text-anchor="middle" font-size="11" fill="#166534" ${halo} ${F}>system processes and services — sessions · csrss · services</text>

  <line x1="24" y1="194" x2="484" y2="194" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/>
  <text x="254" y="212" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626" ${halo} ${F}>the user / kernel boundary — the trap, the system call</text>

  <rect x="24" y="222" width="460" height="196" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="36" y="242" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>kernel mode</text>
  <rect x="36" y="252" width="436" height="58" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="270" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>the executive</text>
  <text x="254" y="286" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>object · process · VM · I/O · security reference monitor</text>
  <text x="254" y="301" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>(and the cache · configuration · plug-and-play · power managers)</text>
  <rect x="36" y="318" width="436" height="40" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="334" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" ${halo} ${F}>the kernel — scheduling · context switching</text>
  <text x="254" y="350" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>interrupt and exception dispatch · the user/kernel switch</text>
  <rect x="36" y="366" width="436" height="40" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="254" y="382" text-anchor="middle" font-size="11" fill="#166534" ${halo} ${F}>device drivers — I/O stacks · file systems · filters</text>
  <text x="254" y="398" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>plus the window manager and GDI — the GUI, in the kernel since NT 4.0</text>

  <rect x="24" y="430" width="460" height="46" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="254" y="448" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>the hardware abstraction layer (HAL) — hides chipset differences</text>
  <text x="254" y="464" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>one HAL on the AMD64 port today · HAL extensions for ARM SoCs</text>

  <rect x="24" y="486" width="460" height="30" rx="6" fill="#16a34a"/>
  <text x="254" y="506" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>hardware — CPU · chipset · devices</text>

  <rect x="500" y="44" width="236" height="472" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="618" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${F}>THE HYBRID HONESTY</text>
  <text x="618" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${F}>microkernel-inspired —</text>
  <text x="618" y="112" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the personality runs as a</text>
  <text x="618" y="126" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>user-mode server; clients</text>
  <text x="618" y="140" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>reach it by message passing</text>
  <text x="618" y="154" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>(ALPC) — a client-server</text>
  <text x="618" y="168" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>model like Mach</text>
  <text x="618" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${F}>monolithic delivery —</text>
  <text x="618" y="214" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the executive, kernel, and</text>
  <text x="618" y="228" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>drivers load in kernel mode,</text>
  <text x="618" y="242" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>one image; and since NT 4.0</text>
  <text x="618" y="256" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>so do the window manager</text>
  <text x="618" y="270" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>and GDI — the GUI inside</text>
  <text x="618" y="284" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the kernel, bought for speed</text>
  <text x="618" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${F}>the Unix price —</text>
  <text x="618" y="330" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>one monolithic kernel, one</text>
  <text x="618" y="344" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>fault domain; the personality</text>
  <text x="618" y="358" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>(glibc, the shell) lives in</text>
  <text x="618" y="372" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>userland; graphics too</text>
  <rect x="512" y="392" width="212" height="108" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="618" y="410" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>THE HONEST PRICE</text>
  <text x="618" y="428" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>structure and portability,</text>
  <text x="618" y="442" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>bought with one kernel-mode</text>
  <text x="618" y="456" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>fault domain — the layers</text>
  <text x="618" y="470" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>are real, the walls are not</text>
  <text x="618" y="484" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the microkernel’s</text>
</svg>`
}

function os84RegistryTreeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const roots: [string, string][] = [
    ['HKEY_CLASSES_ROOT', 'file associations · COM registrations'],
    ['HKEY_CURRENT_USER', 'the logged-on user’s preferences'],
    ['HKEY_LOCAL_MACHINE', 'machine-wide — every user, and the boot'],
    ['HKEY_USERS', 'the loaded profiles — HKCU is its window'],
    ['HKEY_CURRENT_CONFIG', 'the current hardware profile'],
  ]
  const rootBoxes = roots
    .map(([name, line], i) => {
      const y = 118 + i * 58
      const cy = y + 22
      return `<line x1="44" y1="${cy}" x2="56" y2="${cy}" stroke="#d97706" stroke-width="1.4"/>
  <rect x="56" y="${y}" width="280" height="44" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.4"/>
  <text x="196" y="${y + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="196" y="${y + 34}" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${line}</text>`
    })
    .join('\n  ')
  const etcLeaves = ['fstab — what mounts where', 'passwd — the account ledger', 'ssh/sshd_config — the daemon', '… one service, one text file']
    .map((t, i) => {
      const y = 163 + i * 32
      const cy = y + 13
      return `<line x1="402" y1="${cy}" x2="412" y2="${cy}" stroke="#d97706" stroke-width="1.3"/>
  <rect x="412" y="${y}" width="178" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="501" y="${y + 17}" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>${t}</text>`
    })
    .join('\n  ')
  const homeLeaves = ['.bashrc', '.profile', '.config/…']
    .map((t, i) => {
      const y = 163 + i * 32
      const cy = y + 13
      return `<line x1="592" y1="${cy}" x2="602" y2="${cy}" stroke="#d97706" stroke-width="1.3"/>
  <rect x="602" y="${y}" width="124" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="664" y="${y + 17}" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>${t}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 560" role="img" aria-label="The registry tree against the Unix etc tree, side by side. Left: the registry — one tree, five roots under the configuration manager and its hives: HKEY_CLASSES_ROOT for file associations and COM registrations, HKEY_CURRENT_USER for the logged-on user’s preferences, HKEY_LOCAL_MACHINE for machine-wide settings, HKEY_USERS for the loaded profiles with HKEY_CURRENT_USER as its window, HKEY_CURRENT_CONFIG for the current hardware profile; keys nest like directories and hold typed values — UNICODE string, 32-bit integer, binary. Right: the Unix answer — scattered text files: /etc holding fstab, passwd, sshd_config, one service one text file, and /home/you dotfiles like .bashrc, .profile, .config. A price panel: centralised means typed values, change events, transactions, but opaque on disk and one corruption point; text means readable, greppable, diffable, but no schema and every reader parses." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE REGISTRY TREE — FIVE ROOTS, AGAINST /etc</text>

  <rect x="24" y="42" width="344" height="418" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="196" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${F}>the registry — one tree, five roots</text>
  <rect x="76" y="74" width="240" height="26" rx="6" fill="#16a34a"/>
  <text x="196" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the configuration manager (hives)</text>
  <line x1="76" y1="87" x2="44" y2="87" stroke="#d97706" stroke-width="1.4"/>
  <line x1="44" y1="87" x2="44" y2="394" stroke="#d97706" stroke-width="1.4"/>
  ${rootBoxes}
  <text x="196" y="414" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>keys nest like directories; each holds typed</text>
  <text x="196" y="428" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>values — UNICODE string · 32-bit integer ·</text>
  <text x="196" y="442" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>binary — in hive files on disk</text>

  <rect x="396" y="42" width="340" height="418" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="566" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${F}>the Unix answer — scattered text files</text>
  <rect x="544" y="74" width="44" height="26" rx="6" fill="#16a34a"/>
  <text x="566" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff" ${F}>/</text>
  <line x1="566" y1="100" x2="566" y2="106" stroke="#d97706" stroke-width="1.4"/>
  <line x1="501" y1="106" x2="664" y2="106" stroke="#d97706" stroke-width="1.4"/>
  <line x1="501" y1="106" x2="501" y2="118" stroke="#d97706" stroke-width="1.4"/>
  <line x1="664" y1="106" x2="664" y2="118" stroke="#d97706" stroke-width="1.4"/>
  <rect x="412" y="118" width="178" height="30" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="501" y="137" text-anchor="middle" font-size="10.5" fill="#166534" ${halo} ${F}>/etc — the machine’s config</text>
  <rect x="602" y="118" width="124" height="30" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="664" y="137" text-anchor="middle" font-size="10.5" fill="#166534" ${halo} ${F}>/home/you — dotfiles</text>
  <line x1="412" y1="133" x2="402" y2="133" stroke="#d97706" stroke-width="1.3"/>
  <line x1="402" y1="133" x2="402" y2="272" stroke="#d97706" stroke-width="1.3"/>
  ${etcLeaves}
  <line x1="602" y1="133" x2="592" y2="133" stroke="#d97706" stroke-width="1.3"/>
  <line x1="592" y1="133" x2="592" y2="240" stroke="#d97706" stroke-width="1.3"/>
  ${homeLeaves}
  <rect x="412" y="300" width="308" height="96" rx="8" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>
  <text x="566" y="318" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626" ${F}>THE PRICE, BOTH WAYS</text>
  <text x="566" y="336" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>centralised: typed values, change events,</text>
  <text x="566" y="350" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>transactions — opaque on disk, one corruption</text>
  <text x="566" y="364" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>point; text: readable, greppable, diffable —</text>
  <text x="566" y="378" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>no schema, every reader parses, no events</text>

  <rect x="24" y="478" width="712" height="56" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="500" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>THE TWO-POLE CONTRAST, DRAWN — one centralised, typed tree against scattered, readable text</text>
  <text x="380" y="518" text-anchor="middle" font-size="11.5" fill="#166534" ${F}>both are choices with prices: the registry centralises and notifies; /etc stays transparent and toolable</text>
</svg>`
}

export const blocks84a: Block[] = [
  { kind: 'heading', text: 'The other pole: the same problems in a different dress' },
  {
    kind: 'para',
    text: 'Three lessons have walked one machine. Lesson 8.1 climbed the single tree and pulled the shell lever; lesson 8.2 opened the device files and watched a read travel to a driver; lesson 8.3 counted the signals and wired the local channels. That is the Unix pole — the practice pole this chapter promised, and the one the syllabus weights most heavily. But the same syllabi name the other pole too. GATE CSE S8 and UGC NET U5 both carry Windows questions — its layers, its registry, its file system, its multiuser GUI — and this lesson walks that pole in the same discipline as the first three.',
  },
  {
    kind: 'para',
    text: 'The method is not a tour. A tour lists features; we keep a ledger. An operating system, this book has insisted since chapter 1, is a small set of managers solving a fixed set of problems: it must name things, configure itself, store things durably, and share one machine among many users. Unix priced those problems one way — everything is a file, configuration is text, durability is a journal, users are sessions. Windows priced the same problems a different way — objects and handles, the registry, NTFS, terminal services. This lesson prices every Windows answer against the Unix answer you already own, row by row, because the comparison is where the understanding — and the marks — live.',
  },
  {
    kind: 'para',
    text: 'Scope, honestly stated: Windows is enormous, and one lesson cannot walk it all. We walk the four censuses the examination lines actually carry. The design census — the layers, from the hardware abstraction layer up to the environment subsystems, and the hybrid honesty of how they are composed. The registry census — the centralised configuration store, its five roots, its keys and values, set against the scattered text files of /etc. The NTFS census — a journaling file system whose master file table is the inode census’s cousin, with the small-file win and the metadata journal that bridges straight back to chapter 7’s durability ledger. And the terminal-services census — sessions, fast user switching, and the remote-desktop line, against Unix’s multi-seat honesty.',
  },
  {
    kind: 'para',
    text: 'Windows 10 is the version the syllabi name, and the facts in this lesson are the ones that have held across the whole NT family — the design lineage that began as “new technology” and runs in one continuous line to the desktop you have probably used today. Where a fact is version-shy, we say so; where it has held for three decades, that is itself the lesson, because an operating system’s oldest decisions are usually its strongest ones.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger is the spine',
    text: 'Every section of this lesson ends with the same move: price the Windows answer against the Unix one. That move is not patriotism for a pole; it is the discipline of the whole book — two implementations of the same manager problems, each honest about what it centralises and what it pays. The examination lines ask the contrast directly; the ledger you build here is the answer bank.',
  },
  { kind: 'heading', text: 'The design census: a hybrid in layers' },
  {
    kind: 'para',
    text: 'Start with the census of goals, because the layers exist to serve them. Microsoft’s stated design goals for Windows: security, reliability, compatibility, high performance, extensibility, portability, and international support — with energy efficiency and dynamic device support added as the hardware world shifted. Read that list against Unix’s implicit goals and the family resemblance is immediate: every serious operating system wants the same seven things. The poles differ in the prices they pay. Windows chose compatibility as a first-class constraint — a shim engine that can look bug-for-bug compatible with old versions, thunking layers translating between bitness worlds — because its market demanded that old programs keep running; Unix, rebuilt from source for decades, could afford to break things more often.',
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
    text: 'Now the layers themselves, bottom to top. The hardware abstraction layer — the HAL — is a library loaded with the kernel that hides chipset differences: how interrupts are delivered, how memory is mapped for devices, how DMA is set up, what the motherboard expects. The kernel above it is written against HAL interfaces rather than against hardware, and that is what lets one set of kernel and driver binaries serve many chipsets. The history prices the choice honestly: more than 450 HAL variants once existed to cover the PC zoo; standards and market consolidation reduced the AMD64 port of Windows 10 to a single HAL, while the ARM systems-on-chip now load HAL extensions — small libraries pulled in for the detected interrupt controller, timer, and DMA parts. The kernel layer proper is small and severe: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface. Its dispatcher core is never paged out and never preempted.',
  },
  {
    kind: 'para',
    text: 'Above the kernel sits the executive — the kernel-mode services that every subsystem shares. The census this lesson pins names five managers inside it: the object manager, which names and guards the kernel’s entities; the process manager, for processes, threads, and jobs; the virtual-memory manager, for address spaces, paging, and working sets; the I/O manager, for drivers and file systems; and the security reference monitor, which performs the access check every time a handle is opened. The honest footnote: the executive contains more than two dozen services in total — the cache manager, the configuration manager that owns the registry, the plug-and-play and power managers, the advanced local procedure-call facility — and this lesson meets several of them again by name when the registry and NTFS sections need them. Above the executive, in user mode, sit the environment subsystems: the personalities. The original charter planned several — OS/2 and POSIX were both on it — and Win32 became the native one. The subsystem model is deprecated today, with the Win32 personality the survivor, and a newer mechanism carries the idea forward: Pico Providers, the machinery under the Windows Subsystem for Linux, which loads unmodified Linux ELF binaries onto a reimplementation of the Linux kernel that shares no code with Linux.',
  },
  {
    kind: 'para',
    text: 'One executive service deserves its price now, because the whole lesson leans on it. Windows names its kernel entities — files, registry keys, devices, ports, drivers, mutexes, events, processes, threads — as objects managed by the object manager, reached through opaque handles held in a per-process handle table. And here is the two-pole moment of the design census: the object manager maintains the Windows internal namespace, an abstract, in-memory hierarchy of directory objects — in contrast to Unix, which roots the system namespace in the file system itself. Nothing in Windows requires the disk to name a mutex; the namespace lives in memory, visible only through specialised tools. The drive letters you type are symbolic links in that namespace: \\Global??\\C: links to a device object such as \\Device\\HarddiskVolume2, the mounted volume. When the price is finally paid — when you open C:\\foo\\bar.doc — the object manager resolves the link, finds the volume’s device object, and hands the rest of the name to the file system through the object type’s parse procedure, which is exactly the grafting move a Unix mount performs at a mount point.',
  },
  {
    kind: 'figure',
    caption: 'The Windows layers as a stack. User mode holds the applications, the environment subsystem (the Win32 personality, a user-mode server), and the system processes and services; the dashed red line is the user/kernel boundary. Kernel mode holds the executive (object, process, VM, I/O, and security reference monitor managers — plus the cache, configuration, plug-and-play, and power managers), the kernel (scheduling, context switching, interrupt and exception dispatch), and the drivers — including the window manager and GDI, the GUI that moved into the kernel in NT 4.0. Beneath: the HAL with its extensions, then hardware. The side panel states the hybrid honesty and its Unix price.',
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
    text: 'The design census has a parent. In 1988 Microsoft hired Dave Cutler, the architect of DEC’s VAX/VMS, and gave him the charter for a “new technology” portable operating system — NT. The HAL, the layered executive, the object namespace: that lineage is why Windows names its entities objects, and why portability was a design goal from the first line of code. When the examination asks why Windows runs on several instruction-set families, the HAL is the one-word answer with this story behind it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'HAL (hardware abstraction layer)',
        def: 'The library, loaded with the kernel, that hides chipset differences — interrupt delivery, device memory mapping, DMA setup, motherboard specifics — behind one virtual hardware interface, so one kernel and one driver binary set serves many chipsets.',
      },
      {
        term: 'kernel (the Windows layer)',
        def: 'The small, severe layer above the HAL: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the switch between user mode and kernel mode through the system-call interface.',
      },
      {
        term: 'executive',
        def: 'The kernel-mode services all subsystems share — the object manager, process manager, VM manager, I/O manager, and security reference monitor among more than two dozen in total, including the cache, configuration, plug-and-play, and power managers.',
      },
      {
        term: 'environment subsystem',
        def: 'A user-mode personality that presents an operating-system interface to applications — Win32 is the survivor; OS/2 and POSIX were the original charter; Pico Providers (the Windows Subsystem for Linux) carry the idea today.',
      },
      {
        term: 'hybrid (the Windows composition)',
        def: 'Microkernel-inspired layering — a user-mode personality and client-server message passing — with monolithic delivery: the executive, kernel, drivers, and (since NT 4.0) the graphics stack all load in kernel mode as one image.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The layers priced against the Unix pole',
    steps: [
      'Take the bottom: the HAL hides chipset differences behind one interface — the Unix price for the same portability is the architecture-specific code inside its own kernel, written per processor family, not per chipset.',
      'So, the kernel layer: scheduling, synchronisation, interrupt and exception dispatch, the user/kernel switch — the piece Unix simply calls its kernel’s core, and Windows keeps deliberately small and severe.',
      'Now the executive: object, process, VM, I/O, and security reference monitor — the services Unix folds into its monolithic kernel without naming them as components; Windows names them, and the naming is the examinable census.',
      'Take the personalities: the environment subsystems run in user mode as servers, a client-server design like Mach — where Unix keeps its personality (glibc, the shell) in userland too, but never as a formal subsystem.',
      'Check the exception that proves the pricing: since NT 4.0 the window manager and GDI run in kernel mode, while Unix keeps graphics in userland — the one row where Windows is the more monolithic pole.',
      'Hence the census in one line: HAL, kernel, executive, subsystems — layered like a microkernel, delivered like a monolith, and every layer priced.',
    ],
    answer: 'The four layers are the HAL, the kernel, the executive, and the environment subsystems; the composition is hybrid — microkernel-inspired layering with monolithic delivery, and the GUI has lived inside the kernel since NT 4.0.',
  },
  { kind: 'heading', text: 'The registry: one tree for configuration' },
  {
    kind: 'para',
    text: 'Where does an operating system keep its configuration? The Unix answer, walked in lesson 8.1, is scattered text files: /etc is a directory of small files, one per service — readable with cat, editable with any editor, searchable with grep, comparable with diff — and the per-user half lives in the home directory as dotfiles. Every program that reads its configuration must parse text; every program that writes it must format it; nothing enforces a schema; nothing sends a notification when a file changes. The Windows answer is the registry: a centralised configuration store, managed by the executive’s configuration manager, holding the state in hive files — separate hives for system information, for each user’s preferences, for software, for security, and for boot options, with packaged applications carrying their own application hives since Windows 8.',
  },
  {
    kind: 'para',
    text: 'The shape of the store is a tree, and the word is exact. Keys are the directories of that tree; each key can hold values, and the values are typed at the Win32 API layer: a UNICODE string, a 32-bit integer, untyped binary data. The registry itself treats all values the same — the typing is a convention of the API layers above it, which is why nothing technically prevents a “32-bit integer” from being a 999-byte string — and the honest abuse follows: in practice the registry is often used as a general-purpose database and even as an interprocess-communication mechanism, because it is there, it is central, and it is typed. A store this convenient accumulates uses its designers never wrote on the charter.',
  },
  {
    kind: 'para',
    text: 'The five roots — the repeat marks — are the exam census of this section. Windows presents the registry as exactly five top-level keys, and every path you will ever be asked about starts with one of them.',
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
    text: 'Now the price, both ways, because the ledger demands it. The registry centralises: one API, typed values, change notifications, transactions, one tree to search. It pays in opacity — the on-disk format is a binary hive, not a text file; you cannot grep a hive, you cannot read one with cat, and a corrupted hive can take the boot with it, which is why the restore points exist. The Unix answer pays the mirror image: every configuration file is transparent, toolable, diffable — and independently corruptible, unschemed, and silent. A mangled fstab breaks mounting but nothing else, and the file is its own documentation, comments and all. Centralise and type, or scatter and stay readable: this is the syllabus’s favourite contrast in both directions, and the honest answer is that each pole chose what its ecosystem needed.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The single point of failure, priced',
    text: 'The registry’s centralisation has a failure mode /etc does not: everything in one store means one corruption point for everything. Windows answers with restore points, self-healing, and transactional updates — but the honest line is that a damaged hive is a boot-time event, while a damaged text file in /etc is a one-service event. When a question asks why Unix kept text files, this asymmetry is half the answer; the other half is the tool ecosystem — grep, diff, and friends — that presupposes text.',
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
    text: 'GATE CSE S8 and UGC NET U5 have asked the registry roots as a one-liner for years: name all five, and know which one a given setting belongs under. The pairing that carries the most marks is HKEY_LOCAL_MACHINE (machine-wide) against HKEY_CURRENT_USER (the logged-on user) — everything else in the census hangs off that distinction.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'registry',
        def: 'The centralised configuration store: a hierarchical namespace of keys holding values, managed by the executive’s configuration manager and persisted in hive files — against Unix’s scattered text files in /etc.',
      },
      {
        term: 'hive',
        def: 'One on-disk file of registry data — separate hives for system information, each user’s preferences, software, security, and boot options, plus per-application hives for packaged applications.',
      },
      {
        term: 'key (registry)',
        def: 'A node of the registry tree — the directory analogue; keys nest, and each can hold values.',
      },
      {
        term: 'value (registry)',
        def: 'A typed piece of configuration data under a key — UNICODE string, 32-bit integer, or untyped binary at the Win32 API layer; the registry itself treats all values alike.',
      },
    ],
  },
]
