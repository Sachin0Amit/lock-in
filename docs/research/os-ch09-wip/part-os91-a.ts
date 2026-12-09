import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.1, part a — the guard, the ladder, the domain, the roster ====================
// Figure builders: THE RING LADDER (the 4-defined / 2-used census, the gates, the 5-crossing arithmetic)
// and THE ACCESS MATRIX (the seat’s own 4 × 5 roster, 14 non-empty cells) — both used in this part.

function os91RingLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const bandLabel = (x: number, y: number, t: string, fill: string, w: string) =>
    `<text x="${x}" y="${y}" font-size="10.5" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  return `<svg viewBox="0 0 760 600" role="img" aria-label="The ring ladder: four concentric rings — ring 0 the kernel at the center, filled green, holding the full privilege set; rings 1 and 2 dashed, defined but unused by mainstream systems; ring 3 the outer boundary, where user code runs. Two gate arrows cross from user code into ring 0 — the syscall gate and the trap or interrupt gate. Three side cards state the ring law (ring i is a subset of ring j for any j less than i, after Bell–LaPadula), the census (four rings defined, two used — kernel in ring 0, user code in ring 3), and the gates (the syscall instruction, traps and interrupts, each crossing landing on a predefined guarded path). The bottom band prices the gate arithmetic: a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE RING LADDER — FOUR RINGS DEFINED, TWO USED</text>

  <!-- the ladder: ring 0 the filled kernel disk; rings 1-2 dashed (defined, unused); ring 3 the user boundary -->
  <circle cx="250" cy="290" r="200" fill="none" stroke="#ea580c" stroke-width="2"/>
  <circle cx="250" cy="290" r="148" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="5 4"/>
  <circle cx="250" cy="290" r="96" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="5 4"/>
  <circle cx="250" cy="290" r="44" fill="#16a34a"/>
  <text x="250" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${F}>ring 0</text>
  <text x="250" y="301" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the kernel</text>

  <!-- band labels on the up-right diagonal -->
  ${bandLabel(302, 244, '1 · defined — unused', '#0f766e', '400')}
  ${bandLabel(339, 207, '2 · defined — unused', '#0f766e', '400')}
  ${bandLabel(376, 171, '3 · user code', '#ea580c', '700')}

  <!-- gate 1: the syscall instruction, from user code (ring 3) down into ring 0 -->
  <line x1="250" y1="130" x2="250" y2="238" stroke="#ea580c" stroke-width="2"/>
  <path d="M 250 247 L 244 235 L 256 235 Z" fill="#ea580c"/>
  ${bandLabel(262, 140, 'the syscall gate', '#ea580c', '700')}
  ${bandLabel(262, 158, 'from user code into the kernel', '#166534', '400')}

  <!-- gate 2: the trap / interrupt gate, entering from the top-left of user code -->
  <line x1="120" y1="168" x2="209" y2="250" stroke="#ea580c" stroke-width="2"/>
  <path d="M 219 259 L 205 254 L 213 246 Z" fill="#ea580c"/>
  ${bandLabel(30, 150, 'the trap / interrupt gate', '#ea580c', '700')}

  <!-- side cards: the law, the census, the gates -->
  <rect x="486" y="64" width="250" height="112" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="498" y="88" font-size="11.5" font-weight="700" fill="#166534" ${F}>THE RING LAW</text>
  <text x="498" y="110" font-size="10" fill="#166534" ${F}>ring i provides a SUBSET of ring</text>
  <text x="498" y="126" font-size="10" fill="#166534" ${F}>j’s functionality, for any j &lt; i —</text>
  <text x="498" y="142" font-size="10" fill="#166534" ${F}>ring 0, the innermost, holds the</text>
  <text x="498" y="158" font-size="10" fill="#166534" ${F}>full set (after Bell–LaPadula)</text>

  <rect x="486" y="192" width="250" height="112" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="498" y="216" font-size="11.5" font-weight="700" fill="#166534" ${F}>THE CENSUS</text>
  <text x="498" y="238" font-size="10" fill="#166534" ${F}>x86 defines FOUR rings, 0–3;</text>
  <text x="498" y="254" font-size="10" fill="#166534" ${F}>mainstream systems use TWO —</text>
  <text x="498" y="270" font-size="10" fill="#166534" ${F}>kernel in ring 0 · user in ring 3;</text>
  <text x="498" y="286" font-size="10" fill="#166534" ${F}>rings 1 and 2: defined, unpopulated</text>

  <rect x="486" y="320" width="250" height="112" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="498" y="344" font-size="11.5" font-weight="700" fill="#166534" ${F}>THE GATES</text>
  <text x="498" y="366" font-size="10" fill="#166534" ${F}>the syscall instruction, traps and</text>
  <text x="498" y="382" font-size="10" fill="#166534" ${F}>interrupts — each crossing shifts</text>
  <text x="498" y="398" font-size="10" fill="#166534" ${F}>execution into a PREDEFINED guarded</text>
  <text x="498" y="414" font-size="10" fill="#166534" ${F}>path: arguments only, not addresses</text>

  <!-- the gate arithmetic -->
  <rect x="24" y="506" width="712" height="78" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="534" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>OUR OWN GATE ARITHMETIC — a ring-3 process issues 4 syscalls and takes 1 timer interrupt</text>
  <text x="380" y="558" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>4 syscall gates + 1 trap gate = 5 crossings — chapter 1’s mode-bit census, priced again</text>
</svg>`
}

function os91AccessMatrixSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const objects = ['ledger.txt', 'rates.txt', 'invoice.txt', 'tape drive', 'log stream']
  const domainNames = ['D1 · build service', 'D2 · billing service', 'D3 · night auditor', 'D4 · on-call engineer']
  const rights: (string | null)[][] = [
    ['read', 'write', null, 'append', null],
    ['read', 'read', 'write', null, null],
    ['read', 'read', 'read', null, 'append'],
    ['read', 'write', null, 'read + append', 'append'],
  ]
  const headerCells = objects
    .map((name, j) => {
      const x = 196 + j * 100
      const mark = name === 'rates.txt' || name === 'log stream'
      return `<rect x="${x}" y="44" width="100" height="28" fill="#16a34a"/>
  <text x="${x + 50}" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${name}</text>${mark ? `<line x1="${x + 35}" y1="72" x2="${x + 65}" y2="72" stroke="#ea580c" stroke-width="2"/>` : ''}`
    })
    .join('\n  ')
  const bodyRows = rights
    .map((row, i) => {
      const y = 72 + i * 62
      const cells = row
        .map((r, j) => {
          const x = 196 + j * 100
          if (r === null) {
            return `<rect x="${x}" y="${y}" width="100" height="62" fill="none" stroke="#fcd34d" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="${x + 50}" y="${y + 37}" text-anchor="middle" font-size="10.5" fill="#5eead4" ${F}>—</text>`
          }
          const hot = i === 3 && j === 3
          return `<rect x="${x}" y="${y}" width="100" height="62" rx="4" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.2}"/>
  <text x="${x + 50}" y="${y + 37}" text-anchor="middle" font-size="10.5" font-weight="${hot ? '700' : '400'}" fill="${hot ? '#ea580c' : '#166534'}" ${F}>${r}</text>`
        })
        .join('\n  ')
      return `<rect x="56" y="${y}" width="140" height="62" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="68" y="${y + 37}" font-size="10.5" font-weight="600" fill="#166534" ${F}>${domainNames[i]}</text>
  ${cells}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 480" role="img" aria-label="The access-matrix roster: a 4 by 5 grid — rows the domains D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer; columns the objects ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream. Filled cells: D1 read ledger, write rates, append tape; D2 read ledger, read rates, write invoice; D3 read ledger, read rates, read invoice, append log; D4 read ledger, write rates, read plus append tape, append log. Fourteen cells are filled, six are dashed empty. The lower bands give the census — 20 cells, 14 non-empty, 6 empty, with D4 equal to D1 on ledger and rates and strictly wider on tape — and the two census questions: the rates.txt writers D1 and D4, the log-stream appenders D3 and D4." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE ACCESS-MATRIX ROSTER — 4 DOMAINS × 5 OBJECTS, 14 NON-EMPTY</text>

  <rect x="56" y="44" width="140" height="28" fill="#16a34a"/>
  <text x="126" y="62" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffffff" ${F}>domain ↓ · object →</text>
  ${headerCells}
  ${bodyRows}

  <rect x="24" y="336" width="712" height="48" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="356" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${F}>THE CENSUS — 20 cells · 14 non-empty · 6 empty</text>
  <text x="380" y="373" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>D4 = D1 on ledger.txt and rates.txt, and STRICTLY wider on the tape: D1 append only · D4 read + append</text>

  <rect x="24" y="392" width="712" height="56" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="414" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>THE TWO CENSUS QUESTIONS</text>
  <text x="380" y="434" text-anchor="middle" font-size="10" fill="#166534" ${F}>who can WRITE rates.txt? — D1 and D4 (the writers census) · who can APPEND to the log stream? — D3 and D4 (the appenders census)</text>
</svg>`
}

export const blocks91a: Block[] = [
  { kind: 'heading', text: 'The Guard Steps Into the Light' },
  {
    kind: 'para',
    text: 'Eight chapters ago the manager was a stranger; chapter 8 left it a colleague. You walked the shell, the single tree, the permissions arithmetic — but the guard itself stayed politely out of frame: permissions were a fact you used, not a machine you had opened. This chapter opens it. The subject is protection — the operating system’s internal law, the body of rules that says which running process may touch which resource, and how. Protection is the law’s text and its enforcement; the threats the law guards against belong to a different, louder subject — security, the external war — and that war is lesson 9.2’s to fight. First the law, then the war: the order is not a courtesy, it is the mechanism-versus-policy split wearing its chapter-sized coat.',
  },
  {
    kind: 'para',
    text: 'The two words are worth pinning precisely, because the examination uses both. Protection is the set of mechanisms that control the access of processes and users to the resources a computer system defines — the internal rules of the house. Security is the measure of confidence that the integrity of the system and its data will hold — the house’s standing against the world outside. A system can be perfectly protected and still be insecure: a guard with impeccable rules can still be fooled at the door. And a system can sit behind a strong wall with no rules inside at all. This lesson builds the guard: the domains that hold rights, the ring ladder the hardware gives them, and the access matrix that bookkeeps the whole arrangement.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Protection versus security',
    text: 'Protection is the INTERNAL law — the mechanisms that control what the running system may do to its own objects. Security is the EXTERNAL war — guarding the system’s resources against unauthorized access, malicious alteration and accidental damage; that war is 9.2’s subject. The examination ledger names the pair together: “Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication” — this lesson serves the first two items of that line, and serves them as mechanism.',
  },
  {
    kind: 'para',
    text: 'One split makes both subjects thinkable: mechanism versus policy. Mechanisms determine how something will be done; policies decide what will be done. The distinction is load-bearing because policies change — installation to installation, year to year, shop to shop — while a well-built mechanism does not. If every policy change forced a mechanism change, the system would be rebuilt every time the shop changed its mind; a general mechanism, enforced once and verified once, lets the policy be poured in afterwards like water into a fixed glass. The access matrix at this lesson’s center is exactly such a mechanism: it will enforce any policy that fits its cells, which is why we build it before we argue about what the cells should hold.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the split is load-bearing',
    text: 'A mechanism answers HOW; a policy answers WHAT. Build the mechanism general — the ring ladder, the matrix — and argue the policy separately: who gets which cell. The examination’s version of the point: the access matrix is a mechanism for implementing policy decisions, and the two must never be conflated, because policies vary from site to site while the enforcement path must stay fixed, small, and verified. A policy baked into a mechanism is a mechanism you cannot argue with and cannot audit.',
  },
  {
    kind: 'para',
    text: 'The organizing policy is the principle of least privilege: programs, users, and even whole systems should hold just enough privilege to perform the task in front of them — and no more. Its policy-side twin is need-to-know: a process should reach only the objects its current task requires, so that a faulty process, or an attacker riding one, has the smallest possible field to damage. The two make a matched pair — need-to-know names the policy, least privilege names the mechanism that delivers it. UNIX’s oldest tenet is the pair compressed into a line: a user should not run as root. Root is virtually omnipotent, so an accidental delete under root has no undo and no appeal; the least-privilege answer is to spend privilege like money — the minimum at a time, and the change revoked when the task is done.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'protection', def: 'the set of internal mechanisms that control the access of processes and users to the resources a system defines — the law of the house.' },
      { term: 'security', def: 'the measure of confidence that the system’s integrity and its data’s integrity will hold against the outside — the war of lesson 9.2.' },
      { term: 'mechanism', def: 'the HOW of protection — the enforcement machinery, built once and trusted: the ring ladder, the access matrix, the gates.' },
      { term: 'policy', def: 'the WHAT of protection — the decisions about which rights go in which cells; policies change from site to site, and a general mechanism should not have to.' },
      { term: 'principle of least privilege', def: 'grant just enough privilege for the task at hand — no more — and revoke what is no longer needed when the task ends.' },
      { term: 'need-to-know', def: 'the policy half of least privilege: a process should touch only the objects its current task actually requires.' },
    ],
  },
  { kind: 'heading', text: 'The Ring Ladder' },
  {
    kind: 'para',
    text: 'Start where the hardware starts. The kernel is, by definition, a trusted and privileged component; user processes are neither; and the separation cannot be a gentleman’s agreement — it needs hardware support. All modern processors provide separate execution levels, and the popular model of that separation is the ring: execution is defined as a set of concentric rings, a picture fashioned after Bell–LaPadula’s concentric levels, with ring i providing a subset of the functionality of ring j for any $j < i$. Read that law slowly, because its direction is the whole design: the innermost ring, ring 0, holds the full set of privileges, and every ring outward is a strict subset of the ones inside it. Privilege concentrates at the center the way authority concentrates in a keep.',
  },
  {
    kind: 'equation',
    latex: '\\text{ring } i \\subseteq \\text{ring } j \\quad \\text{for any } j < i',
    note: 'The ring law: ring i provides a subset of the functionality of ring j whenever j sits below i — ring 0, the innermost, holds the full set of privileges, and each outer ring is strictly weaker than every ring inside it.',
  },
  {
    kind: 'para',
    text: 'The census, now — and it is smaller than the picture suggests. x86 defines FOUR rings, numbered 0 through 3, and mainstream systems use exactly TWO of them: the kernel in ring 0, user code in ring 3. Rings 1 and 2 exist in the architecture and stay empty in practice; they are defined but unpopulated. Which ring is running is held in a small two-bit privilege field in the processor’s flags, and ring-3 code cannot write that field — which is the entire point: no process can promote itself by forgetting which ring it is in. The boot sequence respects the same order from the other end. The machine comes up at the highest privilege, the early code initializes what it must, and then it voluntarily drops down the ladder — and the door it drops through does not open back up from below.',
  },
  {
    kind: 'figure',
    caption: 'The ring ladder. Four concentric rings, numbered 0 through 3: ring 0 at the center is the kernel’s, filled green, holding the full set of privileges; rings 1 and 2 are dashed — defined but unused by mainstream systems; ring 3, the outer boundary, is where user code runs. Two gate arrows cross from user code into ring 0: the syscall gate and the trap/interrupt gate. The side cards state the ring law (ring i is a subset of ring j whenever j is below i), the census (four defined, two used — kernel in ring 0, user code in ring 3), and the gates; the bottom band prices a ring-3 process at 4 syscall gates plus 1 trap gate = 5 crossings.',
    svg: os91RingLadderSvg(),
  },
  {
    kind: 'para',
    text: 'But user processes legitimately need the kernel — to read a file, to send a packet, to sleep until a packet arrives. The ladder’s answer is the gate: a portal between rings that shifts execution into the more privileged ring along a path the caller does not choose. The syscall instruction is the everyday gate on Intel hardware; a trap or an interrupt is the other kind — the timer’s tick, a page fault, a device demanding attention. In every case the crossing lands on a PREDEFINED, guarded path: the caller may specify arguments — a system call number, a buffer, a length — but never a destination address. That single restriction is what makes the inner ring’s integrity assurable: ring 3 can summon the kernel, but it cannot aim it.',
  },
  {
    kind: 'algorithm',
    title: 'The gate crossing — the guarded path',
    lines: [
      { code: 'the ring-3 process executes the syscall instruction', note: 'the only door a user program can open by itself — one instruction, one gate' },
      { code: 'the processor shifts into ring 0 at a predefined entry', note: 'the caller chose arguments and a call number — never a kernel address' },
      { code: 'the kernel’s guarded path inspects the arguments and does the work', note: 'the fixed code path IS the integrity of the inner ring' },
      { code: 'the kernel returns control to ring 3', note: 'the privilege drop is part of the return — no decision of the caller’s' },
      { code: 'a trap or an interrupt enters by the same law', note: 'the timer’s tick, a faulting access — the same guarded shift upward' },
    ],
    note: 'Count the doors for our pinned process: 4 syscalls + 1 timer interrupt = 5 crossings. Chapter 1’s mode bit was the census taker; the ring ladder is that census taken again with the hardware’s real names.',
  },
  {
    kind: 'para',
    text: 'Now price a process, because the census is the examination’s favorite coin. Our own gate arithmetic: a ring-3 process that issues 4 system calls and takes 1 timer interrupt crosses 5 gates — 4 syscall gates plus 1 trap gate. Five crossings, five visits to the predefined path, five argument inspections. The count is the mode-bit census of chapter 1 taken again with grown-up names: dual mode was one bit; the ring ladder is that bit grown into a field, and the gates are the trap instruction’s disciplined descendants. Nothing in the arithmetic lets ring-3 code skip a door — the arithmetic of access is, at the same time, the arithmetic of containment.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the ring census',
    text: 'The ring law and the ring census are repeat marks: four rings defined and two used (kernel ring 0, user ring 3); ring i a subset of ring j for any $j < i$; the gates — the syscall instruction, traps, interrupts — shift execution into the predefined guarded path of the more privileged ring. Expect the census in costume: “how many privilege levels does x86 define, and how many does a mainstream system use?” is the same question wearing a lab coat. The UGC NET line names “protection, access matrix” outright, and the matrix is two sections away.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes complete the ladder. ARM, the other ruling family, expresses the same idea as exception levels: EL0 for user mode, EL1 for the kernel, EL2 reserved for hypervisors, EL3 for the secure monitor — with TrustZone’s hardware-backed key store living above even the kernel, so that the kernel can request its cryptographic services but cannot read the on-chip key. And when virtualization arrived, Intel defined an additional ring BELOW zero — ring −1 — for hypervisors, which hold more capability than the kernels of the guests they host. Hold that thought: lesson 9.3’s whole subject is the manager managed one level up, and the ladder is where its story begins.',
  },
  { kind: 'heading', text: 'The Domain' },
  {
    kind: 'para',
    text: 'Rings order privilege hierarchically — but much of protection has no natural hierarchy, so we generalize. Treat the computer as a collection of processes and objects. Objects are both hardware — the CPU, memory segments, disks, tape drives — and software — files, programs, semaphores. Every object has a unique name that distinguishes it from every other object in the system, and every object is reached only through well-defined, meaningful operations. The operations depend on the object: on a CPU you can only execute; memory words are read and written; a tape drive can be read, written, and rewound; a data file can be created, opened, read, written, closed, and deleted. An object, in short, is an abstract data type with a sheriff.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The domain',
    text: 'A protection domain is a set of (object, rights) pairs. If domain D holds the pair (ledger.txt, {read}), then a process executing in D may read ledger.txt — and may do nothing else to it: no write, no append, no renaming it into mischief. A process runs IN a domain, and its reach is exactly the domain’s reach: not a right more, not a right less.',
  },
  {
    kind: 'para',
    text: 'UNIX realizes the domain in its own dialect, and the realization is worth slowing down for. A process carries an identity — a user id, a group id, a process id — and its domain is the reach that identity buys: the files its uid and gid permit, plus, and this is the load-bearing half, THE OPEN FILES. A process with the ledger open holds a live reach to it; the same process with the ledger closed does not, even though its uid never changed. The association can be drawn at other scales too: each USER can be a domain (switching happens at login and logout), each PROCESS can be a domain (switching happens when messages pass), each PROCEDURE can be a domain (switching happens at the call, the callee seeing only its own locals and parameters). The scale is a design decision; the mechanism underneath is the same bookkeeping.',
  },
  {
    kind: 'para',
    text: 'Must a process keep one domain for life? If the association is static, then to respect need-to-know the domain’s CONTENT must change — consider a process that needs read in one phase and write in another: a static domain must hold both always, which is precisely the overgrant need-to-know forbids. If the association is dynamic, the process may SWITCH domains while it runs — but only when the protection policy allows the switch. Either way, something must edit the protection state while the system is live, which raises the real question of this half of the chapter: who may change the rules, and how is the changing itself protected? The answer is the same machine turned on itself — the access matrix, guarding its own cells. Build it now.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'domain', def: 'a set of (object, rights) pairs; a process executing in a domain holds exactly those rights and no others.' },
      { term: 'object', def: 'anything with a unique name and well-defined operations — hardware (a tape drive, memory, the CPU) or software (a file, a program, a semaphore).' },
      { term: 'access right', def: 'the permission to invoke one of an object’s operations — read, write, append, execute, rewind.' },
      { term: 'static association', def: 'a process keeps one domain for its whole lifetime; to honor need-to-know, the domain’s content must then change over time.' },
      { term: 'dynamic association', def: 'a process may switch from one domain to another while it runs — when the protection policy allows the switch.' },
      { term: 'domain switch', def: 'the rebinding of a process from one row of the access matrix to another; in UNIX’s dialect, the effective uid changing its mind.' },
    ],
  },
  { kind: 'heading', text: 'The Roster: Our Own Access Matrix' },
  {
    kind: 'para',
    text: 'Here is the seat’s engine, and it is ours — not the standard text’s printer-and-three-files example, but our own shop, chosen so that every census number in the prose is one you can verify on the page. Picture a small transaction shop: a nightly pipeline that reads the day’s ledger, recomputes prices, issues invoices, streams backups to tape, and leaves an audit trail behind. Four domains run it. D1, the build service, recomputes the tariff table from the ledger and streams the nightly backup. D2, the billing service, consumes the ledger and the tariff table and writes the invoices. D3, the night auditor, reads all three files to verify the books and appends its findings to the audit log. D4, the on-call engineer, is the emergency domain — the one called out of bed when the pipeline breaks at 3 a.m.',
  },
  {
    kind: 'para',
    text: 'Five objects complete the roster: ledger.txt, the day’s transaction ledger; rates.txt, the tariff table; invoice.txt, the generated invoices; the tape drive, the backup streamer; and the log stream, the audit log. Now draw the matrix: rows are domains, columns are objects, and the cell at row i, column j — access(i, j) — holds the set of operations a process executing in domain i may invoke on object j. Because the columns already name the objects, a cell needs to hold only the rights. The figure prints the whole roster; the table beneath it prints the same thing in text; read both once, slowly — every number in the rest of this lesson is this grid.',
  },
  {
    kind: 'figure',
    caption: 'The access-matrix roster. Rows are the four domains — D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer; columns are the five objects — ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream. Fourteen cells are filled (the six dashed cells are the deny); D4’s tape cell is highlighted — read + append, strictly wider than D1’s append. The lower bands give the census (20 cells, 14 non-empty, 6 empty) and the two column questions: rates.txt writers D1 and D4; log-stream appenders D3 and D4.',
    svg: os91AccessMatrixSvg(),
  },
  {
    kind: 'para',
    text: 'The census first, then the two questions it is famous for. Of the 20 cells (4 domains × 5 objects), 14 are non-empty and 6 sit empty — and the empties are as deliberate as the fills: the build service never touches invoices; the billing service never touches the tape or the log; the auditor never drives the tape; the on-call engineer never touches invoices. Note the one engineered overlap: D4 shares D1’s rights on ledger.txt and rates.txt exactly, and is STRICTLY wider on the tape — D1 holds append only, D4 holds read + append. Hence the two questions. Who can WRITE rates.txt? Scan the column: D1 and D4 — the writers census. Who can APPEND to the log stream? Scan the column: D3 and D4 — the appenders census.',
  },
  {
    kind: 'table',
    caption: 'The roster — 4 domains × 5 objects · 20 cells · 14 non-empty (the six dashes are the deny).',
    head: ['domain', 'ledger.txt', 'rates.txt', 'invoice.txt', 'tape drive', 'log stream'],
    rows: [
      ['D1 · build service', 'read', 'write', '—', 'append', '—'],
      ['D2 · billing service', 'read', 'read', 'write', '—', '—'],
      ['D3 · night auditor', 'read', 'read', 'read', '—', 'append'],
      ['D4 · on-call engineer', 'read', 'write', '—', 'read + append', 'append'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the matrix aloud.',
    steps: [
      'Take the grid’s shape first: four rows — D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer — and five columns — ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream; a cell (i, j) holds the rights domain i may exercise on object j, and an empty cell is the deny, stated as data.',
      'So, read D1’s row aloud: read on ledger.txt, write on rates.txt, append on the tape — three non-empty cells and two empty ones (invoice.txt and the log stream); the build service never touches invoices and never writes the audit stream.',
      'Now, read D2’s row: read on ledger.txt, read on rates.txt, write on invoice.txt — three entries again; the billing service consumes the ledger and the tariff table and produces the invoices.',
      'Check D3’s row: read on all three files — ledger.txt, rates.txt, invoice.txt — plus append on the log stream: four entries, the widest reader in the shop, and exactly the set an auditor should hold.',
      'Check D4’s row against D1’s: identical on ledger.txt (read) and rates.txt (write), strictly wider on the tape (read + append against D1’s append), plus append on the log stream — four entries; the on-call engineer is D1, plus the tape’s read side, plus the log.',
      'Hence the two census questions: scan the rates.txt column — D1 write, D2 read, D3 read, D4 write — so the writers are D1 and D4; scan the log stream column — D3 append, D4 append — so the appenders are D3 and D4; and the whole census is 14 non-empty cells of 20.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The empty cell is the law',
    text: 'Two counting disciplines the examination likes to blur. First: an empty cell is not an oversight waiting to be filled — it is the deny, stored as data; the six dashes of the roster are six deliberate refusals. Second: count CELLS, not rights — D4’s tape cell holds two rights (read + append) but remains ONE cell of the 14. The roster’s pinned census is 14 non-empty cells; rights arithmetic and cell arithmetic are different censuses, and options that quietly swap one for the other are distractors, not answers.',
  },
  {
    kind: 'para',
    text: 'One honest observation closes the section: the grid on this page looks densely inked, but real access matrices are SPARSE — a real system has thousands of objects and hundreds of domains, and the overwhelming majority of its cells are empty. Nobody stores the whole grid. A system stores the matrix one of two ways — by column or by row — and the two storages are not cosmetic alternatives: they answer different questions, revoke differently, and delegate differently. The next section reads the same roster twice.',
  },
]
