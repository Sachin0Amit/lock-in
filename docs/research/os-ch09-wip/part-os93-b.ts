import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.3, part b — Virtual Machines: the Manager Managed ====================
// Figure builders: THE OVERCOMMIT LEDGER (16-GB host vs three 8-GB guests, the dedup saving) + THE LAYER STACK (the 5-layer image, the read walk, the COW write layer).

function os93OvercommitSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const guestBars = [0, 1, 2]
    .map(
      i =>
        `<rect x="60" y="${104 + i * 48}" width="280" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="74" y="${125 + i * 48}" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>guest ${i + 1} — 8 GB configured</text>`
    )
    .join('\n  ')
  const dedupBlocks = [0, 1, 2]
    .map(
      i =>
        `<rect x="${100 + i * 80}" y="288" width="70" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="${135 + i * 80}" y="308" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${F}>2 GB</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The overcommit ledger. A green host bar of 16 GB physical memory. Below it three guest bars, each configured for 8 GB — 3 times 8 equals 24 GB promised, the overcommit ratio 24 divided by 16 equals 1.5, with the honest claim spelled out: not that 24 fits in 16, but that the guests will not touch all their pages at once. The dedup panel: the identical 25% of each guest’s 8 GB — 2 GB per guest — merges from three copies into one, saving 4 GB; the physical footprint falls from 24 GB to 20 GB, still over the 16 GB the host owns." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93oA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE OVERCOMMIT LEDGER — 24 GB PROMISED ON A 16-GB HOST</text>

  <rect x="60" y="42" width="560" height="40" rx="6" fill="#16a34a"/>
  <text x="340" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${halo} ${F}>the host — 16 GB physical memory</text>

  ${guestBars}

  <rect x="352" y="100" width="382" height="142" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="366" y="124" font-size="12" font-weight="700" fill="#ea580c" ${halo} ${F}>configured total: 3 × 8 GB = 24 GB</text>
  <text x="366" y="146" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>the overcommit ratio: 24 / 16 = 1.5</text>
  <text x="366" y="168" font-size="10" fill="#0f766e" ${F}>the claim is not that 24 fits in 16 —</text>
  <text x="366" y="184" font-size="10" fill="#0f766e" ${F}>it is that the three guests will not touch</text>
  <text x="366" y="200" font-size="10" fill="#0f766e" ${F}>all their pages at the same moment</text>
  <text x="366" y="226" font-size="10" fill="#65a30d" ${F}>the honest lever behind cloud oversubscription</text>

  <rect x="60" y="250" width="674" height="112" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="397" y="272" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE DEDUP LEDGER — KSM-STYLE PAGE SHARING</text>
  ${dedupBlocks}
  <text x="230" y="340" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>the identical 25% of each guest’s 8 GB = 2 GB per guest</text>
  <line x1="336" y1="303" x2="424" y2="303" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93oA)"/>
  <text x="380" y="284" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534" ${halo} ${F}>3 copies → 1</text>
  <rect x="424" y="288" width="70" height="30" rx="5" fill="#16a34a"/>
  <text x="459" y="308" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff" ${F}>one copy</text>
  <text x="516" y="298" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>3 × 2 GB → 1 × 2 GB</text>
  <text x="516" y="320" font-size="13" font-weight="700" fill="#ea580c" ${halo} ${F}>saves 4 GB</text>

  <rect x="60" y="374" width="674" height="42" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.4"/>
  <text x="397" y="392" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the physical footprint falls 24 → 20 GB — still over the 16 GB the host owns</text>
  <text x="397" y="410" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the ledger rides on idle pages — and on the VMM’s power to reclaim them when the bet sours</text>
</svg>`
}

function os93LayerStackSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const layers: [string, string, string][] = [
    ['5 · app code', 'the application itself', 'app code — no python here → descend'],
    ['4 · app config', 'settings, tuned per deployment', 'app config — no python here → descend'],
    ['3 · python runtime', 'the interpreter the app runs on', 'python runtime — FOUND, first match wins'],
    ['2 · distro base', 'the distribution’s userland', 'distro base — not consulted, walk stopped'],
    ['1 · kernel-adjacent libs', 'the libraries closest to the kernel', 'kernel-adjacent libs — not consulted'],
  ]
  const stack = layers
    .map(([name, note], i) => {
      const y = 90 + i * 50
      return `<rect x="40" y="${y}" width="300" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="52" y="${y + 18}" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="52" y="${y + 34}" font-size="9.5" fill="#0f766e" ${F}>${note}</text>`
    })
    .join('\n  ')
  const probes = layers
    .map(([, , probe], i) => {
      const y = 96 + i * 50
      const hit = i === 2
      const skipped = i > 2
      return `<rect x="380" y="${y}" width="334" height="32" rx="6" fill="${hit ? '#ffedd5' : '#fef3c7'}" stroke="${hit ? '#ea580c' : '#fcd34d'}" stroke-width="${hit ? 1.8 : 1.1}"${skipped ? ' stroke-dasharray="4 3"' : ''}/>
  <text x="392" y="${y + 21}" font-size="${hit ? 10.5 : 10}" font-weight="${hit ? 700 : 400}" fill="${hit ? '#ea580c' : skipped ? '#65a30d' : '#0f766e'}" ${halo} ${F}>${probe}</text>`
    })
    .join('\n  ')
  const connectors = [0, 1, 2, 3, 4]
    .map(
      i =>
        `<line x1="376" y1="${112 + i * 50}" x2="346" y2="${112 + i * 50}" stroke="#d97706" stroke-width="1.4" marker-end="url(#os93lA)"/>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The layer stack. Left: the pinned 5-layer image read from the top — app code, app config, python runtime, distro base, kernel-adjacent libs — with a dashed writable copy-on-write layer above them, the sixth, the container’s own. Right: the read — open python walks top-down, first match wins: no python in the app-code layer, none in app config, found at the python-runtime layer after 3 layers consulted; the two lower layers are never reached. Bottom: the write rule — copy-up into the fresh sixth writable layer, later reads stop at the top, and the 5-layer image itself stays immutable." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93lA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE LAYER STACK — A 5-LAYER IMAGE, FIRST MATCH WINS</text>

  <rect x="40" y="40" width="300" height="44" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="6 3"/>
  <text x="52" y="58" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>6 · the writable COW layer</text>
  <text x="52" y="74" font-size="9.5" fill="#65a30d" ${F}>fresh — the container’s writes land here</text>

  ${stack}
  ${connectors}

  <rect x="380" y="40" width="334" height="44" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="392" y="58" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>THE READ — open python</text>
  <text x="392" y="74" font-size="9.5" fill="#0f766e" ${F}>walks top-down; first match wins</text>

  ${probes}

  <rect x="40" y="350" width="694" height="60" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="387" y="372" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>THE WRITE — copy-up: the file is copied into the fresh 6th writable layer (copy-on-write)</text>
  <text x="387" y="392" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>later reads of that file stop at the top — first match again; the 5-layer image itself stays IMMUTABLE</text>
</svg>`
}

export const blocks93b: Block[] = [
  { kind: 'heading', text: 'The Type Census: A Ladder of Three' },
  {
    kind: 'para',
    text: 'Begin at the rung nearest the metal. A type 0 hypervisor is a hardware feature: the manager is encoded in the firmware and loaded at boot, and it has carried other names for years — partitions, domains — because that is what it does: it splits the machine into partitions, each handed dedicated CPUs, dedicated memory, dedicated I/O. IBM’s LPAR and Oracle’s LDOM are the named witnesses. Two consequences follow from dedication. First, the guest’s belief is true — an operating system in a type-0 partition really has the hardware it believes it has, so the fidelity bar is nearly free, and many implementation details that plague the other types simply never arise. Second, the feature set is smaller — hardware does partitioning well, but it does not provide the rich services a software manager can — and the refusal stands as the rung’s signature: the creation fails if the resources are not free, as the life-cycle census showed with the two vCPUs. The type-0 honesty in one line: partition, do not pretend.',
  },
  {
    kind: 'para',
    text: 'The middle rung is the data center’s choice. A type 1 hypervisor is a special-purpose operating system that runs natively on the hardware — but instead of providing system calls and interfaces for running programs, it creates, runs and manages guest operating systems. The phrase deserves a slow read: the OS runs inside the VMs the hypervisor owns. Xen, Hyper-V, KVM and vSphere ESXi are the named witnesses, and the family has a split worth knowing: some are hypervisors first (Xen, ESXi), while others are general-purpose operating systems that grew VMM features — Hyper-V inside Windows Server, KVM inside Linux — and count as type 1 all the same. Because a type-1 hypervisor is an operating system, it must do the operating system’s whole job: CPU scheduling, memory management, I/O management, protection, even security — and it implements the device drivers itself, since nothing else is there to. Administrators prize it for consolidation and live migration, and the price is learning a new manager’s tools and methods.',
  },
  {
    kind: 'para',
    text: 'The top rung is the one you have already held. A type 2 hypervisor is an application, running on a standard operating system and providing VMM features to guests from there — VirtualBox, VMware Workstation and Fusion, Parallels are the named witnesses, and VirtualBox is the practice pole’s example. To the host, the VMM is just another process; the host does not even know that virtualization is happening inside it. The guest sees virtual hardware — a virtual CPU, virtual memory, virtual disks that are really files on the host’s filesystem, a virtual network interface — and the guest installs drivers for that hardware the way it would for any machine; the practice chapters’ mouse-coordination driver, which hands the pointer between the guest’s window and the host’s desktop, is the same bridging idea at human scale. The limits are the mirror image of the convenience: a standard user cannot always reach the hardware-assistance features, and performance is the poorest of the three types — for a reason the round trip below prices exactly.',
  },
  {
    kind: 'table',
    caption: 'The type census — three placements of the manager, with the named witnesses.',
    head: ['the type', 'where the manager lives', 'named witnesses', 'the honest line'],
    rows: [
      ['type 0 — the firmware partition', 'encoded in firmware, loaded at boot', 'IBM LPAR · Oracle LDOM', 'resources dedicated — the creation fails if the two vCPUs are not free'],
      ['type 1 — the bare-metal hypervisor', 'natively on the metal — it is the OS', 'Xen · Hyper-V · KVM · vSphere ESXi', 'the OS runs inside the VMs the hypervisor owns'],
      ['type 2 — the hosted application', 'an application riding a host OS', 'VirtualBox · VMware Workstation/Fusion · Parallels', 'the host does not know virtualization is happening'],
    ],
  },
  {
    kind: 'para',
    text: 'Two side techniques complete the census, and honesty demands they be called side techniques, not types. Paravirtualization modifies the guest: the guest KNOWS it is virtualized and cooperates with the VMM for efficiency — clean, simple device abstractions instead of faithful emulations of real hardware; a hypercall into the VMM for page-table changes instead of traps the CPU cannot raise. The definition census said the VMM provides an interface identical to the bare machine; paravirtualization is the census’s pinned exception — the interface is similar, not identical, and the guest is ported to it. Xen led the technique before hardware assistance made the full illusion cheap again, and the type-0 world still uses it when a partition must be told that its hardware changed. Full emulation sits at the other pole: the guest was compiled for a different CPU entirely, so every single instruction is translated — a machine that runs another machine’s binaries, at a heavy discount in speed. Virtualization shares a CPU’s instruction set and intercepts privilege; emulation does not even share that. It is the honest end of the ladder: no metal at all.',
  },
  {
    kind: 'para',
    text: 'Now price the type-2 world’s performance honesty, because it explains the data center’s type-1 loyalty better than any feature list can. The mode-crossing census is our own, and it counts gates — 9.1’s word for the guarded paths between privilege levels. Set the scene: a program inside a type-2 guest issues one system call, an ordinary read of an ordinary file. On a native machine that call crosses exactly one boundary — user mode into kernel mode, once each way. In the hosted world there are two managers stacked, the guest kernel and the host kernel, with the VMM hanging between them as a process. Walk the request down that ladder, counting every gate it passes.',
  },
  {
    kind: 'derivation',
    title: 'The four-crossing round trip',
    statement: 'A program inside a type-2 guest issues one system call. Count the mode crossings, door to door, and read the total as the hosted world’s performance price.',
    steps: [
      { label: 'Trap 1 — into the guest kernel', formula: 'guest user \\to guest kernel', explanation: 'the guest program runs in guest user mode; the syscall instruction is a gate, and trap 1 carries the call into the guest kernel, which believes — must believe — that it owns the machine.' },
      { label: 'Exit — into the VMM', formula: 'guest kernel \\to VMM (host user)', explanation: 'the guest kernel services the call by touching its devices, but its privileged attempts cannot run in physical kernel mode: they trap out to the VMM, which is an ordinary process in the host’s user space.' },
      { label: 'Trap 2 — into the host kernel', formula: 'VMM \\to host kernel', explanation: 'to actually reach the disk, the hosted VMM performs the privileged work by making a system call of its own — trap 2 carries it into the host kernel, the only code in this picture running in real kernel mode.' },
      { label: 'The return doubles it', formula: '2 \\times 2 = 4', explanation: 'the reply climbs the same ladder — host kernel to VMM to guest kernel to guest user — so the two forward crossings are paid a second time on the way back.' },
    ],
    result: 'Door to door, one syscall in a hosted guest pays $2 \\times 2 = 4$ mode crossings. The host-kernel leg exists only because a hosted VMM is a process — remove it, put the VMM on the metal itself, and the call pays one crossing fewer: that is the census behind the type-1 world.',
  },
  {
    kind: 'para',
    text: 'Read the census in 9.1’s language and it sharpens into a design argument. Every crossing is a gate, and gates cost time: each trap is a mode switch, a context switch, a cache suddenly full of someone else’s data. The hosted world stacks two managers, so every privileged act crosses two ladders — the guest’s and the host’s — and the tax is paid per call, all day, on every guest on the machine. The type-1 hypervisor removes the host-kernel leg (there is no host operating system standing between the VMM and the metal), which is one crossing fewer per call — and at data-center scale, that difference pays for itself. The census’s quiet thesis: the three types are not a taxonomy of taste; they are a pricing of gates.',
  },
  {
    kind: 'para',
    text: 'The type census priced the CPU story. The data center’s other honest trick is memory, and its ledger is our own arithmetic: a host that promises more memory than it owns, on the bet that the guests will not all demand their pages at once. The bet has numbers, and the numbers deserve their own section.',
  },
  { kind: 'heading', text: 'The Overcommit Ledger' },
  {
    kind: 'para',
    text: 'Consolidation put three guests on a host sized for fewer, and memory is where the arithmetic gets honest. A 16-GB host runs three guests, each configured for 8 GB — the host has promised 24 GB against 16 GB of physical memory, an overcommit ratio of $24/16 = 1.5$. The promise is neither a lie nor magic; it is a bet, and the bet has three legs. First, guests do not touch all their memory at once — an idling guest is mostly untouched pages, exactly as an idling process was mostly evicted frames in the multiprogramming world of chapter 3. Second, the VMM holds levers to reclaim memory when pressure rises: chapter 6’s page tables return one level up here — the guest maintains page tables as if it owned physical memory, while the VMM keeps shadow (nested) tables translating the guest’s addresses to real ones, an indirection the VMM can act through without the guest’s help. It can move a guest’s pages behind its back, and it can push a guest to free pages of its own — the balloon trick: a pseudo-device driver inside the guest that allocates and pins pages until the guest feels the pinch and releases others. Third, the guests share more than anyone promised: three guests running the same operating system hold the same kernel text and the same libraries, page after identical page — and memory that is identical need not be duplicated. That third leg has its own ledger, and the figure draws the whole account.',
  },
  {
    kind: 'figure',
    caption: 'The overcommit ledger. Top: the host’s 16 GB of physical memory. Below: three guest bars, each configured for 8 GB — 3 × 8 = 24 GB promised, the overcommit ratio 24/16 = 1.5, with the honest claim spelled out: not that 24 fits in 16, but that the guests will not touch all their pages at once. The dedup panel: the identical 25% of each guest’s 8 GB — 2 GB per guest — merges from three copies into one, saving 4 GB; the physical footprint falls from 24 GB to 20 GB, still over the 16 GB the host owns.',
    svg: os93OvercommitSvg(),
  },
  {
    kind: 'derivation',
    title: 'Pricing the ledger',
    statement: 'A 16-GB host runs three guests, each configured for 8 GB, and 25% of each guest’s resident memory is identical across guests. Price the overcommit, then the dedup saving.',
    steps: [
      { label: 'The promise', formula: '3 \\times 8 = 24', explanation: 'three guests each promised 8 GB: the host has promised 24 GB of memory while owning 16 GB — the consolidation arithmetic that makes the ledger necessary.' },
      { label: 'The ratio', formula: '\\frac{24}{16} = 1.5', explanation: 'configured over physical — the overcommit ratio, the one number that says how hard the host is betting.' },
      { label: 'The shared quarter', formula: '0.25 \\times 8 = 2', explanation: 'a quarter of each guest’s resident memory is identical — same OS, same libraries — which is 2 GB per guest.' },
      { label: 'The merge', formula: '3 \\times 2 \\to 1 \\times 2', explanation: 'kernel same-page merging keeps one copy of the shared 2 GB instead of three: three copies’ 6 GB falls to one copy’s 2 GB, a saving of 4 GB.' },
    ],
    result: 'The physical footprint falls from $24$ GB to $20$ GB — closer, and still over the $16$ GB the host owns: ratio $1.5$, dedup saving $4$ GB, and the rest of the promise still riding on idle pages.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the overcommit.',
    steps: [
      'Take the host first: 16 GB physical, and three guests each configured for 8 GB — the promises total $3 \\times 8 = 24$ GB, so the overcommit ratio is $24/16 = 1.5$: the host is betting half again beyond what it owns.',
      'So, state what the bet actually claims: not that 24 GB fits into 16 GB, but that the three guests will not touch all their pages at the same moment — the idle-page slack, the same slack every multiprogramming system since chapter 3 has traded on.',
      'Now, price the dedup: 25% of each guest’s 8 GB is identical — $0.25 \\times 8 = 2$ GB per guest — and KSM-style page merging folds the three copies of those pages into one: 6 GB of resident pages becomes 2 GB, a saving of 4 GB.',
      'Check the honesty: the physical footprint is $24 - 4 = 20$ GB, and 20 GB is still more than the 16 GB owned — dedup made the ledger closer, not solvent; if all three guests surge together, the VMM must reclaim (balloon, paging) or the host thrashes.',
      'Hence the one-line answer the cloud runs on: configured 24 GB on physical 16 GB, ratio $1.5$, dedup saving 4 GB — oversubscription is not a trick but a priced bet, with idle pages as the collateral.',
    ],
    answer: 'Ratio $24/16 = 1.5$; the identical 25% merges $3 \\times 2$ GB into one copy, saving 4 GB; the footprint falls to 20 GB — still over the 16 GB owned, the remainder riding on idle pages.',
  },
  {
    kind: 'formula',
    name: 'The overcommit ratio',
    latex: '\\text{overcommit ratio} = \\frac{\\text{configured memory}}{\\text{physical memory}}',
    note: 'The pinned ledger: 3 × 8 GB = 24 GB configured on a 16-GB host — ratio 1.5. KSM-style dedup (25% of each guest shared, three copies merged to one) saves 4 GB, taking the physical footprint to 20 GB.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest lever behind cloud oversubscription',
    text: 'When a cloud sells a machine, it sells this ledger. The provider’s hosts are overcommitted — more memory promised to guests than exists in the rack — because most guests, most of the time, touch a fraction of their pages; the dedup of identical OS pages and the reclamation levers are what keep the bet solvent. The honesty cuts both ways: your instance’s guaranteed performance is a policy question riding on this arithmetic, and a provider that never overcommits is selling idle pages at full price. The numbers this section priced — 24 on 16, ratio 1.5, the 4-GB dedup saving — are the cloud’s memory economics in miniature.',
  },
  { kind: 'heading', text: 'The Containers: The Fenced Process' },
  {
    kind: 'para',
    text: 'The second half of this lesson changes the question. Everything so far virtualizes the machine — CPU, memory, devices, the whole metal illusion — at the cost of booting a whole kernel per guest and paying the round trip on every privileged call. But ask the deployment question honestly: does the workload need a different kernel at all? If every guest would run the same operating system, the same Linux, then the entire machine illusion is paying kernel-boot and memory-duplication costs to deliver something the host already has. The container is the answer to that honesty: not a virtual machine but a fenced process — a restricted runtime environment for a set of processes, fenced from everything on the system outside that environment. The processes inside run on the host’s kernel, unmodified; only their views and their budgets are restricted. The fence, as the next two paragraphs price it, is exactly two kernel features: namespaces and cgroups.',
  },
  {
    kind: 'para',
    text: 'The first half of the fence fences what the processes can SEE. A namespace is a kernel feature that gives a process and its children a private view of one system resource — the view is isolated, not the resource itself. The census runs six. pid: a fresh process-ID space, in which the container’s first process sees itself as PID 1 — exactly the shell-as-PID-1 surprise the practice chapters found inside a container, where the process listing shows almost nothing else. net: its own network stack and interfaces — the bridge networking that gives each container an address on a private network behind the host. mnt: its own mount tree and filesystem root, the old chroot jail generalized. uts: its own hostname. ipc: its own inter-process-communication objects. user: its own ID mappings — the container’s root is not necessarily the host’s root, which is the rootless idea Podman builds on. Put the six together and the processes inside believe they are alone on the machine — the same belief a guest operating system has, delivered without a guest kernel.',
  },
  {
    kind: 'para',
    text: 'The second half of the fence fences what the processes can SPEND. Control groups — cgroups — are the kernel’s resource ceilings: a cgroup bounds how much CPU time the enclosed processes may consume, how much memory, how much I/O. Namespaces without cgroups would be a jail with an unlimited pantry: the processes could see nothing outside, yet still starve the machine they cannot see. The pair is the whole fence — the container census in one line: namespaces fence the views, cgroups fence the budgets, and nothing else is needed. Note what is absent from that sentence: no hypervisor stands anywhere in it. The fence is built from ordinary kernel features that chapter 2’s processes already run on, arranged around one process tree instead of around a machine.',
  },
  {
    kind: 'table',
    caption: 'The fence census — two kernel features, and the fence is complete.',
    head: ['the fence half', 'what it fences', 'the census'],
    rows: [
      ['namespaces — the views', 'what the processes inside can see', 'pid · net · mnt · uts · ipc · user'],
      ['cgroups — the ceilings', 'what the processes inside can spend', 'CPU · memory · I/O'],
    ],
  },
  {
    kind: 'para',
    text: 'The tools census is short and honest. Docker is the standard tool: it builds images, runs containers, and manages the layers below; its command line is the one every deployment pipeline speaks. Podman is the rootless alternative — command-line compatible, so substituting podman for docker in any example still runs it, but with no daemon and no superuser requirement: it fences containers as an ordinary user, with different isolation techniques underneath. LXC is the earlier family — the same kernel features under a plainer set of tools, with more manual setup (your own network interfaces, your own ID mappings) and more flexibility; the first versions of Docker were built on it. And Kubernetes is the orchestrator: many machines, many containers — it tracks which machines can run containers, starts, monitors and restarts them, wires their networking, and rolls out new image versions gracefully. Orchestration is to containers what scheduling is to processes: the manager, one level up, again.',
  },
  {
    kind: 'para',
    text: 'Now the census’s sharpest line, because it is the container’s whole speed story: the container shares the host kernel — there is NO guest kernel to boot. A virtual machine is a machine: power-on, firmware, bootloader, kernel initialization, services — the chapter 1 boot tour, every time, for every guest. A container is a process: the kernel is already running; creating a container means fencing a process tree and mounting its image — work measured like a process start, not like a boot. The namespace-plus-cgroup pair is the whole fence, and the fence’s price is a few kernel calls, not a machine’s worth of state. That speed is the container’s honest power — and the shared kernel that buys it is also the fence’s honest weakness. The final third prices that bill.',
  },
  {
    kind: 'para',
    text: 'What the fenced process sees as its world is the image: the container’s filesystem, delivered as a stack of layers. The pinned image has five, read from the top: app code — the application itself; app config — its settings, tuned per deployment; python runtime — the interpreter it runs on; distro base — the distribution’s userland; kernel-adjacent libs — the libraries closest to the kernel. Each layer is built once — one Dockerfile line per layer: the base image pulled, the runtime installed, the app copied in — and the stack is shared: every container started from the image reads those same five layers, however many containers there are. And the image never changes: a running container writes nothing into the stack it was started from. How both of those claims hold at once is the layer walk’s business, and the walk has one read rule and one write rule.',
  },
  {
    kind: 'figure',
    caption: 'The layer stack. Left: the pinned 5-layer image — app code atop app config atop python runtime atop distro base atop kernel-adjacent libs — with the fresh writable COW layer (the sixth, dashed) above it: the container’s, not the image’s. Right: the READ — open python walks top-down, first match wins: no python in the app-code layer, none in app config, FOUND at the python-runtime layer after 3 layers consulted; the two lower layers are never reached. Bottom: the WRITE rule — copy-up into the fresh 6th writable layer, later reads of the file stop at the top, and the 5-layer image itself stays immutable.',
    svg: os93LayerStackSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The layer lookup — one read rule, one write rule',
    lines: [
      { code: 'READ a path: start at the topmost layer', note: 'the walk is top-down, layer by layer' },
      { code: 'first match wins — stop', note: 'the python lookup: app code — no; app config — no; python runtime — FOUND, 3 layers consulted' },
      { code: 'WRITE a file: copy it up first', note: 'the file is copied into the fresh writable top layer — copy-on-write — then the write lands there' },
      { code: 'later lookups stop at the top', note: 'the copy shadows the lower-layer original: the same first-match rule' },
      { code: 'the image layers are never touched', note: 'the 5-layer image stays immutable — the writable layer is the container’s, discarded with it' },
    ],
    note: 'One law serves both directions: lookup order. The read walks it downward; the write exploits it — a copied-up file sits above the original, so it wins. Chapter 8’s PATH walk was the same law in a different directory: first match wins, and order is everything.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the layers.',
    steps: [
      'Take the pinned image — five layers from the top: app code, app config, python runtime, distro base, kernel-adjacent libs — plus the fresh writable layer the container adds above them all (the sixth, the container’s own, never the image’s).',
      'So, the READ: the fenced process opens the python interpreter’s path, and the lookup walks downward — app code holds no python; app config holds no python; the python-runtime layer holds it: first match wins, and the walk stops, having consulted 3 layers.',
      'Now, the two lower layers — distro base, kernel-adjacent libs — are not consulted for THIS lookup: the first-match rule stopped the walk at the runtime layer, exactly as chapter 8’s PATH walk stopped at /usr/bin and never reached /bin.',
      'Check a WRITE: the process edits a config file that lives in the app-config layer — the write COPIES the file up into the fresh writable sixth layer and writes the copy; the original in the image layer is never touched.',
      'Hence the immutability: every later read of that file finds the writable layer’s copy first — first match, again — so the container’s world is its own while the 5-layer image underneath stays exactly what it was; throw the container away and the sixth layer goes with it.',
    ],
    answer: 'READ: app code — no, app config — no, python runtime — FOUND (3 layers consulted, first match wins). WRITE: copy-up into the fresh 6th writable layer; the image’s five layers stay immutable.',
  },
  {
    kind: 'para',
    text: 'The fence, then, is cheap exactly where the machine is expensive: no kernel to boot, no round trip to pay, no pages to duplicate beyond one shared stack of layers. But cheap is not free, and the fence’s price is paid in the coin this chapter cares about most — isolation. The final third prices that bill, walks the JVM pole where virtualization moves from the instruction set up to the application binary interface, and hands the deployment story onward to the book it belongs to.',
  },
]
