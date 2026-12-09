import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.3, part a — Virtual Machines: the Manager Managed ====================
// Figure builders: THE TYPE LADDER (the three hypervisor placements) + THE BUILDING BLOCKS (trap-and-emulate, popf, binary translation, VT-x/AMD-V).

function os93TypeLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const colX = [26, 278, 530]
  const titleBands = colX
    .map(
      (x, i) =>
        `<rect x="${x}" y="40" width="204" height="26" rx="6" fill="#16a34a"/>
  <text x="${x + 102}" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${
          ['TYPE 0 — FIRMWARE PARTITION', 'TYPE 1 — BARE-METAL', 'TYPE 2 — HOSTED'][i]
        }</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 392" role="img" aria-label="The type ladder: three hypervisor types over one shared hardware band. Type 0, the firmware partition — guests one per partition on dedicated CPUs, memory and I/O; the hypervisor encoded in firmware and loaded at boot; the creation fails if the two vCPUs are not free; named witnesses IBM LPAR and Oracle LDOM. Type 1, bare-metal — the guests are whole operating systems; the hypervisor is a special-purpose OS on the metal whose processes are guest operating systems; named witnesses Xen, Hyper-V, KVM and vSphere ESXi. Type 2, hosted — the guest is a whole OS with its own virtual hardware; the VMM an ordinary application; the host OS runs it like any other process; named witnesses VirtualBox and VMware Workstation." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE TYPE LADDER — THREE PLACEMENTS OF THE MANAGER</text>

  ${titleBands}

  <rect x="26" y="76" width="204" height="88" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="38" y="94" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the guests — one per partition</text>
  <text x="38" y="110" font-size="10" fill="#0f766e" ${F}>on dedicated resources: CPUs,</text>
  <text x="38" y="126" font-size="10" fill="#0f766e" ${F}>memory, I/O — carved at boot</text>
  <text x="38" y="142" font-size="10" fill="#65a30d" ${F}>each is a native OS on its slice</text>

  <rect x="26" y="172" width="204" height="108" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="38" y="192" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the hypervisor — encoded in</text>
  <text x="38" y="208" font-size="10" fill="#0f766e" ${F}>firmware, loaded at boot;</text>
  <text x="38" y="224" font-size="10" fill="#0f766e" ${F}>hardware does the partitioning</text>
  <text x="38" y="250" font-size="10" font-weight="700" fill="#dc2626" ${F}>creation FAILS if the two</text>
  <text x="38" y="266" font-size="10" font-weight="700" fill="#dc2626" ${F}>vCPUs are not free</text>

  <rect x="278" y="76" width="204" height="88" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="290" y="94" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the guests — whole operating</text>
  <text x="290" y="110" font-size="10" fill="#0f766e" ${F}>systems, kernel and all, each</text>
  <text x="290" y="126" font-size="10" fill="#0f766e" ${F}>believing it owns the machine</text>
  <text x="290" y="142" font-size="10" fill="#65a30d" ${F}>multiple OSes on one box</text>

  <rect x="278" y="172" width="204" height="108" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="290" y="192" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the hypervisor — a special-</text>
  <text x="290" y="208" font-size="10" fill="#0f766e" ${F}>purpose OS on the metal; its</text>
  <text x="290" y="224" font-size="10" fill="#0f766e" ${F}>processes are guest OSes —</text>
  <text x="290" y="240" font-size="10" fill="#0f766e" ${F}>the data-center OS</text>
  <text x="290" y="266" font-size="10" font-weight="700" fill="#d97706" ${F}>the OS runs INSIDE the VMs</text>

  <rect x="530" y="76" width="204" height="48" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="542" y="94" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the guest — a whole OS with</text>
  <text x="542" y="110" font-size="10" fill="#0f766e" ${F}>its own virtual hardware</text>

  <rect x="530" y="132" width="204" height="48" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="542" y="150" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the VMM — an ordinary</text>
  <text x="542" y="166" font-size="10" fill="#0f766e" ${F}>application, with a window</text>

  <rect x="530" y="188" width="204" height="92" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="542" y="206" font-size="10.5" font-weight="700" fill="#166534" ${halo} ${F}>the host OS — Linux, Windows,</text>
  <text x="542" y="222" font-size="10" fill="#0f766e" ${F}>macOS: it runs the VMM like</text>
  <text x="542" y="238" font-size="10" fill="#0f766e" ${F}>any other process — the host</text>
  <text x="542" y="254" font-size="10" fill="#0f766e" ${F}>does not know what happens</text>
  <text x="542" y="270" font-size="10" fill="#0f766e" ${F}>inside the VMM</text>

  <rect x="26" y="288" width="708" height="34" rx="6" fill="#16a34a"/>
  <text x="380" y="309" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${halo} ${F}>the hardware — CPU · memory · I/O</text>

  <line x1="26" y1="336" x2="734" y2="336" stroke="#fcd34d" stroke-width="1.2"/>

  <text x="128" y="358" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>IBM LPAR · Oracle LDOM</text>
  <text x="128" y="376" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the firmware partition — dedicated</text>
  <text x="380" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>Xen · Hyper-V · KVM · vSphere ESXi</text>
  <text x="380" y="376" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the bare-metal hypervisor</text>
  <text x="632" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>VirtualBox · VMware Workstation</text>
  <text x="632" y="376" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the hosted application</text>
</svg>`
}

function os93BuildingBlocksSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const band = (
    y: number,
    n: string,
    title: string,
    lines: string[],
    chips: [string, string][],
    danger: boolean
  ): string => {
    const stroke = danger ? '#dc2626' : '#16a34a'
    const fill = danger ? '#ffedd5' : '#fef3c7'
    const chipBoxes = chips
      .map((c, i) => {
        const cx = 430 + i * 110
        const cstroke = [danger ? '#dc2626' : '#d97706', '#16a34a', '#0d9488'][i]
        return `<rect x="${cx}" y="${y + 38}" width="84" height="44" rx="7" fill="${danger ? '#fef3c7' : fill}" stroke="${cstroke}" stroke-width="1.4"/>
  <text x="${cx + 42}" y="${y + 56}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534" ${halo} ${F}>${c[0]}</text>
  <text x="${cx + 42}" y="${y + 71}" text-anchor="middle" font-size="9.5" fill="#0f766e" ${halo} ${F}>${c[1]}</text>`
      })
      .join('\n  ')
    const arrows = [0, 1]
      .map(i => {
        const x1 = 516 + i * 110
        const x2 = 536 + i * 110
        return `<line x1="${x1}" y1="${y + 60}" x2="${x2}" y2="${y + 60}" stroke="${danger ? '#dc2626' : '#ea580c'}" stroke-width="1.8" marker-end="url(#os93b${danger ? 'R' : 'A'})"/>`
      })
      .join('\n  ')
    const textLines = lines
      .map((l, i) => `<text x="80" y="${y + 44 + i * 16}" font-size="10" fill="#0f766e" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="26" y="${y}" width="708" height="100" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${danger ? 1.5 : 1.3}"/>
  <circle cx="52" cy="${y + 50}" r="15" fill="#ea580c"/>
  <text x="52" y="${y + 54.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>${n}</text>
  <text x="80" y="${y + 24}" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>${title}</text>
  ${textLines}
  ${chipBoxes}
  ${arrows}
  ${danger ? `<text x="527" y="${y + 52}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626" ${halo} ${F}>×</text>` : ''}`
  }
  return `<svg viewBox="0 0 760 514" role="img" aria-label="The building blocks of virtualization in four bands. Band one, trap-and-emulate: the guest kernel tries privilege, the VMM traps and emulates it, control returns — fidelity kept. Band two, the x86 honesty: popf in user mode sets only some flags and raises no trap — the VMM never gains control. Band three, binary translation, the 1998 VMware answer: the VMM scans the guest code, rewrites the special instructions, caches the translations. Band four, hardware virtualization: Intel VT-x and AMD-V give root and nonroot modes — the guest runs in nonroot, a privileged try exits to root, the trap is real again. The footer runs the arc: trap-and-emulate, then binary translation, then the hardware making the traps real." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93bA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
    <marker id="os93bR" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE BUILDING BLOCKS — FROM THE CLASSIC TRAP TO THE REAL ONE</text>

  ${band(38, '1', 'TRAP-AND-EMULATE — the classic method', [
    'the guest runs in physical user mode; a privileged attempt',
    'is an error there — the trap opens the gate into the VMM,',
    'which emulates and returns — the guest sees nothing',
  ], [['guest kernel', 'tries privilege'], ['the VMM traps,', 'emulates it'], ['control returns', '— fidelity kept']], false)}

  ${band(146, '2', 'THE X86 HONESTY — popf does NOT trap in user mode', [
    'popf loads the flags from the stack: in kernel mode it',
    'replaces them all; in user mode only some — silently,',
    'and with no trap: the VMM never sees it — emulation fails',
  ], [['popf in', 'user mode'], ['some flags set,', 'NO trap raised'], ['the VMM never', 'gains control']], true)}

  ${band(254, '3', 'BINARY TRANSLATION — the 1998 answer (VMware)', [
    'in virtual kernel mode the VMM reads the next instructions',
    'the special ones are REWRITTEN as safe sequences that',
    'update the VCPU; each translation is cached — paid once',
  ], [['the VMM scans', 'the guest code'], ['special ops', 'rewritten'], ['translations', 'cached, reused']], false)}

  ${band(362, '4', 'HARDWARE VIRTUALIZATION — Intel VT-x · AMD-V', [
    'the CPU grows root and nonroot modes; the guest runs in',
    'nonroot, and a privileged attempt EXITS to root — where',
    'the VMM waits: the trap is real again, translation retires',
  ], [['guest runs in', 'nonroot mode'], ['privileged try', 'exits to root'], ['the VMM handles', 'it — real traps']], false)}

  <rect x="26" y="470" width="708" height="36" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.4"/>
  <text x="380" y="493" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f766e" ${F}>trap-and-emulate (the classic) → binary translation (the x86 workaround, 1998) → Intel VT-x · AMD-V (the traps made real again)</text>
</svg>`
}

export const blocks93a: Block[] = [
  { kind: 'heading', text: 'The Manager Managed' },
  {
    kind: 'para',
    text: 'Chapter 1 built this book’s first definition: an operating system is the manager standing between programs and the machine — it multiplexes processors among processes, it fences memory into private worlds, it presents each program an interface simpler and safer than the hardware itself. This lesson performs that definition one level up. A virtual machine is a whole machine presented to an operating system the way the operating system presents a machine to a process, and the program doing the presenting — the virtual machine manager, the VMM, also called the hypervisor — plays to the guest operating system exactly the role the guest plays to its processes. The hypervisor multiplexes real CPUs among virtual machines. It fences real memory into guest-sized worlds. It presents each guest a machine simpler and safer than the hardware itself. The book’s own name for the arrangement is this lesson’s title: the manager managed.',
  },
  {
    kind: 'para',
    text: 'The definition census, stated once and plainly. Virtualization is one machine presented as many — several execution environments, each believing it runs on private hardware — or, dually, many machines presented as one. The machine underneath is the host. The operating system inside the illusion is the guest, and it is usually an unmodified system: it installs, boots and runs exactly as it would on metal, because the census’s load-bearing clause is fidelity of interface — the VMM provides the guest an interface identical to that of the bare machine. Identical is a strong word, and it is the right one: the guest is a full operating system with its own kernel, its own processes and its own device drivers, so the illusion must hold at every level the guest knows how to inspect, from the flags register to the network card. One program’s job is to keep that word.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The virtual machine, defined',
    text: 'A virtual machine is a software-built copy of a computer — CPU, memory, disks, network interfaces — on which an operating system runs as a guest. The host is the underlying hardware system that runs the virtual machines (and, in the hosted designs below, the operating system beneath the VMM as well). The VMM, or hypervisor, creates and runs guests by providing an interface identical to the bare machine. Virtualization is the general move — one machine presented as many, or many as one; chapter 6’s virtual memory was this same move applied to memory alone.',
  },
  {
    kind: 'para',
    text: 'Where does the manager itself stand? That question sorts the whole subject into a ladder of three types, and the ladder deserves its figure before any rung is priced. A type 0 hypervisor is a firmware partition: the manager is encoded in firmware and loaded at boot, and it carves the machine into partitions with resources dedicated to each — IBM’s LPAR and Oracle’s LDOM are the named witnesses. A type 1 hypervisor is bare-metal: the manager is itself a special-purpose operating system running directly on the hardware, and the guests are its tenants — Xen, Hyper-V, KVM and vSphere ESXi are the named witnesses. A type 2 hypervisor is hosted: the manager is an ordinary application riding a host operating system — VirtualBox and VMware Workstation are the named witnesses, and VirtualBox is the example this book’s practice chapters have already put in your hands. The middle third of this lesson climbs the ladder rung by rung; the figure fixes the shape now.',
  },
  {
    kind: 'figure',
    caption: 'The type ladder. Three placements of the manager over one shared hardware band. Type 0 — the firmware partition: guests one per partition on dedicated CPUs, memory and I/O; the hypervisor encoded in firmware and loaded at boot; the creation fails if the two vCPUs are not free (IBM LPAR · Oracle LDOM). Type 1 — bare-metal: whole operating systems as guests on a hypervisor that is itself a special-purpose OS on the metal — the OS runs inside the VMs (Xen · Hyper-V · KVM · vSphere ESXi). Type 2 — hosted: the guest a whole OS with its own virtual hardware, the VMM an ordinary application on a host OS that does not know virtualization is happening (VirtualBox · VMware Workstation).',
    svg: os93TypeLadderSvg(),
  },
  {
    kind: 'para',
    text: '“Identical” in that definition is not an adjective; it is a technical claim, and it got its formal bar from Popek and Goldberg in 1974. The census names three requirements. Fidelity: a VMM provides an environment for programs essentially identical to the original machine — anything a program could observe on the hardware it must observe the same way on the virtual machine. Performance: programs running in that environment show only minor decreases — the machinery below must not tax ordinary execution. Safety: the VMM is in complete control of system resources — the guest may use what it was given and nothing else. Every technique in this lesson is a different answer to the same three demands, and every honest weakness met later in the chapter is one of the three bent: the container, for instance, bends fidelity on purpose and says so.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'host', def: 'the underlying hardware system that runs the virtual machines — and, in the hosted designs, the operating system beneath the VMM as well.' },
      { term: 'guest', def: 'the operating system, with its processes, running inside the illusion — usually an unmodified system that believes it owns the machine.' },
      { term: 'VMM (hypervisor)', def: 'the program that creates and runs virtual machines by providing the guest an interface identical to the bare machine.' },
      { term: 'virtualization', def: 'the general move — one machine presented as many, or many as one; virtual memory was the move applied to memory alone (chapter 6).' },
      { term: 'the Popek and Goldberg bar', def: 'the 1974 formal requirements — fidelity (an essentially identical environment), performance (only minor decreases), safety (the VMM in complete control of system resources).' },
    ],
  },
  { kind: 'heading', text: 'The History: Born on the Mainframe, Cheap, Gone, Back' },
  {
    kind: 'para',
    text: 'Machine virtualization is old enough to be the grandparent of most of this book’s subject matter. The idea was born on the IBM mainframes: CP/67 is the ancestor, the system that divided one physical machine into multiple virtual machines, each running its own operating system concurrently. The immediate users ran a small single-user interactive system inside their private machines — the mainframe’s owner bought one computer and sold the experience of many, which is, note carefully, the cloud’s business model before its time. The hard problem was disks: a physical machine with too few real drives for its guests, solved by virtual disks — minidisks — allocated as many tracks on the physical spindles as each pretend drive needed, identical to the real thing in every respect but size. Every trick in this lesson, from the virtual CPU to the virtual network interface, is that first trick generalized.',
  },
  {
    kind: 'para',
    text: 'Then the idea collapsed, and the collapse is as instructive as the birth. Through the 1980s, minicomputers and then cheap personal computers ate the market in which time-shared mainframes had ruled: if every department could afford its own machine, nobody needed to slice one machine into many. Virtualization retreated to the mainframe world and stayed there for years — most systems could not support it, and the broader market remembered it, when it remembered it at all, as a mainframe eccentricity. The retreat deserves one honest sentence rather than a shrug: the hardware of the day did not make the traps real, and faking them by software was engineering nobody would pay for on a machine cheap enough to simply buy twice. Ideas do not die when they are wrong; they die when their economics do.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1998 return',
    text: 'By the late 1990s the x86 line — common, fast, rich in features — was the machine everyone actually owned, and virtualizing it was considered impossible; the next section shows exactly why (the popf instruction does not trap in user mode). The return came from VMware: binary translation, which rewrote the guest’s privileged instructions on the fly and made x86 virtualization practical — the move that launched the industry this lesson walks. Xen answered from the same moment with the other road, paravirtualization: change the guest so the impossible trap is never needed. Every idea in computing gets cheap and comes back. The mainframe’s trick returned as the data center’s operating principle.',
  },
  {
    kind: 'para',
    text: 'Hold the return as a lens, because this chapter will use it twice more. Mainframe time-sharing begat the microcomputer; the microcomputer’s local networks begat the cloud; and the cloud is virtualization by another name, run at a scale the mainframe never imagined — when a later section hands the deployment story onward to the Cloud Computing book, the hand-off is a return ticket: the idea was born on rented machines, and it came back as the way machines are rented. Even the container, this lesson’s second half, is the same return in miniature — the old chroot jail and the kernel’s resource limits, generalized into namespaces and cgroups once the kernels caught up with the idea. The history census in one line: born on the IBM mainframes (CP/67 the ancestor), collapsed in the 1980s (minicomputers, cheap PCs), returned in 1998 (VMware, binary translation on the x86).',
  },
  { kind: 'heading', text: 'The Building Blocks: Making the Trap Real' },
  {
    kind: 'para',
    text: 'The engine room — and chapter 1 stands behind it. A dual-mode machine has two privilege states, kernel mode and user mode, and lesson 9.1 sharpened the census on the x86: kernel ring 0, user ring 3, with the crossings between them as gates — the syscall instruction, traps, interrupts. Now pose the virtualizer’s problem on that machine. The guest is an operating system, and operating systems run in kernel mode; but it is not safe to let guest kernel code run in physical kernel mode, because a guest that really owned ring 0 would really own the machine — every other guest’s memory included. So the guest kernel must run in physical user mode while believing it runs in kernel mode. The virtual machine therefore needs a virtual user mode and a virtual kernel mode — and both of them live in physical user mode. Everything the guest does that would cross modes on real hardware must still cross modes on the virtual machine, or the illusion dies.',
  },
  {
    kind: 'para',
    text: 'Trap-and-emulate is the classic answer, and its loop is short enough to state in one breath. Everything the guest does that needs no privilege — arithmetic, loads, stores, branches — executes natively on the real CPU at full speed. When the guest kernel attempts a privileged instruction, the attempt is an error in physical user mode, and errors trap: control crosses a gate into the VMM. The VMM inspects what was attempted, performs the equivalent action safely on the guest’s behalf, updates its records, and returns control to the guest, which resumes believing its instruction simply worked. The records deserve their own name: the VMM keeps one VCPU per guest — the CPU state as the guest believes it to be, its mode and flags and pointers — loaded and saved at every context switch exactly the way chapter 2’s PCB carries a process. The guest thinks it changed the hardware’s flags; the hardware never moved; the VCPU did.',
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
    text: 'The x86 honesty, stated plainly: the scheme above requires that every privileged instruction trap, and the x86 has instructions that do not. The census example is popf, which loads the flag register from the stack. In kernel mode it replaces all the flags; in user mode it replaces only some and silently ignores the rest — and no trap is generated. Follow the consequence to its end. The guest kernel executes popf expecting to set its flags; the hardware quietly does half the job; no gate opens; the VMM never learns the instruction ran. The illusion is not slower now — it is wrong, and an operating system running on wrong flags is a crash looking for a place to happen. Instructions of this family are why, as late as 1998, virtualizing the x86 by trap-and-emulate was called impossible rather than merely hard.',
  },
  {
    kind: 'para',
    text: 'The 1998 answer stopped waiting for traps and rewrote the guest instead. In binary translation, whenever the VCPU is in virtual kernel mode the VMM reads the next few instructions the guest is about to execute, and translates the special ones — the ones that would not trap — into replacement sequences that perform the equivalent safe action, touching the VCPU’s flag image rather than the hardware’s. Ordinary instructions are left alone and run natively, so the bulk of execution pays nothing. The engineering grace note is the translation cache: each rewritten instruction is cached after its first translation, and every later execution runs the cached copy — the rewrite is paid once per instruction, not once per execution. The technique is complex in implementation and one sentence in concept: if the machine will not bring the privileged instruction to you, go find it in the guest’s code and change it before it runs.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The traps become real — Intel VT-x · AMD-V',
    text: 'The third act is silicon. Intel’s VT-x and AMD’s AMD-V extended the CPU with modes built for the job — root and nonroot (AMD says host and guest). The guest runs in nonroot, where a privileged attempt does exactly what trap-and-emulate always wanted: it exits to root, where the VMM waits, handles it, and returns. Guest CPU state can be loaded and saved by the hardware itself at the crossings. With the silicon finally cooperating, binary translation retired — and the 1974 bar of fidelity, performance and safety is enforced by the same hardware that once broke it. The lesson generalizes: the more the hardware helps, the thinner the VMM can be.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'trap-and-emulate', def: 'the classic loop — the guest’s privileged instruction traps to the VMM, which emulates the action on the guest’s behalf and returns control.' },
      { term: 'VCPU', def: 'the VMM’s per-guest record of CPU state as the guest believes it to be — mode, flags, pointers — chapter 2’s PCB, virtualized.' },
      { term: 'special instructions', def: 'the x86 instructions that do not trap in user mode (popf is the census example) — the ones trap-and-emulate cannot see and binary translation must rewrite.' },
      { term: 'binary translation', def: 'the x86 workaround — the VMM rewrites the guest’s special instructions into equivalent safe sequences and caches each translation; VMware’s 1998 move.' },
      { term: 'hardware virtualization', def: 'CPU support for virtualization — Intel VT-x, AMD AMD-V: root and nonroot modes that make a privileged attempt exit to the VMM, the traps real again.' },
    ],
  },
  { kind: 'heading', text: 'The Benefits and the Life Cycle' },
  {
    kind: 'para',
    text: 'Why pay for any of this machinery? The benefits census has five answers, and consolidation leads it. Most servers idle most of the time; virtualization lets several lightly used systems move onto one well-used box — the physical-to-virtual conversion — so the hardware that ran one workload now runs many, and the room full of half-idle machines becomes one machine with a queue. Migration follows, and it is the same trick wearing different clothes: to its host, a VM is a file — a disk image plus configuration — and what is a file can be copied. Copy the guest to move it; copy it to a second site to survive the first burning down; copy it while it runs (live migration) to empty a host for repairs without anyone’s session noticing. Sandboxing: test the risky change on a disposable copy, snapshot it, reset it, throw it away — system development stops being a midnight activity because the machine under development is nobody’s only machine. And multiple operating systems on one machine — the student’s workstation running several guests at once, which is how this book’s practice chapters would have you try a foreign system without repartitioning anything.',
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
    text: 'The life cycle census follows, because every benefit above is a move in it. Create: the creator hands the VMM parameters — the number of vCPUs (two, say), an amount of memory, disk space, and networking details such as one network interface that gets its address via DHCP. The VMM builds the machine to those parameters. Clone: create from an existing one — copy the image, give the copy a new name and address, boot an identical guest. Delete: the VMM first frees the used disk space, then removes the configuration — it forgets the machine. Compare the physical loop — procure, rack, cable, install, decommission — and the virtual loop’s speed explains both its fame and its warning: a machine that can be created in a minute is created endlessly, and nobody remembers why each one exists. The warning gets its own name below.',
  },
  {
    kind: 'para',
    text: 'The census’s first honest refusal belongs here. On a type 0 hypervisor the resources are dedicated — the firmware partition hands each guest real CPUs, real memory, real devices — so the creation checks are hard: if there are not two virtual CPUs available and unallocated, the creation of the two-vCPU example fails outright. Other types multiplex instead: their vCPUs are scheduled onto physical CPUs, their memory is overcommitted — the ledger of the middle third prices that — and creation rarely refuses for lack of silicon. The refusal is not a defect; it is type 0’s nature. It partitions rather than pretends: an operating system in a type-0 partition really has the hardware it believes it has, which is why such a guest can itself be a hypervisor — the partitions are close enough to the metal to nest.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The sprawl warning',
    text: 'Ease of creation is a two-edged ledger. Virtual machine sprawl is the state in which there are so many VMs on a system that their use, history and state become confusing and difficult to track — machines nobody owns, running services nobody remembers, snapshots stacked on snapshots. The honest discipline is the delete stage: freeing the disk and forgetting the configuration is a lifecycle move, not an afterthought. The container world meets its own cousin of this warning — image sprawl — in this lesson’s final third; the disease travels with the cure.',
  },
  {
    kind: 'para',
    text: 'The machinery is assembled: the trap, the translation, the silicon that made the traps real; the benefits and the loop that delivers them; the ladder previewed in the opening figure. What remains is to climb the ladder rung by rung — the census of the three types, each priced honestly, with the round trip that explains why the data center chose bare metal — and then to price the two engines the modern machine room actually runs on: the overcommit ledger, which lets one host promise more memory than it owns, and the container fence, which asks whether the whole machine needs virtualizing at all. One crossing at a time.',
  },
]
