import type { Block } from '../../../src/data/library/types'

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
            return `<rect x="${x}" y="${y}" width="78" height="22" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="${x + 39}" y="${y + 15.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>`
          })
          .join('\n  ')
    )
    .join('\n  ')
  const cgChips = ['CPU', 'memory', 'I/O']
    .map((name, i) => {
      const y = 120 + i * 28
      return `<rect x="560" y="${y}" width="140" height="22" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="630" y="${y + 15.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 392" role="img" aria-label="The container fence: a fenced process in the center — a restricted runtime environment, not a machine; namespaces on the left, the isolated views: pid, net, mnt, uts, ipc, user; cgroups on the right, the resource ceilings: CPU, memory, I/O; the shared host kernel band beneath — one kernel, no guest kernel to boot; and the honesty band: the shared kernel makes the fence one kernel bug thick, weaker than a VM wall, with the root container danger and image sprawl as the interest on that speed." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93fA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE CONTAINER FENCE — A PROCESS, FENCED TWO WAYS</text>

  <rect x="40" y="70" width="180" height="150" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.6"/>
  <text x="130" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo} ${F}>NAMESPACES</text>
  <text x="130" y="110" text-anchor="middle" font-size="9" fill="#65a30d" ${F}>the isolated views</text>
  ${nsChips}

  <rect x="250" y="70" width="260" height="150" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="380" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo} ${F}>the container</text>
  <text x="380" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>a fenced PROCESS,</text>
  <text x="380" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>not a machine</text>
  <text x="380" y="160" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>its filesystem: the image layers</text>
  <text x="380" y="178" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>mounted as its root</text>

  <rect x="540" y="70" width="180" height="150" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.6"/>
  <text x="630" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo} ${F}>CGROUPS</text>
  <text x="630" y="110" text-anchor="middle" font-size="9" fill="#65a30d" ${F}>the resource ceilings</text>
  ${cgChips}

  <line x1="220" y1="145" x2="246" y2="145" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93fA)"/>
  <line x1="540" y1="145" x2="514" y2="145" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93fA)"/>

  <rect x="40" y="244" width="680" height="60" rx="8" fill="#16a34a"/>
  <text x="380" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${halo} ${F}>the HOST KERNEL — one kernel, shared by every container on the machine</text>
  <text x="380" y="288" text-anchor="middle" font-size="10.5" fill="#ffffff" ${halo} ${F}>NO guest kernel to boot — the namespace + cgroup pair is the whole fence</text>

  <rect x="40" y="316" width="680" height="64" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>
  <text x="380" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE SHARED-KERNEL HONESTY — the fence is one kernel bug thick: isolation weaker than a VM’s wall</text>
  <text x="380" y="360" text-anchor="middle" font-size="10" fill="#166534" ${F}>the root/privileged container danger and the image-sprawl cousin are the interest on that speed</text>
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
        `<rect x="210" y="${44 + i * 82}" width="360" height="56" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="390" y="${66 + i * 82}" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>${title}</text>
  <text x="390" y="${84 + i * 82}" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${note}</text>`
    )
    .join('\n  ')
  const fwdArrows = [0, 1, 2]
    .map(
      i =>
        `<line x1="610" y1="${100 + i * 82}" x2="610" y2="${126 + i * 82}" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93rA)"/>`
    )
    .join('\n  ')
  const retArrows = [0, 1, 2]
    .map(
      i =>
        `<line x1="170" y1="${290 - i * 82}" x2="170" y2="${264 - i * 82}" stroke="#d97706" stroke-width="1.6" marker-end="url(#os93rB)"/>`
    )
    .join('\n  ')
  const badge = (x: number, y: number, n: string) =>
    `<circle cx="${x}" cy="${y}" r="9" fill="#ea580c"/>
  <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff" ${F}>${n}</text>`
  return `<svg viewBox="0 0 760 434" role="img" aria-label="The type-2 round trip: four lanes — the guest user program, the guest kernel, the VMM in host user mode, the host kernel. The request crosses down: trap 1 into the guest kernel, exit to the VMM, trap 2 into the host kernel — crossings 1 and 2. The reply climbs back — crossings 3 and 4. The ledger: 2 forward crossings times 2 directions equals 4; the type-1 world removes the host-kernel leg — one crossing fewer per call." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93rA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
    <marker id="os93rB" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE TYPE-2 ROUND TRIP — ONE SYSCALL, 4 MODE CROSSINGS</text>

  ${laneBoxes}
  ${fwdArrows}
  ${retArrows}

  ${badge(610, 113, '1')}
  ${badge(610, 277, '2')}
  ${badge(170, 277, '3')}
  ${badge(170, 113, '4')}

  <text x="628" y="117" font-size="9.5" font-weight="700" fill="#166534" ${halo} ${F}>trap 1</text>
  <text x="628" y="199" font-size="9.5" fill="#d97706" ${halo} ${F}>exits to the VMM</text>
  <text x="628" y="281" font-size="9.5" font-weight="700" fill="#166534" ${halo} ${F}>trap 2</text>
  <text x="152" y="281" text-anchor="end" font-size="9.5" fill="#d97706" ${halo} ${F}>the reply</text>
  <text x="152" y="117" text-anchor="end" font-size="9.5" fill="#d97706" ${halo} ${F}>paid again</text>
  <text x="95" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${halo} ${F}>the reply</text>
  <text x="95" y="212" text-anchor="middle" font-size="9.5" fill="#d97706" ${halo} ${F}>crossings 3 and 4</text>
  <text x="690" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${halo} ${F}>the request</text>
  <text x="690" y="212" text-anchor="middle" font-size="9.5" fill="#d97706" ${halo} ${F}>crossings 1 and 2</text>

  <rect x="40" y="364" width="680" height="54" rx="8" fill="#fef3c7" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="388" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>2 forward crossings × 2 directions = 4 — the return pays the two traps again</text>
  <text x="380" y="408" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>the type-1 world removes the host-kernel leg — one crossing fewer per call</text>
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
        return `<rect x="${x}" y="60" width="155" height="88" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="${cx}" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>${head}</text>
  <text x="${cx}" y="101" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${l1}</text>
  <text x="${cx}" y="115" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${l2}</text>
  <text x="${cx}" y="129" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${l3}</text>`
      }
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 352" role="img" aria-label="The virtual machine life cycle: four stages in a row — create (the VMM is handed two vCPUs, memory, disk, one NIC with its address by DHCP), run (the guest boots its own kernel), clone (copy the image, new name and address), delete (free the used disk first, then remove the configuration — the VMM forgets it), with the loop-back showing the fleet growing by cloning. Beneath: the type-0 refusal band — resources are dedicated, the creation fails if the two vCPUs are not free and unallocated, other types multiplex — and the sprawl warning band: so many VMs that their use, history and state become hard to track." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93pA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
    <marker id="os93pB" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE VM LIFE CYCLE — AND ITS TWO WARNINGS</text>

  ${stageBoxes}
  <line x1="195" y1="104" x2="215" y2="104" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <line x1="370" y1="104" x2="390" y2="104" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <line x1="545" y1="104" x2="565" y2="104" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os93pA)"/>
  <path d="M 642 148 L 642 176 L 118 176 L 118 152" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os93pB)"/>
  <text x="380" y="169" text-anchor="middle" font-size="9.5" fill="#d97706" ${F}>the fleet grows by cloning — and shrinks by deletion</text>

  <rect x="40" y="200" width="680" height="62" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE TYPE-0 REFUSAL — resources are dedicated: the creation FAILS if the two vCPUs are not free and unallocated</text>
  <text x="380" y="244" text-anchor="middle" font-size="10" fill="#166534" ${F}>other types multiplex instead — vCPUs are scheduled onto physical CPUs, memory overcommitted</text>

  <rect x="40" y="272" width="680" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="380" y="296" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo} ${F}>THE SPRAWL WARNING — so many VMs that their use, history and state become hard to track</text>
  <text x="380" y="316" text-anchor="middle" font-size="10" fill="#166534" ${F}>what a click can build, a fleet can lose track of — deletion is a lifecycle stage, not an afterthought</text>
</svg>`
}

export const blocks93c: Block[] = [
  { kind: 'heading', text: 'The Pitfalls and the Runtime Pole' },
  {
    kind: 'para',
    text: 'The pitfalls census is short, and every item is the fence’s cheapness collected as interest. First, the isolation is weaker than a virtual machine’s, and the reason is the boot honesty itself: the shared kernel. A virus that escapes a guest still faces a host kernel it does not share; a container escape lands directly on the one kernel every container on the machine is leaning on — one kernel bug is every container’s bug, which is why the fence is honestly described as one kernel bug thick. Second, the root/privileged container danger: a container whose process runs as root, or runs with extra privileges granted to it, holds a disproportionately large share of the machine’s authority inside a fence designed to be thin — rootless operation, Podman’s default posture, exists precisely to shrink that share. Third, the image sprawl cousin: the same ease that sprouted machine clones sprouts images — untagged leftovers from rebuilds, layers nobody remembers pulling — and the honest discipline is the one the life cycle already taught: deletion is a lifecycle stage, for images as for machines.',
  },
  {
    kind: 'para',
    text: 'The census has operational cousins worth naming once, because they are the examination’s container-disadvantages line drawn from practice. Containers can be wasteful in storage: the fenced process still needs the support of a whole userland — every image carries its libraries — and the sharing of base layers mitigates that without abolishing it, while runtime data accumulating in upper layers grows unbounded if nobody watches. CPU and I/O are still the machine’s: cgroup ceilings ration what the underlying system can actually deliver, and an overloaded host starves fenced and unfenced processes together. Data needs a home outside the fence: the writable layer dies with the container, so logs and databases belong in volumes or in services of their own. And trust is part of the tooling: basing a container on a public image is trusting one more layer of management you did not build. None of this abolishes the container; these are the same bills every system pays, itemized differently.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The round trip, priced against the fence.',
    steps: [
      'Take the census from the type section: a type-2 guest’s syscall crosses guest user → guest kernel (trap 1) → the VMM in host user mode → the host kernel (trap 2) — two forward crossings — and the reply pays them again: 2 × 2 = 4, door to door.',
      'So, the type-1 saving: put the VMM on the metal and the host-kernel leg disappears — one crossing fewer per call — which is why the data center runs bare-metal hypervisors instead of hosted ones.',
      'Now, the container’s answer: it removes the ladder entirely — there is no guest kernel and no VMM in the syscall’s path; the fenced process crosses the one gate every chapter 1 program already knew, straight into the shared host kernel.',
      'Check the price both ways: the container’s call is fast because it crosses nothing but the ordinary gate — but the same shared kernel means the fence is one kernel bug thick, while the machine’s four crossings bought a wall between every guest and every other.',
      'Hence the honest trade this lesson leaves you with: the machine buys isolation with crossings and boots; the fence buys speed with a shared kernel; the modern machine room’s whole architecture is the ongoing argument about which bill to pay where.',
    ],
    answer: 'The VM pays 2 × 2 = 4 crossings and owns a wall; the container pays one ordinary gate and shares the kernel — speed against isolation, priced honestly.',
  },
  {
    kind: 'para',
    text: 'The third pole closes the seat, and it is the quietest: virtualization does not need a machine at all. Runtime-based virtualization moves the illusion up from the instruction set to the application binary interface — the ABI level, not the ISA level. The witness is the Java virtual machine. Java programs compile to an architecture-neutral bytecode, and the JVM — an abstract computer, specified once — is implemented natively on each system that wants one: a class loader brings in the program’s classes, a verifier checks the bytecode before it runs (stack discipline, no pointer arithmetic — protection moved into the loader, exactly the language-based protection 9.1 promised), an interpreter or a just-in-time compiler executes it, and garbage collection manages memory so the program never touches it directly. Write once, run anywhere: the portability echo of this whole lesson’s idea, purchased at the price of never touching the real machine. The language runtimes are the family — Python’s virtual environment, fencing one interpreter’s package universe away from the system’s, is the same pole drawn small — and the modern stack often nests the widths: a runtime inside a container inside a virtual machine on the metal, three fences of the same move.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One idea at four widths',
    text: 'Virtual memory — chapter 6 — presented one bank of memory as many private banks. The system VM — this lesson — presents one machine as many private machines. The container presents one kernel as many private environments. The runtime (the JVM) presents one abstract machine as the portable home for a program. Four widths, one move: an intermediary that translates a complex underlying layer into a simpler interface, fenced per consumer. When the examination asks what virtualization is, that sentence — not any one product — is the answer.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The doorstep, declared and not duplicated: everything this lesson built — the type ladder, the overcommit ledger, the image layers — exists at industrial scale as cloud computing, where resources such as CPU, memory and I/O are provided as services over the network and an API can ask a facility to create a whole fleet of virtual machines running a chosen guest system and application. The deployment story — the service models, elasticity, the provider’s side of the ledger — belongs to the Cloud Computing book on this shelf, and this seat hands it forward as the doorstep it is. You cross that door already knowing the machinery underneath, because you have just built it by hand. The chapter’s own close is next: chapter 10’s synthesis picks the manager’s one-page arc back up — from boot to file, with every mechanism this book built standing beside it — and this lesson is that page’s top edge, where the manager itself gets managed.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'The UGC NET U5 line names this seat exactly: “virtual machines: types and implementations, virtualization.” The repeat marks, named. The type census cold: type 0 the firmware partition (IBM LPAR, Oracle LDOM), type 1 bare-metal (Xen, Hyper-V, KVM, vSphere ESXi), type 2 hosted (VirtualBox, VMware Workstation). The building blocks: trap-and-emulate; popf does NOT trap in user mode; binary translation; Intel VT-x/AMD-V. The history census: CP/67 the ancestor, the 1980s collapse, the 1998 return. The benefits census and the life cycle. And the working arithmetic — the 4-crossing round trip (2 × 2 = 4), the overcommit ledger (24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving), and the 5-layer image walk (3 layers consulted, the 6th COW layer). Each has walked through this lesson in exactly the form the examination uses.',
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
      { term: 'container', def: 'a fenced process — a restricted runtime environment for a set of processes, fenced by namespaces (the views) and cgroups (the ceilings); it shares the host kernel, so there is no guest kernel to boot.' },
      { term: 'namespace', def: 'a kernel feature giving a process and its children a private view of one system resource — the census: pid, net, mnt, uts, ipc, user.' },
      { term: 'cgroup', def: 'a kernel resource ceiling bounding what enclosed processes may consume — the census: CPU, memory, I/O.' },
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
        q: 'Which row of the type census is paired honestly — the type, where the manager lives, and the named witnesses?',
        options: [
          'Type 0 — the hosted application: VirtualBox and VMware Workstation riding a host operating system like any other process.',
          'Type 1 — the bare-metal hypervisor: Xen, Hyper-V, KVM and vSphere ESXi, special-purpose operating systems whose tenants are guest operating systems.',
          'Type 1 — the firmware partition: IBM LPAR and Oracle LDOM, encoded in firmware and loaded at boot to carve the machine.',
          'Type 2 — the bare-metal hypervisor: vSphere ESXi running as an application on Windows or Linux, with the host unaware.',
          'Type 0 — the paravirtualized guest: a Xen guest with a modified kernel that knows it is virtualized and cooperates via hypercalls.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census row as pinned: type 1 is bare-metal — the hypervisor runs natively on the hardware as a special-purpose operating system, the guests are whole operating systems (the OS runs inside the VMs the hypervisor owns), and the named witnesses are Xen, Hyper-V, KVM and vSphere ESXi. Option 0 hands type 2’s description to type 0: VirtualBox and VMware Workstation are the HOSTED witnesses — applications riding a host OS — the top rung, not the firmware rung. Option 2 hands type 0’s description to type 1: IBM LPAR and Oracle LDOM are the FIRMWARE partitions — the manager encoded in firmware, loaded at boot, resources dedicated. Option 3 invents a category error: vSphere ESXi never runs as a hosted application; the hosted witnesses are VirtualBox, VMware Workstation/Fusion and Parallels. Option 4 confuses a technique with a type: paravirtualization is a side technique (the guest knows it is virtualized and cooperates), not a rung of the ladder — the rungs are defined by where the MANAGER lives, and a modified Xen guest is still a guest of a type-1 hypervisor.',
      },
      {
        q: 'The history census, ordered honestly: where was machine virtualization born, why did it collapse, and what brought it back in 1998?',
        options: [
          'Born on the minicomputers of the 1980s; collapsed with the mainframe vendors; revived when Intel added VT-x to the x86.',
          'Born with VMware in 1998; collapsed in the dot-com bust; revived when Docker made containers popular.',
          'Born on the IBM PC; collapsed under the weight of CP/67; revived when Kubernetes orchestrated the fleet.',
          'Born in paravirtualization on Xen; collapsed when hardware support arrived; revived by the Java virtual machine.',
          'Born on the IBM mainframes — CP/67 the ancestor; collapsed in the 1980s as minicomputers and cheap PCs took the market; returned in 1998 when VMware’s binary translation made x86 virtualization practical.',
        ],
        answer: 4,
        explain:
          'Option 4 is the census as pinned: IBM CP/67 is the ancestor — the mainframe divided into multiple virtual machines; the 1980s collapse came from minicomputers and cheap personal computers, which made slicing unnecessary; and the 1998 return was VMware’s — binary translation answered the popf problem and made x86 virtualization practical. Option 0 gets every leg wrong: the 1980s are the COLLAPSE, not the birth, and Intel VT-x is the later hardware-assistance act, not the 1998 return. Option 1 starts the story at its end: VMware is the return, not the origin — the idea is a mainframe idea, decades older — and containers are this lesson’s second half, not virtualization’s birthplace. Option 2 scrambles the names: CP/67 is the ANCESTOR (the birth), not the collapse, and Kubernetes is a modern container orchestrator, not a resurrection of machine virtualization. Option 3 inverts every cause: paravirtualization was Xen’s alternative road out of the same late-1990s moment, not the origin; hardware support arriving made virtualization easier and never caused a collapse; and the JVM is the ABI-level pole — a different width of the idea, not the machine’s return.',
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
          'Option 0 is the ledger as priced: three guests at 8 GB each is 3 × 8 = 24 GB configured against 16 GB physical, and 24/16 = 1.5; the claim is the idle-page bet — not that 24 fits in 16, but that the demand never peaks together. Option 1 inverts the ratio: the census is configured OVER physical (24/16 = 1.5), so a harder bet reads as a bigger number; physical over configured would shrink as you promised more, which is backwards. Option 2 misreads the census entirely: overcommit exists precisely because consolidation stacks guests beyond one-host-per-guest; nobody is billed a whole machine. Option 3 invents a division the ledger never performs: the VMM configures and promises the full 8 GB per guest; it is pressure time — reclamation, ballooning, dedup — that trims the physical footprint, not a creation-time halving. Option 4 misapplies the type-0 refusal: the fails-if-not-free rule belongs to dedicated firmware partitions checking vCPUs; types 1 and 2 multiplex, and memory overcommitment is exactly the freedom they take.',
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
          'Option 2 is the write rule as pinned: copy-up — copy-on-write. The file is copied into the fresh writable layer that belongs to the running container, the write lands on the copy, and every later lookup finds the copy first because first match wins; the 5-layer image underneath never changes. Option 0 breaks the sharing economy the stack exists for: if writes mutated image layers, every container started from the image would inherit every other container’s changes — the layers are versioned precisely because they are immutable. Option 1 invents a dead end: the lower layers are read-only to the WRITER, but the filesystem does not refuse the write — it redirects it by copying up; volumes are a further option, never a requirement. Option 3 confuses the container’s runtime layer with the image: the writable layer belongs to the running container and is discarded with it; it is not appended to the image, and nothing rebuilds or restarts. Option 4 invents a deferred flush that exists nowhere in the census — the write lands immediately in the copy, while commit-and-tag is an explicit build-time act, not a background one.',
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
          'Option 3 is the census as pinned: the request crosses guest user → guest kernel (trap 1) → the VMM, an ordinary process in host user mode → the host kernel (trap 2) — two forward mode crossings — and the reply climbs the same ladder, paying both again: 2 × 2 = 4, door to door. Option 0 undercounts by ignoring the second manager: the guest kernel believes it owns the hardware, so its privileged attempts trap out to the hosted VMM, which must then call the host kernel itself — the VMM sits in the middle of every privileged act. Option 1 counts the forward path and forgets the return: the reply is not free — it crosses the same gates downward, which is the census’s second factor. Option 2 overcounts with bad bookkeeping: the forward path has two MODE crossings (the two traps), not three — the guest kernel to VMM hop is an exit, not a trap into deeper privilege — and no fourth hop exists; the census doubles two, it does not triple three. Option 4 invents an arrangement that is not type 2: a hosted VMM is a process in host user space (that is what hosted means), not a kernel module; the arrangement with no host kernel between the manager and the metal is type 1 — exactly why the data center runs bare-metal.',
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
            q: 'Read the type census aloud: for each of IBM LPAR, Oracle LDOM, Xen, Hyper-V, KVM, vSphere ESXi, VirtualBox and VMware Workstation — name the type, say where the manager lives, and give each rung’s honest line.',
            solution: [
              'Take the witnesses in pairs and quartets, rung by rung: the firmware pair first — IBM LPAR and Oracle LDOM are type 0, the firmware partition: the manager is encoded in firmware and loaded at boot.',
              'So, the bare-metal quartet: Xen, Hyper-V, KVM and vSphere ESXi are type 1 — the hypervisor runs natively on the hardware as a special-purpose operating system, and the honest line is that the OS runs inside the VMs the hypervisor owns.',
              'Now, the hosted pair: VirtualBox and VMware Workstation are type 2 — the VMM is an application riding a host operating system, and the host does not even know virtualization is happening inside it.',
              'Check the side techniques so the census is complete: paravirtualization is a technique (the guest knows and cooperates — Xen’s old road), and full emulation is the other (a guest compiled for a different CPU, translated instruction by instruction) — neither is a fourth rung.',
              'Hence the ladder in one line: type 0 partitions (resources dedicated — the creation fails if the two vCPUs are not free), type 1 is the OS on the metal, type 2 is an application — three placements of the same manager.',
            ],
            answer:
              'IBM LPAR and Oracle LDOM → type 0 (firmware partition, dedicated); Xen, Hyper-V, KVM, vSphere ESXi → type 1 (bare-metal — the OS runs inside the VMs); VirtualBox, VMware Workstation → type 2 (hosted application).',
          },
          {
            q: 'Walk the VM life cycle for a two-vCPU guest: the creation parameters, the run, the clone, the delete — and the type-0 refusal the loop’s honesty rests on.',
            solution: [
              'Take the create stage first: the creator hands the VMM the parameters — two vCPUs, an amount of memory, disk space, and networking details such as one network interface that gets its address via DHCP — and the VMM builds the machine to those parameters.',
              'So, run: the guest boots its own kernel on its virtual hardware — it is a machine, and it pays a machine’s costs, boot and all.',
              'Now, clone: copy the image, give the copy a new name and address, and boot an identical guest — creation from an existing one, as easy as one click.',
              'Check the delete stage’s order, because it is the honest one: the VMM first frees the used disk space, then removes the configuration — it forgets the machine; a forgotten configuration with a live disk image is a leak.',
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
            q: 'Price the full ledger: a 16-GB host, three guests configured for 8 GB each, and 25% of each guest’s resident memory identical across guests — the ratio, the dedup saving, and the footprint’s honesty.',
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
            q: 'Trace the four-crossing round trip: one read() from a program inside a type-2 guest — every mode crossing named — and the census’s reason the type-1 world exists.',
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
            q: 'Argue the 1998 story end to end: why popf broke trap-and-emulate on the x86, how binary translation answered, and how Intel VT-x and AMD-V made the traps real again — with the Popek and Goldberg bar stated as the judge.',
            solution: [
              'Take the bar first — Popek and Goldberg (1974): fidelity (an essentially identical environment), performance (only minor decreases), safety (the VMM in complete control); every technique below is judged on all three.',
              'So, the classic: trap-and-emulate runs the guest in physical user mode and lets every privileged attempt trap into the VMM, which emulates the action and returns — fidelity and safety by construction, performance fine because ordinary instructions run natively.',
              'Now, the x86 honesty: popf loads the flags from the stack, and in user mode it replaces only some of them, silently, with NO trap — the VMM never sees the instruction run, so the emulated machine is not slower but WRONG; pure trap-and-emulate failed the fidelity bar.',
              'Check the 1998 answer: binary translation — whenever the VCPU is in virtual kernel mode, the VMM reads the guest’s upcoming instructions and rewrites the special ones into equivalent safe sequences that update the VCPU, caching each translation so its cost is paid once.',
              'Hence the third act: Intel VT-x and AMD-V add root and nonroot modes — the guest runs in nonroot, a privileged attempt exits to root where the VMM waits, and the trap becomes real: fidelity, performance and safety enforced by the hardware that once broke them.',
            ],
            answer:
              'popf does not trap in user mode (fidelity broken) → binary translation rewrites the special instructions (VMware, 1998) → VT-x/AMD-V root and nonroot modes make every privileged attempt exit to the VMM — the traps real again, the 1974 bar enforced by silicon.',
          },
          {
            q: 'Price the container fence: its two halves (namespaces with its census, cgroups with its census), the boot honesty that follows, and the three pitfalls the fence’s cheapness buys.',
            solution: [
              'Take the fence’s first half: namespaces — the isolated views — with the census pid, net, mnt, uts, ipc, user: a fresh PID space (the container’s first process sees itself as PID 1), its own network stack, its own mount root, its own hostname, its own IPC objects, its own ID mappings.',
              'So, the second half: cgroups — the resource ceilings — CPU, memory, I/O: the views can be private, but the budgets cannot be exceeded; namespaces without cgroups would be a jail with an unlimited pantry.',
              'Now, the boot honesty: the container shares the host kernel — NO guest kernel to boot; the namespace-plus-cgroup pair is the whole fence, so a container starts the way a process starts, while a virtual machine boots the way a machine boots.',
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
