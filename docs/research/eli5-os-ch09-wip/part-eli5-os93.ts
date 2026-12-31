import type { Block, Lesson } from '../../src/data/library/types'
export const blocks93a: Block[] = [
  { kind: 'heading', text: 'The Manager Managed' },
  {
    kind: 'para',
    text: 'Chapter 1 built this book’s first definition. An operating system is the manager standing between programs and the machine. It multiplexes processors among processes — it shares the real processor out like turns on a swing. It fences memory into private worlds, like bedrooms with doors. It presents each program an interface simpler and safer than the hardware itself. This lesson performs that definition one level up. A **virtual machine** is a whole machine presented to an operating system the way the operating system presents a machine to a process. Think about that mirror for a moment. The program doing the presenting — the **virtual machine manager**, the **VMM**, also called the **hypervisor** — plays to the guest operating system exactly the role the guest plays to its processes. The hypervisor multiplexes real CPUs among virtual machines. It fences real memory into guest-sized worlds. It presents each guest a machine simpler and safer than the hardware itself. The book’s own name for the arrangement is this lesson’s title: the manager managed.',
  },
  {
    kind: 'para',
    text: 'Now the definition census, stated once and plainly. Picture one big building where many families live. Each family locks its own door and feels the whole place is its own house. One building behaving as many little houses — that is the shape of **virtualization**: one machine presented as many — several execution environments, each believing it runs on private hardware — or, dually, many machines presented as one. The machine underneath is the **host** — your real house, the one that holds the sleepover. The operating system inside the illusion is the **guest**, and it is usually an unmodified system: it installs, boots and runs exactly as it would on metal. Why so trusting? Because the census’s load-bearing clause is fidelity of interface — the VMM provides the guest an interface identical to that of the bare machine. Identical is a strong word, and it is the right one. The guest is a full operating system with its own kernel, its own processes and its own device drivers. So the illusion must hold at every level the guest knows how to inspect, from the flags register to the network card. One program’s job is to keep that word true.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The virtual machine, defined',
    text: 'A virtual machine is a software-built copy of a computer — CPU, memory, disks, network interfaces — on which an operating system runs as a guest. The host is the underlying hardware system that runs the virtual machines (and, in the hosted designs below, the operating system beneath the VMM as well). The VMM, or hypervisor, creates and runs guests by providing an interface identical to the bare machine. Virtualization is the general move — one machine presented as many, or many as one; chapter 6’s virtual memory was this same move applied to memory alone. In five-year-old words: a virtual machine is a pretend computer you build out of software inside your real one — the pretend computer has its own CPU, its own memory, its own disks and its own network, and a whole operating system lives inside it as the guest. The host is the real computer holding all the pretend ones, like your house holding a sleepover. The VMM is the manager who builds each pretend computer and answers every hard question for it. Virtualization is the trick itself — one thing presented as many, or many as one — and your computer already played that trick on its memory in chapter 6.',
  },
  {
    kind: 'para',
    text: 'Where does the manager itself stand? Ask it like a bedtime question: where does the babysitter sleep? That question sorts the whole subject into a ladder of three types, and the ladder deserves its figure before any rung is priced. A **type 0 hypervisor** is a firmware partition: the manager is encoded in firmware and loaded at boot — it lives in the house’s foundation and wakes before anyone else — and it carves the machine into partitions with resources dedicated to each. IBM’s LPAR and Oracle’s LDOM are the named witnesses. A **type 1 hypervisor** is bare-metal: the manager is itself a special-purpose operating system running directly on the hardware, and the guests are its tenants — the babysitter lives in the house and runs it. Xen, Hyper-V, KVM and vSphere ESXi are the named witnesses. A **type 2 hypervisor** is hosted: the manager is an ordinary application riding a host operating system — a babysitter who visits from next door and rents a room. VirtualBox and VMware Workstation are the named witnesses, and VirtualBox is the example this book’s practice chapters have already put in your hands. The middle third of this lesson climbs the ladder rung by rung; the figure fixes the shape now.',
  },
  {
    kind: 'figure',
    caption: 'The type ladder. Three placements of the manager over one shared hardware band. Type 0 — the firmware partition: guests one per partition on dedicated CPUs, memory and I/O; the hypervisor encoded in firmware and loaded at boot; the creation fails if the two vCPUs are not free (IBM LPAR · Oracle LDOM). Type 1 — bare-metal: whole operating systems as guests on a hypervisor that is itself a special-purpose OS on the metal — the OS runs inside the VMs (Xen · Hyper-V · KVM · vSphere ESXi). Type 2 — hosted: the guest a whole OS with its own virtual hardware, the VMM an ordinary application on a host OS that does not know virtualization is happening (VirtualBox · VMware Workstation).',
    svg: os93TypeLadderSvg(),
  },
  {
    kind: 'para',
    text: '“Identical” in that definition is not an adjective. It is a technical claim, and it got its formal bar from Popek and Goldberg in 1974. Their census names three requirements, and you can check each one like a teacher checking homework. **Fidelity**: a VMM provides an environment for programs essentially identical to the original machine — anything a program could observe on the hardware it must observe the same way on the virtual machine. If the guest looks out the window, the view must be true. **Performance**: programs running in that environment show only minor decreases — the machinery below must not tax ordinary execution. Pretending must not make everything crawl. **Safety**: the VMM is in complete control of system resources — the guest may use what it was given and nothing else. The guest plays only in its own yard. Every technique in this lesson is a different answer to the same three demands. And every honest weakness met later in the chapter is one of the three bent: the container, for instance, bends fidelity on purpose and says so.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'host', def: 'the underlying hardware system that runs the virtual machines — and, in the hosted designs, the operating system beneath the VMM as well; the real house that holds the sleepover.' },
      { term: 'guest', def: 'the operating system, with its processes, running inside the illusion — usually an unmodified system that believes it owns the machine.' },
      { term: 'VMM (hypervisor)', def: 'the program that creates and runs virtual machines by providing the guest an interface identical to the bare machine — the manager of the pretend computers.' },
      { term: 'virtualization', def: 'the general move — one machine presented as many, or many as one; virtual memory was the move applied to memory alone (chapter 6). One building behaving like many little houses.' },
      { term: 'the Popek and Goldberg bar', def: 'the 1974 formal requirements — fidelity (an essentially identical environment), performance (only minor decreases), safety (the VMM in complete control of system resources); the three checks every pretender must pass.' },
    ],
  },
  { kind: 'heading', text: 'The History: Born on the Mainframe, Cheap, Gone, Back' },
  {
    kind: 'para',
    text: 'Machine virtualization is old enough to be the grandparent of most of this book’s subject matter. The idea was born on the IBM mainframes, and CP/67 is the ancestor — the system that divided one physical machine into multiple virtual machines, each running its own operating system concurrently. Picture one enormous house with one kitchen. CP/67 gave every family living there its own pretend kitchen, all working at the same time. The immediate users ran a small single-user interactive system inside their private machines. So the mainframe’s owner bought one computer and sold the experience of many — note carefully, that is the cloud’s business model before its time. The hard problem was disks: a physical machine with too few real drives for its guests. The fix was virtual disks — **minidisks** — allocated as many tracks on the physical spindles as each pretend drive needed, identical to the real thing in every respect but size. Every trick in this lesson, from the virtual CPU to the virtual network interface, is that first trick generalized.',
  },
  {
    kind: 'para',
    text: 'Then the idea collapsed, and the collapse teaches as much as the birth. Through the 1980s, minicomputers and then cheap personal computers ate the market in which time-shared mainframes had ruled. Think of it like the one good swing in the park: once every child has a swing of their own, nobody lines up to share. If every department could afford its own machine, nobody needed to slice one machine into many. So virtualization retreated to the mainframe world and stayed there for years. Most systems could not support it, and the broader market remembered it — when it remembered it at all — as a mainframe eccentricity. The retreat deserves one honest sentence rather than a shrug: the hardware of the day did not make the traps real, and faking them by software was engineering nobody would pay for on a machine cheap enough to simply buy twice. Ideas do not die when they are wrong. They die when their economics do.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1998 return',
    text: 'By the late 1990s the x86 line — common, fast, rich in features — was the machine everyone actually owned, and virtualizing it was considered impossible. The next section shows exactly why: the popf instruction does not trap in user mode. Then came the return, and it came from VMware: **binary translation**, which rewrote the guest’s privileged instructions on the fly and made x86 virtualization practical — the move that launched the industry this lesson walks. Xen answered from the same moment with the other road, **paravirtualization**: change the guest so the impossible trap is never needed. Every idea in computing gets cheap and comes back. The mainframe’s trick returned as the data center’s operating principle.',
  },
  {
    kind: 'para',
    text: 'Hold the return as a lens, because this chapter will use it twice more. Mainframe time-sharing begat the microcomputer. The microcomputer’s local networks begat the cloud. And the cloud is virtualization by another name, run at a scale the mainframe never imagined. When a later section hands the deployment story onward to the Cloud Computing book, the hand-off is a return ticket: the idea was born on rented machines, and it came back as the way machines are rented. Even the container, this lesson’s second half, is the same return in miniature — the old **chroot** jail and the kernel’s resource limits, generalized into namespaces and cgroups once the kernels caught up with the idea. The history census in one line: born on the IBM mainframes (CP/67 the ancestor), collapsed in the 1980s (minicomputers, cheap PCs), returned in 1998 (VMware, binary translation on the x86).',
  },
  { kind: 'heading', text: 'The Building Blocks: Making the Trap Real' },
  {
    kind: 'para',
    text: 'Now the engine room — and chapter 1 stands behind it. A dual-mode machine has two privilege states, **kernel mode** and **user mode**. Lesson 9.1 sharpened the census on the x86: kernel ring 0, user ring 3, with the crossings between them as gates — the syscall instruction, traps, interrupts. Think of two rooms with a guarded door between them: only one room may touch the machine’s real controls. Now pose the virtualizer’s problem on that machine. The guest is an operating system, and operating systems run in kernel mode. But it is not safe to let guest kernel code run in physical kernel mode. Why not? A guest that really owned ring 0 would really own the machine — every other guest’s memory included. So the guest kernel must run in physical user mode while believing it runs in kernel mode. The virtual machine therefore needs a virtual user mode and a virtual kernel mode — and both of them live in physical user mode. Everything the guest does that would cross modes on real hardware must still cross modes on the virtual machine, or the illusion dies.',
  },
  {
    kind: 'para',
    text: '**Trap-and-emulate** is the classic answer, and its loop is short enough to state in one breath. Picture a classroom. Most of what a child does needs no permission — reading, counting, drawing — and it just happens. Everything the guest does that needs no privilege — arithmetic, loads, stores, branches — executes natively on the real CPU at full speed. When the guest kernel attempts a privileged instruction, that is the raised hand: the attempt is an error in physical user mode, and errors trap — control crosses a gate into the VMM. The VMM inspects what was attempted, performs the equivalent action safely on the guest’s behalf, updates its records, and returns control to the guest, which resumes believing its instruction simply worked. The records deserve their own name: the VMM keeps one **VCPU** per guest. It is the CPU state as the guest believes it to be — its mode and flags and pointers — loaded and saved at every context switch exactly the way chapter 2’s PCB carries a process. The guest thinks it changed the hardware’s flags. The hardware never moved. The VCPU did.',
  },
  {
    kind: 'algorithm',
    title: 'Trap-and-emulate — the loop as the VMM runs it',
    lines: [
      { code: 'run the guest in physical user mode', note: 'virtual user mode and virtual kernel mode both live in physical user mode' },
      { code: 'on a privileged attempt: let it trap', note: 'the attempt is an error in user mode — the gate opens into the VMM' },
      { code: 'inspect the attempt against the VCPU', note: 'the VCPU holds the guest’s believed CPU state — what the guest thinks the hardware now looks like' },
      { code: 'emulate: perform the action safely', note: 'update the VCPU and the real machine so the effect the guest intended comes true — and only that effect' },
      { code: 'return control to the guest', note: 'the guest resumes — fidelity kept; the toll was paid in time' },
    ],
    note: 'Nonprivileged instructions never leave the guest — native speed, no tax. Every privileged instruction pays the trap-emulate-return toll, and on a guest whose kernel is privilege-hungry, that toll is the whole performance story.',
  },
  {
    kind: 'figure',
    caption: 'The building blocks in four bands. Band 1 — trap-and-emulate: the guest kernel tries privilege, the attempt traps, the VMM emulates it and control returns, fidelity kept. Band 2 — the x86 honesty: popf in user mode replaces only some flags and raises NO trap (the crossed arrow), so the VMM never gains control and pure trap-and-emulate fails. Band 3 — binary translation, the 1998 VMware answer: the VMM scans the guest’s upcoming instructions, rewrites the special ones as safe sequences, and caches each translation. Band 4 — hardware virtualization: Intel VT-x · AMD-V give the CPU root and nonroot modes; the guest runs in nonroot and a privileged attempt exits to root — the traps made real again.',
    svg: os93BuildingBlocksSvg(),
  },
  {
    kind: 'para',
    text: 'Now the x86 honesty, stated plainly: the scheme above requires that every privileged instruction trap, and the x86 has instructions that do not. Meet a child who answers “done!” while quietly doing only half the chore — and never raises a hand. The census example is **popf**, which loads the flag register from the stack. In kernel mode it replaces all the flags. In user mode it replaces only some and silently ignores the rest — and no trap is generated. Follow the consequence to its end. The guest kernel executes popf expecting to set its flags. The hardware quietly does half the job. No gate opens. The VMM never learns the instruction ran. The illusion is not slower now — it is wrong. And an operating system running on wrong flags is a crash looking for a place to happen. Instructions of this family are why, as late as 1998, virtualizing the x86 by trap-and-emulate was called impossible rather than merely hard.',
  },
  {
    kind: 'para',
    text: 'The 1998 answer stopped waiting for raised hands and rewrote the homework instead. In **binary translation**, whenever the VCPU is in virtual kernel mode, the VMM reads the next few instructions the guest is about to execute. It translates the special ones — the ones that would not trap — into replacement sequences that perform the equivalent safe action, touching the VCPU’s flag image rather than the hardware’s. Ordinary instructions are left alone and run natively, so the bulk of execution pays nothing. The engineering grace note is the **translation cache**: each rewritten instruction is cached after its first translation, and every later execution runs the cached copy. The rewrite is paid once per instruction, not once per execution. The technique is complex in implementation and one sentence in concept: if the machine will not bring the privileged instruction to you, go find it in the guest’s code and change it before it runs.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The traps become real — Intel VT-x · AMD-V',
    text: 'The third act is silicon. Intel’s **VT-x** and AMD’s **AMD-V** extended the CPU with modes built for the job — **root and nonroot** modes (AMD says host and guest). The guest runs in nonroot, where a privileged attempt does exactly what trap-and-emulate always wanted: it exits to root, where the VMM waits, handles it, and returns. The raised hand now rings a bell all by itself. Guest CPU state can be loaded and saved by the hardware itself at the crossings. With the silicon finally cooperating, binary translation retired — and the 1974 bar of fidelity, performance and safety is enforced by the same hardware that once broke it. The lesson generalizes: the more the hardware helps, the thinner the VMM can be.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'trap-and-emulate', def: 'the classic loop — the guest’s privileged instruction traps to the VMM, which emulates the action on the guest’s behalf and returns control; the raised hand, answered for you.' },
      { term: 'VCPU', def: 'the VMM’s per-guest record of CPU state as the guest believes it to be — mode, flags, pointers — chapter 2’s PCB, virtualized: the guest’s own notebook of its machine.' },
      { term: 'special instructions', def: 'the x86 instructions that do not trap in user mode (popf is the census example) — the ones trap-and-emulate cannot see and binary translation must rewrite.' },
      { term: 'binary translation', def: 'the x86 workaround — the VMM rewrites the guest’s special instructions into equivalent safe sequences and caches each translation; VMware’s 1998 move, rewriting the homework before it is read.' },
      { term: 'hardware virtualization', def: 'CPU support for virtualization — Intel VT-x, AMD AMD-V: root and nonroot modes that make a privileged attempt exit to the VMM, the traps real again.' },
    ],
  },
  { kind: 'heading', text: 'The Benefits and the Life Cycle' },
  {
    kind: 'para',
    text: 'Why pay for any of this machinery? The benefits census has five answers, and **consolidation** leads it. Most servers idle most of the time — like five ovens in five kitchens, each used ten minutes a day. Virtualization lets several lightly used systems move onto one well-used box — the **physical-to-virtual conversion** — so the hardware that ran one workload now runs many, and the room full of half-idle machines becomes one machine with a queue. **Migration** follows, and it is the same trick wearing different clothes: to its host, a VM is a file — a disk image plus configuration — and what is a file can be copied. Copy the guest to move it. Copy it to a second site to survive the first burning down. Copy it while it runs — **live migration** — to empty a host for repairs without anyone’s session noticing. **Sandboxing**: test the risky change on a disposable copy, snapshot it, reset it, throw it away. System development stops being a midnight activity, because the machine under development is nobody’s only machine. And multiple operating systems on one machine — the student’s workstation running several guests at once, which is how this book’s practice chapters would have you try a foreign system without repartitioning anything.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'consolidation — several lightly used systems onto one well-used box; the data center’s founding economy',
      'migration — a VM is a file: copy it, move it, even while it runs (live migration); the state travels with it',
      'sandboxing — test on a disposable copy; snapshot, reset, discard; the research machine nobody else depends on',
      'disaster recovery — the same file trick pointed at a second site: copy the guest, resume the service',
      'multiple operating systems on one machine — several guests at once on one workstation',
    ],
  },
  {
    kind: 'para',
    text: 'The life cycle census follows, because every benefit above is a move in it. **Create**: the creator hands the VMM parameters — the number of vCPUs (two, say), an amount of memory, disk space, and networking details such as one network interface that gets its address via DHCP. It is a recipe card, and the VMM builds the machine to those parameters. **Clone**: create from an existing one — copy the image, give the copy a new name and address, boot an identical guest. Copying a coloring page is easier than drawing a new one. **Delete**: the VMM first frees the used disk space, then removes the configuration — it forgets the machine. Compare the physical loop — procure, rack, cable, install, decommission — and the virtual loop’s speed explains both its fame and its warning: a machine that can be created in a minute is created endlessly, and nobody remembers why each one exists. The warning gets its own name below.',
  },
  {
    kind: 'para',
    text: 'The census’s first honest refusal belongs here. On a type 0 hypervisor the resources are dedicated — the firmware partition hands each guest real CPUs, real memory, real devices. There is no pretending about who owns the toys, so the creation checks are hard: if there are not two virtual CPUs available and unallocated, the creation of the two-vCPU example fails outright. Other types multiplex instead: their vCPUs are scheduled onto physical CPUs, and their memory is overcommitted — the ledger of the middle third prices that — so creation rarely refuses for lack of silicon. The refusal is not a defect; it is type 0’s nature. It partitions rather than pretends. An operating system in a type-0 partition really has the hardware it believes it has, which is why such a guest can itself be a hypervisor — the partitions are close enough to the metal to nest.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The sprawl warning',
    text: 'Ease of creation is a two-edged ledger. Virtual machine sprawl is the state in which there are so many VMs on a system that their use, history and state become confusing and difficult to track — machines nobody owns, running services nobody remembers, snapshots stacked on snapshots. In five-year-old words: you build pretend houses so easily that soon the whole floor is full of them, and nobody can say which house is whose, who lives there, or what is still running inside. The honest discipline is the delete stage: freeing the disk and forgetting the configuration is a lifecycle move, not an afterthought. The container world meets its own cousin of this warning — image sprawl — in this lesson’s final third. The disease travels with the cure.',
  },
  {
    kind: 'para',
    text: 'The machinery is assembled: the trap, the translation, the silicon that made the traps real; the benefits and the loop that delivers them; the ladder previewed in the opening figure. What remains? Climb the ladder rung by rung — the census of the three types, each priced honestly, with the round trip that explains why the data center chose bare metal. Then price the two engines the modern machine room actually runs on: the **overcommit ledger**, which lets one host promise more memory than it owns, and the **container fence**, which asks whether the whole machine needs virtualizing at all. One crossing at a time.',
  },
]

// ---------------------------------------------------------------------------
// 93 part part-os93-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.3, part b — Virtual Machines: the Manager Managed ====================
// Figure builders: THE OVERCOMMIT LEDGER (16-GB host vs three 8-GB guests, the dedup saving) + THE LAYER STACK (the 5-layer image, the read walk, the COW write layer).

function os93OvercommitSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const guestBars = [0, 1, 2]
    .map(
      i =>
        `<rect x="60" y="${104 + i * 48}" width="280" height="34" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="74" y="${125 + i * 48}" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>guest ${i + 1} — 8 GB configured</text>`
    )
    .join('\n  ')
  const dedupBlocks = [0, 1, 2]
    .map(
      i =>
        `<rect x="${100 + i * 80}" y="288" width="70" height="30" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/>
  <text x="${135 + i * 80}" y="308" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>2 GB</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The overcommit ledger. A green host bar of 16 GB physical memory. Below it three guest bars, each configured for 8 GB — 3 times 8 equals 24 GB promised, the overcommit ratio 24 divided by 16 equals 1.5, with the honest claim spelled out: not that 24 fits in 16, but that the guests will not touch all their pages at once. The dedup panel: the identical 25% of each guest’s 8 GB — 2 GB per guest — merges from three copies into one, saving 4 GB; the physical footprint falls from 24 GB to 20 GB, still over the 16 GB the host owns." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93oA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE OVERCOMMIT LEDGER — 24 GB PROMISED ON A 16-GB HOST</text>

  <rect x="60" y="42" width="560" height="40" rx="6" fill="#2563eb"/>
  <text x="340" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${halo} ${F}>the host — 16 GB physical memory</text>

  ${guestBars}

  <rect x="352" y="100" width="382" height="142" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="366" y="124" font-size="12" font-weight="700" fill="#7c3aed" ${halo} ${F}>configured total: 3 × 8 GB = 24 GB</text>
  <text x="366" y="146" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>the overcommit ratio: 24 / 16 = 1.5</text>
  <text x="366" y="168" font-size="10" fill="#334155" ${F}>the claim is not that 24 fits in 16 —</text>
  <text x="366" y="184" font-size="10" fill="#334155" ${F}>it is that the three guests will not touch</text>
  <text x="366" y="200" font-size="10" fill="#334155" ${F}>all their pages at the same moment</text>
  <text x="366" y="226" font-size="10" fill="#64748b" ${F}>the honest lever behind cloud oversubscription</text>

  <rect x="60" y="250" width="674" height="112" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="397" y="272" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE DEDUP LEDGER — KSM-STYLE PAGE SHARING</text>
  ${dedupBlocks}
  <text x="230" y="340" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>the identical 25% of each guest’s 8 GB = 2 GB per guest</text>
  <line x1="336" y1="303" x2="424" y2="303" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93oA)"/>
  <text x="380" y="284" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>3 copies → 1</text>
  <rect x="424" y="288" width="70" height="30" rx="5" fill="#2563eb"/>
  <text x="459" y="308" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff" ${F}>one copy</text>
  <text x="516" y="298" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>3 × 2 GB → 1 × 2 GB</text>
  <text x="516" y="320" font-size="13" font-weight="700" fill="#7c3aed" ${halo} ${F}>saves 4 GB</text>

  <rect x="60" y="374" width="674" height="42" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="397" y="392" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the physical footprint falls 24 → 20 GB — still over the 16 GB the host owns</text>
  <text x="397" y="410" text-anchor="middle" font-size="10" fill="#334155" ${F}>the ledger rides on idle pages — and on the VMM’s power to reclaim them when the bet sours</text>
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
      return `<rect x="40" y="${y}" width="300" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="52" y="${y + 18}" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="52" y="${y + 34}" font-size="9.5" fill="#334155" ${F}>${note}</text>`
    })
    .join('\n  ')
  const probes = layers
    .map(([, , probe], i) => {
      const y = 96 + i * 50
      const hit = i === 2
      const skipped = i > 2
      return `<rect x="380" y="${y}" width="334" height="32" rx="6" fill="${hit ? '#e2e8f0' : '#e2e8f0'}" stroke="${hit ? '#7c3aed' : '#94a3b8'}" stroke-width="${hit ? 1.8 : 1.1}"${skipped ? ' stroke-dasharray="4 3"' : ''}/>
  <text x="392" y="${y + 21}" font-size="${hit ? 10.5 : 10}" font-weight="${hit ? 700 : 400}" fill="${hit ? '#7c3aed' : skipped ? '#64748b' : '#334155'}" ${halo} ${F}>${probe}</text>`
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
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LAYER STACK — A 5-LAYER IMAGE, FIRST MATCH WINS</text>

  <rect x="40" y="40" width="300" height="44" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="6 3"/>
  <text x="52" y="58" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>6 · the writable COW layer</text>
  <text x="52" y="74" font-size="9.5" fill="#64748b" ${F}>fresh — the container’s writes land here</text>

  ${stack}
  ${connectors}

  <rect x="380" y="40" width="334" height="44" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="392" y="58" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>THE READ — open python</text>
  <text x="392" y="74" font-size="9.5" fill="#334155" ${F}>walks top-down; first match wins</text>

  ${probes}

  <rect x="40" y="350" width="694" height="60" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="387" y="372" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>THE WRITE — copy-up: the file is copied into the fresh 6th writable layer (copy-on-write)</text>
  <text x="387" y="392" text-anchor="middle" font-size="10" fill="#334155" ${F}>later reads of that file stop at the top — first match again; the 5-layer image itself stays IMMUTABLE</text>
</svg>`
}

export const blocks93b: Block[] = [
  { kind: 'heading', text: 'The Type Census: A Ladder of Three' },
  {
    kind: 'para',
    text: 'Begin at the rung nearest the metal. A type 0 hypervisor is a hardware feature: the manager is encoded in the firmware and loaded at boot. It lives in the house’s foundation and wakes up before anybody else. It has carried other names for years — partitions, domains — because that is what it does: it splits the machine into partitions, each handed dedicated CPUs, dedicated memory, dedicated I/O. IBM’s LPAR and Oracle’s LDOM are the named witnesses. Two consequences follow from dedication. First, the guest’s belief is true. An operating system in a type-0 partition really has the hardware it believes it has, so the fidelity bar is nearly free, and many implementation details that plague the other types simply never arise. Second, the feature set is smaller. Hardware does partitioning well, but it does not provide the rich services a software manager can — and the refusal stands as the rung’s signature: the creation fails if the resources are not free, as the life-cycle census showed with the two vCPUs. The type-0 honesty in one line: partition, do not pretend.',
  },
  {
    kind: 'para',
    text: 'The middle rung is the data center’s choice. A type 1 hypervisor is a special-purpose operating system that runs natively on the hardware. But instead of providing system calls and interfaces for running programs, it creates, runs and manages guest operating systems. The phrase deserves a slow read, so read it slowly: the OS runs inside the VMs the hypervisor owns. The babysitter is the house itself, and the families live inside rooms the babysitter runs. Xen, Hyper-V, KVM and vSphere ESXi are the named witnesses. The family has a split worth knowing: some are hypervisors first (Xen, ESXi), while others are general-purpose operating systems that grew VMM features — Hyper-V inside Windows Server, KVM inside Linux — and count as type 1 all the same. Because a type-1 hypervisor is an operating system, it must do the operating system’s whole job: CPU scheduling, memory management, I/O management, protection, even security. It implements the device drivers itself, since nothing else is there to do it. Administrators prize it for consolidation and live migration, and the price is learning a new manager’s tools and methods.',
  },
  {
    kind: 'para',
    text: 'The top rung is the one you may have already held. A type 2 hypervisor is an application, running on a standard operating system and providing VMM features to guests from there. VirtualBox, VMware Workstation and Fusion, Parallels are the named witnesses, and VirtualBox is the practice pole’s example. To the host, the VMM is just another process; the host does not even know that virtualization is happening inside it — the way a house never notices that a cardboard castle in the living room is a whole pretend world. The guest sees virtual hardware — a virtual CPU, virtual memory, virtual disks that are really files on the host’s filesystem, a virtual network interface. The guest installs drivers for that hardware the way it would for any machine. The practice chapters’ mouse-coordination driver, which hands the pointer between the guest’s window and the host’s desktop, is the same bridging idea at human scale. The limits are the mirror image of the convenience: a standard user cannot always reach the hardware-assistance features, and performance is the poorest of the three types — for a reason the round trip below prices exactly.',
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
    text: 'Two side techniques complete the census, and honesty demands they be called side techniques, not types. **Paravirtualization** modifies the guest: the guest KNOWS it is virtualized and cooperates with the VMM for efficiency. Instead of faithful emulations of real hardware it gets clean, simple device abstractions, and instead of traps the CPU cannot raise it makes a **hypercall** into the VMM for page-table changes. Remember the definition census: the VMM provides an interface identical to the bare machine. Paravirtualization is the census’s pinned exception — the interface is similar, not identical, and the guest is ported to it. Xen led the technique before hardware assistance made the full illusion cheap again, and the type-0 world still uses it when a partition must be told that its hardware changed. **Full emulation** sits at the other pole: the guest was compiled for a different CPU entirely, so every single instruction is translated — a machine that runs another machine’s binaries, at a heavy discount in speed. Virtualization shares a CPU’s instruction set and intercepts privilege. Emulation does not even share that. It is the honest end of the ladder: no metal at all.',
  },
  {
    kind: 'para',
    text: 'Now price the type-2 world’s performance honesty, because it explains the data center’s type-1 loyalty better than any feature list can. The mode-crossing census is our own, and it counts gates — 9.1’s word for the guarded paths between privilege levels. Set the scene, like passing a note in school: a program inside a type-2 guest issues one system call, an ordinary read of an ordinary file. On a native machine that call crosses exactly one boundary — user mode into kernel mode, once each way. In the hosted world there are two managers stacked, the guest kernel and the host kernel, with the VMM hanging between them as a process. Walk the request down that ladder, counting every gate it passes.',
  },
  {
    kind: 'derivation',
    title: 'The four-crossing round trip',
    statement: 'A program inside a type-2 guest issues one system call. Count the mode crossings, door to door, and read the total as the hosted world’s performance price.',
    steps: [
      { label: 'Trap 1 — into the guest kernel', formula: 'guest user \\to guest kernel', explanation: 'the guest program runs in guest user mode; the syscall instruction is a gate, and trap 1 carries the call into the guest kernel — a kernel that believes, and must believe, that it owns the machine.' },
      { label: 'Exit — into the VMM', formula: 'guest kernel \\to VMM (host user)', explanation: 'the guest kernel services the call by touching its devices, but its privileged attempts cannot run in physical kernel mode. They trap out to the VMM — an ordinary process in the host’s user space.' },
      { label: 'Trap 2 — into the host kernel', formula: 'VMM \\to host kernel', explanation: 'to actually reach the disk, the hosted VMM performs the privileged work by making a system call of its own. Trap 2 carries it into the host kernel — the only code in this picture running in real kernel mode.' },
      { label: 'The return doubles it', formula: '2 \\times 2 = 4', explanation: 'the reply climbs the same ladder — host kernel to VMM to guest kernel to guest user — so the two forward crossings are paid a second time on the way back. The note comes home through every door it went out through.' },
    ],
    result: 'Door to door, one syscall in a hosted guest pays $2 \\times 2 = 4$ mode crossings. The host-kernel leg exists only because a hosted VMM is a process. Remove it — put the VMM on the metal itself — and the call pays one crossing fewer. That is the census behind the type-1 world.',
  },
  {
    kind: 'para',
    text: 'Read the census in 9.1’s language and it sharpens into a design argument. Every crossing is a gate, and gates cost time. Each trap is a mode switch, a context switch, a cache suddenly full of someone else’s data. The hosted world stacks two managers, so every privileged act crosses two ladders — the guest’s and the host’s — and the tax is paid per call, all day, on every guest on the machine. The type-1 hypervisor removes the host-kernel leg: there is no host operating system standing between the VMM and the metal, which is one crossing fewer per call. At data-center scale, that difference pays for itself. The census’s quiet thesis: the three types are not a taxonomy of taste. They are a pricing of gates.',
  },
  {
    kind: 'para',
    text: 'The type census priced the CPU story. The data center’s other honest trick is memory. Its ledger is our own arithmetic: a host that promises more memory than it owns, on the bet that the guests will not all demand their pages at once — like promising four friends cookies you can only just afford, because they never all get hungry at once. The bet has numbers, and the numbers deserve their own section.',
  },
  { kind: 'heading', text: 'The Overcommit Ledger' },
  {
    kind: 'para',
    text: 'Consolidation put three guests on a host sized for fewer, and memory is where the arithmetic gets honest. A 16-GB host runs three guests, each configured for 8 GB. The host has promised 24 GB against 16 GB of physical memory — an overcommit ratio of $24/16 = 1.5$. Say it in cookies: you own 16 cookies, you promise 24, because you are sure not everyone eats their share at once. The promise is neither a lie nor magic; it is a bet, and the bet has three legs. First, guests do not touch all their memory at once — an idling guest is mostly untouched pages, exactly as an idling process was mostly evicted frames in the multiprogramming world of chapter 3. Second, the VMM holds levers to reclaim memory when pressure rises. Chapter 6’s page tables return one level up here: the guest maintains page tables as if it owned physical memory, while the VMM keeps shadow (nested) tables translating the guest’s addresses to real ones — an indirection the VMM can act through without the guest’s help. It can move a guest’s pages behind its back. It can push a guest to free pages of its own — the **balloon trick**: a pseudo-device driver inside the guest that allocates and pins pages until the guest feels the pinch and releases others. Third, the guests share more than anyone promised. Three guests running the same operating system hold the same kernel text and the same libraries, page after identical page — and memory that is identical need not be duplicated. That third leg has its own ledger, and the figure draws the whole account.',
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
      { label: 'The promise', formula: '3 \\times 8 = 24', explanation: 'three guests each promised 8 GB: the host has promised 24 GB of memory while owning 16 GB. That gap is the consolidation arithmetic that makes the ledger necessary.' },
      { label: 'The ratio', formula: '\\frac{24}{16} = 1.5', explanation: 'configured over physical — the overcommit ratio, the one number that says how hard the host is betting. A bigger number is a braver bet.' },
      { label: 'The shared quarter', formula: '0.25 \\times 8 = 2', explanation: 'a quarter of each guest’s resident memory is identical — same OS, same libraries — which is 2 GB per guest. Identical pages are twins, and twins can share.' },
      { label: 'The merge', formula: '3 \\times 2 \\to 1 \\times 2', explanation: 'kernel same-page merging keeps one copy of the shared 2 GB instead of three: three copies’ 6 GB falls to one copy’s 2 GB, a saving of 4 GB.' },
    ],
    result: 'The physical footprint falls from $24$ GB to $20$ GB — closer, and still over the $16$ GB the host owns: ratio $1.5$, dedup saving $4$ GB, and the rest of the promise still riding on idle pages.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the overcommit.',
    steps: [
      'Take the host first: 16 GB physical, and three guests each configured for 8 GB — the promises total $3 \\times 8 = 24$ GB, so the overcommit ratio is $24/16 = 1.5$: the host is betting half again beyond what it owns. Promised cookies: 24. Cookies in the tin: 16.',
      'So, state what the bet actually claims: not that 24 GB fits into 16 GB, but that the three guests will not touch all their pages at the same moment. That is the idle-page slack, the same slack every multiprogramming system since chapter 3 has traded on.',
      'Now, price the dedup: 25% of each guest’s 8 GB is identical — $0.25 \\times 8 = 2$ GB per guest — and KSM-style page merging folds the three copies of those pages into one: 6 GB of resident pages becomes 2 GB, a saving of 4 GB. Three identical plates become one plate.',
      'Check the honesty: the physical footprint is $24 - 4 = 20$ GB, and 20 GB is still more than the 16 GB owned. Dedup made the ledger closer, not solvent. If all three guests surge together, the VMM must reclaim (balloon, paging) or the host thrashes.',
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
    text: 'When a cloud sells a machine, it sells this ledger. The provider’s hosts are overcommitted — more memory promised to guests than exists in the rack — because most guests, most of the time, touch a fraction of their pages. The dedup of identical OS pages and the reclamation levers are what keep the bet solvent. The honesty cuts both ways. Your instance’s guaranteed performance is a policy question riding on this arithmetic, and a provider that never overcommits is selling idle pages at full price. The numbers this section priced — 24 on 16, ratio 1.5, the 4-GB dedup saving — are the cloud’s memory economics in miniature.',
  },
  { kind: 'heading', text: 'The Containers: The Fenced Process' },
  {
    kind: 'para',
    text: 'The second half of this lesson changes the question. Everything so far virtualizes the machine — CPU, memory, devices, the whole metal illusion — at the cost of booting a whole kernel per guest and paying the round trip on every privileged call. Now ask the deployment question honestly, the way a child asks it: does the workload need a different kernel at all? If every guest would run the same operating system, the same Linux, then the entire machine illusion is paying kernel-boot and memory-duplication costs to deliver something the host already has. The **container** is the answer to that honesty: not a virtual machine but a fenced process — a restricted runtime environment for a set of processes, fenced from everything on the system outside that environment. A fenced corner of the playground, not a whole new playground. The processes inside run on the host’s kernel, unmodified; only their views and their budgets are restricted. The fence, as the next two paragraphs price it, is exactly two kernel features: **namespaces** and **cgroups**.',
  },
  {
    kind: 'para',
    text: 'The first half of the fence fences what the processes can SEE. A **namespace** is a kernel feature that gives a process and its children a private view of one system resource — the view is isolated, not the resource itself. It is a blindfold drawn with its own little world; the drawn world is all you see. The census runs six. **pid**: a fresh process-ID space, in which the container’s first process sees itself as PID 1 — exactly the shell-as-PID-1 surprise the practice chapters found inside a container, where the process listing shows almost nothing else. **net**: its own network stack and interfaces — the bridge networking that gives each container an address on a private network behind the host. **mnt**: its own mount tree and filesystem root, the old chroot jail generalized. **uts**: its own hostname. **ipc**: its own inter-process-communication objects. **user**: its own ID mappings — the container’s root is not necessarily the host’s root, which is the rootless idea Podman builds on. Put the six together and the processes inside believe they are alone on the machine — the same belief a guest operating system has, delivered without a guest kernel.',
  },
  {
    kind: 'para',
    text: 'The second half of the fence fences what the processes can SPEND. Control groups — **cgroups** — are the kernel’s resource ceilings: a cgroup bounds how much CPU time the enclosed processes may consume, how much memory, how much I/O. It is a lunch box, not a bottomless pantry. Namespaces without cgroups would be a jail with an unlimited pantry: the processes could see nothing outside, yet still starve the machine they cannot see. The pair is the whole fence — the container census in one line: namespaces fence the views, cgroups fence the budgets, and nothing else is needed. Note what is absent from that sentence: no hypervisor stands anywhere in it. The fence is built from ordinary kernel features that chapter 2’s processes already run on, arranged around one process tree instead of around a machine.',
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
    text: 'The tools census is short and honest. **Docker** is the standard tool: it builds images, runs containers, and manages the layers below; its command line is the one every deployment pipeline speaks. **Podman** is the rootless alternative — command-line compatible, so substituting podman for docker in any example still runs it, but with no daemon and no superuser requirement: it fences containers as an ordinary user, with different isolation techniques underneath. **LXC** is the earlier family — the same kernel features under a plainer set of tools, with more manual setup (your own network interfaces, your own ID mappings) and more flexibility; the first versions of Docker were built on it. And **Kubernetes** is the orchestrator: many machines, many containers — it tracks which machines can run containers, starts, monitors and restarts them, wires their networking, and rolls out new image versions gracefully. Orchestration is to containers what scheduling is to processes: the manager, one level up, again.',
  },
  {
    kind: 'para',
    text: 'Now the census’s sharpest line, because it is the container’s whole speed story: the container shares the host kernel — there is NO guest kernel to boot. A virtual machine is a machine: power-on, firmware, bootloader, kernel initialization, services — the chapter 1 boot tour, every time, for every guest. A container is a process. The kernel is already running, so creating a container means fencing a process tree and mounting its image — work measured like a process start, not like a boot. The namespace-plus-cgroup pair is the whole fence, and the fence’s price is a few kernel calls, not a machine’s worth of state. That speed is the container’s honest power — and the shared kernel that buys it is also the fence’s honest weakness. The final third prices that bill.',
  },
  {
    kind: 'para',
    text: 'What the fenced process sees as its world is the **image**: the container’s filesystem, delivered as a stack of layers — think of a stack of clear plastic sheets, one on top of another. The pinned image has five, read from the top: app code — the application itself; app config — its settings, tuned per deployment; python runtime — the interpreter it runs on; distro base — the distribution’s userland; kernel-adjacent libs — the libraries closest to the kernel. Each layer is built once — one Dockerfile line per layer: the base image pulled, the runtime installed, the app copied in. And the stack is shared: every container started from the image reads those same five layers, however many containers there are. And the image never changes: a running container writes nothing into the stack it was started from. Can both claims really hold at once? Yes — and how is the layer walk’s business. The walk has one read rule and one write rule.',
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
      'Take the pinned image — five layers from the top: app code, app config, python runtime, distro base, kernel-adjacent libs — plus the fresh writable layer the container adds above them all. The sixth layer is the container’s own, never the image’s.',
      'So, the READ: the fenced process opens the python interpreter’s path, and the lookup walks downward, sheet by sheet. App code holds no python. App config holds no python. The python-runtime layer holds it: first match wins, and the walk stops, having consulted 3 layers.',
      'Now, the two lower layers — distro base, kernel-adjacent libs — are not consulted for THIS lookup: the first-match rule stopped the walk at the runtime layer, exactly as chapter 8’s PATH walk stopped at /usr/bin and never reached /bin.',
      'Check a WRITE: the process edits a config file that lives in the app-config layer. The write COPIES the file up into the fresh writable sixth layer and writes the copy; the original in the image layer is never touched.',
      'Hence the immutability: every later read of that file finds the writable layer’s copy first — first match, again. The container’s world is its own while the 5-layer image underneath stays exactly what it was; throw the container away and the sixth layer goes with it.',
    ],
    answer: 'READ: app code — no, app config — no, python runtime — FOUND (3 layers consulted, first match wins). WRITE: copy-up into the fresh 6th writable layer; the image’s five layers stay immutable.',
  },
  {
    kind: 'para',
    text: 'The fence, then, is cheap exactly where the machine is expensive: no kernel to boot, no round trip to pay, no pages to duplicate beyond one shared stack of layers. But cheap is not free. The fence’s price is paid in the coin this chapter cares about most — isolation. The final third prices that bill, walks the **JVM** pole where virtualization moves from the instruction set up to the application binary interface, and hands the deployment story onward to the book it belongs to.',
  },
]

// ---------------------------------------------------------------------------
// 93 part part-os93-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.3, part c — Virtual Machines: the Manager Managed ====================
// Figure builders: THE CONTAINER FENCE (namespaces + cgroups) + THE TYPE-2 ROUND TRIP (the 4 crossings) + THE VM LIFE CYCLE (create/run/clone/delete) — used as the lesson’s solution figures.

function os93ContainerFenceSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const nsChips = [
    ['pid', 'net'],
    ['mnt', 'uts'],
    ['ipc', 'user'],
  ]
    .map(
      (pair, r) =>
        pair
          .map((name, c) => {
            const x = 52 + c * 86
            const y = 120 + r * 28
            return `<rect x="${x}" y="${y}" width="78" height="22" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="${x + 39}" y="${y + 15.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
          })
          .join('\n  ')
    )
    .join('\n  ')
  const cgChips = ['CPU', 'memory', 'I/O']
    .map((name, i) => {
      const y = 120 + i * 28
      return `<rect x="560" y="${y}" width="140" height="22" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  <text x="630" y="${y + 15.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 392" role="img" aria-label="The container fence: a fenced process in the center — a restricted runtime environment, not a machine; namespaces on the left, the isolated views: pid, net, mnt, uts, ipc, user; cgroups on the right, the resource ceilings: CPU, memory, I/O; the shared host kernel band beneath — one kernel, no guest kernel to boot; and the honesty band: the shared kernel makes the fence one kernel bug thick, weaker than a VM wall, with the root container danger and image sprawl as the interest on that speed." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93fA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE CONTAINER FENCE — A PROCESS, FENCED TWO WAYS</text>

  <rect x="40" y="70" width="180" height="150" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="130" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo} ${F}>NAMESPACES</text>
  <text x="130" y="110" text-anchor="middle" font-size="9" fill="#64748b" ${F}>the isolated views</text>
  ${nsChips}

  <rect x="250" y="70" width="260" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="380" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo} ${F}>the container</text>
  <text x="380" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>a fenced PROCESS,</text>
  <text x="380" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>not a machine</text>
  <text x="380" y="160" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>its filesystem: the image layers</text>
  <text x="380" y="178" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>mounted as its root</text>

  <rect x="540" y="70" width="180" height="150" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="630" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo} ${F}>CGROUPS</text>
  <text x="630" y="110" text-anchor="middle" font-size="9" fill="#64748b" ${F}>the resource ceilings</text>
  ${cgChips}

  <line x1="220" y1="145" x2="246" y2="145" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93fA)"/>
  <line x1="540" y1="145" x2="514" y2="145" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93fA)"/>

  <rect x="40" y="244" width="680" height="60" rx="8" fill="#2563eb"/>
  <text x="380" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${halo} ${F}>the HOST KERNEL — one kernel, shared by every container on the machine</text>
  <text x="380" y="288" text-anchor="middle" font-size="10.5" fill="#ffffff" ${halo} ${F}>NO guest kernel to boot — the namespace + cgroup pair is the whole fence</text>

  <rect x="40" y="316" width="680" height="64" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="380" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE SHARED-KERNEL HONESTY — the fence is one kernel bug thick: isolation weaker than a VM’s wall</text>
  <text x="380" y="360" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the root/privileged container danger and the image-sprawl cousin are the interest on that speed</text>
</svg>`
}

function os93RoundTripSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const lanes: [string, string][] = [
    ['the guest user program', 'guest user mode — issues read()'],
    ['the guest kernel', 'guest kernel mode — really physical user mode'],
    ['the VMM', 'host user mode — an ordinary process to the host'],
    ['the host kernel', 'host kernel mode — the real syscall runs'],
  ]
  const laneBoxes = lanes
    .map(
      ([title, note], i) =>
        `<rect x="210" y="${44 + i * 82}" width="360" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="390" y="${66 + i * 82}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>${title}</text>
  <text x="390" y="${84 + i * 82}" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${note}</text>`
    )
    .join('\n  ')
  const fwdArrows = [0, 1, 2]
    .map(
      i =>
        `<line x1="610" y1="${100 + i * 82}" x2="610" y2="${126 + i * 82}" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93rA)"/>`
    )
    .join('\n  ')
  const retArrows = [0, 1, 2]
    .map(
      i =>
        `<line x1="170" y1="${290 - i * 82}" x2="170" y2="${264 - i * 82}" stroke="#d97706" stroke-width="1.6" marker-end="url(#os93rB)"/>`
    )
    .join('\n  ')
  const badge = (x: number, y: number, n: string) =>
    `<circle cx="${x}" cy="${y}" r="9" fill="#7c3aed"/>
  <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff" ${F}>${n}</text>`
  return `<svg viewBox="0 0 760 434" role="img" aria-label="The type-2 round trip: four lanes — the guest user program, the guest kernel, the VMM in host user mode, the host kernel. The request crosses down: trap 1 into the guest kernel, exit to the VMM, trap 2 into the host kernel — crossings 1 and 2. The reply climbs back — crossings 3 and 4. The ledger: 2 forward crossings times 2 directions equals 4; the type-1 world removes the host-kernel leg — one crossing fewer per call." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93rA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
    <marker id="os93rB" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TYPE-2 ROUND TRIP — ONE SYSCALL, 4 MODE CROSSINGS</text>

  ${laneBoxes}
  ${fwdArrows}
  ${retArrows}

  ${badge(610, 113, '1')}
  ${badge(610, 277, '2')}
  ${badge(170, 277, '3')}
  ${badge(170, 113, '4')}

  <text x="628" y="117" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>trap 1</text>
  <text x="628" y="199" font-size="9.5" fill="#d97706" ${halo} ${F}>exits to the VMM</text>
  <text x="628" y="281" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>trap 2</text>
  <text x="152" y="281" text-anchor="end" font-size="9.5" fill="#d97706" ${halo} ${F}>the reply</text>
  <text x="152" y="117" text-anchor="end" font-size="9.5" fill="#d97706" ${halo} ${F}>paid again</text>
  <text x="95" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${halo} ${F}>the reply</text>
  <text x="95" y="212" text-anchor="middle" font-size="9.5" fill="#d97706" ${halo} ${F}>crossings 3 and 4</text>
  <text x="690" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${halo} ${F}>the request</text>
  <text x="690" y="212" text-anchor="middle" font-size="9.5" fill="#d97706" ${halo} ${F}>crossings 1 and 2</text>

  <rect x="40" y="364" width="680" height="54" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="388" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>2 forward crossings × 2 directions = 4 — the return pays the two traps again</text>
  <text x="380" y="408" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>the type-1 world removes the host-kernel leg — one crossing fewer per call</text>
</svg>`
}

function os93LifecycleSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const stages: [string, string, string, string][] = [
    ['CREATE', 'the VMM is handed:', 'two vCPUs, memory, disk,', 'one NIC — by DHCP'],
    ['RUN', 'the guest boots its own', 'kernel on virtual', 'hardware — a machine'],
    ['CLONE', 'copy the image, new', 'name and address —', 'an identical guest'],
    ['DELETE', 'free the used disk first,', 'then remove the config —', 'the VMM forgets it'],
  ]
  const stageBoxes = stages
    .map(
      ([head, l1, l2, l3], i) => {
        const x = 40 + i * 175
        const cx = x + 77.5
        return `<rect x="${x}" y="60" width="155" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${cx}" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo} ${F}>${head}</text>
  <text x="${cx}" y="101" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${l1}</text>
  <text x="${cx}" y="115" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${l2}</text>
  <text x="${cx}" y="129" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${l3}</text>`
      }
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 352" role="img" aria-label="The virtual machine life cycle: four stages in a row — create (the VMM is handed two vCPUs, memory, disk, one NIC with its address by DHCP), run (the guest boots its own kernel), clone (copy the image, new name and address), delete (free the used disk first, then remove the configuration — the VMM forgets it), with the loop-back showing the fleet growing by cloning. Beneath: the type-0 refusal band — resources are dedicated, the creation fails if the two vCPUs are not free and unallocated, other types multiplex — and the sprawl warning band: so many VMs that their use, history and state become hard to track." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93pA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
    <marker id="os93pB" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE VM LIFE CYCLE — AND ITS TWO WARNINGS</text>

  ${stageBoxes}
  <line x1="195" y1="104" x2="215" y2="104" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <line x1="370" y1="104" x2="390" y2="104" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <line x1="545" y1="104" x2="565" y2="104" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <path d="M 642 148 L 642 176 L 118 176 L 118 152" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os93pB)"/>
  <text x="380" y="169" text-anchor="middle" font-size="9.5" fill="#d97706" ${F}>the fleet grows by cloning — and shrinks by deletion</text>

  <rect x="40" y="200" width="680" height="62" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE TYPE-0 REFUSAL — resources are dedicated: the creation FAILS if the two vCPUs are not free and unallocated</text>
  <text x="380" y="244" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>other types multiplex instead — vCPUs are scheduled onto physical CPUs, memory overcommitted</text>

  <rect x="40" y="272" width="680" height="62" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="380" y="296" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo} ${F}>THE SPRAWL WARNING — so many VMs that their use, history and state become hard to track</text>
  <text x="380" y="316" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>what a click can build, a fleet can lose track of — deletion is a lifecycle stage, not an afterthought</text>
</svg>`
}

export const blocks93c: Block[] = [
  { kind: 'heading', text: 'The Pitfalls and the Runtime Pole' },
  {
    kind: 'para',
    text: 'The pitfalls census is short, and every item is the fence’s cheapness collected as interest. First, the isolation is weaker than a virtual machine’s, and the reason is the boot honesty itself: the shared kernel. A virus that escapes a guest still faces a host kernel it does not share. A container escape lands directly on the one kernel every container on the machine is leaning on — one kernel bug is every container’s bug, which is why the fence is honestly described as one kernel bug thick. Second, the **root/privileged container** danger: a container whose process runs as root, or runs with extra privileges granted to it, holds a disproportionately large share of the machine’s authority inside a fence designed to be thin. Rootless operation — Podman’s default posture — exists precisely to shrink that share. Third, the **image sprawl** cousin: the same ease that sprouted machine clones sprouts images — untagged leftovers from rebuilds, layers nobody remembers pulling — and the honest discipline is the one the life cycle already taught: deletion is a lifecycle stage, for images as for machines.',
  },
  {
    kind: 'para',
    text: 'The census has operational cousins worth naming once, because they are the examination’s container-disadvantages line drawn from practice. Containers can be wasteful in storage: the fenced process still needs the support of a whole userland — every image carries its libraries — and the sharing of base layers mitigates that without abolishing it, while runtime data accumulating in upper layers grows unbounded if nobody watches. CPU and I/O are still the machine’s: cgroup ceilings ration what the underlying system can actually deliver, and an overloaded host starves fenced and unfenced processes together. Data needs a home outside the fence: the writable layer dies with the container, so logs and databases belong in volumes or in services of their own. And trust is part of the tooling: basing a container on a public image is trusting one more layer of management you did not build. None of this abolishes the container. These are the same bills every system pays, itemized differently.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The round trip, priced against the fence.',
    steps: [
      'Take the census from the type section: a type-2 guest’s syscall crosses guest user → guest kernel (trap 1) → the VMM in host user mode → the host kernel (trap 2) — two forward crossings. The reply pays them again: 2 × 2 = 4, door to door.',
      'So, the type-1 saving: put the VMM on the metal and the host-kernel leg disappears — one crossing fewer per call. That is why the data center runs bare-metal hypervisors instead of hosted ones.',
      'Now, the container’s answer: it removes the ladder entirely — there is no guest kernel and no VMM in the syscall’s path. The fenced process crosses the one gate every chapter 1 program already knew, straight into the shared host kernel.',
      'Check the price both ways: the container’s call is fast because it crosses nothing but the ordinary gate. But the same shared kernel means the fence is one kernel bug thick — while the machine’s four crossings bought a wall between every guest and every other.',
      'Hence the honest trade this lesson leaves you with: the machine buys isolation with crossings and boots; the fence buys speed with a shared kernel; the modern machine room’s whole architecture is the ongoing argument about which bill to pay where.',
    ],
    answer: 'The VM pays 2 × 2 = 4 crossings and owns a wall; the container pays one ordinary gate and shares the kernel — speed against isolation, priced honestly.',
  },
  {
    kind: 'para',
    text: 'The third pole closes the seat, and it is the quietest: virtualization does not need a machine at all. **Runtime-based virtualization** moves the illusion up from the instruction set to the application binary interface — the **ABI** level, not the **ISA** level. The witness is the **Java virtual machine**. Java programs compile to an architecture-neutral **bytecode**, and the JVM — an abstract computer, specified once — is implemented natively on each system that wants one. A class loader brings in the program’s classes. A verifier checks the bytecode before it runs — stack discipline, no pointer arithmetic: protection moved into the loader, exactly the language-based protection 9.1 promised. An interpreter or a just-in-time compiler executes it, and garbage collection manages memory so the program never touches it directly. Write once, run anywhere: the portability echo of this whole lesson’s idea, purchased at the price of never touching the real machine. The language runtimes are the family — Python’s virtual environment, fencing one interpreter’s package universe away from the system’s, is the same pole drawn small — and the modern stack often nests the widths: a runtime inside a container inside a virtual machine on the metal, three fences of the same move.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One idea at four widths',
    text: 'Virtual memory — chapter 6 — presented one bank of memory as many private banks. The system VM — this lesson — presents one machine as many private machines. The container presents one kernel as many private environments. The runtime (the JVM) presents one abstract machine as the portable home for a program. Four widths, one move: an intermediary that translates a complex underlying layer into a simpler interface, fenced per consumer. In five-year-old words: one big thing, one polite go-between, and every player gets a smaller private thing that feels real — bedrooms in one house, corners of one playground, pretend computers in one machine. When the examination asks what virtualization is, that sentence — not any one product — is the answer.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The doorstep, declared and not duplicated: everything this lesson built — the type ladder, the overcommit ledger, the image layers — exists at industrial scale as **cloud computing**, where resources such as CPU, memory and I/O are provided as services over the network and an API can ask a facility to create a whole fleet of virtual machines running a chosen guest system and application. The deployment story — the service models, elasticity, the provider’s side of the ledger — belongs to the Cloud Computing book on this shelf, and this seat hands it forward as the doorstep it is. You cross that door already knowing the machinery underneath, because you have just built it by hand. The chapter’s own close is next: chapter 10’s synthesis picks the manager’s one-page arc back up — from boot to file, with every mechanism this book built standing beside it — and this lesson is that page’s top edge, where the manager itself gets managed.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'The UGC NET U5 line names this seat exactly: “virtual machines: types and implementations, virtualization.” The repeat marks, named. Learn the type census cold: type 0 the firmware partition (IBM LPAR, Oracle LDOM), type 1 bare-metal (Xen, Hyper-V, KVM, vSphere ESXi), type 2 hosted (VirtualBox, VMware Workstation). Learn the building blocks: trap-and-emulate; popf does NOT trap in user mode; binary translation; Intel VT-x/AMD-V. Learn the history census: CP/67 the ancestor, the 1980s collapse, the 1998 return. Learn the benefits census and the life cycle. And keep the working arithmetic ready — the 4-crossing round trip (2 × 2 = 4), the overcommit ledger (24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving), and the 5-layer image walk (3 layers consulted, the 6th COW layer). Each has walked through this lesson in exactly the form the examination uses.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the definition census — one machine as many (or many as one); the VMM provides the interface identical to the bare machine; Popek and Goldberg (1974): fidelity, performance, safety',
      'the history census — IBM CP/67 the ancestor; the 1980s collapse (minicomputers, cheap PCs); the 1998 return (VMware, binary translation on the x86)',
      'the building blocks — trap-and-emulate; popf does NOT trap in user mode; binary translation; Intel VT-x/AMD-V made the traps real again',
      'the type census — type 0 the firmware partition (IBM LPAR, Oracle LDOM; dedicated — creation fails if the two vCPUs are not free), type 1 bare-metal (Xen, Hyper-V, KVM, vSphere ESXi), type 2 hosted (VirtualBox, VMware Workstation)',
      'the engines — the 4-crossing round trip (2 × 2 = 4, why the type-1 world exists); the overcommit ledger (24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving); the 5-layer image walk (3 layers consulted, the 6th COW layer, the image immutable)',
      'the container census — namespaces (pid, net, mnt, uts, ipc, user) + cgroups (CPU, memory, I/O); Docker, Podman, LXC, Kubernetes; no guest kernel to boot; the pitfalls (the shared kernel, the root container, image sprawl); the JVM at the ABI level',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'container', def: 'a fenced process — a restricted runtime environment for a set of processes, fenced by namespaces (the views) and cgroups (the ceilings); it shares the host kernel, so there is no guest kernel to boot. A fenced corner of the playground, not a new playground.' },
      { term: 'namespace', def: 'a kernel feature giving a process and its children a private view of one system resource — the census: pid, net, mnt, uts, ipc, user; a blindfold drawn with its own little world.' },
      { term: 'cgroup', def: 'a kernel resource ceiling bounding what enclosed processes may consume — the census: CPU, memory, I/O; the lunch box that is not bottomless.' },
      { term: 'image layer', def: 'one slice of a container’s filesystem stack; reads walk the stack top-down with first match winning, and writes copy up into the container’s private writable layer.' },
      { term: 'copy-on-write (copy-up)', def: 'the write rule of the layer stack — a written file is first copied into the fresh writable top layer; the image layers themselves stay immutable.' },
      { term: 'overcommit', def: 'promising guests more memory than the host physically owns — configured over physical; the pinned ledger: 24 GB on 16 GB, ratio 1.5, the dedup saving 4 GB.' },
      { term: 'JVM', def: 'the runtime pole — a specification of an abstract computer implemented natively on each host; programs compile to its bytecode: virtualization at the ABI level, “write once, run anywhere”.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One row of the type census is paired honestly — the type, where the manager lives, and the named witnesses. Which row is it?',
        options: [
          'Type 0 — the hosted application: VirtualBox and VMware Workstation riding a host operating system like any other process.',
          'Type 1 — the bare-metal hypervisor: Xen, Hyper-V, KVM and vSphere ESXi, special-purpose operating systems whose tenants are guest operating systems.',
          'Type 1 — the firmware partition: IBM LPAR and Oracle LDOM, encoded in firmware and loaded at boot to carve the machine.',
          'Type 2 — the bare-metal hypervisor: vSphere ESXi running as an application on Windows or Linux, with the host unaware.',
          'Type 0 — the paravirtualized guest: a Xen guest with a modified kernel that knows it is virtualized and cooperates via hypercalls.',
        ],
        answer: 1,
        explain:
          'Take the options one by one, like checking a shopping list. Option 1 is the census row as pinned: type 1 is bare-metal — the hypervisor runs natively on the hardware as a special-purpose operating system, the guests are whole operating systems (the OS runs inside the VMs the hypervisor owns), and the named witnesses are Xen, Hyper-V, KVM and vSphere ESXi. Option 0 hands type 2’s description to type 0: VirtualBox and VMware Workstation are the HOSTED witnesses — applications riding a host OS — the top rung, not the firmware rung. Option 2 hands type 0’s description to type 1: IBM LPAR and Oracle LDOM are the FIRMWARE partitions — the manager encoded in firmware, loaded at boot, resources dedicated. Option 3 invents a category error: vSphere ESXi never runs as a hosted application; the hosted witnesses are VirtualBox, VMware Workstation/Fusion and Parallels. Option 4 confuses a technique with a type: paravirtualization is a side technique (the guest knows it is virtualized and cooperates), not a rung of the ladder — the rungs are defined by where the MANAGER lives, and a modified Xen guest is still a guest of a type-1 hypervisor.',
      },
      {
        q: 'Walk the history census in honest order: where was machine virtualization born, why did it collapse, and what brought it back in 1998?',
        options: [
          'Born on the minicomputers of the 1980s; collapsed with the mainframe vendors; revived when Intel added VT-x to the x86.',
          'Born with VMware in 1998; collapsed in the dot-com bust; revived when Docker made containers popular.',
          'Born on the IBM PC; collapsed under the weight of CP/67; revived when Kubernetes orchestrated the fleet.',
          'Born in paravirtualization on Xen; collapsed when hardware support arrived; revived by the Java virtual machine.',
          'Born on the IBM mainframes — CP/67 the ancestor; collapsed in the 1980s as minicomputers and cheap PCs took the market; returned in 1998 when VMware’s binary translation made x86 virtualization practical.',
        ],
        answer: 4,
        explain:
          'Check each option against the pinned story. Option 4 is the census as pinned: IBM CP/67 is the ancestor — the mainframe divided into multiple virtual machines; the 1980s collapse came from minicomputers and cheap personal computers, which made slicing unnecessary; and the 1998 return was VMware’s — binary translation answered the popf problem and made x86 virtualization practical. Option 0 gets every leg wrong: the 1980s are the COLLAPSE, not the birth, and Intel VT-x is the later hardware-assistance act, not the 1998 return. Option 1 starts the story at its end: VMware is the return, not the origin — the idea is a mainframe idea, decades older — and containers are this lesson’s second half, not virtualization’s birthplace. Option 2 scrambles the names: CP/67 is the ANCESTOR (the birth), not the collapse, and Kubernetes is a modern container orchestrator, not a resurrection of machine virtualization. Option 3 inverts every cause: paravirtualization was Xen’s alternative road out of the same late-1990s moment, not the origin; hardware support arriving made virtualization easier and never caused a collapse; and the JVM is the ABI-level pole — a different width of the idea, not the machine’s return.',
      },
      {
        q: 'A host owns 16 GB of physical memory and runs three guests, each configured for 8 GB. What is the overcommit ratio, and what does the ledger actually claim?',
        options: [
          'The ratio is 1.5 — 24 GB configured against 16 GB physical — and it claims only that the guests will not all touch all their memory at once.',
          'The ratio is 0.67 — 16 over 24 — because an overcommit ratio is always physical memory over configured memory.',
          'The ratio is 3 — one whole host per guest is the honest billing unit, since each guest is configured for a third of the fleet.',
          'The ratio is 2 — each guest gets half of what it asked for, because the VMM divides memory equally among the three guests at creation.',
          'There is no overcommit: the creation would have failed, because three 8-GB guests cannot fit on a 16-GB host.',
        ],
        answer: 0,
        explain:
          'Price it slowly, leg by leg. Option 0 is the ledger as priced: three guests at 8 GB each is 3 × 8 = 24 GB configured against 16 GB physical, and 24/16 = 1.5; the claim is the idle-page bet — not that 24 fits in 16, but that the demand never peaks together. Option 1 inverts the ratio: the census is configured OVER physical (24/16 = 1.5), so a harder bet reads as a bigger number; physical over configured would shrink as you promised more, which is backwards. Option 2 misreads the census entirely: overcommit exists precisely because consolidation stacks guests beyond one-host-per-guest; nobody is billed a whole machine. Option 3 invents a division the ledger never performs: the VMM configures and promises the full 8 GB per guest; it is pressure time — reclamation, ballooning, dedup — that trims the physical footprint, not a creation-time halving. Option 4 misapplies the type-0 refusal: the fails-if-not-free rule belongs to dedicated firmware partitions checking vCPUs; types 1 and 2 multiplex, and memory overcommitment is exactly the freedom they take.',
      },
      {
        q: 'In the pinned 5-layer container image, a running process WRITES to a file that lives in the distro-base layer. What honestly happens?',
        options: [
          'The distro-base layer is rewritten in place — the image mutates, which is why images carry version tags.',
          'The write fails — the lower layers are read-only, so the process must write to a volume or not at all.',
          'The file is copied up into a fresh writable sixth layer, and every later read of it stops at the copy — the 5-layer image never changes.',
          'A new image is built on the spot: the write appends a sixth layer to the image itself, and the container restarts on the new image.',
          'The write is queued in memory and applied the next time the image is committed and tagged.',
        ],
        answer: 2,
        explain:
          'Walk the write rule gently. Option 2 is the write rule as pinned: copy-up — copy-on-write. The file is copied into the fresh writable layer that belongs to the running container, the write lands on the copy, and every later lookup finds the copy first because first match wins; the 5-layer image underneath never changes. Option 0 breaks the sharing economy the stack exists for: if writes mutated image layers, every container started from the image would inherit every other container’s changes — the layers are versioned precisely because they are immutable. Option 1 invents a dead end: the lower layers are read-only to the WRITER, but the filesystem does not refuse the write — it redirects it by copying up; volumes are a further option, never a requirement. Option 3 confuses the container’s runtime layer with the image: the writable layer belongs to the running container and is discarded with it; it is not appended to the image, and nothing rebuilds or restarts. Option 4 invents a deferred flush that exists nowhere in the census — the write lands immediately in the copy, while commit-and-tag is an explicit build-time act, not a background one.',
      },
      {
        q: 'Count the gates honestly: a program inside a type-2 guest issues one system call. What is the round trip, and how many mode crossings does it pay?',
        options: [
          'Two crossings — guest user to guest kernel and back; the VMM is not involved in ordinary system calls.',
          'Three crossings — guest user to guest kernel, guest kernel to the VMM, VMM to the host kernel — and the reply costs nothing.',
          'Six crossings — each of three forward hops is crossed again in reverse, and the VMM adds a fourth hop of its own on the way back.',
          'Four crossings — guest user to guest kernel (trap 1), out to the VMM in host user mode, into the host kernel (trap 2); the return doubles the two forward crossings: 2 × 2 = 4.',
          'One crossing — the type-2 VMM is a kernel module, so the guest kernel talks directly to the hardware with no host kernel in between.',
        ],
        answer: 3,
        explain:
          'Count every gate, out loud. Option 3 is the census as pinned: the request crosses guest user → guest kernel (trap 1) → the VMM, an ordinary process in host user mode → the host kernel (trap 2) — two forward mode crossings — and the reply climbs the same ladder, paying both again: 2 × 2 = 4, door to door. Option 0 undercounts by ignoring the second manager: the guest kernel believes it owns the hardware, so its privileged attempts trap out to the hosted VMM, which must then call the host kernel itself — the VMM sits in the middle of every privileged act. Option 1 counts the forward path and forgets the return: the reply is not free — it crosses the same gates downward, which is the census’s second factor. Option 2 overcounts with bad bookkeeping: the forward path has two MODE crossings (the two traps), not three — the guest kernel to VMM hop is an exit, not a trap into deeper privilege — and no fourth hop exists; the census doubles two, it does not triple three. Option 4 invents an arrangement that is not type 2: a hosted VMM is a process in host user space (that is what hosted means), not a kernel module; the arrangement with no host kernel between the manager and the metal is type 1 — exactly why the data center runs bare-metal.',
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
            q: 'Say the type census out loud: for each of IBM LPAR, Oracle LDOM, Xen, Hyper-V, KVM, vSphere ESXi, VirtualBox and VMware Workstation — name the type, say where the manager lives, and give each rung’s honest line.',
            solution: [
              'Take the witnesses in pairs and quartets, rung by rung. The firmware pair first: IBM LPAR and Oracle LDOM are type 0, the firmware partition — the manager is encoded in firmware and loaded at boot.',
              'So, the bare-metal quartet: Xen, Hyper-V, KVM and vSphere ESXi are type 1 — the hypervisor runs natively on the hardware as a special-purpose operating system, and the honest line is that the OS runs inside the VMs the hypervisor owns.',
              'Now, the hosted pair: VirtualBox and VMware Workstation are type 2 — the VMM is an application riding a host operating system, and the host does not even know virtualization is happening inside it.',
              'Check the side techniques so the census is complete: paravirtualization is a technique (the guest knows and cooperates — Xen’s old road), and full emulation is the other (a guest compiled for a different CPU, translated instruction by instruction) — neither is a fourth rung.',
              'Hence the ladder in one line: type 0 partitions (resources dedicated — the creation fails if the two vCPUs are not free), type 1 is the OS on the metal, type 2 is an application — three placements of the same manager.',
            ],
            answer:
              'IBM LPAR and Oracle LDOM → type 0 (firmware partition, dedicated); Xen, Hyper-V, KVM, vSphere ESXi → type 1 (bare-metal — the OS runs inside the VMs); VirtualBox, VMware Workstation → type 2 (hosted application).',
          },
          {
            q: 'Walk the VM life cycle for a two-vCPU guest, stage by stage: the creation parameters, the run, the clone, the delete — and the type-0 refusal the loop’s honesty rests on.',
            solution: [
              'Take the create stage first: the creator hands the VMM the parameters — two vCPUs, an amount of memory, disk space, and networking details such as one network interface that gets its address via DHCP — and the VMM builds the machine to those parameters.',
              'So, run: the guest boots its own kernel on its virtual hardware — it is a machine, and it pays a machine’s costs, boot and all.',
              'Now, clone: copy the image, give the copy a new name and address, and boot an identical guest — creation from an existing one, as easy as one click.',
              'Check the delete stage’s order, because it is the honest one: the VMM first frees the used disk space, then removes the configuration — it forgets the machine. A forgotten configuration with a live disk image is a leak.',
              'So, the type-0 refusal: on a firmware partition the resources are dedicated, so if there are not two virtual CPUs available and unallocated, the creation fails outright — type 0 partitions, it does not pretend.',
              'Hence the loop with its warning named: create, run, clone, delete — and sprawl when the cloning outruns the forgetting.',
            ],
            answer:
              'create (two vCPUs, memory, disk, one NIC via DHCP) → run (the guest boots its own kernel) → clone (a copy with a new name and address) → delete (free the disk first, then forget the configuration); on type 0, creation fails if the two vCPUs are not free and unallocated.',
            figures: [
              {
                caption:
                  'The life cycle drawn for this walk: create with its parameters (two vCPUs, memory, disk, one NIC via DHCP), run (the guest boots its own kernel), clone (a copy with a new name and address), delete (free the disk first, then forget the configuration) — the loop-back showing the fleet growing by cloning; the type-0 refusal band (creation fails if the two vCPUs are not free) and the sprawl warning band beneath.',
                svg: os93LifecycleSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the full ledger slowly: a 16-GB host, three guests configured for 8 GB each, and 25% of each guest’s resident memory identical across guests — the ratio, the dedup saving, and the footprint’s honesty.',
            solution: [
              'Take the promise: three guests at 8 GB each is 3 × 8 = 24 GB configured against 16 GB physical — the overcommit ratio is 24/16 = 1.5, the host betting half again beyond what it owns.',
              'So, state what the bet claims: not that 24 GB fits into 16 GB, but that the three guests will not touch all their pages at the same moment — the idle-page slack every multiprogramming system since chapter 3 has traded on.',
              'Now, the shared quarter: 25% of each guest’s 8 GB is 2 GB per guest — the same OS pages, the same libraries, resident three times over.',
              'Check the merge: KSM-style page sharing keeps one copy of that 2 GB — three copies’ 6 GB falls to one copy’s 2 GB, a saving of 4 GB — so the physical footprint is 24 − 4 = 20 GB.',
              'Hence the honesty: 20 GB is still more than the 16 GB owned — dedup made the bet closer, not solvent; if all three guests surge together, the VMM must reclaim (balloon, paging) or the host thrashes.',
            ],
            answer:
              'Ratio 24/16 = 1.5; the identical 25% merges 3 × 2 GB into one copy, saving 4 GB; the footprint falls to 20 GB — still over the 16 GB owned, the remainder riding on idle pages.',
          },
          {
            q: 'Trace the four-crossing round trip, gate by gate: one read() from a program inside a type-2 guest — every mode crossing named — and the census’s reason the type-1 world exists.',
            solution: [
              'Take the call at the top: the guest program, in guest user mode, issues read() — the syscall instruction is a gate, and trap 1 carries it into the guest kernel.',
              'So, the exit: the guest kernel services the call by touching its devices, but its privileged attempts cannot run in physical kernel mode — they trap out to the VMM, which is an ordinary process in the host’s user space.',
              'Now, the second trap: to reach the real disk, the hosted VMM performs privileged work by making a system call of its own — trap 2 carries it into the host kernel, the only real kernel mode in the picture.',
              'Check the reply: it climbs the same ladder — host kernel to VMM to guest kernel to guest user — paying the two forward crossings a second time: 2 × 2 = 4 crossings, door to door.',
              'Hence the type-1 argument: the host-kernel leg exists only because a hosted VMM is a process; put the VMM on the metal and the call pays one crossing fewer — at data-center scale, that is the whole reason the cloud runs bare-metal hypervisors.',
            ],
            answer:
              'guest user → guest kernel (trap 1) → the VMM in host user mode → the host kernel (trap 2), and the return doubles it: 2 × 2 = 4 mode crossings; the type-1 world removes the host-kernel leg — one crossing fewer per call.',
            figures: [
              {
                caption:
                  'The round trip drawn for this trace: four lanes — the guest user program, the guest kernel, the VMM in host user mode, the host kernel — with the request crossing down (trap 1, the exit, trap 2) and the reply crossing back up; the two forward crossings numbered 1 and 2, the return paying them again as 3 and 4; the ledger band: 2 × 2 = 4, and the type-1 leg removed.',
                svg: os93RoundTripSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Tell the 1998 story end to end: why popf broke trap-and-emulate on the x86, how binary translation answered, and how Intel VT-x and AMD-V made the traps real again — with the Popek and Goldberg bar stated as the judge.',
            solution: [
              'Take the bar first — Popek and Goldberg (1974): fidelity (an essentially identical environment), performance (only minor decreases), safety (the VMM in complete control); every technique below is judged on all three.',
              'So, the classic: trap-and-emulate runs the guest in physical user mode and lets every privileged attempt trap into the VMM, which emulates the action and returns — fidelity and safety by construction, performance fine because ordinary instructions run natively.',
              'Now, the x86 honesty: popf loads the flags from the stack, and in user mode it replaces only some of them, silently, with NO trap. The VMM never sees the instruction run, so the emulated machine is not slower but WRONG — pure trap-and-emulate failed the fidelity bar.',
              'Check the 1998 answer: binary translation — whenever the VCPU is in virtual kernel mode, the VMM reads the guest’s upcoming instructions and rewrites the special ones into equivalent safe sequences that update the VCPU, caching each translation so its cost is paid once.',
              'Hence the third act: Intel VT-x and AMD-V add root and nonroot modes — the guest runs in nonroot, a privileged attempt exits to root where the VMM waits, and the trap becomes real: fidelity, performance and safety enforced by the hardware that once broke them.',
            ],
            answer:
              'popf does not trap in user mode (fidelity broken) → binary translation rewrites the special instructions (VMware, 1998) → VT-x/AMD-V root and nonroot modes make every privileged attempt exit to the VMM — the traps real again, the 1974 bar enforced by silicon.',
          },
          {
            q: 'Price the container fence gently: its two halves (namespaces with its census, cgroups with its census), the boot honesty that follows, and the three pitfalls the fence’s cheapness buys.',
            solution: [
              'Take the fence’s first half: namespaces — the isolated views — with the census pid, net, mnt, uts, ipc, user: a fresh PID space (the container’s first process sees itself as PID 1), its own network stack, its own mount root, its own hostname, its own IPC objects, its own ID mappings.',
              'So, the second half: cgroups — the resource ceilings — CPU, memory, I/O: the views can be private, but the budgets cannot be exceeded; namespaces without cgroups would be a jail with an unlimited pantry.',
              'Now, the boot honesty: the container shares the host kernel — NO guest kernel to boot. The namespace-plus-cgroup pair is the whole fence, so a container starts the way a process starts, while a virtual machine boots the way a machine boots.',
              'Check the bill: the isolation is weaker than a VM’s — the shared kernel means one kernel bug is every container’s bug; the root/privileged container is the danger with teeth; and image sprawl is the sprawl warning’s cousin — untagged images piling up like forgotten clones.',
              'Hence the trade in one line: the fence buys the machine’s speed at the price of the machine’s wall — the shared kernel is both the reason a container starts instantly and the reason its isolation is weaker than a VM’s.',
            ],
            answer:
              'namespaces (pid, net, mnt, uts, ipc, user) fence the views; cgroups (CPU, memory, I/O) fence the budgets; no guest kernel to boot — and the price: weaker isolation (the shared kernel), the root-container danger, and image sprawl.',
            figures: [
              {
                caption:
                  'The fence drawn for this walk: the container as a fenced process between the two fence halves — namespaces (the views: pid, net, mnt, uts, ipc, user) on the left, cgroups (the ceilings: CPU, memory, I/O) on the right; the shared host-kernel band beneath (one kernel, no guest kernel to boot), and the honesty band: the fence is one kernel bug thick.',
                svg: os93ContainerFenceSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 9R part part-os9R-a.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 9.R — 'Unit 9 Completion Review' — part A
// (builders for the two opening figures — THE UNIT CENSUS and THE
// CONCEPT MAP — plus the FIRST third of the lesson: the opening, the
// unit census of the three engine-verified flagships restated exactly
// from the pin table, and the concept map walked edge by edge with
// every bridge from the earlier chapters named.
// Pinned ground: pins-os9.txt sections A-D, quoted exactly; quiz key
// V-OS9R [1, 2, 4, 3, 0] lives in part C.)
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE UNIT CENSUS. The unit as one shelf: the chapter-8
// doorpost, three seat cards carrying the engine-verified flagship
// numbers (the matrix roster, the two arithmetics, the overcommit
// ledger and the layer walk), and the chapter-10 doorpost.
// ---------------------------------------------------------------------
function os9RCensusSvg(): string {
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
  const doorL = ['the practice pole', 'ended at a boundary', 'it could feel but', 'not name: mode strings,', 'setuid bits, root-', 'readable files — the', 'law arrives in this', 'chapter']
  const c91 = ['4 domains × 5 objects', '20 cells · 14 non-empty', 'ACL columns: 4,4,2,2,2', 'capability rows: 3,3,4,4', 'the same 14, two ways', 'transfer: D4’s tape → D2', 'switch: a rebind,', 'zero crossings', 'the gate walk: 4 syscalls', '+ 1 interrupt = 5 gates']
  const c92 = ['the smash: offset 72,', 'span 80 — 64 + 8 + 8', 'the canary: 2⁶⁴ blind', 'guesses at the return', 'the salt: 65,536 variants', 'the multiplier: 196,608×', 'passwd 7 fields ·', 'shadow 9 · the PAM stack:', 'three required pass,', 'one requisite fails']
  const c93 = ['24 GB on 16 GB — 1.5', 'the dedup saving: 4 GB', 'the round trip: 4 crossings', 'the 5-layer image walk', 'the 6th COW layer', 'the fence: namespaces', '+ cgroups, no new kernel', 'the ladder: 0 · 1 · 2', 'popf does not trap —', 'binary translation']
  const doorR = ['the manager on one', 'page — boot to file,', 'the craft census:', 'Gantt traces, banker’s', 'tables, fault arithmetic', '— and the doorsteps:', 'Distributed Systems,', 'Cloud Computing']
  let body = ''
  // left doorpost
  body += `
<rect x="20" y="96" width="168" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
<text x="104" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>CH. 8 · THE POLE</text>`
  for (let i = 0; i < doorL.length; i++) {
    body += `\n<text x="104" y="${146 + i * 17}" text-anchor="middle" font-size="10.5" fill="#1e293b">${doorL[i]}</text>`
  }
  // the three seat cards
  const cards = [
    { x: 204, title: '9.1 · THE MATRIX', lines: c91 },
    { x: 440, title: '9.2 · THE MECHANISMS', lines: c92 },
    { x: 676, title: '9.3 · THE MANAGER MANAGED', lines: c93 },
  ]
  for (const c of cards) {
    const cx = c.x + 108
    body += `
<rect x="${c.x}" y="96" width="216" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
<text x="${cx}" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${c.title}</text>`
    for (let i = 0; i < c.lines.length; i++) {
      body += `\n<text x="${cx}" y="${146 + i * 18}" text-anchor="middle" font-size="10.5" fill="#1e293b">${c.lines[i]}</text>`
    }
  }
  // right doorpost
  body += `
<rect x="904" y="96" width="196" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
<text x="1002" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>CH. 10 · THE SYNTHESIS</text>`
  for (let i = 0; i < doorR.length; i++) {
    body += `\n<text x="1002" y="${146 + i * 17}" text-anchor="middle" font-size="10.5" fill="#1e293b">${doorR[i]}</text>`
  }
  // the four amber arrows
  const arrows = [
    [190, 202], [422, 436], [658, 672], [894, 902],
  ]
  for (const a of arrows) {
    body += `
<line x1="${a[0]}" y1="236" x2="${a[1] - 3}" y2="236" stroke="#d97706" stroke-width="1.8"/>${head(a[1], 236, 1, 0, '#d97706')}`
  }
  return `<svg viewBox="0 0 1120 460" role="img" aria-label="The unit census as one shelf: chapter 8’s practice pole at the left doorpost hands the boundary to seat 9.1, the access matrix — four domains by five objects, twenty cells with fourteen non-empty, ACL columns counting 4, 4, 2, 2 and 2 against capability rows counting 3, 3, 4 and 4, the same fourteen read two ways, the transfer of D4’s tape rights to D2, the switch as a rebind with zero crossings, and the gate walk of four syscalls plus one timer interrupt equal to five gates. Seat 9.2, the mechanisms: the smash arithmetic with the return address at offset 72 and the 80-byte span, the 64-bit canary charging 2 to the 64 blind guesses, the salt’s 65,536 variants, the 196,608-times dictionary multiplier, passwd’s seven fields, shadow’s nine, and the PAM stack of three required modules and one failing requisite. Seat 9.3, the manager managed: 24 GB configured on a 16-GB host at ratio 1.5, the 4-GB dedup saving, the four-crossing round trip, the five-layer image walk with the sixth copy-on-write layer, the namespace-plus-cgroup fence, and the type ladder 0, 1 and 2. Chapter 10’s synthesis stands at the right doorpost with the manager on one page, the craft census, and the Distributed Systems and Cloud Computing doorsteps." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="120" cy="80" r="2"/><circle cx="400" cy="74" r="2"/><circle cx="700" cy="82" r="2"/><circle cx="1010" cy="76" r="2"/>
    <circle cx="250" cy="398" r="2"/><circle cx="560" cy="404" r="2"/><circle cx="860" cy="398" r="2"/><circle cx="1090" cy="400" r="2"/>
  </g>
  <text x="560" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE UNIT CENSUS — three seats, three engine-verified flagships</text>
  <text x="560" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>every number below is pinned — quoted from the table, never paraphrased</text>${body}
  <text x="560" y="430" text-anchor="middle" font-size="11.5" fill="#059669" ${halo}>the flagships are restated from the pin table — a review that paraphrases its numbers fails you in the examination hall</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE CONCEPT MAP. The unit as three walked lines —
// the protection line (ring ladder → domain → matrix → the two
// readings → the portals → revocation), the security line (the five
// violations → program threats → the smash → the salt → the PAM stack)
// and the virtualization line (trap-and-emulate → the type ladder →
// the overcommit ledger → the container fence → the layer walk) — with
// the four chapter bridges tagged in amber and every edge named.
// ---------------------------------------------------------------------
function os9RConceptMapSvg(): string {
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
      title: 'THE PROTECTION LINE · 9.1', y: 128, w: 172, step: 200, fill: '#e2e8f0',
      edges: ['identity in a ring', 'the pairs collect', 'the same 14 two ways', 'transfer and switch', 'the holder chased'],
      nodes: [
        { tag: 'ch.1’s mode bit', t: 'THE RING LADDER', l: ['rings 0-3; two used:', 'kernel 0 · user 3', 'the crossings are gates'] },
        { tag: 'ch.2’s uid', t: 'THE DOMAIN', l: ['the set of pairs an', 'account may touch —', 'uid · gid · pid'] },
        { tag: '', t: 'THE MATRIX', l: ['4 domains × 5 objects', '20 cells · 14 filled', 'mechanism, not policy'] },
        { tag: '', t: 'TWO READINGS', l: ['the column: an ACL', 'the row: a capability', 'both count the same 14'] },
        { tag: '', t: 'THE PORTALS', l: ['copy needs transfer,', 'switch needs switch —', 'a rebind, zero gates'] },
        { tag: '', t: 'REVOCATION', l: ['worst case: scan all 14', 'back-pointers: one edit', 'the row chases holders'] },
      ],
    },
    {
      title: 'THE SECURITY LINE · 9.2', y: 314, w: 210, step: 240, fill: '#e2e8f0',
      edges: ['the threats cash them', 'the overflow geometry', 'the defense’s arithmetic', 'the stack guards login'],
      nodes: [
        { tag: '', t: 'THE FIVE VIOLATIONS', l: ['read · modify · destroy', 'use · block — five ways', 'threat: the potential'] },
        { tag: '', t: 'PROGRAM THREATS', l: ['trojan · trap · spoofer', 'overflow · virus · worm', 'the smash geometry'] },
        { tag: '', t: 'THE SMASH', l: ['the return address sits', 'at offset 72 · span 80', 'canary: 2⁶⁴ blind guesses'] },
        { tag: 'ch.8’s /etc', t: 'THE SALT', l: ['65,536 variants,', 'the 196,608× multiplier', '/etc/shadow: 9 fields'] },
        { tag: '', t: 'THE PAM STACK', l: ['three required, one', 'requisite — verdicts', 'accumulate, then stop'] },
      ],
    },
    {
      title: 'THE VIRTUALIZATION LINE · 9.3', y: 500, w: 210, step: 240, fill: '#e2e8f0',
      edges: ['the implementations', 'the guests overbook', 'the lighter fence', 'the image walk'],
      nodes: [
        { tag: 'ch.6’s page tables', t: 'TRAP-AND-EMULATE', l: ['the privileged trap,', 'the VMM emulates —', 'the guest’s shadow tables'] },
        { tag: '', t: 'THE TYPE LADDER', l: ['0 firmware · 1 bare', 'metal · 2 hosted —', 'each rung a price'] },
        { tag: '', t: 'THE OVERCOMMIT LEDGER', l: ['24 GB on 16 GB — 1.5', 'the dedup saving: 4 GB', 'the round trip: 4 crossings'] },
        { tag: '', t: 'THE CONTAINER FENCE', l: ['namespaces give views,', 'cgroups give ceilings —', 'no guest kernel boots'] },
        { tag: '', t: 'THE LAYER WALK', l: ['reads walk top-down,', 'writes copy up into', 'the 6th COW layer'] },
      ],
    },
  ]
  let body = ''
  for (const lane of lanes) {
    const nodeY = lane.y
    const cy = nodeY + 46
    body += `
<text x="24" y="${nodeY - 24}" font-size="12" font-weight="700" fill="#334155" ${halo}>${lane.title}</text>`
    for (let i = 0; i < lane.nodes.length; i++) {
      const n = lane.nodes[i]
      const x = 24 + i * lane.step
      const cx = x + lane.w / 2
      if (n.tag.length > 0) {
        body += `\n<text x="${cx}" y="${nodeY - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>${n.tag}</text>`
      }
      body += `
<rect x="${x}" y="${nodeY}" width="${lane.w}" height="92" rx="8" fill="${lane.fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="${nodeY + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${n.t}</text>
<text x="${cx}" y="${nodeY + 42}" text-anchor="middle" font-size="10.5" fill="#1e293b">${n.l[0]}</text>
<text x="${cx}" y="${nodeY + 57}" text-anchor="middle" font-size="10.5" fill="#1e293b">${n.l[1]}</text>
<text x="${cx}" y="${nodeY + 72}" text-anchor="middle" font-size="10.5" fill="#1e293b">${n.l[2]}</text>`
      if (i < lane.nodes.length - 1) {
        const gx = x + lane.w
        body += `
<line x1="${gx + 2}" y1="${cy}" x2="${gx + lane.step - lane.w - 6}" y2="${cy}" stroke="#d97706" stroke-width="1.8"/>${head(gx + lane.step - lane.w - 4, cy, 1, 0, '#d97706')}
<text x="${gx + (lane.step - lane.w) / 2}" y="${nodeY + 112}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>${lane.edges[i]}</text>`
      }
    }
  }
  return `<svg viewBox="0 0 1220 720" role="img" aria-label="The concept map of the unit as three walked lines. The protection line of seat 9.1: the ring ladder — four rings, two used, kernel ring 0 and user ring 3, crossings as gates — feeds the domain, the set of pairs an account may touch; the pairs collect into the matrix, four domains by five objects with twenty cells and fourteen filled; the matrix reads two ways, the ACL column and the capability row counting the same fourteen; the portals — copy needing transfer, switch needing switch, a rebind with zero gates — lead to revocation, worst case a scan of all fourteen, one edit with back-pointers. The security line of seat 9.2: the five violations — read, modify, destroy, use, block — cashed by the program threats, trojan, trap, spoofer, overflow, virus and worm; the smash geometry with the return address at offset 72, span 80 and the canary charging 2 to the 64 blind guesses; the salt with 65,536 variants and the 196,608-times multiplier; the PAM stack of three required modules and one requisite. The virtualization line of seat 9.3: trap-and-emulate with the guest’s shadow tables feeding the type ladder — 0 firmware, 1 bare metal, 2 hosted — the overcommit ledger of 24 GB on 16 GB at 1.5 with the 4-GB dedup saving and the four-crossing round trip, the container fence of namespaces and cgroups, and the layer walk ending at the 6th copy-on-write layer. The four bridges are tagged in amber: chapter 1’s mode bit feeds the ring ladder, chapter 2’s uid feeds the domain, chapter 6’s page tables feed the guest’s shadow tables, chapter 8’s /etc feeds the shadow file." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="72" r="2"/><circle cx="600" cy="66" r="2"/><circle cx="1000" cy="74" r="2"/><circle cx="1180" cy="70" r="2"/>
    <circle cx="120" cy="282" r="2"/><circle cx="700" cy="472" r="2"/><circle cx="1180" cy="620" r="2"/><circle cx="60" cy="658" r="2"/>
  </g>
  <text x="610" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE CONCEPT MAP — three lines through the unit, every edge named</text>
  <text x="610" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the four bridges from earlier chapters are tagged in amber on the nodes they feed</text>${body}
  <line x1="24" y1="268" x2="1196" y2="268" stroke="#94a3b8" stroke-width="1"/>
  <line x1="24" y1="454" x2="1196" y2="454" stroke="#94a3b8" stroke-width="1"/>
  <line x1="24" y1="640" x2="1196" y2="640" stroke="#94a3b8" stroke-width="1"/>
  <text x="610" y="664" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>THE FOUR BRIDGES · ch.1’s mode bit → the ring ladder · ch.2’s uid → the domain · ch.6’s page tables → the guest’s shadow tables · ch.8’s /etc → the shadow file</text>
  <text x="610" y="686" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo}>THE BLOODLINES · mechanism vs policy — the matrix enforces, the policy fills it · least privilege — the minimum rights, the salt, the fence</text>
  <text x="610" y="708" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the manager managed — the hypervisor runs the OS the way the OS runs the process: the chapter-1 arc, one level up</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 9.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson93: Lesson = {
  id: 'os-virtual-machines-manager-managed',
  number: '9.3',
  title: 'Virtual Machines: the Manager Managed',
  concepts: [
        'the definition: one machine as many, the identical interface, Popek and Goldberg (1974)',
    'the history: CP/67, the collapse, the 1998 return',
    'the building blocks: trap-and-emulate, the popf honesty, binary translation, VT-x/AMD-V',
    'the type census: 0 firmware, 1 bare-metal, 2 hosted — the named products',
    'the life cycle: create, clone, sprawl, delete (the type-0 refusal)',
    'the overcommit ledger: 24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving',
    'the 4-crossing type-2 round trip',
    'the container: namespaces + cgroups, the 5-layer image walk, the 6th COW layer, no guest kernel',
    'the pitfalls and the JVM runtime pole (the Cloud Computing doorstep declared)',
  ],
  objectives: [
        'define virtualization and name the formal requirements',
    'narrate the history arc and the 1998 return',
    'classify a hypervisor by type from its product name',
    'price an overcommit ledger with dedup saving',
    'walk a type-2 syscall round trip',
    'walk a container image layer lookup and a copy-on-write',
    'state the container-vs-VM isolation trade',
  ],
  prerequisites: [
        'os-security-mechanism-census',
    'os-paging-translation-walked',
  ],
  sources: [
        'cs-os-osc10e-ch18',
    'cs-os-hlw3e-ch17',
  ],
  blocks: [...blocks93a, ...blocks93b, ...blocks93c],
}

