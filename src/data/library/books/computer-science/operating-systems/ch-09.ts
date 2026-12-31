import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 9 "Protection, Security and Virtual
 * Machines" (whole-chapter 4-of-4: CS RUN 41, 2026-12-09 — the last
 * content chapter before ch.10's synthesis closes the book; opened and
 * closed in one run by the swarm: twelve part files; the pins engine
 * ALL GREEN 51/51 before any prose — OUR OWN 4x5 access-matrix roster
 * (14 non-empty cells, the ACL [4,4,2,2,2] and capability [3,3,4,4]
 * totals reading the same 14 two ways, the copy/switch portals, the
 * 5-gate arithmetic), the smash geometry (64-byte buffer, return
 * address at offset 72, the 80-byte span, the 2^64 canary), the salt
 * arithmetic (16-bit salt = 65,536 variants, the 196,608x dictionary
 * multiplier), the /etc/passwd 7-field and /etc/shadow 9-field
 * censuses, the PAM four-module stack with the requisite verdict, the
 * hypervisor type census (type 0 firmware partitions / type 1
 * bare-metal / type 2 hosted), the overcommit ledger (24 GB configured
 * on a 16-GB host, ratio 1.5, the 4-GB KSM dedup saving, the
 * 4-crossing type-2 round trip) and the 5-layer container image walk
 * (the 3-layer lookup, the 6th copy-on-write layer).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch16-17 (Silberschatz, Galvin,
 * Gagne, Operating System Concepts 10e ch.16 Security + ch.17
 * Protection, banked extracts) + cs-os-osc10e-ch18 (ch.18 Virtual
 * Machines, banked) + cs-os-hlw3e-ch7 (Brian Ward, How Linux Works 3e
 * ch.7 users/authentication — the passwd/shadow/PAM craft, banked) +
 * cs-os-hlw3e-ch17 (ch.17 Virtualization — VirtualBox/Docker/Kubernetes,
 * banked).
 * STUDY-NEVER-REPRODUCE absolute: every roster, stack frame, ledger,
 * layer walk, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os9.py and closed per-lesson by the Z
 * census (verify-cs-os-ch09.ts).
 */
// ---------------------------------------------------------------------------
// 91 part part-os91-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.1, part a — the guard, the ladder, the domain, the roster ====================
// Figure builders: THE RING LADDER (the 4-defined / 2-used census, the gates, the 5-crossing arithmetic)
// and THE ACCESS MATRIX (the seat’s own 4 × 5 roster, 14 non-empty cells) — both used in this part.

function os91RingLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const bandLabel = (x: number, y: number, t: string, fill: string, w: string) =>
    `<text x="${x}" y="${y}" font-size="10.5" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  return `<svg viewBox="0 0 760 600" role="img" aria-label="The ring ladder: four concentric rings — ring 0 the kernel at the center, filled green, holding the full privilege set; rings 1 and 2 dashed, defined but unused by mainstream systems; ring 3 the outer boundary, where user code runs. Two gate arrows cross from user code into ring 0 — the syscall gate and the trap or interrupt gate. Three side cards state the ring law (ring i is a subset of ring j for any j less than i, after Bell–LaPadula), the census (four rings defined, two used — kernel in ring 0, user code in ring 3), and the gates (the syscall instruction, traps and interrupts, each crossing landing on a predefined guarded path). The bottom band prices the gate arithmetic: a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE RING LADDER — FOUR RINGS DEFINED, TWO USED</text>

  <!-- the ladder: ring 0 the filled kernel disk; rings 1-2 dashed (defined, unused); ring 3 the user boundary -->
  <circle cx="250" cy="290" r="200" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="250" cy="290" r="148" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <circle cx="250" cy="290" r="96" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <circle cx="250" cy="290" r="44" fill="#2563eb"/>
  <text x="250" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${F}>ring 0</text>
  <text x="250" y="301" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>the kernel</text>

  <!-- band labels on the up-right diagonal -->
  ${bandLabel(302, 244, '1 · defined — unused', '#334155', '400')}
  ${bandLabel(339, 207, '2 · defined — unused', '#334155', '400')}
  ${bandLabel(376, 171, '3 · user code', '#7c3aed', '700')}

  <!-- gate 1: the syscall instruction, from user code (ring 3) down into ring 0 -->
  <line x1="250" y1="130" x2="250" y2="238" stroke="#7c3aed" stroke-width="2"/>
  <path d="M 250 247 L 244 235 L 256 235 Z" fill="#7c3aed"/>
  ${bandLabel(262, 140, 'the syscall gate', '#7c3aed', '700')}
  ${bandLabel(262, 158, 'from user code into the kernel', '#1e293b', '400')}

  <!-- gate 2: the trap / interrupt gate, entering from the top-left of user code -->
  <line x1="120" y1="168" x2="209" y2="250" stroke="#7c3aed" stroke-width="2"/>
  <path d="M 219 259 L 205 254 L 213 246 Z" fill="#7c3aed"/>
  ${bandLabel(30, 150, 'the trap / interrupt gate', '#7c3aed', '700')}

  <!-- side cards: the law, the census, the gates -->
  <rect x="486" y="64" width="250" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="498" y="88" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>THE RING LAW</text>
  <text x="498" y="110" font-size="10" fill="#1e293b" ${F}>ring i provides a SUBSET of ring</text>
  <text x="498" y="126" font-size="10" fill="#1e293b" ${F}>j’s functionality, for any j &lt; i —</text>
  <text x="498" y="142" font-size="10" fill="#1e293b" ${F}>ring 0, the innermost, holds the</text>
  <text x="498" y="158" font-size="10" fill="#1e293b" ${F}>full set (after Bell–LaPadula)</text>

  <rect x="486" y="192" width="250" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="498" y="216" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>THE CENSUS</text>
  <text x="498" y="238" font-size="10" fill="#1e293b" ${F}>x86 defines FOUR rings, 0–3;</text>
  <text x="498" y="254" font-size="10" fill="#1e293b" ${F}>mainstream systems use TWO —</text>
  <text x="498" y="270" font-size="10" fill="#1e293b" ${F}>kernel in ring 0 · user in ring 3;</text>
  <text x="498" y="286" font-size="10" fill="#1e293b" ${F}>rings 1 and 2: defined, unpopulated</text>

  <rect x="486" y="320" width="250" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="498" y="344" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>THE GATES</text>
  <text x="498" y="366" font-size="10" fill="#1e293b" ${F}>the syscall instruction, traps and</text>
  <text x="498" y="382" font-size="10" fill="#1e293b" ${F}>interrupts — each crossing shifts</text>
  <text x="498" y="398" font-size="10" fill="#1e293b" ${F}>execution into a PREDEFINED guarded</text>
  <text x="498" y="414" font-size="10" fill="#1e293b" ${F}>path: arguments only, not addresses</text>

  <!-- the gate arithmetic -->
  <rect x="24" y="506" width="712" height="78" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="534" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>OUR OWN GATE ARITHMETIC — a ring-3 process issues 4 syscalls and takes 1 timer interrupt</text>
  <text x="380" y="558" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>4 syscall gates + 1 trap gate = 5 crossings — chapter 1’s mode-bit census, priced again</text>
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
      return `<rect x="${x}" y="44" width="100" height="28" fill="#2563eb"/>
  <text x="${x + 50}" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${name}</text>${mark ? `<line x1="${x + 35}" y1="72" x2="${x + 65}" y2="72" stroke="#7c3aed" stroke-width="2"/>` : ''}`
    })
    .join('\n  ')
  const bodyRows = rights
    .map((row, i) => {
      const y = 72 + i * 62
      const cells = row
        .map((r, j) => {
          const x = 196 + j * 100
          if (r === null) {
            return `<rect x="${x}" y="${y}" width="100" height="62" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="${x + 50}" y="${y + 37}" text-anchor="middle" font-size="10.5" fill="#94a3b8" ${F}>—</text>`
          }
          const hot = i === 3 && j === 3
          return `<rect x="${x}" y="${y}" width="100" height="62" rx="4" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/>
  <text x="${x + 50}" y="${y + 37}" text-anchor="middle" font-size="10.5" font-weight="${hot ? '700' : '400'}" fill="${hot ? '#7c3aed' : '#1e293b'}" ${F}>${r}</text>`
        })
        .join('\n  ')
      return `<rect x="56" y="${y}" width="140" height="62" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="68" y="${y + 37}" font-size="10.5" font-weight="600" fill="#1e293b" ${F}>${domainNames[i]}</text>
  ${cells}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 480" role="img" aria-label="The access-matrix roster: a 4 by 5 grid — rows the domains D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer; columns the objects ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream. Filled cells: D1 read ledger, write rates, append tape; D2 read ledger, read rates, write invoice; D3 read ledger, read rates, read invoice, append log; D4 read ledger, write rates, read plus append tape, append log. Fourteen cells are filled, six are dashed empty. The lower bands give the census — 20 cells, 14 non-empty, 6 empty, with D4 equal to D1 on ledger and rates and strictly wider on tape — and the two census questions: the rates.txt writers D1 and D4, the log-stream appenders D3 and D4." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE ACCESS-MATRIX ROSTER — 4 DOMAINS × 5 OBJECTS, 14 NON-EMPTY</text>

  <rect x="56" y="44" width="140" height="28" fill="#2563eb"/>
  <text x="126" y="62" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffffff" ${F}>domain ↓ · object →</text>
  ${headerCells}
  ${bodyRows}

  <rect x="24" y="336" width="712" height="48" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="356" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>THE CENSUS — 20 cells · 14 non-empty · 6 empty</text>
  <text x="380" y="373" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>D4 = D1 on ledger.txt and rates.txt, and STRICTLY wider on the tape: D1 append only · D4 read + append</text>

  <rect x="24" y="392" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="414" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>THE TWO CENSUS QUESTIONS</text>
  <text x="380" y="434" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>who can WRITE rates.txt? — D1 and D4 (the writers census) · who can APPEND to the log stream? — D3 and D4 (the appenders census)</text>
</svg>`
}

export const blocks91a: Block[] = [
  { kind: 'heading', text: 'The Guard Comes Out to Meet You' },
  {
    kind: 'para',
    text: 'A school has a guard at the gate. The guard has rules. The rules say who may go where. Eight chapters ago the manager of this book was a stranger to you; chapter 8 left it a colleague. You walked the shell, the single tree, the permissions arithmetic. But the guard itself stayed politely out of frame: permissions were a fact you used, not a machine you had opened. This chapter opens it. The subject is **protection** — the operating system’s internal law, the body of rules that says which running process may touch which resource, and how. Protection is the law’s text and its enforcement. The threats the law guards against belong to a different, louder subject — **security**, the external war — and that war is lesson 9.2’s to fight. First the law, then the war. The order is not a courtesy: it is the mechanism-versus-policy split wearing its chapter-sized coat.',
  },
  {
    kind: 'para',
    text: 'Now pin the two words precisely, because the examination uses both. **Protection** is the set of mechanisms that control the access of processes and users to the resources a computer system defines — the internal rules of the house. **Security** is the measure of confidence that the integrity of the system and its data will hold — the house’s standing against the world outside. Here is a small puzzle. A system can be perfectly protected and still be insecure. A guard with impeccable rules can still be fooled at the door. And a system can sit behind a strong wall with no rules inside at all. So the two words are not twins. This lesson builds the guard: the domains that hold rights, the ring ladder the hardware gives them, and the access matrix that bookkeeps the whole arrangement.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Protection versus security',
    text: 'Protection is the INTERNAL law — the mechanisms that control what the running system may do to its own objects. Security is the EXTERNAL war — guarding the system’s resources against unauthorized access, malicious alteration and accidental damage; that war is 9.2’s subject. In five-year-old words: protection is the playroom’s rule list, the one that says which toys you may touch; security is the fence and the watchdog that keep strangers out of the yard. The examination ledger names the pair together: “Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication” — this lesson serves the first two items of that line, and serves them as mechanism.',
  },
  {
    kind: 'para',
    text: 'One split makes both subjects thinkable: **mechanism** versus **policy**. A mechanism determines how something will be done. A policy decides what will be done. Why does the split carry so much weight? Because policies change — installation to installation, year to year, shop to shop — while a well-built mechanism does not. Imagine rebuilding the whole kitchen every time the cook changes the menu. Too silly for words. A good kitchen stays; the recipe changes. If every policy change forced a mechanism change, the system would be rebuilt every time the shop changed its mind. A general mechanism, enforced once and verified once, lets the policy be poured in afterwards like water into a fixed glass. The access matrix at this lesson’s center is exactly such a mechanism. It will enforce any policy that fits its cells. That is why we build it before we argue about what the cells should hold.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the split holds everything up',
    text: 'A mechanism answers HOW; a policy answers WHAT. Build the mechanism general — the ring ladder, the matrix — and argue the policy separately: who gets which cell. The examination’s version of the point: the access matrix is a mechanism for implementing policy decisions, and the two must never be conflated, because policies vary from site to site while the enforcement path must stay fixed, small, and verified. A policy baked into a mechanism is a mechanism you cannot argue with and cannot audit. In five-year-old words: the kitchen is built once and used every day; the menu is the part you rewrite.',
  },
  {
    kind: 'para',
    text: 'The organizing policy is the **principle of least privilege**: programs, users, and even whole systems should hold just enough privilege to perform the task in front of them — and no more. In five-year-old words: take the toys you need for this game, and put them back when the game ends. Its policy-side twin is **need-to-know**: a process should reach only the objects its current task requires, so that a faulty process, or an attacker riding one, has the smallest possible field to damage. The two make a matched pair — need-to-know names the policy, least privilege names the mechanism that delivers it. UNIX’s oldest tenet is the pair compressed into a line: a user should not run as **root**. Root is virtually omnipotent, so an accidental delete under root has no undo and no appeal. The least-privilege answer is to spend privilege like money — the minimum at a time, and the change revoked when the task is done.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'protection', def: 'the set of internal mechanisms that say which processes and users may reach which resources, and how — the law of the house.' },
      { term: 'security', def: 'the measure of confidence that the system’s integrity and its data’s integrity will hold against the outside — the war of lesson 9.2.' },
      { term: 'mechanism', def: 'the HOW of protection — the enforcement machinery, built once and trusted: the ring ladder, the access matrix, the gates.' },
      { term: 'policy', def: 'the WHAT of protection — the decisions about which rights go in which cells; policies change from site to site, and a general mechanism should not have to.' },
      { term: 'principle of least privilege', def: 'grant just enough privilege for the task at hand — no more — and give back what the task no longer needs when it ends.' },
      { term: 'need-to-know', def: 'the policy half of least privilege: a process should touch only the objects its current task actually requires.' },
    ],
  },
  { kind: 'heading', text: 'The Ring Ladder' },
  {
    kind: 'para',
    text: 'Start where the hardware starts. Picture a castle with round walls inside round walls: the innermost room is the safest room. The kernel is, by definition, a trusted and privileged component; user processes are neither. And the separation cannot be a gentleman’s agreement — it needs hardware support. All modern processors provide separate execution levels, and the popular model of that separation is the **ring**: execution is defined as a set of concentric rings, a picture fashioned after Bell–LaPadula’s concentric levels, with ring i providing a subset of the functionality of ring j for any $j < i$. Read that law slowly, because its direction is the whole design. The innermost ring, ring 0, holds the full set of privileges. Every ring outward is a strict subset of the ones inside it. Privilege concentrates at the center the way authority concentrates in a keep.',
  },
  {
    kind: 'equation',
    latex: '\\text{ring } i \\subseteq \\text{ring } j \\quad \\text{for any } j < i',
    note: 'The ring law: ring i provides a subset of the functionality of ring j whenever j sits below i. Ring 0, the innermost, holds the full set of privileges. Each outer ring is strictly weaker than every ring inside it.',
  },
  {
    kind: 'para',
    text: 'The census, now — and it is smaller than the picture suggests. x86 defines FOUR rings, numbered 0 through 3. Mainstream systems use exactly TWO of them: the kernel in ring 0, user code in ring 3. Rings 1 and 2 exist in the architecture and stay empty in practice; they are defined but unpopulated. Which ring is running is held in a small two-bit privilege field in the processor’s flags. Ring-3 code cannot write that field. That is the entire point: no process can promote itself by forgetting which ring it is in. The boot sequence respects the same order from the other end. The machine comes up at the highest privilege. The early code initializes what it must. Then it voluntarily drops down the ladder — and the door it drops through does not open back up from below.',
  },
  {
    kind: 'figure',
    caption: 'The ring ladder. Four concentric rings, numbered 0 through 3: ring 0 at the center is the kernel’s, filled green, holding the full set of privileges; rings 1 and 2 are dashed — defined but unused by mainstream systems; ring 3, the outer boundary, is where user code runs. Two gate arrows cross from user code into ring 0: the syscall gate and the trap/interrupt gate. The side cards state the ring law (ring i is a subset of ring j whenever j is below i), the census (four defined, two used — kernel in ring 0, user code in ring 3), and the gates. The bottom band prices a ring-3 process at 4 syscall gates plus 1 trap gate = 5 crossings.',
    svg: os91RingLadderSvg(),
  },
  {
    kind: 'para',
    text: 'But user processes legitimately need the kernel — to read a file, to send a packet, to sleep until a packet arrives. How do you ask for help without handing over the keys? The ladder’s answer is the **gate**: a portal between rings that shifts execution into the more privileged ring along a path the caller does not choose. Think of a door with a little speaking slot. Your request slides through. You never walk in yourself. The syscall instruction is the everyday gate on Intel hardware. A trap or an interrupt is the other kind — the timer’s tick, a page fault, a device demanding attention. In every case the crossing lands on a PREDEFINED, guarded path. The caller may specify arguments — a system call number, a buffer, a length — but never a destination address. That single restriction is what makes the inner ring’s integrity assurable. Ring 3 can summon the kernel. It cannot aim it.',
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
    note: 'Count the doors for our pinned process: 4 syscalls + 1 timer interrupt = 5 crossings. Chapter 1’s mode bit was the census taker. The ring ladder is that census taken again with the hardware’s real names.',
  },
  {
    kind: 'para',
    text: 'Now price a process, because the census is the examination’s favorite coin. Here is our own gate arithmetic. A ring-3 process issues 4 system calls. It takes 1 timer interrupt. It crosses 5 gates — 4 syscall gates plus 1 trap gate. Five crossings, five visits to the predefined path, five argument inspections. Can you count them on your fingers? The count is the mode-bit census of chapter 1 taken again with grown-up names. Dual mode was one bit. The ring ladder is that bit grown into a field. The gates are the trap instruction’s disciplined descendants. Nothing in the arithmetic lets ring-3 code skip a door — the arithmetic of access is, at the same time, the arithmetic of containment.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the ring census',
    text: 'Keep these in your pocket — they come back again and again. The ring law and the ring census are repeat marks: four rings defined and two used (kernel ring 0, user ring 3); ring i a subset of ring j for any $j < i$; the gates — the syscall instruction, traps, interrupts — shift execution into the predefined guarded path of the more privileged ring. Expect the census in costume: “how many privilege levels does x86 define, and how many does a mainstream system use?” is the same question wearing a lab coat. The UGC NET line names “protection, access matrix” outright, and the matrix is two sections away.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes complete the ladder. ARM, the other ruling family, expresses the same idea as exception levels: EL0 for user mode, EL1 for the kernel, EL2 reserved for hypervisors, EL3 for the secure monitor. With TrustZone’s hardware-backed key store living above even the kernel, so that the kernel can request its cryptographic services but cannot read the on-chip key. And when virtualization arrived, Intel defined an additional ring BELOW zero — ring −1 — for hypervisors. Hypervisors hold more capability than the kernels of the guests they host. Hold that thought. Lesson 9.3’s whole subject is the manager managed one level up. The ladder is where its story begins.',
  },
  { kind: 'heading', text: 'The Domain' },
  {
    kind: 'para',
    text: 'Rings order privilege hierarchically — a ladder with a top and a bottom. But much of protection has no natural hierarchy. So we generalize. Treat the computer as a collection of processes and objects. An **object** is anything the machine keeps that has a name and things you can do to it. Objects are both hardware — the CPU, memory segments, disks, tape drives — and software — files, programs, semaphores. Every object has a unique name that distinguishes it from every other object in the system. And every object is reached only through well-defined, meaningful operations. The operations depend on the object. On a CPU you can only execute. Memory words are read and written. A tape drive can be read, written, and rewound. A data file can be created, opened, read, written, closed, and deleted. An object, in short, is an abstract data type with a sheriff.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The domain',
    text: 'A protection domain is a set of (object, rights) pairs. In five-year-old words: a domain is a play mat with pairs laid out on it — each pair says “this toy, these things you may do with it”; sit on that mat, and you may do exactly those things and nothing more. If domain D holds the pair (ledger.txt, {read}), then a process executing in D may read ledger.txt — and may do nothing else to it: no write, no append, no renaming it into mischief. A process runs IN a domain, and its reach is exactly the domain’s reach: not a right more, not a right less.',
  },
  {
    kind: 'para',
    text: 'UNIX realizes the domain in its own dialect, and the realization is worth slowing down for. A process carries an identity — a user id, a group id, a process id. Its domain is the reach that identity buys: the files its uid and gid permit. Plus — and this is the load-bearing half — THE OPEN FILES. A process with the ledger open holds a live reach to it. The same process with the ledger closed does not, even though its uid never changed. The association can be drawn at other scales too. Each USER can be a domain (switching happens at login and logout). Each PROCESS can be a domain (switching happens when messages pass). Each PROCEDURE can be a domain (switching happens at the call, the callee seeing only its own locals and parameters). The scale is a design decision. The mechanism underneath is the same bookkeeping.',
  },
  {
    kind: 'para',
    text: 'Must a process keep one domain for life? If the association is **static**, the process keeps one domain all its life. Then, to respect need-to-know, the domain’s CONTENT must change — consider a process that needs read in one phase and write in another. A static domain must hold both always. That is precisely the overgrant need-to-know forbids. If the association is **dynamic**, the process may SWITCH domains while it runs — but only when the protection policy allows the switch. Either way, something must edit the protection state while the system is live. That raises the real question of this half of the chapter: who may change the rules, and how is the changing itself protected? The answer is the same machine turned on itself — the access matrix, guarding its own cells. Build it now.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'domain', def: 'a set of (object, rights) pairs; a process executing in a domain holds exactly those rights and no others.' },
      { term: 'object', def: 'anything with a unique name and well-defined operations — hardware (a tape drive, memory, the CPU) or software (a file, a program, a semaphore).' },
      { term: 'access right', def: 'the permission to invoke one of an object’s operations — read, write, append, execute, rewind.' },
      { term: 'static association', def: 'a process keeps one domain for its whole life; to honor need-to-know, the contents of that one domain must then change over time.' },
      { term: 'dynamic association', def: 'a process may switch from one domain to another while it runs — when the protection policy allows the switch.' },
      { term: 'domain switch', def: 'the rebinding of a process from one row of the access matrix to another; in UNIX’s dialect, the effective uid changing its mind.' },
    ],
  },
  { kind: 'heading', text: 'The Roster: Our Own Access Matrix' },
  {
    kind: 'para',
    text: 'Here is the seat’s engine, and it is ours — not the standard text’s printer-and-three-files example, but our own shop, chosen so that every census number in the prose is one you can verify on the page. Picture a small transaction shop at night. A pipeline reads the day’s ledger. It recomputes prices. It issues invoices. It streams backups to tape. It leaves an audit trail behind. Four domains run it. D1, the build service, recomputes the tariff table from the ledger and streams the nightly backup. D2, the billing service, consumes the ledger and the tariff table and writes the invoices. D3, the night auditor, reads all three files to verify the books and appends its findings to the audit log. D4, the on-call engineer, is the emergency domain — the one called out of bed when the pipeline breaks at 3 a.m.',
  },
  {
    kind: 'para',
    text: 'Five objects complete the roster: ledger.txt, the day’s transaction ledger; rates.txt, the tariff table; invoice.txt, the generated invoices; the tape drive, the backup streamer; and the log stream, the audit log. Now draw the matrix. Rows are domains. Columns are objects. The cell at row i, column j — access(i, j) — holds the set of operations a process executing in domain i may invoke on object j. Because the columns already name the objects, a cell needs to hold only the rights. The figure prints the whole roster. The table beneath it prints the same thing in text. Read both once, slowly — every number in the rest of this lesson is this grid.',
  },
  {
    kind: 'figure',
    caption: 'The access-matrix roster. Rows are the four domains — D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer; columns are the five objects — ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream. Fourteen cells are filled (the six dashed cells are the deny). D4’s tape cell is highlighted — read + append, strictly wider than D1’s append. The lower bands give the census (20 cells, 14 non-empty, 6 empty) and the two column questions: rates.txt writers D1 and D4; log-stream appenders D3 and D4.',
    svg: os91AccessMatrixSvg(),
  },
  {
    kind: 'para',
    text: 'The census first, then the two questions it is famous for. Of the 20 cells (4 domains × 5 objects), 14 are non-empty and 6 sit empty. The empties are as deliberate as the fills. The build service never touches invoices. The billing service never touches the tape or the log. The auditor never drives the tape. The on-call engineer never touches invoices. Note the one engineered overlap: D4 shares D1’s rights on ledger.txt and rates.txt exactly, and is STRICTLY wider on the tape — D1 holds append only, D4 holds read + append. Hence the two questions. Who can WRITE rates.txt? Scan the column: D1 and D4 — the writers census. Who can APPEND to the log stream? Scan the column: D3 and D4 — the appenders census.',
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
      'Take the grid’s shape first: four rows — D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer — and five columns — ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream. A cell (i, j) holds the rights domain i may exercise on object j. An empty cell is the deny, stated as data.',
      'So, read D1’s row aloud: read on ledger.txt, write on rates.txt, append on the tape — three non-empty cells and two empty ones (invoice.txt and the log stream). The build service never touches invoices and never writes the audit stream.',
      'Now, read D2’s row: read on ledger.txt, read on rates.txt, write on invoice.txt — three entries again. The billing service consumes the ledger and the tariff table and produces the invoices.',
      'Check D3’s row: read on all three files — ledger.txt, rates.txt, invoice.txt — plus append on the log stream. Four entries: the widest reader in the shop, and exactly the set an auditor should hold.',
      'Check D4’s row against D1’s: identical on ledger.txt (read) and rates.txt (write), strictly wider on the tape (read + append against D1’s append), plus append on the log stream — four entries. The on-call engineer is D1, plus the tape’s read side, plus the log.',
      'Hence the two census questions: scan the rates.txt column — D1 write, D2 read, D3 read, D4 write — so the writers are D1 and D4. Scan the log stream column — D3 append, D4 append — so the appenders are D3 and D4. The whole census is 14 non-empty cells of 20.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The empty cell is the law',
    text: 'Two counting disciplines the examination likes to blur. First: an empty cell is not an oversight waiting to be filled — it is the deny, stored as data. The six dashes of the roster are six deliberate refusals. Second: count CELLS, not rights — D4’s tape cell holds two rights (read + append) but remains ONE cell of the 14. The roster’s pinned census is 14 non-empty cells. Rights arithmetic and cell arithmetic are different censuses. Options that quietly swap one for the other are distractors, not answers. In five-year-old words: an empty box is a “no” written down on purpose, and one box stays one box no matter how many treats are inside it.',
  },
  {
    kind: 'para',
    text: 'One honest observation closes the section. The grid on this page looks densely inked. Real access matrices are SPARSE. A real system has thousands of objects and hundreds of domains, and the overwhelming majority of its cells are empty. Nobody stores the whole grid. A system stores the matrix one of two ways — by column or by row. The two storages are not cosmetic alternatives. They answer different questions. They revoke differently. They delegate differently. The next section reads the same roster twice.',
  },
]

// ---------------------------------------------------------------------------
// 91 part part-os91-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.1, part b — the two readings, the portals ====================
// Figure builders: THE TWO READINGS (the same 14 cells split into the ACL column view and the
// capability row view) and THE PORTALS (the extended matrix + the transfer walk) — both used in this part.

function os91TwoReadingsSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const aclCards: [string, string][] = [
    ['ledger.txt — 4 entries', 'D1 read · D2 read · D3 read · D4 read'],
    ['rates.txt — 4 entries', 'D1 write · D2 read · D3 read · D4 write'],
    ['invoice.txt — 2 entries', 'D2 write · D3 read'],
    ['tape drive — 2 entries', 'D1 append · D4 read + append'],
    ['log stream — 2 entries', 'D3 append · D4 append'],
  ]
  const capCards: [string, string, string][] = [
    ['D1 · build service — 3 entries', 'ledger read · rates write', 'tape append'],
    ['D2 · billing service — 3 entries', 'ledger read · rates read', 'invoice write'],
    ['D3 · night auditor — 4 entries', 'ledger read · rates read', 'invoice read · log append'],
    ['D4 · on-call engineer — 4 entries', 'ledger read · rates write', 'tape read + append · log append'],
  ]
  const acl = aclCards
    .map(([title, entries], i) => {
      const y = 76 + i * 66
      return `<rect x="24" y="${y}" width="346" height="60" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="36" y="${y + 22}" font-size="10.5" font-weight="700" fill="#1e293b" font-family="ui-sans-serif, system-ui, sans-serif">${title}</text>
  <text x="36" y="${y + 42}" font-size="10" fill="#1e293b" font-family="ui-sans-serif, system-ui, sans-serif">${entries}</text>`
    })
    .join('\n  ')
  const cap = capCards
    .map(([title, line1, line2], i) => {
      const y = 76 + i * 90
      return `<rect x="390" y="${y}" width="346" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="402" y="${y + 22}" font-size="10.5" font-weight="700" fill="#1e293b" font-family="ui-sans-serif, system-ui, sans-serif">${title}</text>
  <text x="402" y="${y + 44}" font-size="10" fill="#1e293b" font-family="ui-sans-serif, system-ui, sans-serif">${line1}</text>
  <text x="402" y="${y + 62}" font-size="10" fill="#1e293b" font-family="ui-sans-serif, system-ui, sans-serif">${line2}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 530" role="img" aria-label="The two readings of the access matrix. Left, the column view — one access list per object: ledger.txt with 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2, the log stream 2. Right, the row view — one capability list per domain: D1 3 entries, D2 3, D3 4, D4 4. The bottom band: both grand totals equal 14 — the same non-empty cells counted two ways; the ACL answers who may touch this object, the capability answers what may this process touch." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SAME MATRIX, TWO READINGS — COLUMN AND ROW</text>

  <text x="197" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>THE COLUMN VIEW — ACCESS LISTS</text>
  <text x="197" y="64" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>one list per object, stored with the object</text>
  <text x="563" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>THE ROW VIEW — CAPABILITY LISTS</text>
  <text x="563" y="64" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>one list per domain, held by the domain</text>

  ${acl}
  ${cap}

  <rect x="24" y="446" width="712" height="68" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="470" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${F}>GRAND TOTAL 14 = GRAND TOTAL 14 — the same non-empty cells, counted two ways</text>
  <text x="380" y="490" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>ACL 4 + 4 + 2 + 2 + 2 · capability 3 + 3 + 4 + 4 — one matrix, two readings</text>
  <text x="380" y="506" text-anchor="middle" font-size="10" fill="#334155" ${F}>the ACL answers WHO MAY TOUCH THIS OBJECT · the capability answers WHAT MAY THIS PROCESS TOUCH</text>
</svg>`
}

function os91PortalsSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const names = ['D1', 'D2', 'D3', 'D4']
  const headerCells = names
    .map((n, j) => {
      const x = 106 + j * 50
      return `<rect x="${x}" y="76" width="50" height="24" fill="#2563eb"/>
  <text x="${x + 25}" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff" ${F}>to ${n}</text>`
    })
    .join('\n  ')
  const gridCells = names
    .map((_, i) =>
      names
        .map((__, j) => {
          const x = 106 + j * 50
          const y = 100 + i * 50
          if (i === 3 && j === 1) {
            return `<rect x="${x}" y="${y}" width="50" height="50" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="${x + 25}" y="${y + 30}" text-anchor="middle" font-size="9" font-weight="700" fill="#7c3aed" ${F}>transfer</text>`
          }
          if (i === 0 && j === 2) {
            return `<rect x="${x}" y="${y}" width="50" height="50" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <text x="${x + 25}" y="${y + 30}" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b" ${F}>switch</text>`
          }
          return `<rect x="${x}" y="${y}" width="50" height="50" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>`
        })
        .join('\n  '),
    )
    .join('\n  ')
  const rowLabels = names
    .map((n, i) => {
      const y = 100 + i * 50
      return `<text x="102" y="${y + 30}" text-anchor="end" font-size="9.5" font-weight="600" fill="#1e293b" ${F}>${n} →</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 432" role="img" aria-label="The copy-and-switch portals. Left: the extended access matrix with domains as objects — a 4 by 4 grid whose only populated cells are (D4, D2) holding transfer and (D1, D3) holding switch. Right: the walk — D4’s tape cell holds read plus append; the copy through the transfer portal fills D2’s empty tape cell with read plus append, growing the census from 14 to 15 filled cells while D4 keeps its own right; the switch portal rebinds a process’s capability list to another row at zero hardware crossings. The bottom band states the two rules." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE COPY-AND-SWITCH PORTALS — DOMAINS AS OBJECTS</text>

  <!-- left: the extended matrix, domains as objects -->
  <text x="183" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${F}>DOMAINS AS OBJECTS</text>
  ${headerCells}
  ${rowLabels}
  ${gridCells}
  <text x="183" y="320" text-anchor="middle" font-size="10" fill="#334155" ${F}>the extended matrix — the domains as</text>
  <text x="183" y="336" text-anchor="middle" font-size="10" fill="#334155" ${F}>objects; only two portal cells populate</text>
  <text x="183" y="354" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>(D4, D2) = transfer · (D1, D3) = switch</text>

  <!-- right: the walk -->
  <rect x="330" y="64" width="406" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="342" y="86" font-size="11" font-weight="700" fill="#1e293b" ${F}>D4’s tape cell — {read, append}</text>
  <text x="342" y="104" font-size="9.5" fill="#64748b" ${F}>the source of the copy — the strictly wider tape right</text>

  <line x1="620" y1="120" x2="620" y2="148" stroke="#7c3aed" stroke-width="2"/>
  <path d="M 620 156 L 614 144 L 626 144 Z" fill="#7c3aed"/>
  <text x="342" y="134" font-size="10" font-weight="700" fill="#7c3aed" ${halo} ${F}>copy via the (D4, D2) transfer portal</text>
  <text x="342" y="150" font-size="10" fill="#1e293b" ${halo} ${F}>same column (the tape) · new row (D2)</text>

  <rect x="330" y="156" width="406" height="58" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="342" y="178" font-size="11" font-weight="700" fill="#7c3aed" ${F}>D2’s tape cell — empty until now — becomes {read, append}</text>
  <text x="342" y="196" font-size="9.5" fill="#1e293b" ${F}>the census of 14 non-empty cells grows to 15</text>
  <text x="342" y="210" font-size="9.5" fill="#334155" ${F}>a COPY: D4 keeps its right — a transfer would remove it</text>

  <rect x="330" y="230" width="406" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="342" y="254" font-size="11" font-weight="700" fill="#1e293b" ${F}>the sibling portal — (D1, D3) says switch</text>
  <text x="342" y="272" font-size="10.5" fill="#1e293b" ${F}>a switch REBINDS the process’s capability list to D3’s row</text>
  <text x="342" y="290" font-size="10.5" font-weight="700" fill="#7c3aed" ${F}>ZERO hardware crossings — no gate, no trap, no ring</text>

  <!-- the rules -->
  <rect x="24" y="368" width="712" height="52" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="390" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE RULES — copy(right, Di → Dj) only when the (Di, Dj) cell says TRANSFER</text>
  <text x="380" y="408" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>switch(Di → Dj) only when the cell says SWITCH — a switch is a rebind: ZERO hardware crossings</text>
</svg>`
}

export const blocks91b: Block[] = [
  { kind: 'heading', text: 'Two Ways to Read It: The Column and the Row' },
  {
    kind: 'para',
    text: 'A full access matrix is almost never stored, and the reason is arithmetic honesty: real matrices are sparse. Our roster fills 14 of 20 cells and looks busy on the page. A real system has thousands of objects and hundreds of domains. The overwhelming majority of its cells are empty — no right, no entry, nothing to keep. So implementations do not keep the grid. They keep its non-empty cells, grouped one of two ways. By COLUMN: that yields an **access-control list (ACL)** for each object — the object’s own list of who may touch it. By ROW: that yields a **capability list** for each domain — the domain’s own list of what it may touch. Same matrix, two storages. And, as this section will price, two very different bills for the questions you may ask and the changes you may make.',
  },
  {
    kind: 'para',
    text: 'Read it by column first. The access-control list for an object is its column with the empties discarded: a list of (domain, rights) pairs naming every domain that holds a non-empty set of rights on that object. In the roster: ledger.txt’s ACL has 4 entries (D1 read, D2 read, D3 read, D4 read). rates.txt’s has 4 (D1 write, D2 read, D3 read, D4 write). invoice.txt’s has 2 (D2 write, D3 read). The tape drive’s has 2 (D1 append, D4 read + append). The log stream’s has 2 (D3 append, D4 append). The grand total is 4 + 4 + 2 + 2 + 2 = 14 — of course it is: the columns ARE the census. Real ACLs extend the idea with a **default entry** — rights granted when the list itself has no word for the asker — so that an unread list is not automatically a refusal.',
  },
  {
    kind: 'para',
    text: 'Now read it by row. The capability list for a domain is its row with the empties discarded. D1 holds 3 entries (ledger read, rates write, tape append). D2 holds 3 (ledger read, rates read, invoice write). D3 holds 4 (ledger read, rates read, invoice read, log append). D4 holds 4 (ledger read, rates write, tape read + append, log append). The grand total is 3 + 3 + 4 + 4 = 14 — and the two totals had better agree, because both count the same non-empty cells of the same matrix. The entries of a capability list are **capabilities**: an object named by a protected handle — often its physical name or address — such that POSSESSION of the handle is the permission. Think of a bus ticket: whoever holds the ticket may ride. A process does not argue its way past a guard. It presents a token, and the token either names the object or it does not. The list itself never sits in the process’s own address space where it could be forged. It is a protected object, kept by the operating system and reached only indirectly.',
  },
  {
    kind: 'figure',
    caption: 'The two readings. Left — the column view: one access list per object, with entry counts ledger 4, rates 4, invoice 2, tape 2, log 2. Right — the row view: one capability list per domain, with entry counts D1 3, D2 3, D3 4, D4 4. The bottom band: both grand totals are 14 — the same non-empty cells counted two ways. The ACL answers who may touch this object; the capability answers what may this process touch.',
    svg: os91TwoReadingsSvg(),
  },
  {
    kind: 'table',
    caption: 'The two grand totals — the same 14 non-empty cells, counted by column and by row.',
    head: ['the reading', 'what is stored', 'the counts', 'grand total'],
    rows: [
      ['the column view — ACL', 'one list per object, stored with the object', 'ledger 4 · rates 4 · invoice 2 · tape 2 · log 2', '14'],
      ['the row view — capability', 'one list per domain, held via protected tokens', 'D1 3 · D2 3 · D3 4 · D4 4', '14'],
    ],
  },
  {
    kind: 'formula',
    name: 'The two grand totals',
    latex: '4 + 4 + 2 + 2 + 2 = 3 + 3 + 4 + 4 = 14',
    note: 'The ACL totals of the five objects and the capability totals of the four domains — the same fourteen non-empty cells, read by column and by row. If a proposed roster’s two totals disagree, the roster itself is wrong.',
  },
  {
    kind: 'derivation',
    title: 'The 14 = 14 consistency check',
    statement: 'The roster’s column totals and row totals are not two facts. They are one fact read twice. Show that the two grand totals must agree, and compute both.',
    steps: [
      { label: 'Sum the columns', formula: '4 + 4 + 2 + 2 + 2', explanation: 'the ACL reading stores one list per object: ledger.txt 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2, the log stream 2. The sum counts the non-empty cells, object by object.' },
      { label: 'Sum the rows', formula: '3 + 3 + 4 + 4', explanation: 'the capability reading stores one list per domain: D1 3 entries, D2 3, D3 4, D4 4. The sum counts the same non-empty cells, domain by domain.' },
      { label: 'Why they must agree', formula: '14 = 14', explanation: 'each reading counts the same set — the non-empty cells of the one matrix — partitioned by column in one sum and by row in the other. A set partitioned two ways keeps its size.' },
    ],
    result: 'ACL grand total 14 = capability grand total 14 — one matrix, two readings, and the census of 14 non-empty cells is the single fact beneath both.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The ACL and capability split.',
    steps: [
      'Take the column reading first: store each object’s non-empty entries with the object itself. ledger.txt keeps 4 entries (D1, D2, D3, D4, all read). rates.txt keeps 4 (D1 write, D2 read, D3 read, D4 write). invoice.txt keeps 2 (D2 write, D3 read). The tape drive keeps 2 (D1 append, D4 read + append). The log stream keeps 2 (D3 append, D4 append).',
      'So, sum the columns: 4 + 4 + 2 + 2 + 2 = 14 — the ACL grand total. And the answer to the object’s question: the tape drive’s ACL names exactly D1 and D4 and nobody else.',
      'Now, take the row reading: store each domain’s non-empty entries with the domain itself. D1 keeps 3 (ledger read, rates write, tape append). D2 keeps 3 (ledger read, rates read, invoice write). D3 keeps 4 (ledger read, rates read, invoice read, log append). D4 keeps 4 (ledger read, rates write, tape read + append, log append).',
      'Check the sum: 3 + 3 + 4 + 4 = 14 — the capability grand total. And the answer to the process’s question: D3’s capability list names four objects and no more. That is exactly the auditor’s need-to-know.',
      'Hence the trade in one breath: the ACL answers WHO MAY TOUCH THIS OBJECT and revokes with one edit in one column. The capability answers WHAT MAY THIS PROCESS TOUCH and delegates with one handoff of one token. And both grand totals are the same 14, because both count the same non-empty cells of one matrix.',
    ],
  },
  {
    kind: 'para',
    text: 'Two more implementations complete the zoo, because the examination names them. The **global table** is the brute-force reading: one flat table of (domain, object, rights) triples, searched on every operation. Simple — and hopeless at scale. The table grows too large for memory and exploits no structure: if every domain may read an object, that is one triple per domain, repeated. The **lock–key mechanism** is the deliberate compromise: unique bit patterns called locks attach to objects, keys live in domains, and access is granted when a key matches one of the object’s locks. Keys may be passed freely from domain to domain. Revocation is as cheap as changing the object’s locks. And most real systems COMBINE the two main readings exactly the way chapter 8’s open() quietly did. Check the ACL when the object is first opened. Then mint a capability and attach it to the process’s file-table entry. Later references are approved by token, and the capability dies at close. One law, two storages, one hybrid — and the hybrid is the UNIX you already own.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'access-control list (ACL)', def: 'a column of the access matrix stored with its object — the list of (domain, rights) pairs naming every domain that holds rights on that object.' },
      { term: 'capability', def: 'a protected token naming an object and the rights on it; possession of the token is the permission to use it.' },
      { term: 'capability list', def: 'a row of the access matrix stored with its domain — the list of objects and operations the domain may touch; itself a protected object, never forgeable from inside the domain.' },
      { term: 'global table', def: 'the brute-force implementation: one flat set of (domain, object, rights) triples searched on every operation — simple, but large and structure-blind.' },
      { term: 'lock–key mechanism', def: 'the compromise: locks on objects, keys in domains, access on a match; keys pass freely between domains, and revocation re-keys the locks.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The trade',
    text: 'The ACL answers the OBJECT’s question — who may touch this object? — and revokes cheaply: one edit in one column. The capability answers the PROCESS’s question — what may this process touch? — and delegates cheaply: hand over the token. Each is bad at the other’s job. To learn a process’s reach from ACLs you must search every list. To revoke an object’s reach from capabilities you must chase every holder. In five-year-old words: the list lives with the toy; the ticket lives with the child. The revocation bill arrives two sections downstream — carry the asymmetry with you.',
  },
  {
    kind: 'para',
    text: 'Think of a photo album versus a home movie. So far the matrix has been a photograph — a still picture of who holds what. Protection is a movie. Processes start. Objects are created. Rights are granted. And the grantor must sometimes take back. The model’s answer is beautifully self-referential: make the DOMAINS objects too. Add the domains to the columns of the matrix. Now a domain switch is an operation on an object (a domain). And editing the matrix is an operation on the matrix itself — each entry a small object the matrix guards exactly as it guards a file. The matrix becomes the referee of its own modification. No change to the protection state happens unless some cell already says it may.',
  },
  { kind: 'heading', text: 'The Copy-and-Switch Portals' },
  {
    kind: 'para',
    text: 'Two portal rights run the show in our roster, and the pin table names both cells. The (D4, D2) cell holds TRANSFER: D4 is authorized to copy one of its rights into D2’s row. The (D1, D3) cell holds SWITCH: a process executing in D1 may rebind itself to D3’s row. The rules read as laws. copy(right, Di → Dj) is allowed only when the (Di, Dj) cell says transfer. switch(Di → Dj) is allowed only when the (Di, Dj) cell says switch. And one geometric restriction keeps copies honest: a copied right stays INSIDE its column. The copy moves a right within one object’s column, from one domain’s row to another’s. Never sideways to a different object. D4 can share its tape reach with D2. It cannot turn a tape right into a ledger right.',
  },
  {
    kind: 'algorithm',
    title: 'The matrix copy and switch rules',
    lines: [
      { code: 'copy(right, Di → Dj): read the (Di, Dj) cell', note: 'the portal is the permission — no transfer right in the cell, no copy' },
      { code: 'write the right into (Dj, object) — same column, new row', note: 'D4’s tape {read, append} lands in D2’s tape cell, which was empty' },
      { code: 'switch(Di → Dj): read the (Di, Dj) cell', note: 'switch is granted per pair, exactly like transfer' },
      { code: 'rebind the process to row Dj', note: 'the capability list changes rows — bookkeeping, not hardware: 0 crossings' },
    ],
    note: 'Three variants exist in the literature. A COPY leaves the source’s right in place. A TRANSFER removes it. A LIMITED COPY carries no right to copy on further. Our walk uses the copy — so D4 keeps its tape reach even as D2 gains one.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The transfer walk.',
    steps: [
      'Take the source cell: D4’s tape entry holds {read, append} — the strictly wider tape right (D1 holds append only).',
      'So, check the portal: the extended matrix’s (D4, D2) cell holds the right transfer — D4 is authorized to copy one of its rights into D2’s row.',
      'Now, perform the copy within the tape column: the right travels from row D4 to row D2, and D2’s tape cell — empty until this moment — becomes {read, append}.',
      'Check the source: a copy leaves it untouched — D4 still holds {read, append} — so the roster’s census of 14 non-empty cells grows to 15. A transfer in the strict sense would instead have emptied D4’s cell.',
      'Hence the sibling portal: the (D1, D3) cell holds switch, and a switch rebinds a process’s capability list from D1’s row to D3’s row — a bookkeeping change priced at ZERO hardware crossings. No gate, no trap, no ring is crossed.',
    ],
    figures: [
      {
        caption: 'The copy-and-switch portals. Left: the extended matrix — the domains as objects, with exactly two populated portal cells: (D4, D2) holds transfer and (D1, D3) holds switch. Right: the walk — D4’s tape cell {read, append} is copied through the transfer portal into D2’s empty tape cell, which becomes {read, append}. The census grows from 14 to 15 filled cells, D4 keeps its own right, and the switch portal rebinds a process’s capability list to a new row at zero hardware crossings.',
        svg: os91PortalsSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two more rights complete the editing kit. The OWNER right, held in a cell, lets its domain add and remove any right in that object’s COLUMN. The owner of the invoice column can grant D4 a write there, or take D2’s away. The CONTROL right applies only to domain objects: it lets one domain remove rights from ANOTHER domain’s row — the auditor’s power to trim the on-call engineer, written as a cell. Copy and owner between them limit how rights propagate. Neither can promise where information, once read, will stop flowing. That promise has a name — the **confinement problem** — and a reputation: it is, in general, unsolvable. A domain that can read the ledger and append to the log can copy facts between them. And no matrix cell can unring that bell.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confinement honesty',
    text: 'The access matrix is a superb mechanism for RIGHTS and a helpless one for INFORMATION. Guaranteeing that data read inside an environment never migrates out of it is the confinement problem. It cannot be solved in general: a process that holds read on one object and any output right on another is a channel. In five-year-old words: you may lock the toys in the box, but you cannot un-see what a visitor has seen. Do not let an examination option talk you into a matrix rule that “prevents leakage” — the honest answer is that rights can be confined and information cannot.',
  },
  {
    kind: 'para',
    text: 'Granting, then, is understood. The ledger’s other half is taking back. When the on-call engineer’s shift ends, the shop must be able to say: the tape is no longer yours. How expensive that sentence is depends entirely on which storage the system chose. The two readings now present their bill.',
  },
]

// ---------------------------------------------------------------------------
// 91 part part-os91-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.1, part c — revocation, the policy families, the close, quiz, exercises ====================
// Figure builders: THE REVOCATION CHASE (the asymmetric bill: 1 edit vs 14 cells vs 1 entry) and
// THE RING-CROSSING WALK (the 5-gate arithmetic) — both used as SOLUTION figures in this part’s exercises.

function os91RevocationSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const tapeCells: [string, boolean][] = [
    ['D1 · append', false],
    ['D2 · —', false],
    ['D3 · —', false],
    ['D4 · read + append', true],
  ]
  const miniColumn = tapeCells
    .map(([label, hot], i) => {
      const y = 132 + i * 24
      return `<rect x="36" y="${y}" width="132" height="24" rx="4" fill="${hot ? '#e2e8f0' : 'none'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.6 : 1}"/>
  <text x="42" y="${y + 16}" font-size="9.5" fill="${hot ? '#7c3aed' : '#1e293b'}" ${F}>${label}</text>`
    })
    .join('\n  ')
  const holders = ['D1 — 3 entries · holds tape', 'D2 — 3 entries · a copy?', 'D3 — 4 entries', 'D4 — 4 entries · holds tape']
  const holderRows = holders
    .map((t, i) => `<text x="280" y="${132 + i * 22}" font-size="10" fill="#1e293b" ${F}>${t}</text>`)
    .join('\n  ')
  return `<svg viewBox="0 0 760 450" role="img" aria-label="Revocation, the asymmetric bill. Card one, the ACL way: the tape column is stored with the object — D1 append, D4 read plus append — so revoking D4 is one edit in one place. Card two, the capability way: the holders are scattered — D1 with 3 entries, D2 with 3, D3 with 4, D4 with 4 — and rights may have been copied on, so the worst case chases through all 14 non-empty cells. Card three, with indirection: a capability points at an entry in a global table, which points at the object; deleting the one entry kills every capability through it. The bottom band: the ACL revokes in one edit; the capability chase falls from 14 cells to 1 entry with indirection." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>REVOCATION — THE ASYMMETRIC BILL OF THE TWO READINGS</text>

  <!-- card 1: the ACL way -->
  <rect x="24" y="64" width="228" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="36" y="88" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE ACL WAY</text>
  <text x="36" y="104" font-size="9.5" fill="#334155" ${F}>edit the column — one place</text>
  <text x="36" y="126" font-size="9.5" font-weight="700" fill="#1e293b" ${F}>tape drive — the stored ACL</text>
  ${miniColumn}
  <line x1="40" y1="222" x2="164" y2="210" stroke="#dc2626" stroke-width="2"/>
  <text x="176" y="222" font-size="10.5" font-weight="700" fill="#7c3aed" ${F}>ONE edit</text>
  <text x="36" y="254" font-size="10" fill="#1e293b" ${F}>the list is stored WITH the</text>
  <text x="36" y="270" font-size="10" fill="#1e293b" ${F}>object — immediate, selective,</text>
  <text x="36" y="286" font-size="10" fill="#1e293b" ${F}>partial or total, permanent</text>
  <text x="36" y="302" font-size="10" fill="#1e293b" ${F}>or temporary: your choice.</text>

  <!-- card 2: the capability way -->
  <rect x="268" y="64" width="228" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="280" y="88" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE CAPABILITY WAY</text>
  <text x="280" y="104" font-size="9.5" fill="#334155" ${F}>chase every holder</text>
  ${holderRows}
  <text x="280" y="226" font-size="9.5" fill="#1e293b" ${F}>the tokens are scattered — a right</text>
  <text x="280" y="242" font-size="9.5" fill="#1e293b" ${F}>may have been copied on, so every</text>
  <text x="280" y="258" font-size="9.5" fill="#1e293b" ${F}>holder must be FOUND first</text>
  <rect x="280" y="272" width="204" height="44" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="382" y="292" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>worst case: ALL 14</text>
  <text x="382" y="308" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>non-empty cells of the roster</text>

  <!-- card 3: with indirection -->
  <rect x="512" y="64" width="224" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="524" y="88" font-size="11" font-weight="700" fill="#1e293b" ${F}>WITH INDIRECTION</text>
  <text x="524" y="104" font-size="9.5" fill="#334155" ${F}>the cost falls to 1</text>
  <rect x="530" y="124" width="116" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="588" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>a capability</text>
  <line x1="588" y1="148" x2="588" y2="172" stroke="#d97706" stroke-width="1.6"/>
  <path d="M 588 176 L 583 166 L 593 166 Z" fill="#d97706"/>
  <text x="656" y="166" font-size="9" fill="#64748b" ${F}>points at</text>
  <rect x="530" y="176" width="116" height="24" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="588" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed" ${F}>a table entry</text>
  <line x1="588" y1="200" x2="588" y2="224" stroke="#d97706" stroke-width="1.6"/>
  <path d="M 588 228 L 583 218 L 593 218 Z" fill="#d97706"/>
  <text x="656" y="218" font-size="9" fill="#64748b" ${F}>names</text>
  <rect x="530" y="228" width="116" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="588" y="244" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>the object</text>
  <line x1="532" y1="198" x2="644" y2="178" stroke="#dc2626" stroke-width="2"/>
  <text x="524" y="276" font-size="9.5" fill="#1e293b" ${F}>delete the ONE entry — every</text>
  <text x="524" y="292" font-size="9.5" fill="#1e293b" ${F}>capability pointing through it</text>
  <text x="524" y="308" font-size="9.5" font-weight="700" fill="#7c3aed" ${F}>dies at its next use</text>
  <text x="524" y="330" font-size="9.5" fill="#334155" ${F}>back-pointers price it the same: 1</text>

  <!-- the asymmetric bill -->
  <rect x="24" y="358" width="712" height="66" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="382" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${F}>THE ASYMMETRIC BILL — the ACL revokes in ONE edit; the capability chase, unaided, touches 14 cells</text>
  <text x="380" y="404" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>with indirection through a capability table, the chase’s cost falls to 1 — the single entry every token points through</text>
</svg>`
}

function os91GateWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const xs = [110, 254, 398, 542, 686]
  const arrows = xs
    .map((x, i) => {
      const tag = i < 4 ? 'syscall' : 'timer trap'
      return `<line x1="${x}" y1="104" x2="${x}" y2="300" stroke="#7c3aed" stroke-width="1.8"/>
  <path d="M ${x} 310 L ${x - 6} 297 L ${x + 6} 297 Z" fill="#7c3aed"/>
  <circle cx="${x}" cy="140" r="11" fill="#7c3aed"/>
  <text x="${x}" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${i + 1}</text>
  <text x="${x}" y="174" text-anchor="middle" font-size="10" font-weight="600" fill="#7c3aed" ${F}>${tag}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The ring-crossing walk for one ring-3 process. Top band: user mode, where the process runs. Bottom band: kernel mode, the predefined guarded path. Five gate arrows between them — gates 1 through 4 are the syscall instruction, gate 5 is the timer’s interrupt, a trap gate. The count: 4 plus 1 equals 5 crossings; every crossing lands on the predefined guarded path, and the caller picks arguments, never the destination." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE RING-CROSSING WALK — ONE RING-3 PROCESS, FIVE GATES</text>

  <rect x="24" y="56" width="712" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>RING 3 — USER MODE · the process runs</text>
  <text x="380" y="91" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>no privileged instruction executes here — the outermost ring’s reach</text>

  ${arrows}

  <text x="380" y="212" text-anchor="middle" font-size="10.5" fill="#334155" ${halo} ${F}>gates 1–4: the syscall instruction · gate 5: the timer’s interrupt — a trap gate</text>
  <text x="380" y="234" text-anchor="middle" font-size="10" fill="#1e293b" ${halo} ${F}>the count the census pins: 4 + 1 = 5 — chapter 1’s mode-bit census, priced again</text>

  <rect x="24" y="312" width="712" height="44" rx="8" fill="#2563eb"/>
  <text x="380" y="330" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>RING 0 — KERNEL MODE · the predefined guarded path</text>
  <text x="380" y="347" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>every crossing lands here — the caller picks arguments, never the destination</text>

  <rect x="24" y="370" width="712" height="48" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="390" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${F}>THE GATE ARITHMETIC — 4 syscall gates + 1 trap gate = 5 crossings</text>
  <text x="380" y="408" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>every crossing lands on the predefined guarded path — arguments in, work done, control returned</text>
</svg>`
}

export const blocks91c: Block[] = [
  { kind: 'heading', text: 'Revocation: The Asymmetric Bill' },
  {
    kind: 'para',
    text: 'Every right granted is a loan, and revocation is the repossession. In a dynamic protection system the shop must be able to take rights back. The contractor’s account closes at midnight. The compromised domain must be shut off now. Before comparing mechanisms, ask four honest questions. Is revocation immediate or delayed — and if delayed, can you learn when? Is it general — every holder — or selective, a chosen subset? Is it partial — one right out of a cell — or total, the whole cell? Is it temporary — grantable again later — or permanent? The answers differ by storage, and the difference is the trade’s second half.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'immediate versus delayed — and if delayed, is the due date knowable?',
      'general versus selective — every holder, or only a chosen subset?',
      'partial versus total — one right from the cell, or the whole cell?',
      'temporary versus permanent — grantable again later, or gone for good?',
    ],
  },
  {
    kind: 'para',
    text: 'The ACL way is the easy case, and the ease is structural: the list is stored WITH the object, so the object’s column is the single place a right lives. To revoke, search the object’s access list, delete the entry, done. ONE edit in ONE place — immediate, general or selective as you please, partial or total, permanent or temporary. The capability way is the hard case, and the hardness is structural too. The tokens are held by DOMAINS, scattered across the system — in our roster, D1’s 3 entries, D2’s 3, D3’s 4, D4’s 4. And a right may have been copied on since it was granted. You cannot edit what you cannot find. Without help, the worst case must chase through ALL 14 non-empty cells of the roster to be sure no holder is missed.',
  },
  {
    kind: 'para',
    text: 'The rescues are classic, and the census prices them. REACQUISITION deletes capabilities periodically and forces processes to ask again — revocation lands when the asker is refused. BACK-POINTERS keep, with each object, a list of every capability pointing at it — chase the pointers, change or kill the tokens. INDIRECTION makes each capability point at an entry in a global table, and the entry point at the object. Delete the entry, and every capability through it points at nothing legal — its next use fails. KEYS attach an unmodifiable bit pattern to each capability, checked against the object’s master key at use. Replace the master key, and every old capability dies. All four turn the hunt into arithmetic. Our pinned census prices the fall from the unaided worst case of 14 cells to the single entry: the cost falls to 1.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'revocation', def: 'taking a granted right back — the repossession half of dynamic protection; its cost depends on which reading of the matrix the system stores.' },
      { term: 'back-pointers', def: 'the rescue that keeps, with each object, a list of every capability pointing at it — revocation chases the pointers instead of scanning the system.' },
      { term: 'indirection', def: 'the rescue that inserts a global table between capabilities and objects; deleting the one entry kills every capability that points through it.' },
      { term: 'reacquisition', def: 'the rescue that deletes capabilities periodically and makes processes ask again — a refused ask is a revocation landed.' },
    ],
  },
  {
    kind: 'para',
    text: 'Linux prices the whole machinery in one command. A user wants to change a password. The password database is root’s. So the changing program must run, briefly, with root’s reach. The **setuid bit** is the portal: when a setuid executable runs, the kernel rebinds the process’s EFFECTIVE uid to the file’s owner for the duration — while the real uid, which says who started the process, stays the user’s own. Read that in this lesson’s vocabulary and nothing is new. The euid names the ROW — root’s row of the matrix, root’s capability list. The ruid names the OWNER — the user who can still signal and kill the process. And the setuid bit is a switch cell written into the file’s mode bits, exercised at exec. The sudo program is the composition the ground describes: setuid root to get in, then the setuid family of system calls to become whoever the task actually needs — the general gate, used sparingly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'setuid, priced',
    text: 'Think of the effective uid as the ACTOR — which row of the matrix the process runs in, whose files it may touch — and the real uid as the OWNER — who may signal and kill it. A setuid-root password changer rebinds the actor to root’s row but keeps the owner honest. The program itself is the policy: it demands the old password and edits only the caller’s entry. The danger is the degenerate portal. A setuid-root SHELL rebinds the row with no policy at all — instant omnipotence for anyone who can execute it. That is why setuid binaries are expected to be sterile and hermetic, and why their count on a system is a security metric worth watching.',
  },
  { kind: 'heading', text: 'The Policy Families' },
  {
    kind: 'para',
    text: 'The matrix is deliberately empty of opinion: it ENFORCES whatever a policy pours into it. The policy families are the standard pouring disciplines — four of them by this lesson’s census. Each answers the same question differently: who fills the cells, and by what rule?',
  },
  {
    kind: 'para',
    text: '**Role-based access control** attaches privileges to ROLES, not users. A user takes a role for the duration of a task and drops it when done. Think of a baker’s apron: you wear it while the baking lasts, then hang it up. The named home is Solaris’s least-privilege facility, where a privilege is the right to execute a system call — or to use an option within one, such as opening a file for writing — and privileges attach to roles that users take on as needed. The design cuts two classic dangers at once: the superuser, whose omnipotence is a single point of failure, and the setuid program, whose little elevations are a thousand small ones. Our roster was RBAC in miniature all along: build service, billing service, night auditor, on-call engineer — four roles, four rows.',
  },
  {
    kind: 'para',
    text: '**Mandatory access control** moves the decision upstream of ownership. In the discretionary world — classic UNIX permissions, settable by chmod — the OWNER of a resource decides who may touch it, and root can touch everything. Both grants are too generous for the serious cases. MAC replaces the owner’s discretion with LABELS: identifiers attached to subjects (processes) and objects (files, devices), ruled by a system policy that even root cannot bend unless the policy allows it. The classic ladder is unclassified, secret, top secret. A process running at secret may read unclassified and secret. A top-secret file does not merely refuse it — the system filters the file out entirely, so the process is not even aware the file exists. The pin is the sharp edge: owners cannot declassify; the label rules. SELinux in Linux, the macOS enforcement line, and Windows’s integrity controls are the named modern homes.',
  },
  {
    kind: 'para',
    text: '**Capability systems** make the ROW the whole truth: the right IS the token — unforgeable, delegable, and sufficient. Possession is permission. There is no second lookup. The named modern echo is Linux’s capability facility, which slices root’s powers into distinct areas, each a bit in a bitmask — three bitmasks actually: permitted, effective, and inheritable. So a process can open its network port and then DROP the port-opening capability, after which it cannot be reacquired: least privilege enacted as arithmetic. Android leans on the same facility so its system server can run without owning root. The strength and the weakness are the same coin. Delegation is a handoff — cheap, natural, the capability list’s native move. Revocation is a chase, which is the census of the previous section.',
  },
  {
    kind: 'para',
    text: '**Language-based protection** moves the guard into the compiler and the runtime. Java is the named exhibit. The JVM loads classes from anywhere. So it assigns each class to a protection DOMAIN based on where it was loaded from and what signatures it carries, and a policy file grants each domain its permissions — classes from a trusted server may touch the user’s home directory; classes from an untrusted one get no file access at all. When a request arrives deep inside a call stack, the JVM runs a STACK INSPECTION: it walks the stack looking for a frame that has asserted the privilege — the doPrivileged annotation — or for a frame whose domain lacks the right. Whichever it meets first decides. The foundation underneath is TYPE SAFETY, enforced by load-time and run-time checks. A Java program cannot treat an integer as a pointer, write past the end of an array, or forge a reference. So it cannot reach the machinery it would need to lie about its rights. Protection moved into the compiler: the cells are declared, not negotiated.',
  },
  {
    kind: 'table',
    caption: 'The four policy families — four ways of filling the one mechanism.',
    head: ['the family', 'the rule', 'the named home'],
    rows: [
      ['role-based (RBAC)', 'privileges attach to ROLES, not users — a user takes a role for a task and drops it after', 'Solaris’s least-privilege facility'],
      ['mandatory (MAC)', 'labels rule — owners cannot declassify, and the policy binds even root', 'SELinux in Linux · the macOS and Windows lines'],
      ['capability systems', 'the right IS the unforgeable token — possession is permission, and tokens delegate', 'Linux capabilities — root’s powers sliced into bitmasks'],
      ['language-based', 'the compiler and runtime enforce — type safety and stack inspection check each request', 'Java’s JVM — classes assigned domains by origin'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the named line',
    text: 'Here is the named line, worth memorizing. The ledger’s line — “Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication” — names this lesson’s ground outright, and the ring law and the ACL-versus-capability trade are the repeat marks: four rings defined with two used; ring i a subset of ring j; the ACL totals against the capability totals, both 14; the copy and switch rules; the revocation asymmetry (one edit against fourteen cells against one entry). Virtualization’s line — types and implementations — is 9.3’s, and this lesson’s ring below zero is its doorstep.',
  },
  { kind: 'heading', text: 'The Matrix Is the Mechanism' },
  {
    kind: 'para',
    text: 'Collect the lesson’s one idea. The matrix is the MECHANISM: rows of domains, columns of objects, cells of rights, portals for the changes, and two storages that price its questions differently. WHO fills it is a policy question — and the war over the filling is 9.2’s subject. The threats come from outside the matrix: the trojan horse that runs in your own rights, the overflow that overwrites the rules. The defenses there — the canary, the salt, the PAM stack — are mechanism’s answer to an enemy who no longer bothers to ask the matrix at all. The cryptography that underwrites serious authentication belongs to the Cybersecurity book, by the shelf’s own division of labor: declared here, not duplicated. And the deployment echo — the hypervisor hosting operating systems the way this system hosts processes — is Cloud Computing’s doorstep, opened properly in lesson 9.3.',
  },
  {
    kind: 'para',
    text: 'Look back down the road for a moment. The chapter’s payoffs to its ancestors deserve their own line. Chapter 1’s dual mode returned here as the ring ladder — and will return AGAIN as the hypervisor’s problem: the mode bit, three times over. Chapter 2’s uid identity returned as the domain, and the effective-versus-real uid as the priced switch. Chapter 8’s permissions arithmetic returns in 9.2’s practice pole, where the password files and the PAM stack walk these very ideas on a live Linux system. The concept chain, end to end:',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the ring ladder — hardware’s privilege geometry: 4 defined, 2 used, the gates the only road inward',
      'the domain — a set of (object, rights) pairs; a process runs in one row at a time',
      'the access matrix — the roster: 20 cells, 14 non-empty, the empty cell the deny',
      'the two readings — the ACL totals 4 + 4 + 2 + 2 + 2 and the capability totals 3 + 3 + 4 + 4, both 14',
      'the portals — copy by transfer, switch by switch; D2’s tape cell becomes {read, append} at 0 hardware crossings',
      'revocation — one edit the ACL way; 14 cells the capability way; 1 entry with indirection',
      'the policy families — RBAC, MAC, capability systems, language-based: four ways to fill the one mechanism',
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The x86 architecture defines four privilege rings, numbered 0 through 3. On a mainstream desktop or server system, how are they actually used?',
        options: [
          'All four are used — kernel in ring 0, drivers in ring 1, services in ring 2, user code in ring 3.',
          'Four are defined, but only two are used — the kernel in ring 0 and user code in ring 3.',
          'Four are defined, but only two are used — the kernel in ring 3 and user code in ring 0.',
          'Only one is used — kernel and user code alike run in ring 0, and the numbering is decorative.',
          'Two are defined and two are used — the architecture provides exactly the rings a system needs.',
        ],
        answer: 1,
        explain: 'The census is 4 defined / 2 used: mainstream systems place kernel mode in ring 0 and user mode in ring 3, leaving rings 1 and 2 defined by the architecture but unpopulated — that is the correct option. Option 0 invents a driver/service split that the mainstream convention never adopted. The middle rings exist in the architecture and stay empty in practice. Option 2 inverts the numbering — ring 0 is the innermost and most privileged ring, and user mode is the outermost. Option 3 describes a single-mode system, which no multiprogrammed operating system can afford: without the separation, a faulty user program could execute privileged instructions. Option 4 gets the usage right but the census wrong — the architecture defines four rings whether or not a given system uses them all.',
      },
      {
        q: 'In this lesson’s roster — four domains (D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer) across five objects — which domains hold the WRITE right on rates.txt?',
        options: [
          'D2 and D3 — the billing service and the night auditor both write it.',
          'All four domains — every service in the shop may edit the tariff table.',
          'D1 and D4 — the build service and the on-call engineer.',
          'D1 only — the build service computes the tariff table, and no other domain may write it.',
          'D4 only — the on-call engineer holds the emergency write, and the build service merely reads.',
        ],
        answer: 2,
        explain: 'The writers census: D1’s rates cell holds write (it recomputes the tariff table nightly), and D4 shares D1’s rights on ledger.txt and rates.txt, so D4 holds write too — D1 and D4 is correct. Option 0 names the two READERS: D2 and D3 hold read on rates.txt and never write it. Option 1 overgrants: the billing service consumes the tariff table and the auditor verifies it. Neither edits it. Options 3 and 4 each drop one of the two writers — option 3 forgets that D4 shares D1’s rights on the file, and option 4 forgets that D1 holds the write in the first place. The strictly-wider relation between D1 and D4 is on the TAPE, not on rates.txt.',
      },
      {
        q: 'The roster’s matrix is read once column-by-column and once row-by-row. What are the two grand totals, and why must they relate that way?',
        options: [
          '14 and 14 — both readings count the same non-empty cells, so the totals must agree.',
          '14 and 20 — the column reading keeps every cell, the row reading drops the empty ones.',
          '20 and 14 — the row reading counts all the cells, the column reading only the filled ones.',
          '10 and 14 — two of the five objects share their entries, so the ACL total is halved.',
          '14 and 15 — the capability total is one higher because D4’s tape cell holds two rights.',
        ],
        answer: 0,
        explain: 'The ACL totals — ledger 4, rates 4, invoice 2, tape 2, log 2 — sum to 14; the capability totals — D1 3, D2 3, D3 4, D4 4 — sum to 14. Both readings count the same set of non-empty cells, one partitioned by column and one by row, so the totals cannot disagree. 14 and 14 is correct. Options 1 and 2 wrongly bring the empty cells into a total: an empty cell contributes nothing to either reading, and 20 is the full cell count, not a grand total of entries. Option 3 invents an entry-sharing rule that no reading has — each non-empty cell is counted exactly once by each side. Option 4 double-counts rights: D4’s tape cell holds two rights (read and append) but is ONE cell, and cells — not rights — are what the two censuses count.',
      },
      {
        q: 'In the extended matrix, the (D1, D3) cell holds the right switch. A process executing in D1 exercises it. What happens at the hardware level?',
        options: [
          'The process crosses into ring 0 and back — one trap gate each way, exactly like a system call.',
          'The process raises a timer interrupt so the kernel can perform the rebind — one trap gate.',
          'Nothing — switches are permitted only between adjacent rings of the ladder.',
          'The whole access matrix is copied into a fresh table for the process — two gate crossings, one per table.',
          'The process’s capability list is rebound to D3’s row — pure bookkeeping, ZERO hardware crossings.',
        ],
        answer: 4,
        explain: 'A switch rebinds the process from one ROW of the matrix to another: the capability list is software state, and changing which row a process runs in moves no bit of privilege at the hardware level — the pinned census prices it at ZERO hardware crossings, so the last option is correct. Options 0 and 1 confuse domain switches with ring crossings: gates exist for the kernel/user boundary, and a domain switch is not a kernel call. Option 2 drags in the ring ladder’s ordering — rings are nested, but domains are not rings and need not be adjacent or ordered at all. The switch is authorized by a cell, not by geometry. Option 3 invents a table copy — the matrix is edited in place when rights change, and a switch does not even edit it. It rebinds the process’s pointer to a different existing row.',
      },
      {
        q: 'An operator must revoke a single right from the roster. Under the two readings of the matrix, what are the honest costs?',
        options: [
          'Both readings cost one edit — revocation is symmetric, because the matrix is a single object.',
          'The ACL way must scan all 20 cells; the capability way edits one column in one place.',
          'Revocation is impossible in a matrix system — the entries are immutable once written.',
          'The ACL way edits the object’s column in one place; the capability way’s unaided worst case chases all 14 non-empty cells, and with indirection the cost falls to 1.',
          'The capability way is always cheaper — a capability is a single token, so revoking it is a single edit.',
        ],
        answer: 3,
        explain: 'The ACL is stored with the object, so revoking is one edit in one column — immediate and selective. The capability way must FIND every holder before it can kill the right, and since rights may have been copied on, the unaided worst case chases through all 14 non-empty cells of the roster. With indirection through a capability table the cost falls to the single entry — that is the correct option. Option 0 ignores the scatter of capabilities, which is exactly the asymmetry. Option 1 swaps the two readings — it is the ACL that edits one column and the capability chase that scans. It also scans the wrong number (the chase touches non-empty cells, not all 20). Option 2 is false: dynamic protection — granting and revoking while the system runs — is the whole point of the model. Option 4 inverts the trade: capabilities win at DELEGATION and lose at revocation, which is the bill this question prices.',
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
            q: 'Read the roster cold: state the four domains and the five objects, count the cells and the non-empty cells, and answer the two census questions — who can write rates.txt, and who can append to the log stream?',
            solution: [
              'Take the roster’s shape: four domains — D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer — against five objects — ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream.',
              'So, multiply for the cell census: 4 × 5 = 20 cells in all.',
              'Now, count the ink: 14 cells are non-empty (the roster census), so 20 − 14 = 6 cells sit empty. Every empty cell is the deny, stored as data.',
              'Check the writers: scan the rates.txt column — D1 write, D2 read, D3 read, D4 write — so the writers are D1 and D4.',
              'Check the appenders: scan the log stream column — D3 append, D4 append — so the appenders are D3 and D4.',
              'Hence the cold read: 20 cells, 14 non-empty, 6 empty; rates.txt writers D1 and D4; log-stream appenders D3 and D4.',
            ],
            answer: '20 cells · 14 non-empty · 6 empty · rates.txt writers D1 + D4 · log-stream appenders D3 + D4',
          },
          {
            q: 'A ring-3 process runs a tight stretch of work: it issues 4 system calls and takes 1 timer interrupt. Price the gate crossings, and state what no crossing ever allows.',
            solution: [
              'Take the census rule: every crossing between rings is a gate — the syscall instruction for the calls, a trap for the interrupt.',
              'So, count the syscall gates: 4 system calls = 4 crossings, each shifting execution into ring 0’s predefined guarded path.',
              'Now, count the trap gate: the timer interrupt = 1 crossing — the same guarded entry by another door.',
              'Check the arithmetic: 4 syscall gates + 1 trap gate = 5 crossings in all — chapter 1’s mode-bit census, priced again.',
              'Hence what the gates never allow: the caller chooses arguments and a call number, never a destination address. No crossing can land on an arbitrary kernel address, so ring-3 code cannot use a gate to promote itself.',
            ],
            answer: '5 crossings — 4 syscall gates + 1 trap gate; every crossing lands on the predefined guarded path, never on an address of the caller’s choosing',
            figures: [
              {
                caption: 'The ring-crossing walk: the ring-3 process’s timeline — 4 syscall gates and 1 timer trap gate, each arrow delivering execution to ring 0’s predefined guarded path. The count: 4 + 1 = 5.',
                svg: os91GateWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute the two grand totals of the roster — the ACL totals column-by-column and the capability totals row-by-row — and show why they must agree.',
            solution: [
              'Take the column view: each object’s ACL holds its non-empty entries — ledger.txt 4, rates.txt 4, invoice.txt 2, the tape drive 2, the log stream 2.',
              'So, sum the ACL: 4 + 4 + 2 + 2 + 2 = 14.',
              'Now, take the row view: each domain’s capability list holds its non-empty entries — D1 3, D2 3, D3 4, D4 4.',
              'Check the sum: 3 + 3 + 4 + 4 = 14.',
              'Hence both readings return 14: they count the same non-empty cells of the same matrix, partitioned by column in one sum and by row in the other. The ACL answers who may touch this object; the capability answers what may this process touch. The census beneath both is one number.',
            ],
            answer: 'ACL 4 + 4 + 2 + 2 + 2 = 14 · capability 3 + 3 + 4 + 4 = 14 — one matrix, two readings, one census',
          },
          {
            q: 'The (D4, D2) portal cell holds transfer. Walk D4’s tape right through it: what does D2’s tape cell become, what happens to D4’s own cell, and what would the sibling switch cell (D1, D3) cost at the hardware level?',
            solution: [
              'Take the source: D4’s tape cell holds {read, append} — the strictly wider tape right, against D1’s append only.',
              'So, check the portal: the (D4, D2) cell says transfer, which authorizes D4 to copy one of its rights into D2’s row — within the same column, the tape column.',
              'Now, run the copy: D2’s tape cell — empty until this moment — becomes {read, append}.',
              'Check the source cell: a copy leaves it untouched — D4 keeps {read, append} — so the roster’s census of 14 non-empty cells grows to 15. A transfer in the strict sense would instead have emptied D4’s cell.',
              'Hence the sibling portal: the (D1, D3) cell says switch, and a switch rebinds a process’s capability list from D1’s row to D3’s row — bookkeeping priced at ZERO hardware crossings. No gate, no trap, no ring.',
            ],
            answer: 'D2’s tape cell becomes {read, append}; D4 keeps its right (a copy, not a move; the census grows to 15); the switch costs 0 hardware crossings',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'After an incident, the shop must revoke D4’s tape rights. Price the revocation under both readings of the matrix — the ACL way and the capability way — first without help, then with indirection.',
            solution: [
              'Take the ACL way: the tape column is stored with the object — D1 append, D4 read + append — so revoking D4’s rights is ONE edit in ONE place: immediate, and selective to D4 alone.',
              'So, take the capability way without help: the tape capabilities are held by domains and may have been copied on — you cannot edit what you cannot find, and the worst case must chase through all 14 non-empty cells of the roster to be sure no holder is missed.',
              'Now, add indirection: capabilities point at entries in a global table, and the entries point at the objects — delete the ONE entry, and every capability pointing through it fails at its next use.',
              'Check the census: the worst case falls from 14 cells to 1 entry — the asymmetric bill of the two readings, priced.',
              'Hence the trade stated honestly: the ACL revokes cheaply and answers the object’s question. The capability delegates cheaply and answers the process’s question. Revocation is where the bill comes due, and indirection is how the capability reading pays it down.',
            ],
            answer: 'ACL: 1 edit in the tape column · capability worst case: all 14 non-empty cells · with indirection: 1 entry',
            figures: [
              {
                caption: 'The revocation chase: the ACL way edits the tape column in one place. The capability way, unaided, must chase holders through all 14 non-empty cells. With indirection through a global table, the cost falls to a single entry.',
                svg: os91RevocationSvg(),
              },
            ],
          },
          {
            q: 'Price the setuid mechanism as a domain switch: when a user runs the setuid-root password program, which identities change, which row of the matrix does the process run in, and why does this not simply hand the user the whole machine?',
            solution: [
              'Take the two identities: every process carries a real uid — who initiated it, the owner — and an effective uid — the actor, which defines the access rights, most significantly the file permissions.',
              'So, take the setuid bit: executing a setuid-root program rebinds the effective uid to root for the duration of the run, while the real uid stays the user’s own.',
              'Now, read it in matrix terms: the euid names the row — the process runs in root’s row, holding root’s rights, exactly while the program runs. The ruid keeps the owner honest, since it names who may signal and kill the process.',
              'Check the containment: the program itself is the policy — a properly written setuid tool demands the caller’s old password and edits only that caller’s entry. It can drop the elevated euid back to the real or saved uid when the work is done.',
              'Hence the danger the census names: a setuid-root SHELL would rebind the row with no policy at all — instant omnipotence for anyone who can execute it. That is why setuid binaries must be sterile and hermetic, and why the principle of least privilege wants as few of them as the system can manage.',
            ],
            answer: 'the euid becomes root’s (the actor’s row — root’s capability list); the ruid stays the user’s (the owner); the program itself is the policy that contains the switch',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 92 part part-os92-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.2, part a — The Security Mechanism Census ====================
// Figure builders: THE FIVE VIOLATIONS (the security-problem census panel) + THE SMASH (the stack frame, the 80-byte input, the canary) — both used in this part.

function os92ViolationsSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows: [string, string, string, string][] = [
    ['1', 'Breach of confidentiality', 'the secret leaves — data read by a party with no right to it', 'READ'],
    ['2', 'Breach of integrity', 'the record is rewritten — data modified by an unauthorized hand', 'MODIFY'],
    ['3', 'Breach of availability', 'the record dies — data destroyed, the archive wiped', 'DESTROY'],
    ['4', 'Theft of service', 'the machine works for a stranger — resources used, unpaid', 'USE'],
    ['5', 'Denial of service', 'the door is jammed — legitimate use blocked, the service stalls', 'BLOCK'],
  ]
  const rowSvg = rows
    .map(([n, name, gloss, verb], i) => {
      const y = 42 + i * 70
      return `<rect x="28" y="${y}" width="704" height="62" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <circle cx="54" cy="${y + 31}" r="14" fill="#2563eb"/>
  <text x="54" y="${y + 36}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>${n}</text>
  <text x="84" y="${y + 25}" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="84" y="${y + 46}" font-size="10" fill="#64748b" ${F}>${gloss}</text>
  <rect x="536" y="${y + 16}" width="176" height="30" rx="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="624" y="${y + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${F}>${verb}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 508" role="img" aria-label="The five violations census: five rows — breach of confidentiality is unauthorized READ, breach of integrity is unauthorized MODIFY, breach of availability is unauthorized DESTROY, theft of service is unauthorized USE, denial of service is BLOCKING legitimate use. Lower bands: threat is the potential for a violation, attack is the attempt to break security, and intruder, hacker and attacker are the honest synonyms; every defense in the lesson answers one of these five rows." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE FIVE VIOLATIONS — THE SECURITY PROBLEM’S CENSUS</text>

  ${rowSvg}

  <rect x="28" y="398" width="704" height="48" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="380" y="418" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THREAT = THE POTENTIAL · ATTACK = THE ATTEMPT</text>
  <text x="380" y="436" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the threat is the discovered hole; the attack is the try — intruder · hacker · attacker: the honest synonyms</text>

  <rect x="28" y="456" width="704" height="40" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="481" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>every defense in this census answers one of these five rows — read · modify · destroy · use · block</text>
</svg>`
}

function os92SmashSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 508" role="img" aria-label="The smash: the stack frame drawn as a column — a 64-byte buffer at offsets 0 through 63, the saved frame pointer 8 bytes above it at offsets 64 through 71, and the saved return address at offset 72 through 79. An 80-byte input enters the buffer; its last 16 bytes overflow it, covering exactly the saved frame pointer and the return address — the smash span 80. The ledger band states the arithmetic, and the defense band names the stack canary: a 64-bit canary means 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os92smA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SMASH — THE STACK FRAME AND THE 80-BYTE INPUT</text>

  <text x="40" y="52" text-anchor="end" font-size="9" fill="#334155" ${F}>offset</text>
  <line x1="44" y1="64" x2="70" y2="64" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="67" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>80</text>
  <line x1="44" y1="122" x2="70" y2="122" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="125" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>72</text>
  <line x1="44" y1="180" x2="70" y2="180" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="183" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>64</text>
  <line x1="44" y1="288" x2="70" y2="288" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="291" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>0</text>

  <rect x="70" y="64" width="230" height="54" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
  <text x="185" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>saved return address</text>
  <text x="185" y="104" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>offset 72 · 8 bytes</text>

  <rect x="70" y="122" width="230" height="54" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
  <text x="185" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>saved frame pointer (FP)</text>
  <text x="185" y="162" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>offset 64 · 8 bytes</text>

  <rect x="70" y="180" width="230" height="108" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="185" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>the 64-byte buffer</text>
  <text x="185" y="246" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>offsets 0–63 · the legal home</text>

  <rect x="322" y="64" width="190" height="112" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="417" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE 16-BYTE OVERFLOW</text>
  <text x="417" y="108" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>saved FP — offsets 64–71</text>
  <text x="417" y="126" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>return address — 72–79</text>
  <text x="417" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>the smash span: 80</text>
  <line x1="300" y1="120" x2="322" y2="120" stroke="#dc2626" stroke-width="1.4"/>

  <text x="454" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo} ${F}>the 80-byte input</text>
  <line x1="600" y1="234" x2="308" y2="234" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#os92smA)"/>
  <text x="454" y="256" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>bytes 64–79 have nowhere legal to go</text>

  <rect x="322" y="280" width="404" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="338" y="302" font-size="10.5" font-weight="700" fill="#334155" ${F}>THE LEDGER</text>
  <text x="338" y="320" font-size="10" fill="#1e293b" ${F}>80-byte input − 64-byte buffer = 16 bytes of overflow</text>
  <text x="338" y="338" font-size="10" fill="#1e293b" ${F}>the 16 bytes = the saved FP (8) + the return address (8)</text>
  <text x="338" y="356" font-size="10" fill="#1e293b" ${F}>the return address sits at offset 72 — 8 bytes above the saved FP</text>

  <rect x="28" y="386" width="704" height="52" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="408" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE DEFENSE — THE STACK CANARY</text>
  <text x="380" y="428" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>a random value checked on return — a 64-bit canary = 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses</text>

  <rect x="28" y="450" width="704" height="44" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="470" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>WHY IT IS CALLED A SMASH</text>
  <text x="380" y="486" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>overwrite the return address and the function returns to the attacker’s code — the program counter itself</text>
</svg>`
}

export const blocks92a: Block[] = [
  { kind: 'heading', text: 'The War at the Door: the Guard’s Law Meets the Attacker' },
  {
    kind: 'para',
    text: 'Lesson 9.1 built the guard’s law. Protection is the inside job: rules for what the running system may do to its own things. The access matrix is its list of who may touch what. Least privilege is its conscience: take only the rights you need. But all of that rested on one quiet hope — that the users, and the programs they run, play fair. This lesson begins where that hope dies. **Security** is the war outside the door. It guards the system’s things against strangers who read without permission, wreck without permission, or blunder in by accident. And its first honesty is uncomfortable, said plainly: total security cannot be achieved. No lock has ever kept out everybody. What a system can do is make breaches rare rather than routine, and price the attacker’s work high enough to deter almost everyone.',
  },
  {
    kind: 'para',
    text: 'Security violations come in two flavors, and the split matters. Accidental misuse is the easier half. Picture the typo that deletes a quarter of the ledger, or the first programming exercise that spawns subprocesses forever. Protection mechanisms are the core of accident avoidance: the matrix denies what was never granted, so a mistake cannot become a breach. Malicious misuse is the harder half, because the attacker reads the same manual the defender does and hunts the gap between the rules and their enforcement. Defenses stack at four levels — physical, network, operating system, application — and the model is a chain. One weak level can ruin the whole chain. So a system is only as strong as its weakest link. This book’s seat is the operating-system level and the user-facing craft just above it. The human level is called **social engineering** — the convincing phone call, the phishing page — and it is named honestly and left at the door.',
  },
  {
    kind: 'para',
    text: 'Two words keep the census honest, so fix them before the lists begin. A **threat** is the potential for a security violation — the discovered hole, the flaw that could be used, whether or not anyone ever comes for it. An **attack** is the attempt to break security — the exploit in motion, aimed at a threat. The party on the other side goes by three honest names: **intruder**, **hacker**, **attacker**. This lesson is a census in the old sense — a counting of what exists. It runs in one arc: the five ways a system can be violated; the programs that do the violating; this seat’s two own engines of arithmetic, the smash and the salt; the Linux practice craft where the war is fought by file; and the census of defenses a manager actually runs.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'threat', def: 'the potential for a security violation — the discovered hole, the flaw that could be used; it exists whether or not anyone comes for it.' },
      { term: 'attack', def: 'the attempt to break security — the exploit in motion, aimed at a threat.' },
      { term: 'breach of confidentiality', def: 'unauthorized reading of data — the secret leaves the system without permission.' },
      { term: 'breach of integrity', def: 'unauthorized modification of data — the record is changed by a hand with no right to it.' },
      { term: 'breach of availability', def: 'unauthorized destruction of data — the record or the service is wrecked outright.' },
      { term: 'theft of service', def: 'unauthorized use of resources — the machine works for a stranger while the owner pays the bill.' },
      { term: 'denial of service', def: 'the blocking of legitimate use — the door is jammed; the only violation that is sometimes accidental.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The five violations — the security problem’s census panel. Each row names a violation, its honest one-liner, and its unauthorized act in one verb: confidentiality is READ, integrity is MODIFY, availability is DESTROY, theft of service is USE, denial of service is BLOCK. The lower bands fix the words: threat is the potential, attack is the attempt, and intruder, hacker, attacker are three names for one party.',
    svg: os92ViolationsSvg(),
  },
  {
    kind: 'table',
    caption: 'The five violations — the census with its verbs.',
    head: ['the violation', 'the unauthorized act', 'the honest one-liner'],
    rows: [
      ['Breach of confidentiality', 'reading', 'the secret leaves — captured data turns directly into money for the intruder and embarrassment for the institution'],
      ['Breach of integrity', 'modification', 'the record is rewritten — liability can be passed to an innocent party, or the source of a trusted program quietly edited'],
      ['Breach of availability', 'destruction', 'the record dies — data wiped, the archive ruined, often for havoc and bragging rights rather than gain'],
      ['Theft of service', 'use', 'the machine works for a stranger — a daemon installed to serve files, compute, or relay spam, all on the owner’s budget'],
      ['Denial of service', 'blocking legitimate use', 'the door is jammed — legitimate users are kept out, and the flood is sometimes an accident rather than a purpose'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The security problem, stated',
    text: 'A system is secure if its resources are used and accessed as intended under all circumstances. In five-year-old words: the house is safe when every toy is used only the way its owner meant it to be used — and only by the people the owner let in. Since that ideal cannot be fully reached, security work is the craft of making violations rare, expensive, and visible: rare through least privilege, expensive through arithmetic like the canary and the salt, visible through logging and intrusion detection. The five-row census above is the threat model every operating system carries in its head.',
  },
  {
    kind: 'para',
    text: 'Read the census line by line, because each row prices a different kind of lawbreaker. Confidentiality breaches are typically the intruder’s goal — captured secrets turn straight into money. Integrity breaches pass blame to an innocent party, or quietly rewrite the source of a trusted program — the most patient crime in the list. Availability breaches are the vandal’s row — havoc and bragging rights rather than gain, and website defacement is their common face. Theft of service is the squatter’s row: an intruder installs a **daemon** — a little service program that answers requests — that turns the machine into a file server for strangers, and the owner pays the electricity. Denial of service is the jammer’s row — and the only one that is sometimes accidental: a flash crowd, or a buggy first program that loops on process creation, can deny service as effectively as a deliberate flood.',
  },
  { kind: 'heading', text: 'The Program-Threat Census' },
  {
    kind: 'para',
    text: 'Why do threats start with programs? Because processes and the kernel are the only workers a computer has. Nothing happens on the machine except by code running somewhere. So the attacker’s common goal is to leave behind a program that breaches security, or to make an honest program misbehave — and even most nonprogram events aim at exactly that. Breaking in once is useful. Leaving behind a back-door daemon that keeps the door open, even if the original exploit is patched, is far more useful. The census that follows counts the classic shapes this takes. And one shape — the buffer overflow — is so arithmetic-rich that it gets its own engine section right after.',
  },
  {
    kind: 'para',
    text: 'Picture a free chess-clock app. It keeps perfect time — and quietly ships your contact list to a server nobody mentioned. A program that does more than it says is a **trojan horse**. The danger is jurisdictional: the program runs with the rights of whoever ran it. So if it is executed in a domain with wide rights — an administrator’s, say — it escalates privileges through no cleverness of its own. Trojans thrive exactly where least privilege is violated: a system that allows by default more than a task needs hands the horse a wider kingdom to loot. That is why 9.1’s conscience — grant the minimum rights the task needs, revoke when done — returns in this chapter as a security control, not just a design taste.',
  },
  {
    kind: 'para',
    text: 'Imagine a builder who leaves a hidden key under the mat — a key nobody was ever told about. Code that watches for a magic user number or a magic password and steps around every guard is a **trap door** — the **back door** — the undocumented shortcut left in by the designer. The bank programmer’s classic rounds half-cents into his own account for years. The nastier variant is the **logic bomb**, a trap door armed by conditions — the code sleeps until the payroll file names a departed employee, then fires. The darkest version patches the compiler itself. Every binary it builds carries the door, while every source file stays clean: a search of the source finds nothing, because the door is not in the source. Detection is the problem — finding a trap door means analyzing all the source of all the components, and for systems of millions of lines that work is frequently never done. That is why **code review** — peers reading code before it ships — is the structural counter, and why the census treats it as a defense rather than a courtesy.',
  },
  {
    kind: 'para',
    text: 'A stranger can wear a guard’s uniform and fool everybody. The **login spoofer** is the trojan wearing the system’s own uniform. The attacker leaves a program running at an unattended terminal, and the program paints a perfect login prompt. The next user types a name and a password. The program eats both, apologizes with a plausible error message, and exits — handing the terminal to the REAL login, which now asks in earnest. The user blames a typo and never checks again. The password is already gone. The defenses are procedural as much as technical: a nontrappable key sequence that summons the true prompt — the secure-attention idea behind the three-key salute on modern Windows — a usage message printed at the end of an interactive session, and, on the web side, checking that the address bar names the real site before feeding a password to a page.',
  },
  {
    kind: 'para',
    text: 'Picture a copy machine that keeps pouring words onto a page even after the page is full. The **buffer overflow** — the write past the end — is the fourth shape, and it deserves its own engine, two sections below, because its damage can be priced to the byte. The fifth and sixth shapes travel. A **virus** is a code fragment that attaches to a legitimate host program and needs that host — and usually a human courier — to spread: it rides exchanged files and downloaded programs. A **worm** is self-propagating: it uses the network to copy itself, needing neither host nor help, which is why a worm can infect thousands of machines overnight. The **multipartite virus** infects multiple parts of a system at once — boot sector, memory, and files — which makes it hard to detect and hard to contain. And **ransomware** turns cryptography from a defense into a weapon: it encrypts the target’s own data and sells the key back — a crime whose economics the crypto section of this lesson will illuminate from the defender’s side of the same tool.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The virus–worm distinction (the examination asks it)',
    text: 'A virus attaches and needs a host; a worm self-propagates and needs none. In five-year-old words: a virus is a cold you catch from a friend — it needs someone to carry it; a worm crawls from house to house all by itself. If the question says the code rode a file a human opened, it is a virus — the human did the carrying. If the question says the code copied itself from machine to machine over the network while everyone slept, it is a worm. Multipartite means one infection, many parts — boot sector and files together. Never write "worm virus" in an answer: pick the row the sentence belongs to and name it once.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'trojan horse', def: 'a program that does more than it says — useful in the open, malicious in the shadows, running with the rights of whoever ran it.' },
      { term: 'trap door (back door)', def: 'an undocumented shortcut left in a system by its designer or by an intruder — a known key that skips the guards.' },
      { term: 'logic bomb', def: 'a trap door armed by conditions — the code sleeps until its trigger fires, then acts.' },
      { term: 'login spoofer', def: 'a fake login prompt planted at a terminal — it eats the typed password, apologizes with an error, and steps aside for the real prompt.' },
      { term: 'virus', def: 'a code fragment that attaches to a host program and needs that host — and usually a human courier — to spread.' },
      { term: 'worm', def: 'self-propagating malware — it copies itself over the network, needing no host and no help.' },
      { term: 'stack canary', def: 'a random value planted between a function’s locals and its saved frame data, checked on every return — a smashed frame trips the check before the hijacked return is taken.' },
    ],
  },
  { kind: 'heading', text: 'The Smash: Pricing the Overflow' },
  {
    kind: 'para',
    text: 'Here is this seat’s first engine, and its arithmetic is entirely our own. Picture a stack frame as a tower of little drawers, built from the bottom up. When a C function runs, its stack frame is laid out exactly that way: a 64-byte buffer for its local data; directly above the buffer, the saved frame pointer — 8 bytes recording where the caller’s frame begins; and 8 bytes above that, the saved return address — the address the function jumps to when it finishes. Count the offsets honestly. The buffer owns offsets 0 through 63. The saved frame pointer owns 64 through 71. The return address sits at offset 72, owning 72 through 79. The frame is a machine for coming back — and the return address is its steering wheel.',
  },
  {
    kind: 'para',
    text: 'Now feed the frame an unbounded copy — the classic strcpy, which copies until it meets a terminator, with no regard for the buffer’s size. The outcome depends on how far the write runs past 64 bytes. A very small overflow may vanish into padding — allocations are often padded to 8- or 16-byte boundaries, and writing into unused padding harms nothing, though it is still out of bounds. A longer overflow lands on the next local variable and corrupts whatever it controls. But an overflow that exceeds the padding reaches the top of the frame — and at the very top sits the return address. That is the smash. Overwrite the return address, and when the function returns, it returns to an address the attacker chose. That is the whole trick. Really.',
  },
  {
    kind: 'figure',
    caption: 'The smash. The stack frame drawn as a column: the 64-byte buffer at offsets 0–63, the saved frame pointer at offsets 64–71, the saved return address at 72–79 — with the offset ruler at the left edge. The 80-byte input enters the buffer, and its last 16 bytes overflow it, covering exactly the saved frame pointer and the return address — the smash span 80. The ledger band states the arithmetic, and the defense band prices the stack canary: 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses.',
    svg: os92SmashSvg(),
  },
  {
    kind: 'para',
    text: 'Price it with the pinned numbers. An 80-byte input through the unbounded copy fills the 64-byte buffer and overflows by 80 − 64 = 16 bytes — and those 16 bytes land exactly on the saved frame pointer (8 bytes) and the saved return address (8 bytes). The whole ride — buffer, saved FP, return address — spans offsets 0 through 79: the smash span is 80. The attacker’s payload rides along in the input itself, and the overwritten return address points the function’s return at that payload — the classic payload spawns a shell. And here the chapter’s earlier machinery returns with teeth. The smashed process keeps executing with its own privileges, so a root-privileged daemon that gets smashed hands the attacker the kernel’s ring — 9.1’s ring ladder, climbed by a single strcpy. The write must dodge NULL bytes on its way — string copies stop at them — which is a constraint on the payload’s spelling, not on the theft.',
  },
  {
    kind: 'para',
    text: 'The attack is pernicious for economic reasons, not technical ones. Writing the exploit takes real skill — but only one person has to write it. Anyone with the finished exploit in hand can launch it: the script kiddie with rudimentary skills and a downloaded tool. And the smash travels through allowed channels. It arrives inside protocols the target expects to receive, so it rides straight past a perimeter firewall that dutifully allows the service — the contents of an allowed connection are exactly where it hides. That is why the defense census at the end of this lesson never puts its faith in one layer. Virus protection, logging, intrusion detection, and the firewall are named in one breath, because no single one of them stops everything.',
  },
  {
    kind: 'derivation',
    title: 'The smash, priced',
    statement: 'Given the frame — a 64-byte buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — price an 80-byte input through an unbounded copy.',
    steps: [
      { label: 'the buffer', formula: '0 \\ldots 63', explanation: 'the 64-byte buffer owns offsets 0 through 63 — the only memory the input is welcome to touch.' },
      { label: 'the saved frame pointer', formula: '64 + 8 = 72', explanation: '8 bytes above the buffer: the saved FP owns offsets 64 through 71.' },
      { label: 'the return address', formula: '72 + 8 = 80', explanation: '8 bytes above the saved FP: the return address sits at offset 72, owning 72 through 79 — offset 80 is the first byte past the smash.' },
      { label: 'the overflow', formula: '80 - 64 = 16', explanation: 'the input’s last 16 bytes have nowhere legal to go: they cover exactly the saved FP and the return address.' },
    ],
    result: '$80 - 64 = 16$ bytes of overflow = the saved frame pointer + the return address — the smash span is 80.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the smash.',
    steps: [
      'Take the frame as the census draws it: the 64-byte buffer at the bottom, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — so the return address begins at offset 72, and offset 80 is the first byte past the whole control region.',
      'So, feed an 80-byte input through the unbounded copy: bytes 0–63 fill the buffer exactly, and bytes 64–79 — the last 16 — are written past the end.',
      'Now, watch where the 16 land: offsets 64–71 overwrite the saved frame pointer, and offsets 72–79 overwrite the saved return address — the steering wheel of the frame is the attacker’s.',
      'Check the span: the input rides the whole column from 0 to 79 — the smash span is 80, and every byte of it is accounted for.',
      'Hence the price of the defense: a 64-bit stack canary sits between the locals and the saved control data, and it must be guessed blind — $2^{64}$ = 18,446,744,073,709,551,616 possibilities — before the smash can steer the return.',
    ],
    answer: 'the 80-byte input overflows by 16 bytes = the saved frame pointer + the return address; the smash span is 80, and the canary prices the blind guess at $2^{64}$ = 18,446,744,073,709,551,616.',
  },
  {
    kind: 'para',
    text: 'Three defenses share the load against the smash. The honest first line is the bounds-checked copy — strncpy with a size, the discipline strcpy lacks. The vulnerable-function family (strcpy, sprintf, gets) is a known roster, and good code reviews hunt it by name. The second is the **stack canary**: the compiler plants a random value between the locals and the saved frame data, and the function checks it before returning. Overwrite the return address and you necessarily trample the canary on the way — so the process aborts instead of returning to the payload. And guessing a 64-bit canary blind means $2^{64}$ = 18,446,744,073,709,551,616 possibilities — the arithmetic that makes the defense stick. The third is address space layout randomization — **ASLR** — which scatters the stack, the heap, and the libraries to unpredictable addresses, so even a working payload cannot say where it lives. And the deepest fix is linguistic: a language whose runtime refuses to write past the end of an array removes the bug class wholesale — a theme the virtual-machine lesson picks up again.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: program threats and the smash',
    text: 'The examination line names program threats and system-level threats together, and the census is the answer sheet: trojan (does more than it says), trap door (the undocumented shortcut), login spoofer (the fake prompt), virus (attaches, needs a host), worm (self-propagating, needs none). The smash arithmetic is this book’s own engine work, and every number is a repeat mark: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input = 16 bytes of overflow = the FP + the return address, the smash span 80, and a 64-bit canary worth $2^{64}$ = 18,446,744,073,709,551,616 blind guesses. Walk those numbers until they are yours — say them in your sleep.',
  },
  {
    kind: 'para',
    text: 'The program census has named the threats, and the smash has priced the most arithmetic of them. But programs are only one delivery vehicle. The next census counts the threats that arrive by wire — the worm that copies itself, the systematic knock of the port scan, and the flood economics of denying a door to everyone. After that come the tools: what cryptography is at census level, and how a manager uses it without owning its theory.',
  },
]

// ---------------------------------------------------------------------------
// 92 part part-os92-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.2, part b — The Security Mechanism Census ====================
// Figure builders: THE SALT LEDGER (same password, two hashes; the trial economics) + THE TWO ACCOUNT FILES (passwd 7 fields, shadow 9 fields) — both used in this part.

function os92SaltSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 436" role="img" aria-label="The salt ledger: two accounts, asha and biru, both with the password turtle — but salt 1 and salt 2, so two different stored hashes. A band states that a 16-bit salt gives 65,536 variants per password. The trial ledger prices the dictionary attack: unsalted, 10,000 trials; salted, 1,966,080,000 trials — 10,000 words × 3 hashes × 65,536 salts; the multiplier 196,608 = 3 × 65,536. The bottom band notes the salt is stored in the clear beside the hash — its job is difference, not secrecy." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SALT LEDGER — SAME PASSWORD, TWO HASHES</text>

  <rect x="40" y="44" width="330" height="110" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="60" y="70" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>asha — the first account</text>
  <text x="60" y="92" font-size="10.5" fill="#64748b" ${F}>password: turtle · salt 1</text>
  <text x="60" y="114" font-size="10.5" fill="#334155" ${F}>stored hash: H(turtle, salt 1)</text>

  <rect x="390" y="44" width="330" height="110" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="410" y="70" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>biru — the second account</text>
  <text x="410" y="92" font-size="10.5" fill="#64748b" ${F}>password: turtle · salt 2</text>
  <text x="410" y="114" font-size="10.5" fill="#334155" ${F}>stored hash: H(turtle, salt 2)</text>

  <text x="380" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>same password — two salts — two different stored hashes</text>

  <rect x="28" y="192" width="704" height="54" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE 16-BIT SALT = 65,536 VARIANTS PER PASSWORD</text>
  <text x="380" y="234" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the salt is stored in the clear beside the hash — its job is not secrecy but difference</text>

  <rect x="28" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="138" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE UNSALTED PRICE</text>
  <text x="138" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b" ${F}>10,000</text>
  <text x="138" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>trials — one sweep answers</text>
  <text x="138" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>every stored copy</text>

  <rect x="270" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE SALTED PRICE</text>
  <text x="380" y="312" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b" ${F}>1,966,080,000</text>
  <text x="380" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>trials — 10,000 words × 3 hashes</text>
  <text x="380" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>× 65,536 salts each</text>

  <rect x="512" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="622" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE MULTIPLIER</text>
  <text x="622" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#7c3aed" ${F}>196,608×</text>
  <text x="622" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>3 × 65,536 — the salt turns</text>
  <text x="622" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>one sweep into a campaign</text>

  <rect x="28" y="374" width="704" height="50" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="394" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>WHY THE SALT IS STORED IN THE CLEAR</text>
  <text x="380" y="414" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the attacker must hash the whole dictionary per account, per salt, every time — the cheap precomputed table dies</text>
</svg>`
}

function os92ShadowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const passwdFields = ['name', 'password', 'uid', 'gid', 'gecos', 'home', 'shell']
  const passwdChips = passwdFields
    .map((name, i) => {
      const x = 28 + i * 101
      const hot = i === 1
      return `<rect x="${x}" y="64" width="95" height="54" rx="6" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="1.3"/>
  <text x="${x + 47}" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 47}" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  const shadowFields = ['login', 'hash', 'lastchg', 'min', 'max', 'warn', 'inactive', 'expire', 'flag']
  const shadowChips = shadowFields
    .map((name, i) => {
      const x = 28 + i * 78
      const hot = i === 1
      return `<rect x="${x}" y="162" width="73" height="54" rx="6" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="1.3"/>
  <text x="${x + 36}" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 36}" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 404" role="img" aria-label="The two account files: /etc/passwd with seven fields — name, password, uid, gid, gecos, home, shell — the password field highlighted as the pointer field; and /etc/shadow with nine fields — login, hash, lastchg, min, max, warn, inactive, expire, flag — the hash field highlighted. The conventions band reads the second passwd field: x means the hash lives in shadow, the asterisk means the login is disabled, and blank means no password is required — the red flag. The bottom band: shadow is root-readable only, and passwd, chfn, chsh run setuid root." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TWO ACCOUNT FILES — SEVEN FIELDS, NINE FIELDS</text>

  <text x="380" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>/etc/passwd — SEVEN fields · one line per user · world-readable</text>
  ${passwdChips}

  <text x="380" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>/etc/shadow — NINE fields · root-readable only</text>
  ${shadowChips}

  <rect x="28" y="234" width="704" height="92" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE FIELD-2 CONVENTIONS — READ THE SECOND FIELD LIKE A LIGHT</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>x → the hash lives in /etc/shadow — the standard, healthy mark</text>
  <text x="380" y="296" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>* → the login is disabled — no password will ever match it</text>
  <text x="380" y="314" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>blank → NO password required — the red flag: never leave one</text>

  <rect x="28" y="338" width="704" height="54" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="360" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>WHO MAY WRITE</text>
  <text x="380" y="380" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the shadow file is root-readable only — passwd, chfn, chsh run setuid root to edit one entry, one field</text>
</svg>`
}

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The System and Network Threats' },
  {
    kind: 'para',
    text: 'Program threats compound the moment the machine is networked — worldwide connectivity means worldwide attack surface, and the exposure arithmetic is brutal: the more services a system has enabled, and the more functions it allows, the more likely it is that one of them carries a bug worth exploiting. That is why modern systems strive to be secure by default: services arrive switched off at installation and are switched on deliberately, one by one. Every enabled service is a door, and every door is an obligation. How many doors does your house really need? And an intruder who compromises one humble machine has not necessarily won much — unless the machine’s value is its bandwidth. A captured desktop becomes a launchpad for attacks on others, a relay for spam, or a soldier in someone else’s flood. These **zombie** machines — serving their owners by day and their captors by night, without the owners’ knowledge — are why the inconsequential box on the desk is a security problem too, and why securing every machine, not just the valuable ones, is the standing rule.',
  },
  {
    kind: 'para',
    text: 'The worm is the network threat par excellence, and one witness is pinned for this lesson: the Morris Internet worm — the first, and it used the finger daemon. A daemon is a service that answers the network; finger answered requests for user information, and the worm reached in through it. Two facts give the worm its permanent place in the census. First, self-propagation: no human courier, no clicked attachment — the worm copies itself from machine to machine while everyone sleeps. That is the exact line that separates it from the virus. Second, the accident: the worm spread faster than its author intended, and the sheer load of its copying denied service to the machines it infected — a reminder that denial of service can arrive as a side effect rather than a purpose. Ever since, the perimeter’s reflex has been to refuse what the worm rode: the finger service is exactly what a sane firewall does not pass.',
  },
  {
    kind: 'para',
    text: '**Port scanning** is the systematic knock. It is not itself an attack — it is reconnaissance, the burglar walking the street and noting which windows open. The scanner attempts a connection to a specific port or a range of ports and reads the answers: which doors are open, which software answers behind them, which operating system runs the house. That last step is the fingerprinting step — and many servers make it easier by announcing their versions in protocol headers. The same tool in a defender’s hand is a vulnerability assessment — finding the services that should not be running at all. That dual use is the honest dilemma of the whole security toolkit: everything that can find a hole can also aim at one. Detection is the counter on the other side of the door. A scan is a burst of unusual knocks, and unusual is exactly what anomaly-based intrusion detection — met later in this lesson — is built to notice.',
  },
  {
    kind: 'para',
    text: 'The denial-of-service census closes the network section with the purest economics in the chapter. A **DoS attack** is not after secrets and not after service. Its goal is disruption, and its arithmetic is asymmetry — the attacker spends less than the defender loses. A flood of cheap requests can cost the sender pocket change while the target loses a day of business. The distributed variant, launched from many zombies at once toward one name, multiplies the asymmetry — and it is sometimes brazenly attached to a blackmail note. Prevention is nearly impossible for the same reason the attack is easy: the flood uses the same mechanisms as normal operation. The requests are well-formed, just many — so nothing at the protocol level distinguishes the attack from a very good day. Even the diagnosis is a census question: is the slowdown an attack or a flash crowd from a successful campaign? When prevention fails, the defense is detection and response — upstream filtering, added resources. That is why availability, the quietest of the five violations, has the loudest economics.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The Morris Internet worm — the named witness',
    text: 'The census keeps three facts, and all three are pinned: it was the first Internet worm; it used the finger daemon as one of its ways in; and its uncontrolled spread turned it into a de facto denial of service on the machines it infected. The lesson the industry kept is the worm’s whole definition — self-propagating code plus a network equals overnight infection — and it is why the virus–worm distinction and the firewall’s default refusal share a syllabus line.',
  },
  { kind: 'heading', text: 'Cryptography as a Tool: The Census, and the Cross-Reference' },
  {
    kind: 'para',
    text: 'On an isolated machine, the operating system can trust its own channels — it controls every wire in the box. On a network, bits arrive from the wire with no reliable statement of who sent them, and they leave toward listeners nobody can count. **Cryptography** is the discipline that removes the need to trust the network. With keys, a recipient can verify that a message came from a machine possessing a certain key, and a sender can encode a message so that only the machine with the right key can read it. But this seat does not own the theory — a declaration, not an apology. The Cybersecurity book on the same shelf owns cryptography proper: the algorithms and their proofs. This lesson owns the manager’s census — what the shapes are, what they cost, and what an operating system uses them for.',
  },
  {
    kind: 'para',
    text: 'The first shape is **symmetric encryption**: one shared key does both jobs, encrypting and decrypting. Think of one little house key that both locks and unlocks the same door — and that both friends must carry. It is fast — fast enough for bulk data, files, whole disks — and it carries the census’s famous weakness: the **key-distribution problem**. Both sides must hold the same secret, and delivering a secret across a wire that may be watched is the very problem the key was meant to solve. Out-of-band delivery — a paper document, a whispered arrangement — works once but does not scale. A user wanting private conversations with many others would need one key per partner, and a fresh batch whenever any of them rotates.',
  },
  {
    kind: 'para',
    text: 'The second shape is **asymmetric encryption** — the public/private pair, like a mailbox: anyone can drop a letter in, but only the owner holds the little key that opens it. Either key undoes what the other does; the owner publishes one and guards the other. Anyone can encrypt a message to the owner with the public key, and only the owner can read it. And a message transformed with the private key can be verified by anyone holding the public one — that is **authentication**, proof of origin. The costs are honest: asymmetric computation is far more expensive than symmetric, so it is not used for bulk traffic. It is used for exactly the two jobs the manager cares about — authentication and key distribution. Typically it shakes hands, proves who is who, and hands over a fresh symmetric session key, which then carries the actual conversation at symmetric speed.',
  },
  {
    kind: 'para',
    text: 'Imagine a key as long as the message itself, truly random, used once and then burned. That is the **one-time pad** — the census’s perfect-but-impractical end, and it closes the list precisely because it is the boundary: unbreakable in principle, unmanageable in practice. Naming it is enough here; the Cybersecurity book prices its perfection and its impracticality properly. One more tool belongs in this census, because the rest of the lesson leans on it: the **hash function**. Easy to compute, hard to invert, and collision-resistant in the honest case: the same input always yields the same digest, and the digest does not give the input back. Hashing is how a system stores passwords without storing passwords — and the salt section below is what makes that storage honest.',
  },
  {
    kind: 'para',
    text: 'So what does the manager use cryptography for? Authentication — proving who sent a message. And key distribution — getting fresh secrets across the wire. Add the confidentiality of stored and moving data, the integrity check of the digest, and the weapon worn the other way: ransomware, which encrypts a victim’s data and auctions the key back. The exam census line is short enough to carry in one breath: symmetric = one shared key, fast, the distribution problem; asymmetric = the public/private pair, authentication and key distribution; one-time pad = perfect, impractical.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The cross-reference, declared',
    text: 'This book is a shelf, and the shelf divides labor. The Cybersecurity book owns cryptographic theory — the ciphers, the proofs, the protocol dances. This seat owns the census you just read: the three shapes, the two uses, and the manager’s judgment of when each earns its cost. If a question asks how a cipher works inside, it belongs to the other book. If it asks which shape solves key distribution, it belongs to this one — and the answer is the pair, not the shared key.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'symmetric encryption', def: 'one shared key encrypts and decrypts — fast, but both sides must hold the same secret, which must first be delivered.' },
      { term: 'asymmetric encryption', def: 'a public and a private key — either undoes what the other does; publish one, guard the other.' },
      { term: 'key distribution', def: 'the problem of getting the right keys to the right parties over a wire an attacker may watch.' },
      { term: 'one-time pad', def: 'the perfect-but-impractical end — a key as long as the message, used once and never again.' },
      { term: 'hash function', def: 'easy to compute, hard to invert — the same input always yields the same digest, and the digest does not give the input back.' },
      { term: 'salt', def: 'a random per-account value mixed into a password hash — not secret, just different — so identical passwords never hash identically.' },
    ],
  },
  { kind: 'heading', text: 'User Authentication and the Salt: The Second Engine' },
  {
    kind: 'para',
    text: 'Who is at the door? Every login starts with that question. Everything in the protection system depends on being able to say who is running: 9.1’s domains bind rights to identities, and ch.2’s uid rides in every process. **User authentication** is the gate that decides, and it rests on one of three things, or a stack of them: something the user has (a key, a card), something the user knows (a name and a password), or something the user is (a fingerprint, a face, a voice). Passwords are the classic because they are easy to understand and easy to use — and their census of failures is equally classic. Guessed — from knowledge of the person, brute-force enumeration, or a dictionary sweep. Exposed — shoulder surfing, network sniffing, the note under the keyboard. Transferred — an authorized user sharing what should never be shared; the rule against shared accounts exists because a shared identity can be blamed on nobody.',
  },
  {
    kind: 'para',
    text: 'The **one-time password** answers interception. Think of a ticket torn up after one ride: the system issues a challenge, the user answers with a value computed from the challenge and a shared secret, and the answer is worthless the second time — an intercepted authenticator expires with the moment. **Two-factor authentication** stacks the bases: something you have plus something you know — a token that displays the right code only if the PIN was right. **Biometrics** authenticates by attribute, and its census line is a trade with no good corner. Tune the reader to almost never reject the true owner, and it admits an impostor now and then — the **false positive**. Tune it to almost never admit an impostor, and it locks out the true owner — the **false negative**. The trade cannot be removed, only positioned. That sentence is the examination answer.',
  },
  {
    kind: 'para',
    text: 'Now the storage problem, and the second engine. A system must verify a password at every login, yet must not store the password itself — so it stores a hash, and at each login it hashes what the user typed and compares. Hashing alone, though, has a hole the census must price: the same password always hashes to the same value. An attacker who steals the password file does not need to invert anything — the attacker runs the dictionary FORWARD. Hash every candidate word, compare against the file, and every account whose password is a dictionary word falls in one sweep. Worse, the precomputed table works forever: hash the 10,000 common words once, and every password file ever stolen afterward matches against it for free, because nothing about the target is baked into the table.',
  },
  {
    kind: 'para',
    text: 'Picture two friends who pick the same secret word — in an unsalted world their two hashes would look like identical name tags. The **salt** is the fix, and it is beautifully cheap: mix a random per-account value into the hash. The salt is not secret — it is stored in the clear beside the hash — its job is difference. A 16-bit salt gives 65,536 variants per password. Two users who chose the same password get two different stored hashes, because each hash was computed under its own salt. The precomputed table dies with that one difference. To cover a salted account, the attacker must hash the dictionary under that account’s salt. To be sure of covering any salt whatever, the attacker must hash each word under every salt. The figure draws the ledger; the derivation prices it; the illustration says it in one breath.',
  },
  {
    kind: 'figure',
    caption: 'The salt ledger. Two accounts, asha and biru, share the password turtle — but each hash was computed under its own salt, so the stored hashes differ: same password, two hashes. The band prices the salt space: 16 bits = 65,536 variants per password. The trial ledger prices the dictionary attack against 3 stored hashes: 10,000 trials unsalted, 1,966,080,000 trials salted (10,000 words × 3 hashes × 65,536 salts), and the multiplier 196,608 = 3 × 65,536.',
    svg: os92SaltSvg(),
  },
  {
    kind: 'derivation',
    title: 'The salt multiplier, priced',
    statement: 'A 10,000-word dictionary runs against a stolen file of 3 password hashes. Price the attack unsalted, then with a random 16-bit salt per account.',
    steps: [
      { label: 'the salt space', formula: '2^{16} = 65{,}536', explanation: 'a 16-bit salt has 65,536 possible values — each account’s hash sits under one of them, drawn at random when the password was set.' },
      { label: 'the unsalted sweep', formula: '10{,}000 \\times 1 = 10{,}000', explanation: 'identical passwords hash identically, so one pass of the dictionary matches every stored copy of every dictionary word in the file.' },
      { label: 'the salted cover', formula: '10{,}000 \\times 3 \\times 65{,}536 = 1{,}966{,}080{,}000', explanation: 'to cover all three accounts regardless of which salt each drew: every word, under every salt, for every target.' },
      { label: 'the multiplier', formula: '3 \\times 65{,}536 = 196{,}608', explanation: 'the salt multiplies this attack by 196,608 — the product of the target count and the salt space.' },
    ],
    result: 'unsalted: 10,000 trials · salted: 1,966,080,000 trials — the multiplier is 196,608 = 3 × 65,536.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The salt multiplier.',
    steps: [
      'Take the two facts that make the unsalted sweep cheap: a 10,000-word dictionary, and 3 stored hashes — with no salt, every account with the same password shows the same hash, so one sweep answers all of them: 10,000 trials, once.',
      'So, add the 16-bit salt: each account’s hash was computed under one of 65,536 salts, and a precomputed table that must be ready for any salt has to cover all of them — the sweep now prices word × salt for each target.',
      'Now, multiply honestly: 10,000 words × 65,536 salts = 655,360,000 trials per account, and three accounts makes the whole campaign 10,000 × 3 × 65,536 = 1,966,080,000 trials.',
      'Check the ratio: 1,966,080,000 ÷ 10,000 = 196,608 = 3 × 65,536 — the attack cost multiplied by exactly the product of the target count and the salt space.',
      'Hence the punchline the manager memorizes: salting does not make a hash harder to compute — it makes the cheap precomputed sweep worthless, and 196,608× is the price of buying the sweep back.',
    ],
    answer: 'unsalted 10,000 trials; salted 1,966,080,000 trials; the multiplier is 196,608 = 3 × 65,536.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'one-time password', def: 'a password that survives interception: the system issues a challenge, the user answers with a value computed from it, and the answer is useless a second time.' },
      { term: 'false positive (biometrics)', def: 'the reader accepts the wrong person — the cost of tuning a reader never to reject its owner.' },
      { term: 'false negative (biometrics)', def: 'the reader rejects the right person — the cost of tuning a reader never to admit a stranger.' },
      { term: 'dictionary attack', def: 'hash every candidate word and compare against the stored hashes — the attack that runs the hash function forward instead of trying to invert it.' },
    ],
  },
  { kind: 'heading', text: 'The Linux Practice Craft: /etc/passwd and /etc/shadow' },
  {
    kind: 'para',
    text: 'Chapter 8 walked the /etc census; this section lives in two of its files. The kernel knows numbers — a uid and a gid, carried by every process as ch.2 taught — and usernames live entirely in user space. The file that maps one to the other is /etc/passwd: one line per user, colon-separated, world-readable, because everything from ls to the mailer must translate numbers to names. The census is seven fields: name, password, uid, gid, gecos, home, shell. The name is the login. The password field is now a pointer, and its three marks get their own table below. The uid and gid are the numbers the kernel actually bills. The **gecos** is the free-text real name — the office directory, commas and all. Home is where the user lands. Shell is the program that runs when a terminal session starts.',
  },
  {
    kind: 'para',
    text: 'The second file exists because the first is too public. In the oldest systems the hash sat right in passwd — and since passwd must be readable by all, a stolen copy was a dictionary attack on a plate. The fix moved the secrets to /etc/shadow, root-readable only, and left the public mapping where it was. The shadow census is nine fields: login, hash, lastchg, min, max, warn, inactive, expire, flag. The login names the account. The hash holds the salted one-way derivation — never the password, and never recoverable from it. The remaining seven are the aging clock. Lastchg records the days since the password changed. Min is the days before another change is allowed. Max is the days after which a change is forced. Warn is the days of advance notice. Inactive is the idle days before the login freezes. Expire is the calendar day the account dies. Flag is a reserved slot. The count itself — nine against seven — is a repeat mark.',
  },
  {
    kind: 'para',
    text: 'Field 2 of /etc/passwd is where the two files shake hands, and its three marks deserve to be read like a light. An x means the hash lives in shadow — the standard, healthy arrangement on a configured system. An asterisk means the login is disabled: no typed password will ever match it, which is why the system’s own pseudo-accounts — the daemons that own services but never log in — wear it by design. And a blank field — two colons in a row — means NO password is required to log in: the red flag. It is not a disabled account; it is an open one. And it is exactly the login spoofer’s best friend, because there is nothing to eat and nothing to check.',
  },
  {
    kind: 'para',
    text: 'The craft’s last honesty is **setuid root**. Only root can write passwd and shadow — yet ordinary users must be able to change their own passwords, their shells, and their real names. The resolution is ch.8’s setuid lever, already priced there: passwd, chfn and chsh run setuid root, executing with root’s effective identity for exactly one narrow job. Passwd demands the old password first, then edits one entry and one field of it. That narrowness is the whole safety argument. It is why every setuid binary on a system is an audit item: the lever that lets a user touch root-owned files is one bug away from letting the user BE root, and a subverted setuid program has historically been the fastest escalator on the machine. 9.1’s least-privilege conscience is the standing review — the minimum rights, for the minimum time, and no more.',
  },
  {
    kind: 'figure',
    caption: 'The two account files. /etc/passwd and its seven fields — name, password, uid, gid, gecos, home, shell — with the password field highlighted as the pointer field; /etc/shadow and its nine — login, hash, lastchg, min, max, warn, inactive, expire, flag — with the hash field highlighted. The conventions band reads the second passwd field: x → the hash lives in shadow; * → the login is disabled; blank → no password required, the red flag. The bottom band: shadow is root-readable only, and passwd, chfn, chsh run setuid root.',
    svg: os92ShadowSvg(),
  },
  {
    kind: 'table',
    caption: 'The two account files — the field censuses.',
    head: ['the file', 'the field census', 'the count'],
    rows: [
      ['/etc/passwd', 'name · password · uid · gid · gecos · home · shell', 'seven fields, one line per user, world-readable'],
      ['/etc/shadow', 'login · hash · lastchg · min · max · warn · inactive · expire · flag', 'nine fields, root-readable only'],
    ],
  },
  {
    kind: 'table',
    caption: 'Reading field 2 of /etc/passwd — the three marks.',
    head: ['the mark', 'the meaning', 'the verdict'],
    rows: [
      ['x', 'the hash lives in /etc/shadow', 'the standard, healthy arrangement'],
      ['*', 'the login is disabled — no password will ever match it', 'the pseudo-account convention, safe by design'],
      ['blank', 'no password is required to log in', 'the red flag — fix it on sight'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The blank field is the red flag',
    text: 'Two colons in a row — an empty second field — is not a disabled account. It is an account with NO password. The asterisk disables; the blank invites. Auditing a system includes sweeping every passwd line for the blank, because one passwordless login is a door the login spoofer does not even need to spoof. And the oldest account-hygiene rule on the shelf is the same sentence: never have a user able to log in without a password.',
  },
  {
    kind: 'terms',
    items: [
      { term: '/etc/passwd', def: 'the world-readable mapping of usernames to identities — seven fields: name, password, uid, gid, gecos, home, shell.' },
      { term: '/etc/shadow', def: 'the root-readable-only store of the hashes and the aging clock — nine fields: login, hash, lastchg, min, max, warn, inactive, expire, flag.' },
      { term: 'gecos', def: 'the free-text real-name field of a passwd line — the office directory, commas and all.' },
      { term: 'setuid root', def: 'the setuid bit on an executable: whoever runs it executes with the owner’s identity — the lever that lets passwd, chfn and chsh edit root-owned files for one narrow job.' },
    ],
  },
  {
    kind: 'para',
    text: 'The practice craft now has its files, its marks, and its setuid discipline. What it lacks is the machinery that reads those files at login — the pluggable stack that turns one password check into four questions with four verdicts and one answer. That is the last engine, and it belongs to the final section.',
  },
]

// ---------------------------------------------------------------------------
// 92 part part-os92-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.2, part c — The Security Mechanism Census ====================
// Figure builder: THE PAM STACK (the four modules with their required/requisite verdicts) — used as this part’s body figure and in two exercise solutions.

function os92PamStackSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const mods: [string, string, string, boolean][] = [
    ['line 1', 'pam_securetty', 'required — keeps counting · verdict: PASS', false],
    ['line 2', 'pam_unix', 'required — keeps counting · verdict: PASS', false],
    ['line 3', 'pam_tally', 'required — keeps counting · verdict: PASS', false],
    ['line 4', 'pam_nologin', 'requisite — stops the count · verdict: FAIL', true],
  ]
  const modSvg = mods
    .map(([line, name, verdict, fail], i) => {
      const y = 46 + i * 78
      return `<rect x="30" y="${y}" width="350" height="58" rx="8" fill="${fail ? '#e2e8f0' : '#e2e8f0'}" stroke="${fail ? '#dc2626' : '#2563eb'}" stroke-width="${fail ? 1.8 : 1.4}"/>
  <text x="46" y="${y + 24}" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="46" y="${y + 44}" font-size="9.5" font-weight="${fail ? 700 : 400}" fill="${fail ? '#dc2626' : '#64748b'}" ${F}>${verdict}</text>
  <text x="368" y="${y + 24}" text-anchor="end" font-size="9" font-weight="700" fill="#d97706" ${F}>${line}</text>${
        i < 3
          ? `
  <line x1="205" y1="${y + 58}" x2="205" y2="${y + 74}" stroke="#d97706" stroke-width="1.6" marker-end="url(#os92paA)"/>`
          : ''
      }`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 414" role="img" aria-label="The PAM stack: four modules walked top to bottom — pam_securetty required with verdict pass, pam_unix required with verdict pass, pam_tally required with verdict pass, then pam_nologin requisite with verdict fail, drawn red. Right panels ledger the walk: required keeps counting, requisite stops the count; all four modules execute because the requisite is last; the three required modules accumulate their pass verdicts; the requisite failure aborts the login and the verdict is deny. The bottom band: login hands the question to PAM, PAM walks the stack, PAM returns one verdict." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os92paA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PAM STACK — FOUR MODULES, ONE VERDICT</text>

  ${modSvg}

  <rect x="404" y="46" width="328" height="104" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="568" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>THE CONTROL CENSUS</text>
  <text x="568" y="90" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>required — a failure is recorded, the walk keeps counting</text>
  <text x="568" y="106" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>requisite — a failure stops the count and aborts on the spot</text>
  <text x="568" y="126" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>sufficient — a success stops the stack happy (not used here)</text>

  <rect x="404" y="166" width="328" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="568" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE WALK, LEDGERED</text>
  <text x="568" y="210" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>all four modules execute — the requisite is last</text>
  <text x="568" y="226" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>the three required modules accumulate their pass verdicts</text>
  <text x="568" y="246" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" ${F}>the requisite failure aborts the login — the verdict is DENY</text>

  <rect x="404" y="282" width="328" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="568" y="302" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>THE PASS CANNOT RESCUE THE FAIL</text>
  <text x="568" y="322" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>three accumulated passes and one requisite failure — the failure wins</text>

  <rect x="28" y="354" width="704" height="48" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="376" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>THE FUNCTION BEHIND THE WALK — auth: can this user log in?</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>login hands the question to PAM · PAM walks the stack · PAM returns one verdict</text>
</svg>`
}

export const blocks92c: Block[] = [
  { kind: 'heading', text: 'The PAM Stack: Our Own Walk' },
  {
    kind: 'para',
    text: 'Why does the login program not simply read shadow and compare hashes? It could — and so could ssh, the screen saver, the mail server, and every other program that ever asked who is there. But picture every shop in town hiring its own private guard, each trained a different way. That was the naive answer — every program builds its own authentication — and it was the horror that motivated the design: a hundred hand-rolled password checks, each with its own bugs, none of them upgradable, and a new authentication scheme meaning a new edit to every program on the machine. The fix is **PAM** — pluggable authentication modules — a framework of shared libraries that the application hands the user to. The application asks PAM to perform a function; PAM walks a configured stack of modules and returns one verdict. And this is ch.8’s craft deepening: the login program you met there does its real authentication work through PAM, and the setuid tools of the last section consult it too.',
  },
  {
    kind: 'para',
    text: 'PAM answers four function types — auth (authenticate this user), account (is the account permitted this service), session (set up or tear down per-session work), and password (change the credential). The configuration lives in /etc/pam.d, one file per application, and each line has three fields: a function type, a **control argument**, and a module. Function and module work as a pair — the same module can behave differently per function, checking a password under auth and setting one under password. And the lines STACK: one function’s file runs several lines in order, with the control argument saying what each verdict is worth. The control census has three simple flags. sufficient: a success is enough — stop the stack happy. requisite: a failure is final — stop the stack now. required: the verdict is recorded and the walk keeps counting — a required failure dooms the outcome, but the remaining lines still run, so the caller learns only THAT the login failed, never WHICH line failed.',
  },
  {
    kind: 'para',
    text: 'Here is this lesson’s own stack — ours, composed for the walk, on banked ground. Four modules in order. pam_securetty (required) — root may log in only from terminals the policy trusts, the first gate a would-be administrator meets. pam_unix (required) — the classic password check against the hash store, the salt arithmetic of the last section doing its work. pam_tally (required) — the failed-attempt counter, the brake that makes brute force expensive. pam_nologin (requisite) — the maintenance lock, which fails whenever the system has declared that nobody logs in today. On this walk the first three pass and the fourth fails. What does PAM do? Can you guess before you read on?',
  },
  {
    kind: 'figure',
    caption: 'The PAM stack. The four modules walked top to bottom: pam_securetty, pam_unix, pam_tally — each required, each passing, the count continuing — and pam_nologin, the requisite, failing in red. The right panels ledger the walk: required keeps counting, requisite stops the count; all four modules execute because the requisite is last; the three required passes accumulate but cannot rescue the failure; the verdict is DENY.',
    svg: os92PamStackSvg(),
  },
  {
    kind: 'para',
    text: 'Walk it with the census. Line one: pam_securetty passes, and its flag is required — the pass is recorded, the count continues. Line two: pam_unix passes — required again; the passes accumulate. Line three: pam_tally passes — required again; three passes now sit on the ledger, and nothing in the census of required has stopped anything. Line four: pam_nologin fails, and its flag is requisite — a requisite failure stops the count and aborts immediately. But notice what the abort means here: pam_nologin is the LAST line, so by the time it fails, all four modules have executed. The three accumulated passes cannot rescue the stack — the requisite’s failure is decisive — so PAM returns DENY, and login refuses the session. That is the pinned walk word for word: all four execute; the requisite aborts after all four; the three required modules accumulate.',
  },
  {
    kind: 'algorithm',
    title: 'The PAM stack verdict — the walk',
    lines: [
      { code: 'line 1: pam_securetty (required) — verdict PASS', note: 'required keeps counting: the pass is recorded, the walk continues' },
      { code: 'line 2: pam_unix (required) — verdict PASS', note: 'the second required pass accumulates on the ledger' },
      { code: 'line 3: pam_tally (required) — verdict PASS', note: 'the third required pass accumulates; nothing has stopped the walk' },
      { code: 'line 4: pam_nologin (requisite) — verdict FAIL', note: 'the requisite stops the count: the failure aborts the login immediately' },
      { code: 'return DENY to the application', note: 'all four modules executed; the three accumulated passes cannot rescue a requisite failure' },
    ],
    note: 'The control census in one line: required keeps counting — requisite stops the count. Which flag a line carries is policy; what each flag does is mechanism — 9.1’s load-bearing split, returned at the login gate.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The PAM verdict.',
    steps: [
      'Take the stack as pinned: pam_securetty required, pam_unix required, pam_tally required, pam_nologin requisite — with the first three passing and the fourth failing.',
      'So, run lines one through three: each is required, so each verdict lands on the ledger and the walk continues — required never stops anything, pass or fail.',
      'Now, line four: pam_nologin fails under the requisite flag, and requisite means stop — the count ends here and the abort fires.',
      'Check the order: the requisite is the last line, so "stop here" and "run everything first" are the same statement — all four modules have executed, and the ledger reads three passes, one decisive failure.',
      'Hence the verdict: DENY — the three required passes accumulate, but accumulation is not a vote; the requisite failure wins, and login hands back the refusal.',
    ],
    answer: 'all four modules execute; the three required passes accumulate; the requisite failure aborts the login — PAM returns DENY.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why stacks at all',
    text: 'One check is one point of failure and one policy forced on every application. A stack composes: the secure-terminal rule, the password check, the attempt counter, and the maintenance lock are four independent modules, each replaceable without touching the others. Swap the password module for a biometric one, and the other three lines never notice. The stack is 9.1’s mechanism-versus-policy split worn as an interface: the flags are the mechanism, the file is the policy, and an administrator edits policy without ever rewriting mechanism.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'PAM (pluggable authentication modules)', def: 'a shared-library framework: the application hands authentication to a configurable stack of modules instead of building its own check.' },
      { term: 'control argument', def: 'the flag that says what a module’s verdict is worth: required keeps counting, requisite stops the count, sufficient stops it happy.' },
      { term: 'requisite', def: 'the abort flag — a failure returns immediately, and nothing after the line runs.' },
    ],
  },
  { kind: 'heading', text: 'The Defense Census' },
  {
    kind: 'para',
    text: 'A castle with a garrison, a wall, and a moat beats the castle with only a wall. That is **defense in depth** — more layers beat fewer layers, because any single layer can fail. With the threats priced, close with what a manager actually runs. The four-level chain from the opening returns here as the surveyor’s map — physical, network, operating system, application — and the human factor sits beside it. Even an authorized user can be duped, which is why education is on the checklist and why the strongest lock loses to a borrowed key. The census that follows is the standard checklist, and every item answers a row of the threat census opened at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'Virus protection is the signature and the heuristic. The **signature** defense scans for known patterns — the bytes that make up a known virus — and disinfects what it recognizes. Its honesty is that it knows only what it has seen. That is why **polymorphic** viruses, which change their bytes each time they copy, force the scanners toward families of patterns rather than single fingerprints. The **heuristic** defense watches behavior instead. A process opening an executable file for writing is suspicious unless it is a compiler, and code run in a watched sandbox reveals its intentions before it is allowed out unmonitored. The arms race between the two halves of that scanner is the census’s living edge — the defenders publish, the malware mutates, and the catalog grows.',
  },
  {
    kind: 'para',
    text: 'Auditing and logging are the record — and the record is a defense. Authentication failures and authorization failures tell the story of an attempt in progress: the same account missing its password all night is a dictionary attack writing its own confession. Accounting anomalies catch what the guards missed. One of the early UNIX break-ins was caught not by any guard at all but by an accountant’s eye on the billing logs — a mismatch too small to be anything but an intruder. The cost is honest: logging everything eats performance and floods the reader. So the craft is logging the suspicious selectively and reading the trail often — a log nobody reads is a diary, not a defense.',
  },
  {
    kind: 'para',
    text: 'Intrusion detection is the census of the unusual, and it comes in two temperaments. **Signature-based detection** matches known-bad patterns — the string that names a known attack against a UNIX system, the shape of a known exploit. It is precise, and it is blind to anything invented after its signatures were written — the **zero-day** gap. **Anomaly detection** builds a model of normal and flags the deviation: a daemon whose system-call pattern drifts, a user logging in at an hour they never use. It can catch the never-seen-before, but its model of normal is a guess. Benchmark it on an already-compromised system and the intrusion is learned as normal, and even a clean benchmark yields false alarms. The false-alarm arithmetic is the census’s warning: at a million audit records a day, even a tiny false-alarm rate buries the one real intrusion in a heap of noise, and an administrator buried in alarms learns to ignore them. So a low false-alarm rate is a usability requirement, not a luxury.',
  },
  {
    kind: 'para',
    text: 'The **firewall** is the perimeter: a computer, appliance, or router between the trusted and the untrusted, limiting access by source and destination address, by port, and by direction, and logging every connection it passes. Its best-known topology is the **DMZ** — the demilitarized zone, a semitrusted band between the Internet and the company machines, where the public servers live. The connections flow Internet → DMZ and company → Internet, but never DMZ → company. So a broken web server still cannot reach the payroll database, and the database server sits behind a wall even its own public face cannot cross. The firewall’s honesty is what it cannot do. It stops nothing that tunnels inside an allowed protocol — the smash that rides an allowed HTTP connection through the open port. It is as vulnerable to flooding as anything else on the wire. And its classic blind spot is **spoofing** — the packet wearing a trusted address that the rule trusts.',
  },
  {
    kind: 'para',
    text: '**System hardening** is the quietest defense and the cheapest: patch, and remove doors. Every unpatched bug is a public fact — the vendor’s advisory names the hole, and the attacker reads advisories too — and every enabled service is a surface where a bug can answer. Hardening is the practice of applying patches promptly and disabling every service the machine does not need, keeping secure by default true after installation. Least services, least privilege, least doors. It is 9.1’s conscience again, worn at the machine-room scale — the minimum rights, for the minimum time, on every machine on the floor.',
  },
  {
    kind: 'table',
    caption: 'The defense census — the checklist every OS runs.',
    head: ['the defense', 'the mechanism', 'the census line'],
    rows: [
      ['Virus protection', 'the signature + the heuristic', 'scan for known patterns; watch behavior for the unknown'],
      ['Auditing and logging', 'the record of events', 'authentication and authorization failures tell the story — if anyone reads it'],
      ['Intrusion detection', 'signature vs anomaly', 'known-bad patterns vs a model of normal — the zero-day gap is the boundary'],
      ['The firewall', 'the perimeter and the DMZ', 'Internet → DMZ allowed; DMZ → company refused; nothing tunneled is free'],
      ['System hardening', 'patches, least services', 'every disabled service is a surface removed — secure by default, kept true'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DMZ is compartmentalization',
    text: '9.1’s protection chapter met compartmentalization as a principle — subvert one component and another fence still holds — and the DMZ is its network face. The public server is expected to be broken some day, so it lives in the band where breaking it buys nothing. The same principle returns one level up in 9.3, where the fence becomes the virtual machine — and the deployment story hands onward to the Cloud Computing shelf, the book’s declared doorstep.',
  },
  { kind: 'heading', text: 'Close: The Checklist Every System Runs' },
  {
    kind: 'para',
    text: 'Read the lesson back as a checklist, because that is what it is. Name the violation — read, modify, destroy, use, or block — and you know what the attacker is after. Name the program threat — trojan, trap door, login spoofer, overflow, virus, worm — and you know how it arrives. Price the smash: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input is 16 bytes of overflow, the smash span is 80, and a 64-bit canary prices the blind guess at $2^{64}$ = 18,446,744,073,709,551,616. Price the salt: 65,536 variants per password, and a 10,000-word dictionary against 3 stored hashes costs 10,000 trials unsalted and 1,966,080,000 salted — a 196,608× multiplier. Walk the stack: required keeps counting, requisite stops the count, and the four-module walk ends DENY with all four modules executed. Then run the defense census, in depth, and read the logs.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines keep this whole ground alive, and this seat serves the named syllabus line nearly word for word — security: program threats, system and network threats, cryptography, user authentication. Program threats are the census of this lesson’s second section. The system and network threats are the worm, the scan, and the flood. Cryptography is the declared census of the fifth section. User authentication is the salt engine, the two account files, and the PAM walk. Lesson 9.1 carried the earlier half of the same line — protection and the access matrix — and the virtual-machines line is 9.3’s, where the fence becomes the machine. A chapter that can price an attack to the byte and a defense to the guess is ready for both halves of its examination.',
  },
  {
    kind: 'formula',
    name: 'The canary guess space',
    latex: '2^{64} = 18\\,446\\,744\\,073\\,709\\,551\\,616',
    note: 'the blind-guess space of a 64-bit stack canary — one random value standing between the smash and the return address.',
  },
  {
    kind: 'formula',
    name: 'The smash span',
    latex: '80 - 64 = 16 = 8 + 8',
    note: 'the 80-byte input against the 64-byte buffer: 16 bytes of overflow — the saved frame pointer and the return address, 8 bytes each.',
  },
  {
    kind: 'formula',
    name: 'The salt multiplier',
    latex: '10{,}000 \\times 3 \\times 65{,}536 = 1\\,966\\,080{,}000',
    note: 'the salted dictionary price against 3 stored hashes — 196,608 times the unsalted 10,000-trial sweep (3 × 65,536 = 196,608).',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An intruder plants a small daemon on the office billing machine. From that night on, the machine quietly serves files to strangers while the office pays the electricity. Under the five-violation census, what exactly happened?',
        options: [
          'A breach of confidentiality — the machine’s data was read without authorization.',
          'A breach of integrity — the machine’s data was modified without authorization.',
          'A theft of service — the machine’s resources are used without authorization, and the owner pays.',
          'A breach of availability — the machine’s data was destroyed without authorization.',
          'A denial of service — the strangers blocked the office’s legitimate use of the machine.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census line: theft of service is unauthorized USE of resources — the daemon spends the machine’s compute, storage, and bandwidth on strangers, and the bill lands on the owner. Option 0 fails because nothing was read out: the violation is not disclosure but consumption — reading data would be confidentiality’s breach. Option 1 fails because nothing was modified: the books are intact. Option 3 fails because nothing was destroyed: availability’s breach is unauthorized DESTRUCTION of data, and every record still sits on the disk. Option 4 fails on direction: denial of service BLOCKS legitimate use — and here the machine still serves its owners perfectly. It merely serves strangers too.',
      },
      {
        q: 'A function’s frame holds a 64-byte buffer, the saved frame pointer 8 bytes above it, and the saved return address 8 bytes above that. An attacker feeds an 80-byte input through an unbounded copy. What does the smash arithmetic say?',
        options: [
          'The return address sits at offset 64, and the 16-byte overflow runs 8 bytes past the end of the frame.',
          'The saved frame pointer absorbs the whole 16-byte overflow, and the return address survives untouched.',
          'The return address sits at offset 72, and the overflow covers only the return address itself.',
          'The return address sits at offset 80 — the byte past the frame’s top — so the overflow never reaches it.',
          'The return address sits at offset 72, and the 16-byte overflow covers exactly the saved frame pointer and the return address — the smash span is 80.',
        ],
        answer: 4,
        explain:
          'Option 4 is the pinned arithmetic: 80 bytes of input against a 64-byte buffer overflow by 80 − 64 = 16, and those 16 bytes land on exactly two slots — the saved frame pointer at offsets 64–71 and the saved return address at 72–79 — so the smash span is 80. Option 0 misplaces the address: offset 64 is the saved frame pointer’s home; the return address begins 8 bytes higher, at 72, and the overflow stops exactly at the frame’s top rather than past it. Option 1 forgets the second slot: 8 of the 16 bytes cover the frame pointer, but the other 8 climb onto the return address — that is the whole point of the smash. Option 2 keeps the offset but loses the coverage: the overflow is 16 bytes wide, not 8 — it takes both slots. Option 3 pushes the return address one slot too high: offset 80 is the first byte PAST the return address — the boundary where the smash stops.',
      },
      {
        q: 'A cracker owns a 10,000-word dictionary and a stolen file of 3 password hashes, each hashed with a random 16-bit salt. What are the unsalted and salted prices of covering all three accounts?',
        options: [
          '10,000 trials unsalted and 30,000 trials salted — the salt merely triples the work.',
          '10,000 trials unsalted and 65,536 trials salted — the salt adds one password’s worth of variants.',
          '30,000 trials unsalted and 1,966,080,000 trials salted — the unsalted sweep must repeat once per account.',
          '10,000 trials unsalted and 1,966,080,000 trials salted — 10,000 words × 3 hashes × 65,536 salts.',
          '10,000 trials unsalted and 196,608 trials salted — the multiplier applies once, not per account.',
        ],
        answer: 3,
        explain:
          'Option 3 is the pinned ledger. Unsalted, identical passwords hash identically, so one sweep of the 10,000-word dictionary answers every stored copy of every dictionary word — 10,000 trials, once, for the whole file. Salted, each account’s hash sits under its own random salt drawn from 65,536 variants, so covering all three accounts costs 10,000 × 3 × 65,536 = 1,966,080,000 trials. Option 0 sells the salt catastrophically short: tripling to 30,000 ignores the 65,536-wide salt space entirely. Option 1 prices one salt for one password, forgetting both the dictionary width and the other two accounts. Option 2 double-charges the wrong side: the unsalted sweep needs no repetition — that is exactly its weakness, one pass covers every account. Option 4 mistakes the multiplier for the total: 196,608 (= 3 × 65,536) is how many TIMES the attack multiplies, not the trial count.',
      },
      {
        q: 'A login stack reads pam_securetty(required, pass) → pam_unix(required, pass) → pam_tally(required, pass) → pam_nologin(requisite, fail). What is PAM’s walk, and what verdict does login receive?',
        options: [
          'The requisite stops everything at once, so pam_securetty, pam_unix and pam_tally never run; verdict DENY.',
          'All four modules execute; the three required modules accumulate their pass verdicts; the requisite failure aborts the login; verdict DENY.',
          'The three required passes outweigh the one requisite failure by majority; verdict ALLOW.',
          'The requisite demotes itself to a warning when every required module has passed; verdict ALLOW.',
          'The stack short-circuits at the first required pass — one pass is sufficient; verdict ALLOW without running the rest.',
        ],
        answer: 1,
        explain:
          'Option 1 is the control census at work. Required keeps counting — a required module’s verdict is recorded and the walk continues regardless — so the first three modules run, pass, and accumulate. The requisite is what stops the count: pam_nologin fails, and a requisite failure aborts immediately — but the requisite sits LAST, so by then all four modules have executed; the verdict is DENY. Option 0 invents a skip: the requisite aborts what comes AFTER it, and nothing comes after — the three required modules have already run. Option 2 treats the stack as a vote: passes do not outweigh a requisite failure; accumulation is a ledger, not a majority. Option 3 invents a demotion: requisite means requisite — there is no downgrade to a warning. Option 4 confuses required with sufficient: sufficient is the success-stops-the-stack flag, and no module in this stack carries it.',
      },
      {
        q: 'Auditing the account files of a Linux box, you find a login whose second field in /etc/passwd is x. What does the mark mean, and where is the real secret?',
        options: [
          'The hash lives in /etc/shadow, which is root-readable only — the standard, healthy arrangement.',
          'The login is disabled outright — the asterisk convention wearing a disguise.',
          'No password is required to log in — the red-flag blank wearing a disguise.',
          'The clear password itself is stored in the second field of /etc/passwd, lightly encoded.',
          'The account’s password has expired and the login is frozen until an administrator resets it.',
        ],
        answer: 0,
        explain:
          'Option 0 reads the convention honestly: x in field 2 of /etc/passwd means the hash is not here — it lives in the corresponding entry of /etc/shadow, the file only root can read. Option 1 confuses the marks: the disabled convention is the asterisk * — x is the healthy pointer, not a lock. Option 2 confuses the marks the other way: the no-password red flag is a BLANK second field (two colons in a row), which must never survive an audit. Option 3 is backwards on two counts: field 2 never holds a clear password, and no field anywhere stores the password itself — the stored value is a salted hash, which cannot be inverted. Option 4 invents expiry: aging lives in shadow’s later fields — lastchg, min, max, warn, inactive, expire — and x says nothing about any of them.',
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
            q: 'Classify the five night-shift incidents at a small mail host under the five-violation census: (a) a stranger copies the client list; (b) a rival edits the price table; (c) a vandal wipes the spool; (d) a squatter runs a file den from the host; (e) a flood of requests stalls the queue for everyone.',
            solution: [
              'Take the census in hand — five rows, five verbs: confidentiality READ, integrity MODIFY, availability DESTROY, service USE, denial of service BLOCK.',
              'So, incident (a): the client list was copied without authorization — unauthorized reading, a breach of confidentiality.',
              'Now, incident (b): the price table was edited — unauthorized modification, a breach of integrity.',
              'So, incident (c): the spool was wiped — unauthorized destruction, a breach of availability.',
              'Check incident (d): the squatter consumes the machine’s storage and cycles for strangers — unauthorized use, theft of service.',
              'Hence incident (e): the flood keeps legitimate users out of the queue — denial of service, the blocking of legitimate use.',
            ],
            answer: '(a) breach of confidentiality · (b) breach of integrity · (c) breach of availability · (d) theft of service · (e) denial of service.',
          },
          {
            q: 'Price the smash: a 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that, and an 80-byte input through an unbounded copy. What overflows, by how much, and what does the canary cost the attacker?',
            solution: [
              'Take the geometry: the buffer owns offsets 0–63; the saved frame pointer owns the next 8 bytes, offsets 64–71; the saved return address owns the next 8, offsets 72–79.',
              'So, the input is 80 bytes against 64 legal bytes: 80 − 64 = 16 bytes of overflow.',
              'Now, match the 16 bytes to the frame: 8 bytes land on the saved frame pointer and 8 land on the saved return address — the smash span is 80, the whole of the two control slots.',
              'Check the prize: overwriting the return address means the function returns to an address the attacker chose — control of the program counter, running with the privileges of the smashed process.',
              'Hence the canary’s price: a 64-bit random value checked on return must be guessed blind, and the blind space is $2^{64}$ = 18,446,744,073,709,551,616 — guess wrong and the process dies before the return is taken.',
            ],
            answer: '16 bytes of overflow = the saved frame pointer + the return address; the smash span is 80; a 64-bit canary demands $2^{64}$ = 18,446,744,073,709,551,616 blind guesses.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Work the salt ledger: two accounts share one password, and each hash was salted with an independent 16-bit salt. A cracker with a 10,000-word dictionary wants every account in a stolen file of 3 hashes. Price the unsalted sweep, the salted cover, and the multiplier.',
            solution: [
              'Take the salt space: a 16-bit salt has $2^{16}$ = 65,536 possible values, so the same password hashes differently under each of the 65,536 variants.',
              'So, the unsalted sweep: identical passwords hash identically, so one pass of the dictionary — 10,000 trials — matches every stored copy of every dictionary word in the file.',
              'Now, the salted cover: to be sure of all three accounts regardless of which salt each drew, the cracker must hash every word under every salt for every target: 10,000 × 3 × 65,536 = 1,966,080,000 trials.',
              'Check the multiplier: 1,966,080,000 ÷ 10,000 = 196,608 = 3 × 65,536 — the salt multiplies the attack by 196,608, not by any small number.',
              'Hence the design honesty: the salt is stored in the clear beside the hash — its job is not secrecy but difference, and difference is what destroys the one-cheap-sweep economics.',
            ],
            answer: 'unsalted 10,000 trials; salted 1,966,080,000 trials; the multiplier is 196,608 = 3 × 65,536.',
          },
          {
            q: 'Walk the login stack: pam_securetty (required), pam_unix (required), pam_tally (required), pam_nologin (requisite). The first three pass and the fourth fails. Which modules execute, what does each control flag do with its verdict, and what does login receive?',
            solution: [
              'Take the stack in order: pam_securetty first, then pam_unix, then pam_tally, then pam_nologin — the walk is top to bottom, one module per line.',
              'So, module one: pam_securetty is required and passes — required keeps counting, so the pass is recorded and the walk continues to pam_unix.',
              'Now, modules two and three: pam_unix and pam_tally are also required — their passes accumulate the same way; nothing in the census of required stops a walk, pass or fail.',
              'Check module four: pam_nologin is requisite and fails — requisite stops the count: the failure aborts immediately; and since the requisite is last, all four modules have by now executed.',
              'Hence the verdict: three accumulated passes cannot rescue a requisite failure — PAM returns DENY, and login refuses the session.',
            ],
            answer: 'all four modules execute; the three required passes accumulate; the requisite failure aborts the login — PAM returns DENY.',
            figures: [
              {
                caption: 'The four-module stack drawn for this exact walk: pam_securetty, pam_unix and pam_tally passing under the required flag — each verdict recorded, the count continuing — and pam_nologin failing under the requisite flag that stops the count. The right-hand panels ledger the census: required keeps counting, requisite stops the count, and the walk ends DENY because the three accumulated passes cannot rescue the requisite failure.',
                svg: os92PamStackSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The account audit. (a) List the seven fields of /etc/passwd and the nine of /etc/shadow, in order. (b) The auditor finds x, *, and blank in three second fields of /etc/passwd — give each mark its verdict. (c) Why must passwd, chfn and chsh run setuid root, and why does that not hand users the keys?',
            solution: [
              'Take the passwd census first: seven fields, colon by colon — name, password, uid, gid, gecos, home, shell.',
              'So, the shadow census: nine fields — login, hash, lastchg, min, max, warn, inactive, expire, flag — the hash and the aging clock live there, root-readable only.',
              'Now, the three marks: x is the healthy pointer — the hash lives in shadow; * is the lock — the login is disabled, and no password will ever match; blank is the red flag — NO password is required, and it must be fixed on sight.',
              'Check the setuid question: only root can write passwd and shadow, yet ordinary users must change their own passwords, shells, and real names — so passwd, chfn and chsh are setuid root, running with root’s effective identity for one narrow job.',
              'Hence the discipline: passwd demands the old password first and edits one entry, one field — the narrowness is the safety argument, and it is why every setuid binary on a system is an audit item.',
            ],
            answer: 'seven: name, password, uid, gid, gecos, home, shell; nine: login, hash, lastchg, min, max, warn, inactive, expire, flag; x → hash in shadow, * → login disabled, blank → no password (fix it); the tools run as root only for their one narrow edit.',
          },
          {
            q: 'The administrator re-cuts the login stack, moving pam_nologin (requisite) from the last line to the FIRST line, with pam_securetty, pam_unix and pam_tally (all required) after it. The requisite still fails. What changes in the walk, what does each module still contribute, and what is the verdict?',
            solution: [
              'Take the new order: pam_nologin (requisite) now leads; pam_securetty, pam_unix and pam_tally (required) follow it.',
              'So, line one: the requisite fails — and a requisite failure stops the count immediately, so the walk aborts at line one.',
              'Now, the consequence for the rest: pam_securetty, pam_unix and pam_tally never execute at all — in the original stack they ran because the requisite came last; order, not kindness, protected them.',
              'Check the verdict: it is still DENY — but the observable difference is the walk’s length: four modules ran before, one runs now.',
              'Hence the design lesson: required is the flag for verdicts you want recorded whatever happens; requisite is the flag for gates you want enforced before anything else runs — the maintenance lock belongs at the door, not in the coat room.',
            ],
            answer: 'the requisite now aborts at line one; the three required modules never run; the verdict is still DENY.',
            figures: [
              {
                caption: 'The stack with its census panels: in the original order all four modules execute and the requisite aborts only at the last line — the three required passes accumulate first. This solution’s reorder puts the requisite failure at the head, so the count stops before pam_securetty, pam_unix and pam_tally ever run — the same DENY, reached one module earlier.',
                svg: os92PamStackSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 93 part part-os93-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.3, part a — Virtual Machines: the Manager Managed ====================
// Figure builders: THE TYPE LADDER (the three hypervisor placements) + THE BUILDING BLOCKS (trap-and-emulate, popf, binary translation, VT-x/AMD-V).

function os93TypeLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const colX = [26, 278, 530]
  const titleBands = colX
    .map(
      (x, i) =>
        `<rect x="${x}" y="40" width="204" height="26" rx="6" fill="#2563eb"/>
  <text x="${x + 102}" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${
          ['TYPE 0 — FIRMWARE PARTITION', 'TYPE 1 — BARE-METAL', 'TYPE 2 — HOSTED'][i]
        }</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 392" role="img" aria-label="The type ladder: three hypervisor types over one shared hardware band. Type 0, the firmware partition — guests one per partition on dedicated CPUs, memory and I/O; the hypervisor encoded in firmware and loaded at boot; the creation fails if the two vCPUs are not free; named witnesses IBM LPAR and Oracle LDOM. Type 1, bare-metal — the guests are whole operating systems; the hypervisor is a special-purpose OS on the metal whose processes are guest operating systems; named witnesses Xen, Hyper-V, KVM and vSphere ESXi. Type 2, hosted — the guest is a whole OS with its own virtual hardware; the VMM an ordinary application; the host OS runs it like any other process; named witnesses VirtualBox and VMware Workstation." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TYPE LADDER — THREE PLACEMENTS OF THE MANAGER</text>

  ${titleBands}

  <rect x="26" y="76" width="204" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="38" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guests — one per partition</text>
  <text x="38" y="110" font-size="10" fill="#334155" ${F}>on dedicated resources: CPUs,</text>
  <text x="38" y="126" font-size="10" fill="#334155" ${F}>memory, I/O — carved at boot</text>
  <text x="38" y="142" font-size="10" fill="#64748b" ${F}>each is a native OS on its slice</text>

  <rect x="26" y="172" width="204" height="108" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="38" y="192" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the hypervisor — encoded in</text>
  <text x="38" y="208" font-size="10" fill="#334155" ${F}>firmware, loaded at boot;</text>
  <text x="38" y="224" font-size="10" fill="#334155" ${F}>hardware does the partitioning</text>
  <text x="38" y="250" font-size="10" font-weight="700" fill="#dc2626" ${F}>creation FAILS if the two</text>
  <text x="38" y="266" font-size="10" font-weight="700" fill="#dc2626" ${F}>vCPUs are not free</text>

  <rect x="278" y="76" width="204" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="290" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guests — whole operating</text>
  <text x="290" y="110" font-size="10" fill="#334155" ${F}>systems, kernel and all, each</text>
  <text x="290" y="126" font-size="10" fill="#334155" ${F}>believing it owns the machine</text>
  <text x="290" y="142" font-size="10" fill="#64748b" ${F}>multiple OSes on one box</text>

  <rect x="278" y="172" width="204" height="108" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="290" y="192" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the hypervisor — a special-</text>
  <text x="290" y="208" font-size="10" fill="#334155" ${F}>purpose OS on the metal; its</text>
  <text x="290" y="224" font-size="10" fill="#334155" ${F}>processes are guest OSes —</text>
  <text x="290" y="240" font-size="10" fill="#334155" ${F}>the data-center OS</text>
  <text x="290" y="266" font-size="10" font-weight="700" fill="#d97706" ${F}>the OS runs INSIDE the VMs</text>

  <rect x="530" y="76" width="204" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guest — a whole OS with</text>
  <text x="542" y="110" font-size="10" fill="#334155" ${F}>its own virtual hardware</text>

  <rect x="530" y="132" width="204" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="150" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the VMM — an ordinary</text>
  <text x="542" y="166" font-size="10" fill="#334155" ${F}>application, with a window</text>

  <rect x="530" y="188" width="204" height="92" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="206" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the host OS — Linux, Windows,</text>
  <text x="542" y="222" font-size="10" fill="#334155" ${F}>macOS: it runs the VMM like</text>
  <text x="542" y="238" font-size="10" fill="#334155" ${F}>any other process — the host</text>
  <text x="542" y="254" font-size="10" fill="#334155" ${F}>does not know what happens</text>
  <text x="542" y="270" font-size="10" fill="#334155" ${F}>inside the VMM</text>

  <rect x="26" y="288" width="708" height="34" rx="6" fill="#2563eb"/>
  <text x="380" y="309" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${halo} ${F}>the hardware — CPU · memory · I/O</text>

  <line x1="26" y1="336" x2="734" y2="336" stroke="#94a3b8" stroke-width="1.2"/>

  <text x="128" y="358" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>IBM LPAR · Oracle LDOM</text>
  <text x="128" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the firmware partition — dedicated</text>
  <text x="380" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>Xen · Hyper-V · KVM · vSphere ESXi</text>
  <text x="380" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the bare-metal hypervisor</text>
  <text x="632" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>VirtualBox · VMware Workstation</text>
  <text x="632" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the hosted application</text>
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
    const stroke = danger ? '#dc2626' : '#2563eb'
    const fill = danger ? '#e2e8f0' : '#e2e8f0'
    const chipBoxes = chips
      .map((c, i) => {
        const cx = 430 + i * 110
        const cstroke = [danger ? '#dc2626' : '#d97706', '#2563eb', '#059669'][i]
        return `<rect x="${cx}" y="${y + 38}" width="84" height="44" rx="7" fill="${danger ? '#e2e8f0' : fill}" stroke="${cstroke}" stroke-width="1.4"/>
  <text x="${cx + 42}" y="${y + 56}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${c[0]}</text>
  <text x="${cx + 42}" y="${y + 71}" text-anchor="middle" font-size="9.5" fill="#334155" ${halo} ${F}>${c[1]}</text>`
      })
      .join('\n  ')
    const arrows = [0, 1]
      .map(i => {
        const x1 = 516 + i * 110
        const x2 = 536 + i * 110
        return `<line x1="${x1}" y1="${y + 60}" x2="${x2}" y2="${y + 60}" stroke="${danger ? '#dc2626' : '#7c3aed'}" stroke-width="1.8" marker-end="url(#os93b${danger ? 'R' : 'A'})"/>`
      })
      .join('\n  ')
    const textLines = lines
      .map((l, i) => `<text x="80" y="${y + 44 + i * 16}" font-size="10" fill="#334155" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="26" y="${y}" width="708" height="100" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${danger ? 1.5 : 1.3}"/>
  <circle cx="52" cy="${y + 50}" r="15" fill="#7c3aed"/>
  <text x="52" y="${y + 54.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>${n}</text>
  <text x="80" y="${y + 24}" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${title}</text>
  ${textLines}
  ${chipBoxes}
  ${arrows}
  ${danger ? `<text x="527" y="${y + 52}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626" ${halo} ${F}>×</text>` : ''}`
  }
  return `<svg viewBox="0 0 760 514" role="img" aria-label="The building blocks of virtualization in four bands. Band one, trap-and-emulate: the guest kernel tries privilege, the VMM traps and emulates it, control returns — fidelity kept. Band two, the x86 honesty: popf in user mode sets only some flags and raises no trap — the VMM never gains control. Band three, binary translation, the 1998 VMware answer: the VMM scans the guest code, rewrites the special instructions, caches the translations. Band four, hardware virtualization: Intel VT-x and AMD-V give root and nonroot modes — the guest runs in nonroot, a privileged try exits to root, the trap is real again. The footer runs the arc: trap-and-emulate, then binary translation, then the hardware making the traps real." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93bA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
    <marker id="os93bR" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE BUILDING BLOCKS — FROM THE CLASSIC TRAP TO THE REAL ONE</text>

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

  <rect x="26" y="470" width="708" height="36" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="380" y="493" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155" ${F}>trap-and-emulate (the classic) → binary translation (the x86 workaround, 1998) → Intel VT-x · AMD-V (the traps made real again)</text>
</svg>`
}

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

export const blocks9Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: 'Think of a toy box that could hold only one toy. This book began with a computer like that: a machine that could run only one program. It has arrived somewhere new. Today one machine can be many machines at once, for guests that must not touch each other, behind a boundary the earlier chapters kept approaching without naming it. Chapter 9 spent three seats drawing that boundary from three sides. Seat 9.1 drew the law — **protection**, the internal body of rules for what a running process may do to the system’s own objects, written as an access matrix that reads two ways. Seat 9.2 drew the war — **security**, the external fight over confidentiality, integrity, availability, service and access, fought with canaries, salts and a login stack that counts its verdicts. Seat 9.3 drew the recursion — the manager managed, a hypervisor presenting the machine to operating systems the way the operating system presents it to processes. This lesson is the unit’s closing move. It gathers the engine-verified flagships. It draws the map with every bridge named. It traces the three bloodlines. It reprices the honest trades. And then it demands evidence — a self-test ladder you climb cold, a drill week that splits keepers from forgettables, and a doorstep into chapter 10, where the whole book waits to be said on one page.',
  },
  {
    kind: 'para',
    text: 'A completion review owes you honesty about its own shape. So here is the route before you travel it. First the census. The three flagships come back exactly as the engine verified them, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map. Three lines, walked edge by edge, with the four bridges from chapters 1, 2, 6 and 8 named on the nodes they feed. Third the three bloodlines — mechanism versus policy, least privilege, the manager managed. They are the unit’s logic, as opposed to its geography. Fourth the honest trades, repriced in full sentences: the column against the row, the canary against the overflow, the machine against the fence, the type ladder priced rung by rung. Fifth the self-test ladder. Six engines across three rungs, spanning all three seats, with the cousin arithmetic worked in front of you. Sixth the spaced-repetition week. It tells you what to re-derive and what you may merely re-name. And last the doorstep to chapter 10, the synthesis that closes the book.',
  },
  {
    kind: 'para',
    text: 'Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map. Remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder and the exercise sets. No notes. Grade against the keys, and not against the feeling of having understood. Pass three, spread across the week: the drill plan. Keepers get re-derived from nothing. Forgettables merely get re-named. The review is deliberately the unit’s hardest lesson. It is the only one that asks you to produce rather than recognize. That is the same standard the examination will apply. You apply it first, while there is still time to repair what it finds.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**9.1 — the law: domains and the access matrix.** The goals census: protection is the internal job — the body of rules for what a running process may do to the system’s own objects. Security is the external war. Mechanism versus policy is the load-bearing split — the mechanism enforces, the policy decides. Least privilege (need-to-know) grants the minimum rights the task needs and revokes them when done. The ring census: x86 defines four rings 0 through 3, and mainstream systems use two — kernel ring 0, user ring 3. The ring law says ring $i$ provides a subset of the functionality of ring $j$ for any $j < i$. The crossings are gates, and a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates — 4 syscall gates plus 1 trap gate. The roster, our own: D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer, over ledger.txt, rates.txt, invoice.txt, the tape drive and the log stream — 20 cells, 14 non-empty. D4 shares D1’s rights on ledger.txt and rates.txt and is strictly wider on the tape (D1 append only, D4 read and append). The writers of rates.txt are D1 and D4, the appenders of the log stream D3 and D4. The two readings: the ACL columns count 4, 4, 2, 2, 2 and the capability rows 3, 3, 4, 4 — the same fourteen two ways. The portals: copy is legal only where transfer sits in the cell, switch only where switch sits; the switch is a capability-list rebind with zero hardware crossings. Revocation: without indirection, worst case all 14 non-empty cells; with back-pointers, the single entry.',
      '**9.2 — the war: threats and the mechanism census.** The five violations: confidentiality (unauthorized reading), integrity (unauthorized modification), availability (unauthorized destruction), theft of service (unauthorized use), denial of service (blocking legitimate use). Threat is the potential; attack is the attempt. The program threats: trojan horse, trap or back door, login spoofer, buffer overflow, virus (attaches, needs a host), worm (walks on its own, needs none). The smash arithmetic, our own: a 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — offset 72. An 80-byte input overflows by 16 bytes, the saved FP plus the return address — span 80. The 64-bit canary charges $2^{64} = 18,446,744,073,709,551,616$ blind guesses. The salt arithmetic: a 16-bit salt gives 65,536 variants per password. A 10,000-word dictionary against 3 stored hashes costs 10,000 trials unsalted but $10{,}000 \\times 3 \\times 65{,}536 = 1{,}966{,}080{,}000$ salted — a 196,608-fold multiplier. The practice census: /etc/passwd seven fields, /etc/shadow nine, the shadow file root-readable only, passwd, chfn and chsh running setuid root, and the four-module PAM stack — three required modules that pass and a requisite that fails fast after all four executed.',
      '**9.3 — the recursion: the manager managed.** The definition census: virtualization is one machine presented as many (or many as one), the hypervisor provides the guest an interface identical to the bare machine, and Popek and Goldberg named the formal requirements in 1974. The building block: trap-and-emulate — with the x86 honesty that popf does not trap in user mode, so pure trap-and-emulate failed until binary translation (the 1998 answer) rewrote the guest’s privileged instructions, and Intel VT-x and AMD-V later made the traps real again. The type ladder: type 0 the firmware partition (IBM LPAR, Oracle LDOM — dedicated, creation fails if the two vCPUs are not free and unallocated), type 1 the bare-metal hypervisor (Xen, Hyper-V, KVM, vSphere/ESXi), type 2 the hosted hypervisor (VirtualBox, VMware Workstation and Fusion, Parallels). The overcommit ledger, our own: a 16-GB host runs three guests configured for 8 GB each — 24 GB against 16 GB, ratio 1.5 — and with 25% of each guest’s resident memory identical, the 3 × 2 GB shared down to one copy saves 4 GB. The mode crossings: a type-2 guest syscall round trip is 2 forward crossings times 2 directions — 4. The container census: the fence is namespaces (pid, net, mnt, uts, ipc, user) plus cgroups (CPU, memory, IO) around a process, with no guest kernel to boot. And the 5-layer image walk ends in the fresh 6th copy-on-write layer.',
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: three seats, three engine-verified flagships, three one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['9.1 · the law', 'the 4×5 roster — 20 cells, 14 non-empty; ACL columns 4,4,2,2,2 against capability rows 3,3,4,4; the transfer walk and the 5-gate arithmetic', 'one matrix. Read it the column way and the row way — the same fourteen counted twice, and the policy fills what the mechanism enforces.'],
      ['9.2 · the war', 'the smash (offset 72, span 80, the $2^{64}$ canary) beside the salt (65,536 variants, the 196,608× multiplier); passwd 7 fields, shadow 9, the PAM stack', 'five violations, a census of threats, and mechanisms that price the attacker’s arithmetic instead of wishing it away'],
      ['9.3 · the recursion', 'the overcommit ledger (24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving) beside the 5-layer walk into the 6th COW layer; the 4-crossing round trip', 'the manager managed one level up — and the lighter fence that shares the kernel it never boots'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The unit census as one shelf. Chapter 8’s practice pole stands at the left doorpost and hands the boundary to the three seat cards. 9.1’s matrix roster comes with the two readings and the 5-gate walk. 9.2’s smash and salt arithmetic comes with the passwd/shadow censuses and the PAM stack. 9.3’s overcommit ledger comes with the layer walk, the fence and the type ladder. And chapter 10’s synthesis stands at the right doorpost with the manager on one page, the craft census and the two doorsteps.',
    svg: os9RCensusSvg(),
  },
  {
    kind: 'para',
    text: 'Read the three rows together and a shared anatomy appears. Every seat ends in arithmetic that fits on one line. 9.1: fourteen non-empty cells counted two ways. 9.2: offset 72, span 80, the salt’s 65,536 variants and the 196,608× multiplier. 9.3: ratio 1.5 with the 4-GB saving and the 4-crossing round trip. Every seat owns a census before it owns an opinion — the violations, the threats, the types. And every census in the unit is our own: the D1-through-D4 roster, the smash geometry, the three-guest ledger, the five-layer image. None of them is borrowed from the books the engine banked as reference. And every seat pays the earlier chapters back. Chapter 1’s dual-mode bit returns twice — once as the ring ladder, once as the hypervisor’s problem. Chapter 2’s uid returns as the domain. Chapter 6’s page tables return as the guest’s shadow tables. Chapter 8’s /etc returns as the shadow file. That is what a capstone unit is for — not new machinery so much as the old machinery, seen from the boundary.',
  },
  {
    kind: 'formula',
    name: 'The overcommit ratio in one line',
    latex: '\\text{ratio} = \\frac{\\text{configured}}{\\text{physical}}',
    note: 'with 9.3’s ledger: 24 GB configured over 16 GB physical gives 1.5 — the honest lever behind cloud oversubscription, once the 4-GB dedup saving is banked. The self-test’s cousin prices 32 GB over 24 GB by the same division. The method transfers; the number does not.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One boundary, three sides',
    text: 'The unit is one question toured through three rooms, and each room answers the side of the question the previous room left open. What may touch what, inside the machine? — the protection matrix. What happens when someone touches what they may not? — the security war. And what if the whole machine itself is the thing being shared? — the manager managed. In five-year-old words: one rule book for the house (who may touch what), one guard dog at the door (what happens if you touch anyway), and one game where the whole toy box is shared out. The GATE CSE S8 and UGC NET U5 registers read the unit the same way, and the ledger names both lines: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’. Every flagship restated in this review serves one of those two lines. And the cryptography clause belongs to the Cybersecurity book by declared contract — this seat owns the census, the neighbour owns the theory.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'protection vs security', def: 'Protection is the internal job — a body of law for what the running system may do to its own objects. Security is the external war — guarding resources against the five violations. The unit’s first split, and the reason it has three seats instead of one. In five-year-old words: protection is your house rules for your own toys; security is the lock on the door that keeps strangers out.' },
      { term: 'domain', def: 'A set of object-and-rights pairs; a process runs inside one and switches when the protection policy says so. The UNIX domain carries the uid, gid and pid identity, and it includes the open files — chapter 2’s identity returning as an address in the matrix. In five-year-old words: a domain is the list of toys you are allowed to play with, with your name tag on it.' },
      { term: 'access matrix', def: 'The one table of the protection seat: rows the domains, columns the objects, cells the rights. Our roster runs 4 domains against 5 objects — 20 cells, 14 of them non-empty. In five-year-old words: a big chart — each row a child, each column a toy, each square a may or may not.' },
      { term: 'ACL (the column reading)', def: 'Access control list — read the matrix by object: the column lists which domains hold which rights on that object. The roster’s columns count 4, 4, 2, 2 and 2, totalling the same fourteen the rows count. In five-year-old words: stand at the toy and read its visitor list — who may play with me?' },
      { term: 'capability list (the row reading)', def: 'Read the matrix by domain: the row lists the rights a domain holds, and the right itself is the token — unforgeable and delegable in capability systems. The roster’s rows count 3, 3, 4 and 4. In five-year-old words: stand at the child and empty their pockets — each token there is a real permission.' },
      { term: 'the portals (copy and switch)', def: 'copy(right, from Di to Dj) is legal only when transfer sits in the (Di, Dj) cell; switch(Di to Dj) only when switch sits there. A switch is a capability-list rebind — zero hardware crossings, policy moving a process between rows without touching the rings. In five-year-old words: you may hand a token to a friend only where the hand-over square says you may; changing your own seat is just moving, no machine work.' },
      { term: 'stack canary', def: 'A random value planted below the saved return address and checked on return, so a smashed return cannot be used without reproducing it — a 64-bit canary makes the reproduction a blind guess among $2^{64}$ values. In five-year-old words: a secret note tucked by the cookie jar — the burglar must copy the note too, or the alarm rings.' },
      { term: 'salt', def: 'Random bits mixed into a password hash so that equal passwords hash differently; a 16-bit salt gives 65,536 variants per password, which multiplies a three-hash dictionary attack by 196,608. In five-year-old words: stir a pinch of random glitter into each cookie — two equal recipes stop looking equal.' },
      { term: 'PAM control flags', def: 'required keeps counting — a failure is noted and the stack runs on, the verdict accumulating; requisite stops the count — a failure aborts, and nothing after it executes. The pinned stack: three required modules that pass, one requisite that fails fast after all four executed. In five-year-old words: required is a teacher who notes your slip and lets the line finish; requisite is a whistle — stop right there.' },
      { term: 'the type ladder', def: 'Type 0, the firmware partition — IBM LPAR, Oracle LDOM, dedicated resources, creation failing if the vCPUs are not free. Type 1, the bare-metal hypervisor — Xen, Hyper-V, KVM, vSphere/ESXi, the OSes running inside the VMs. Type 2, the hosted hypervisor — VirtualBox, VMware Workstation and Fusion, Parallels, riding a host OS. In five-year-old words: three ways to share one big toy — fixed drawers, sharing the toy itself, or sharing it through another toy.' },
      { term: 'the container fence', def: 'Namespaces give the isolated views (pid, net, mnt, uts, ipc, user); cgroups give the resource ceilings (CPU, memory, IO). The container is a fenced process, not a machine — it shares the host kernel, so there is no guest kernel to boot. In five-year-old words: a play-yard fence around one child — a different view and limited snacks, but the same big kitchen behind the fence.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: 'A unit map is honest only if its edges are real. Every arrow must carry a specific fact the next node could not have worked without. The chapter’s map is not one chain but three lines, because the unit is three seats rather than one story. The protection line: from the ring ladder through the domain to the matrix, its two readings, the portals and revocation. The security line: from the five violations through the threats to the smash, the salt and the PAM stack. And the virtualization line: from trap-and-emulate through the type ladder and the overcommit ledger to the container fence and the layer walk. On those lines sit the four bridges from the earlier chapters. Chapter 1’s mode bit feeds the ring ladder. Chapter 2’s uid feeds the domain. Chapter 6’s page tables feed the guest’s shadow tables. Chapter 8’s /etc feeds the shadow file. Walk each line once, aloud, and the unit’s order stops being a syllabus accident. It becomes a proof’s order.',
  },
  {
    kind: 'figure',
    caption: 'The concept map: three lines through the unit with every edge named. The protection line runs ring ladder → domain → matrix → the two readings → the portals → revocation. The security line runs the five violations → program threats → the smash → the salt → the PAM stack. The virtualization line runs trap-and-emulate → the type ladder → the overcommit ledger → the container fence → the layer walk. The four chapter bridges are tagged in amber — ch.1’s mode bit, ch.2’s uid, ch.6’s page tables, ch.8’s /etc — and the bloodlines run beneath all three lines.',
    svg: os9RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'The protection line, edge by edge. Chapter 1’s dual-mode bit becomes the ring ladder. Four rings are defined, two are used, kernel at 0 and user at 3, and every crossing is a gate. The syscall instruction, traps and interrupts shift execution into the predefined guarded path of the higher ring. The ring ladder feeds the domain, because a process needs an identity before it needs a cage. Chapter 2’s uid, gid and pid return as the name of the set of object-and-rights pairs the process runs inside. The domain feeds the matrix, because one process’s pairs are a list but every process’s pairs are a table. And the matrix feeds its two readings — the column the ACL and the row the capability, both counting the same fourteen non-empty cells. The readings feed the portals. Rights move between rows only where the transfer marker sits, and processes move between rows only where the switch marker sits. And the portals feed revocation, where the column edits once and the row chases every holder — worst case all 14 cells, back-pointers the patch that drops the chase to a single entry.',
  },
  {
    kind: 'para',
    text: 'The security line, edge by edge. The five violations open the war — reading, modification, destruction, use, blocking — and the program threats cash them. The trojan does more than it says. The trap leaves the undocumented shortcut. The spoofer eats passwords at a fake prompt. The overflow writes past the end. The virus attaches, and the worm walks. The threats feed the smash, because the buffer overflow is the threat with geometry: offset 72, span 80, the saved frame pointer and the return address both inside the sixteen bytes past the end. The smash feeds the salt, because the defense’s answer to guessable credentials is arithmetic — 65,536 variants per password, a 196,608× multiplier on the dictionary attack. And chapter 8’s /etc feeds this node directly, for the hash the salt protects lives in /etc/shadow, nine fields deep and root-readable only. The salt feeds the PAM stack, because login is where the verdicts are counted: three required modules accumulating passes, one requisite failing fast after all four executed. The cryptography clause of this line belongs to the Cybersecurity book by declared contract — the census is ours, the theory is the neighbour’s.',
  },
  {
    kind: 'para',
    text: 'The virtualization line, edge by edge. Trap-and-emulate is the building block: the guest’s privileged instruction traps to the VMM, which emulates it. Add the x86 honesty: popf does not trap in user mode, so the pure building block failed until binary translation rewrote the guest’s privileged instructions in 1998, and Intel VT-x and AMD-V later made the traps real again. Chapter 6’s page tables feed this same node, one level up: the memory the guest believes it owns is the host’s memory, presented through the guest’s shadow tables. The building block feeds the type ladder — firmware, bare metal, hosted, each rung a price. And the ladder feeds the overcommit ledger, because the guests a hypervisor stacks are the reason 24 GB can be configured against 16 GB at ratio 1.5, with the 4-GB dedup saving the honest lever. The ledger feeds the fence: the container gives no machine at all, only namespaces for the views and cgroups for the ceilings, no guest kernel to boot. And the fence feeds the layer walk, where reads walk the 5-layer image top-down and writes copy up into the fresh 6th, copy-on-write, the image staying immutable.',
  },
  {
    kind: 'para',
    text: 'Now read the map backward, because the backward reading is the one examinations test. You cannot price the container’s lighter fence honestly without the VM whose isolation it trades away — 9.3’s two nodes are one bill. You cannot walk the PAM stack without the shadow file its modules read. And you cannot price the shadow file without the salt that makes its hashes worth storing — 9.2’s line is a single supply chain. You cannot fill the matrix without the domains that name its rows. And you cannot bind a domain without the rings that make some instructions simply unavailable — 9.1’s line runs from hardware up to policy. And you cannot draw any of the three lines without the earlier chapters feeding them. The map’s honesty is that its left edge is the whole book. Every seat is the previous seat’s unfinished sentence — and the unit is the book’s own unfinished sentence, which chapter 10 finishes.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled',
    steps: [
      'Take 9.1’s flagship whole: the 4×5 roster — four domains (D1 the build service, D2 the billing service, D3 the night auditor, D4 the on-call engineer) over five objects (ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream) — 20 cells, 14 non-empty. The ACL columns count 4, 4, 2, 2, 2, the capability rows 3, 3, 4, 4, the same fourteen two ways. And the gate walk: a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates — 4 syscall gates plus 1 trap gate.',
      'So, recall 9.2’s pair of arithmetics: the smash — a 64-byte buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that, offset 72, and an 80-byte span that smashes both; the canary pricing the blind guess at $2^{64}$. The salt — 65,536 variants per password, the dictionary multiplier 196,608 = 3 × 65,536. And the practice census behind it: passwd seven fields, shadow nine, the PAM stack three required and one requisite.',
      'Now, recall 9.3’s ledger: 24 GB configured on a 16-GB host — ratio 1.5. With 25% of each guest’s resident memory identical, the shared pages are kept once, for a 4-GB saving. The type-2 round trip costs 4 crossings. The 5-layer image ends in the 6th copy-on-write layer. And the fence — namespaces plus cgroups, no guest kernel to boot.',
      'Check every number against the pin table, not against memory. The censuses above are quoted, not paraphrased. The engine verified them before a word of prose was written — and a recalled census that drifts by one cell or one byte is a wrong census.',
      'Hence the unit in one breath: the law for what may touch what, the war over what gets touched anyway, and the machine that manages machines. Three seats, one boundary, and every flagship sayable cold.',
    ],
    answer: 'Three flagships restated exactly — 14 of 20 with both readings and the 5-gate walk; offset 72, span 80, the $2^{64}$ canary, 65,536 variants and the 196,608× multiplier; 24 GB on 16 GB at ratio 1.5 with the 4-GB saving, 4 crossings, 5 layers plus the 6th.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: 'When a fact from this unit surprises you — in a lecture, a manual, or a production incident — ask which line it lives on. A rule about who may touch what? It lives on the protection line. Name the domain, the object, the cell, and the reading. A price on an attack or a defense? It lives on the security line. Name the threat, the arithmetic, and the mechanism that prices it. A claim about sharing the machine itself? It lives on the virtualization line. Name the rung, the crossing, and the fence. The answer tells you which seat owns the repair, which lesson to reread, and — on the examination — which census you are actually being handed.',
  },
]

// ---------------------------------------------------------------------------
// 9R part part-os9R-b.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 9.R — 'Unit 9 Completion Review' — part B
// (builders for the two middle figures — THE HONEST TRADES and THE
// SPACED-REPETITION WEEK — plus the MIDDLE third of the lesson: the
// three bloodlines walked, the honest trades repriced in full
// sentences, the self-test ladder with its six engines and the cousin
// matrix priced as Illustration 2, and the drill week.
// Pinned ground: pins-os9.txt sections A-D, quoted exactly.)
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 3 — THE HONEST TRADES. Four quadrant panels, both sides
// of every bill stated: the ACL column against the capability row,
// the canary against the overflow, the VM against the container, and
// the type ladder priced from dedicated firmware to hosted
// convenience.
// ---------------------------------------------------------------------
function os9RTradesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const panels = [
    {
      x: 24, y: 64, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 1 · THE COLUMN vs THE ROW',
      aLabel: 'THE ACL COLUMN',
      a: ['one edit revokes a right', 'the object’s door list —', 'cheap at the door'],
      bLabel: 'THE CAPABILITY ROW',
      b: ['the token is the right —', 'delegation is a copy', 'revocation chases holders'],
      bill: 'the bill: cheap revocation against cheap delegation — the same 14 cells, read two ways',
    },
    {
      x: 588, y: 64, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 2 · THE CANARY vs THE OVERFLOW',
      aLabel: 'THE OVERFLOW',
      a: ['the saved return address', 'sits at offset 72 — an', '80-byte span smashes it'],
      bLabel: 'THE CANARY',
      b: ['a random value checked', 'on return: 2⁶⁴ = 18,446,', '744,073,709,551,616 tries'],
      bill: 'the bill: the smash is cheap until the canary is random — a blind 2⁶⁴ guess',
    },
    {
      x: 24, y: 344, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 3 · THE VM vs THE CONTAINER',
      aLabel: 'THE VM',
      a: ['a whole machine — its own', 'kernel boots; a VM is a', 'file, so migration moves it'],
      bLabel: 'THE CONTAINER',
      b: ['a fenced process — the', 'host’s kernel is shared,', 'no guest kernel to boot'],
      bill: 'the bill: a machine’s isolation against a process’s boot speed — the shared kernel',
    },
    {
      x: 588, y: 344, fill: '#e2e8f0', inner: '#e2e8f0', title: 'TRADE 4 · THE TYPE LADDER, PRICED',
      aLabel: 'TYPE 0 · FIRMWARE',
      a: ['dedicated resources —', 'creation fails unless', 'the vCPUs are free'],
      bLabel: 'TYPES 1 AND 2',
      b: ['bare metal owns the box;', 'hosted rides a host OS —', 'convenience, repriced'],
      bill: 'the bill: dedicated firmware to hosted convenience — isolation against ease',
    },
  ]
  let body = ''
  for (const p of panels) {
    const cx = p.x + 268
    const aX = p.x + 24
    const bX = p.x + 268
    body += `
<rect x="${p.x}" y="${p.y}" width="536" height="260" rx="10" fill="${p.fill}" stroke="#2563eb" stroke-width="1.6"/>
<text x="${cx}" y="${p.y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" ${halo}>${p.title}</text>
<rect x="${aX}" y="${p.y + 44}" width="244" height="140" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.3"/>
<text x="${aX + 122}" y="${p.y + 68}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>${p.aLabel}</text>
<text x="${aX + 122}" y="${p.y + 92}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[0]}</text>
<text x="${aX + 122}" y="${p.y + 108}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[1]}</text>
<text x="${aX + 122}" y="${p.y + 124}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.a[2]}</text>
<rect x="${bX}" y="${p.y + 44}" width="244" height="140" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.3"/>
<text x="${bX + 122}" y="${p.y + 68}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>${p.bLabel}</text>
<text x="${bX + 122}" y="${p.y + 92}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[0]}</text>
<text x="${bX + 122}" y="${p.y + 108}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[1]}</text>
<text x="${bX + 122}" y="${p.y + 124}" text-anchor="middle" font-size="10.5" fill="#1e293b">${p.b[2]}</text>
<text x="${cx}" y="${p.y + 222}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>${p.bill}</text>`
  }
  return `<svg viewBox="0 0 1152 648" role="img" aria-label="The four honest trades of the unit as four panels. Trade one, the ACL column against the capability row: one edit revokes a right at the object’s door list, while the capability row’s token is the right itself — delegation is a copy and revocation chases holders; the bill is cheap revocation against cheap delegation. Trade two, the canary against the overflow: the saved return address sits at offset 72 and an 80-byte span smashes it, while the canary is a random value checked on return — 2 to the 64 equals 18,446,744,073,709,551,616 blind tries; the bill is a cheap smash priced out by a random value. Trade three, the VM against the container: a whole machine with its own kernel, migratable because a VM is a file, against a fenced process sharing the host’s kernel with no guest kernel to boot; the bill is a machine’s isolation against a process’s boot speed. Trade four, the type ladder priced: dedicated firmware that fails creation unless the vCPUs are free, against bare metal owning the box and hosted convenience riding a host OS; the bill runs from dedicated isolation to hosted ease." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="300" cy="48" r="2"/><circle cx="860" cy="44" r="2"/><circle cx="1100" cy="50" r="2"/>
    <circle cx="120" cy="330" r="2"/><circle cx="700" cy="616" r="2"/><circle cx="1060" cy="610" r="2"/>
  </g>
  <text x="576" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE HONEST TRADES — four prices restated, both sides of every bill</text>
  <text x="576" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>never which design is better — always which bill each design pays</text>${body}
  <text x="576" y="628" text-anchor="middle" font-size="11.5" fill="#059669" ${halo}>the ledger prices; it does not rank — every column buys something and pays something</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 4 — THE SPACED-REPETITION WEEK. Seven day cards: five
// days re-deriving the keepers one seat at a time, day 6 running the
// mixed ladder cold across all six engines, and day 7 asking only for
// the census again, from memory — then rest.
// ---------------------------------------------------------------------
function os9RWeekSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days = [
    {
      day: 'DAY 1', focus: 'the matrix', chip: 'KEEPER',
      lines: ['the 4×5 roster redrawn', 'cold: 14 of 20 filled;', 'ACL 4,4,2,2,2 — rows', '3,3,4,4; the readings', 'aloud, both ways'],
    },
    {
      day: 'DAY 2', focus: 'the threats + smash', chip: 'KEEPER',
      lines: ['the five violations,', 'the program threats,', 'offset 72 · span 80,', 'the canary’s 2⁶⁴ —', 'the worm that walked'],
    },
    {
      day: 'DAY 3', focus: 'the salt + shadow', chip: 'KEEPER',
      lines: ['65,536 variants,', 'the 196,608× bill,', 'passwd 7 · shadow 9,', 'the field-2 rules —', 'root-readable only'],
    },
    {
      day: 'DAY 4', focus: 'ladder + crossings', chip: 'KEEPER',
      lines: ['types 0 · 1 · 2 priced,', 'the popf honesty,', 'the 4-crossing trip,', 'one crossing fewer —', 'why type 1 exists'],
    },
    {
      day: 'DAY 5', focus: 'containers + layers', chip: 'KEEPER',
      lines: ['namespaces + cgroups,', 'the 5-layer image,', 'the 6th COW layer,', 'no guest kernel boots', '— the shared-kernel bill'],
    },
    {
      day: 'DAY 6', focus: 'the mixed ladder', chip: 'KEEPER',
      lines: ['the six engines cold:', 'matrix, salt, ledger,', 'types, PAM, layers —', 'graded against', 'the keys, not the feel'],
    },
    {
      day: 'DAY 7', focus: 'rest + the census', chip: 'THE PROOF',
      lines: ['the three flagships', 'restated from memory', '— then rest; spacing', 'does the fixing that', 'cramming never does'],
    },
  ]
  let body = ''
  for (let i = 0; i < days.length; i++) {
    const d = days[i]
    const x = 20 + i * 156
    const cx = x + 72
    const chipStroke = i === 6 ? '#059669' : '#7c3aed'
    body += `
<rect x="${x}" y="84" width="144" height="216" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${d.day}</text>
<text x="${cx}" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo}>${d.focus}</text>
<text x="${cx}" y="142" text-anchor="middle" font-size="10.5" fill="#1e293b">${d.lines[0]}</text>
<text x="${cx}" y="158" text-anchor="middle" font-size="10.5" fill="#1e293b">${d.lines[1]}</text>
<text x="${cx}" y="174" text-anchor="middle" font-size="10.5" fill="#1e293b">${d.lines[2]}</text>
<text x="${cx}" y="190" text-anchor="middle" font-size="10.5" fill="#1e293b">${d.lines[3]}</text>
<text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="#1e293b">${d.lines[4]}</text>
<rect x="${x + 22}" y="268" width="100" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
<text x="${cx}" y="282" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">${d.chip}</text>`
  }
  return `<svg viewBox="0 0 1120 360" role="img" aria-label="The spaced-repetition week as seven day cards. Day 1, the matrix — the 4 by 5 roster redrawn cold, 14 of 20 filled, ACL columns 4,4,2,2,2 against rows 3,3,4,4, the readings aloud both ways — a keeper. Day 2, the threats and the smash — the five violations, the program threats, offset 72 and span 80, the canary’s 2 to the 64 — a keeper. Day 3, the salt and the shadow census — 65,536 variants, the 196,608-times bill, passwd 7 fields and shadow 9, root-readable only — a keeper. Day 4, the type ladder and the crossings — types 0, 1 and 2 priced, the popf honesty, the 4-crossing trip, why type 1 exists — a keeper. Day 5, the containers and the layer walk — namespaces plus cgroups, the 5-layer image, the 6th copy-on-write layer, no guest kernel boots — a keeper. Day 6, the mixed ladder — the six engines cold: matrix, salt, ledger, types, PAM, layers — a keeper. Day 7, rest and the census — the three flagships restated from memory, then rest; the proof of the week." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="70" r="2"/><circle cx="520" cy="66" r="2"/><circle cx="860" cy="72" r="2"/><circle cx="1090" cy="64" r="2"/>
    <circle cx="90" cy="330" r="2"/><circle cx="640" cy="326" r="2"/><circle cx="1000" cy="332" r="2"/>
  </g>
  <text x="560" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE SPACED-REPETITION WEEK — keepers re-derived, forgettables merely re-named</text>
  <text x="560" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>every keeper returns at least twice; day 7 asks only for the census, from memory</text>${body}
  <text x="560" y="336" text-anchor="middle" font-size="11.5" fill="#059669" ${halo}>the load alternates — no day is heavy, and the only thing day 7 asks is the census, from memory</text>
</svg>`
}

export const blocks9Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'What is a bloodline? A line of descent — one design commitment, inherited and re-priced at every seat. The three seats are the unit’s geography. The three bloodlines are its logic, and they cut across all three seats. The first is the load-bearing split itself: mechanism versus policy. The second is the one principle every seat serves: least privilege. The third is the recursion the unit names outright: the manager managed. Learn the seats and you can pass a quiz on this unit. Learn the lines and you can read a protection scheme, a login stack or a hypervisor you have never seen. That is the difference between owning a chapter and owning a subject.',
  },
  {
    kind: 'para',
    text: 'The mechanism-versus-policy line. In 9.1 the matrix is pure mechanism — a table of cells the system consults, nothing more. Every right in it was placed by policy: who may write rates.txt, who may append to the log stream — those are decisions, and the matrix only records and enforces them. The copy and switch portals obey the same split: the markers transfer and switch are policy, placed in cells; the portals are the mechanism that reads them. The policy families are the ways of filling the table. RBAC assigns privileges to roles rather than users — the Solaris least-privilege facility is the named witness. Mandatory access control lets labels rule, and owners cannot declassify. Capability systems make the right itself the token, unforgeable and delegable. And language-based protection moves the checks into the compiler — Java’s load-time and run-time type-safety is the named witness there. In 9.2 the same split returns: the canary, the salt and the PAM stack are mechanisms — arithmetic and counters. The password policy, the shadow file’s root-only permission and the verdict rules are the decisions they enforce. In 9.3 the hypervisor provides the interface identical to the bare machine — mechanism. Which guests run, how many, and at what overcommit — that is policy. One line, three dressings: the machinery never decides; the decisions never execute.',
  },
  {
    kind: 'para',
    text: 'The least-privilege line. Grant the minimum rights the task needs, and revoke them when done — need-to-know, the goals census said. It is the one principle all three seats serve. In 9.1 it is the matrix’s whole point. A domain is only the pairs it holds: D1 holds three rights, D2 three, D3 four, D4 four. And the portals exist so that rights can be narrow and temporary. A transfer hands a right along without widening the giver’s world. Revocation exists to close what delegation opened. In 9.2 it appears as minimum exposure. The password hash moved out of the world-readable passwd into the shadow file that root alone reads. The salt narrows the attacker to one hash at a time, abolishing the shared walk. And the login stack grants nothing until the count is done — three required modules and a requisite, each a smaller door than the login it guards. In 9.3 it is the fence. The container sees only its namespace views — pid, net, mnt, uts, ipc, user — and spends only its cgroup ceilings on CPU, memory and IO. And the type-0 rung grants only resources that are free and unallocated, refusing the request outright otherwise. Rights, secrets, machines: each needs its own minimum. That is why the principle needed three seats.',
  },
  {
    kind: 'para',
    text: 'The manager-managed line. The hypervisor runs the operating system the way the operating system runs the process. That is the recursion, and the unit names it rather than leaving it as a feeling. Popek and Goldberg formalized the requirements in 1974, and the practical core is the one chapter 1 built: privilege levels, and a crossing that is guarded. The dual-mode bit returns twice in this unit. First as 9.1’s ring ladder, where the kernel guards its privilege with rings and the crossings are gates. Then as 9.3’s hypervisor problem, where the guest kernel’s privileged instruction must trap to the VMM exactly as a user process’s syscall traps to the kernel. The x86 honesty is the recursion meeting hardware that refused to cooperate: popf does not trap in user mode. So the pure building block failed, and binary translation — the 1998 answer — rewrote the guest’s privileged instructions until Intel VT-x and AMD-V made the traps real again. The same arc, one level up: chapter 1’s manager, which multiplexed one machine among many processes, becomes 9.3’s manager managed, which multiplexes one machine among many operating systems. The book’s own framing, and the review’s favourite sentence to say aloud.',
  },
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: 'The unit’s deepest lessons are prices, and prices decay into slogans the moment they are chipped. So the four trades are repriced here in full sentences. Both sides stated. Every cost named as a mechanism, not a feeling. They are not opinions; each is a census with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which design is better, always which bill each design pays. And notice as you read that all four trades are the same trade — scarcity, wearing four coats.',
  },
  {
    kind: 'para',
    text: 'The column against the row. Read the matrix the ACL way and each object owns a door list. Strike one line and the right is gone — revocation is a single edit. Read it the capability way and each domain owns tokens. Delegation is a copy: the transfer right lets a domain hand a token along its row, and nothing touches any column at all. The bill on the column side: delegation means editing lists on objects the delegator may not own. The bill on the row side: revoking one right means chasing every holder — worst case all 14 non-empty cells scanned. That is why capability systems add back-pointers, indirection through a capability table that drops the chase to the single entry. Cheap revocation against cheap delegation, and the access-control world has never found a design that buys both at list price. The examination’s version of this trade is a one-line question about which reading edits once and which must chase. Now you can answer it in both directions.',
  },
  {
    kind: 'para',
    text: 'The canary against the overflow. The overflow is geometry. A 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — so the return address sits at offset 72. An 80-byte input writes 16 bytes past the end, exactly the saved frame pointer plus the return address. The smash span is 80. The canary is a bet about that geometry. A random value is planted below the saved frame pointer and checked on return. Whoever overwrites the return address has also overwritten the canary. And whoever would use the return address must first reproduce the canary — a 64-bit canary makes the reproduction a blind guess among $2^{64} = 18,446,744,073,709,551,616$ values. The trade: the smash still happens, byte for byte, and nothing is repaired. But the hijack the smash existed for is priced out of reach. A defender who sets the odds need not fix the bug to survive it. The honest statement: the canary does not prevent the overflow. It makes the overflow’s payload a lottery the defender drew.',
  },
  {
    kind: 'para',
    text: 'The machine against the fence. The VM gives the guest the interface of the bare machine — its own kernel, its own boot, its own page tables shadowed by the VMM. And because a VM is ultimately a file, it migrates: move the file, move the machine. The container gives no machine at all. The fence is namespaces for the views and cgroups for the ceilings, wrapped around one process. The host kernel is shared — there is no guest kernel to boot, which is the whole speed story. And the shared kernel is the whole isolation story: the census’s honesty is that the container’s fence is weaker than a VM’s, and that a privileged container is a danger. The bill on the VM side: a boot to pay, and crossings — the type-2 round trip costs 4. The bill on the container side: isolation bought at the kernel’s expense, and the pitfalls census — the shared kernel, the root container, the image sprawl cousin of VM sprawl. A whole machine against a fenced process. The choice between them is a price, not a verdict.',
  },
  {
    kind: 'algorithm',
    title: 'The type ladder, priced — the fourth trade in operational form',
    lines: [
      { code: 'type 0 — the firmware partition:', note: 'IBM LPAR, Oracle LDOM — resources dedicated by firmware; the creation FAILS if the two vCPUs are not free and unallocated' },
      { code: 'type 1 — the bare-metal hypervisor:', note: 'Xen, Hyper-V, KVM, vSphere/ESXi — the hypervisor owns the box, and the operating systems run inside the VMs it provides' },
      { code: 'type 2 — the hosted hypervisor:', note: 'VirtualBox, VMware Workstation/Fusion, Parallels — rides a host OS and pays the extra crossing: 4 per syscall round trip' },
      { code: 'side rungs: paravirtualization / full emulation', note: 'the guest KNOWS it is virtualized and cooperates — against full emulation, which imitates the machine whole' },
    ],
    note: 'The ladder is a price list, not a ranking: dedicated firmware at the bottom refuses overcommit, hosted convenience at the top pays in crossings — and the type-1 rung exists for the fleets that find both prices too high.',
  },
  {
    kind: 'figure',
    caption: 'The four honest trades as four panels. The ACL column’s cheap revocation against the capability row’s cheap delegation. The overflow’s cheap smash against the canary’s random $2^{64}$ price. The VM’s whole machine against the container’s fenced process — the kernel shared or not. And the type ladder priced from dedicated firmware to hosted convenience. Both sides of every bill are stated beneath each trade.',
    svg: os9RTradesSvg(),
  },
  {
    kind: 'table',
    caption: 'The four honest trades of the unit, both sides stated.',
    head: ['The trade', 'What it buys', 'What it costs'],
    rows: [
      ['The ACL column vs the capability row (9.1)', 'the column revokes one right with a single edit; the row delegates with a copy — the token is the right', 'the column cannot delegate across objects it does not own; the row must chase every holder on revocation — worst case all 14 cells, back-pointers the patch'],
      ['The canary vs the overflow (9.2)', 'a random value checked on return — the hijack becomes a blind $2^{64}$ guess', 'the smash still happens and nothing is repaired; the canary only prices the payload, it does not heal the bug'],
      ['The VM vs the container (9.3)', 'a whole machine — own kernel, migration by moving a file — against instant boot, no guest kernel, namespaces + cgroups', 'the VM pays a boot and its crossings; the container pays isolation — the shared kernel, the root-container danger, weaker walls'],
      ['The type ladder, priced (9.3)', 'type 0 dedicates, type 1 owns the metal, type 2 rides a host OS', 'dedication refuses overcommit at the bottom rung; hosting pays the extra crossing at the top — 4 per round trip'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ledger prices; it does not rank',
    text: 'The beginner’s mistake on this unit is treating one side of each trade as the winner — because the book walked it first, or walked it longer. The ledger’s honesty runs both ways. The column’s cheap revocation is paid for by the row’s cheap delegation. The canary’s lottery is paid for by an unhealed overflow. The container’s instant boot is paid for by the shared kernel. The hosted hypervisor’s convenience is paid for at every crossing. Four trades, and every column buys something and pays something. The examination never asks which is better. It asks which bill each design pays — and that question has a one-line answer only if you have priced both sides.',
  },
  { kind: 'heading', text: 'The Self-Test Ladder and the Drill Week' },
  {
    kind: 'para',
    text: 'The content is complete, and what remains is proof of ownership. A completion review that ends in prose has told you what you read; this one ends in a climb. Can you climb it cold? That is the test. The self-test ladder runs on six engines, and every engine runs on cousins — new numbers, derived by the flagship’s own method, with the arithmetic shown rather than assumed. The examination will not hand you the flagship’s numbers either. Take the ladder cold: no notes, no scrolling back, grading against the keys rather than against the feeling of having understood.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**The matrix engine · 9.1.** Read a new cell roster — a 3×4 cousin of the flagship’s 4×5 — and produce both census readings, the column way and the row way, plus the row-and-column questions: who writes, who appends.',
      '**The salt engine · 9.2.** Price a new salt space — a 12-bit cousin of the 16-bit pin — unsalted and salted, and give the multiplier with the arithmetic shown.',
      '**The ledger engine · 9.3.** Walk a new overcommit ledger — a 32-on-24 cousin of the 24-on-16 pin — ratio, dedup saving, honest footprint.',
      '**The type engine · 9.3.** Identify the hypervisor type from a named product and state the tell: what does it boot on — firmware, metal, or a host OS.',
      '**The verdict engine · 9.2.** Complete the PAM verdict table — required keeps counting, requisite stops the count — and re-run it when the failing module moves.',
      '**The lookup engine · 9.3.** Order the layer lookup — the top-down read walk, first match wins, and the write that copies up into the fresh 6th layer.',
    ],
  },
  {
    kind: 'para',
    text: 'The matrix engine is worked in front of you first, as Illustration 2, because a ladder is best demonstrated by climbing its first rung in daylight. The roster below is our own cousin, derived the way the flagship was derived. And note as you read it: the cousin discipline is the unit’s discipline in miniature. New numbers, same method, every count shown.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The cousin matrix priced',
    steps: [
      'Take the cousin roster as given: three domains — E1 the payments daemon, E2 the audit clerk, E3 the night scanner — against four objects: ledger.db, rates.cfg, the vault drive and the spill log. E1 holds {read, write} on ledger.db, {read} on rates.cfg and {append} on the vault drive. E2 holds {read} on ledger.db and {append} on the spill log. E3 holds {read} on ledger.db, {read, write} on rates.cfg and {read, append} on the spill log.',
      'So, count the frame: 3 domains × 4 objects = 12 cells. E1 fills 3 of them, E2 fills 2, E3 fills 3 — 8 non-empty, the cousin of the flagship’s 14 of 20.',
      'Now, read it the column way: ledger.db is touched by E1, E2 and E3 — 3 entries; rates.cfg by E1 and E3 — 2; the vault drive by E1 alone — 1; the spill log by E2 and E3 — 2. Check the total: 3 + 2 + 1 + 2 = 8.',
      'Check it the row way: E1 holds 3 rights, E2 holds 2, E3 holds 3 — 3 + 2 + 3 = 8. Row and column agree. That is the consistency the engine demanded of the flagship: one matrix, two readings, one census.',
      'Hence the questions the ladder asks, answerable straight off the priced panel: the writers of ledger.db are E1 alone — only its cell carries write; the appenders of the spill log are E2 and E3; and only E1 touches the vault drive at all, append and nothing more.',
    ],
    answer: 'A 3×4 cousin — 12 cells, 8 non-empty; the ACL columns count 3, 2, 1, 2 and the capability rows 3, 2, 3 — the same eight read two ways; ledger.db’s writer is E1 alone, the spill log’s appenders are E2 and E3.',
  },
  {
    kind: 'para',
    text: 'The bar is set before the climb, and it does not move. The L1 rung is owned verbatim or not at all — the censuses, the field lists, the type ladder with its products. Every L2 engine is walked with every number named — every offset, every variant count, every ratio, every crossing, every layer consulted. And at least one L3 question is defended in full sentences — the choice, the refused alternative, and the price. Each exercise carries its rung and its seat. So a failure is not a grade. It is an address: it names exactly where to return. The full ladder — eleven questions on three rungs, three of them carrying solution figures — closes this lesson, after the drill week is on the table.',
  },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers: the two readings of the same fourteen; the smash geometry — offset 72, span 80 — with the canary’s $2^{64}$; the salt’s 65,536 variants and the 196,608× multiplier; the overcommit ratio 1.5 with the 4-GB dedup saving; the 4-crossing round trip and the one-crossing-fewer argument; the five-layer walk into the sixth. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: which product name rides which rung of the type ladder, the full nine shadow field names, the six namespace names. That is recognition knowledge — cheap to look up, and safe to look up, precisely because the keepers give them the structure to attach to.',
  },
  {
    kind: 'table',
    caption: 'The one-week drill: keepers re-derived one seat at a time, then the whole ladder cold.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'The matrix: the 4×5 roster redrawn cold — 20 cells, 14 non-empty; the ACL columns 4,4,2,2,2 against the capability rows 3,3,4,4, both readings aloud', 'Keeper'],
      ['Day 2', 'The threats and the smash: the five violations, the program-threat census, offset 72 and span 80, the canary’s $2^{64}$', 'Keeper'],
      ['Day 3', 'The salt and the shadow census: 65,536 variants, the 196,608× multiplier; passwd’s seven fields, shadow’s nine, the field-2 conventions', 'Keeper'],
      ['Day 4', 'The type ladder and the crossings: types 0 · 1 · 2 with the products, the popf honesty, the 4-crossing round trip and why the type-1 world exists', 'Keeper'],
      ['Day 5', 'The containers and the layer walk: namespaces + cgroups, the 5-layer image, the 6th COW layer, no guest kernel to boot', 'Keeper'],
      ['Day 6', 'The mixed ladder cold: all six engines unaided — the cousin matrix, the cousin salt, the cousin ledger, the types, the PAM table, the layers', 'Keeper'],
      ['Day 7', 'Rest — and the census again from memory: the three flagships restated, nothing else asked', 'The proof'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week as seven cards. Days 1 through 5 re-derive the keepers one seat at a time — the matrix and its two readings, the threats and the smash, the salt and the shadow census, the type ladder and the crossings, the containers and the layer walk. Day 6 runs the mixed ladder cold across all six engines. And day 7 asks only for the census again, from memory, then rests.',
    svg: os9RWeekSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Recognition is not recall',
    text: 'The temptation after a capstone unit is to grade yourself on recognition — the flagships look familiar, so the unit feels owned. Recognition is not recall. Close the lesson. Redraw the 4×5 roster cold with both readings. Restate the smash and the salt arithmetic with every number named. Walk the ledger from 24 GB configured to the 4-GB saving aloud. Only then compare against the keys. The comparison is honest only if it happens after the writing, never before. And the drill week exists precisely because one honest climb is not yet ownership.',
  },
]

// ---------------------------------------------------------------------------
// 9R part part-os9R-c.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 9.R — 'Unit 9 Completion Review' — part C
// (builders for the three SOLUTION figures — the cousin-matrix panel,
// the cousin-overcommit ledger, the dependency route into chapter 10 —
// plus the LAST third of the lesson: the doorstep to chapter 10, the
// quiz (key V-OS9R [1, 2, 4, 3, 0]) and the exercises — eleven
// questions on three rungs spanning all three content seats.
// Pinned ground: pins-os9.txt sections A-D, quoted exactly; every
// cousin number is our own, derived with the flagship’s method and
// worked in the solution steps.)
// =====================================================================

// ---------------------------------------------------------------------
// SOLUTION FIGURE 1 — THE COUSIN-MATRIX PANEL. The self-test’s matrix
// engine, priced: a 3×4 roster (E1 payments daemon, E2 audit clerk,
// E3 night scanner over ledger.db, rates.cfg, the vault drive and the
// spill log) — 12 cells, 8 non-empty, the ACL columns 3, 2, 1, 2
// against the capability rows 3, 2, 3.
// ---------------------------------------------------------------------
function os9RCousinMatrixSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const objects = ['ledger.db', 'rates.cfg', 'vault drive', 'spill log']
  const rows = [
    {
      label: 'E1 · payments daemon', rowTotal: 'row 3',
      cells: ['{read, write}', '{read}', '{append}', '—'],
    },
    {
      label: 'E2 · audit clerk', rowTotal: 'row 2',
      cells: ['{read}', '—', '—', '{append}'],
    },
    {
      label: 'E3 · night scanner', rowTotal: 'row 3',
      cells: ['{read}', '{read, write}', '—', '{read, append}'],
    },
  ]
  const colTotals = ['col 3', 'col 2', 'col 1', 'col 2']
  let body = ''
  // object headers
  for (let i = 0; i < 4; i++) {
    const cx = 208 + i * 170 + 83
    body += `\n<text x="${cx}" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${objects[i]}</text>`
  }
  body += `\n<text x="124" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669" ${halo}>DOMAINS</text>`
  body += `\n<text x="928" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669" ${halo}>ROWS</text>`
  // cells
  for (let r = 0; r < 3; r++) {
    const y = 104 + r * 72
    const cy = y + 36
    body += `
<rect x="40" y="${y}" width="168" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>
<text x="124" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${rows[r].label}</text>`
    for (let c = 0; c < 4; c++) {
      const x = 208 + c * 170
      const cx = x + 83
      const filled = rows[r].cells[c] !== '—'
      const fill = filled ? '#e2e8f0' : '#e2e8f0'
      const stroke = filled ? '#2563eb' : '#94a3b8'
      const color = filled ? '#1e293b' : '#d97706'
      body += `
<rect x="${x}" y="${y}" width="166" height="64" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" fill="${color}">${rows[r].cells[c]}</text>`
    }
    body += `
<rect x="892" y="${cy - 12}" width="72" height="24" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#7c3aed" stroke-width="1.2"/>
<text x="928" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${rows[r].rowTotal}</text>`
  }
  // ACL totals row
  body += `\n<text x="124" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669" ${halo}>COLUMNS</text>`
  for (let c = 0; c < 4; c++) {
    const x = 208 + c * 170
    body += `
<rect x="${x}" y="324" width="166" height="24" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#7c3aed" stroke-width="1.2"/>
<text x="${x + 83}" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${colTotals[c]}</text>`
  }
  body += `
<rect x="892" y="324" width="72" height="24" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
<text x="928" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Σ = 8</text>`
  return `<svg viewBox="0 0 1000 448" role="img" aria-label="The cousin roster priced: a 3 by 4 matrix. Row E1, the payments daemon, holds read and write on ledger.db, read on rates.cfg, and append on the vault drive, with an empty spill-log cell. Row E2, the audit clerk, holds read on ledger.db and append on the spill log, with rates.cfg and the vault drive empty. Row E3, the night scanner, holds read on ledger.db, read and write on rates.cfg, and read and append on the spill log, with the vault drive empty. The row totals read 3, 2 and 3; the column totals read ledger.db 3, rates.cfg 2, vault drive 1 and spill log 2; the census is 12 cells with 8 non-empty — the same eight read two ways. The ladder’s questions answered off the panel: ledger.db’s writer is E1 alone, the spill log’s appenders are E2 and E3, and only E1 touches the vault drive." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="900" cy="74" r="2"/>
    <circle cx="90" cy="410" r="2"/><circle cx="640" cy="416" r="2"/><circle cx="960" cy="408" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE COUSIN ROSTER — a 3×4 matrix, our own, priced cold</text>
  <text x="520" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the ladder’s matrix engine: 3 domains × 4 objects — 12 cells, 8 non-empty</text>${body}
  <text x="520" y="392" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>the census: 12 cells · 8 non-empty — ACL columns 3 + 2 + 1 + 2 = 8 · capability rows 3 + 2 + 3 = 8, the same eight read two ways</text>
  <text x="520" y="414" text-anchor="middle" font-size="11" fill="#059669" ${halo}>the ladder’s questions: ledger.db’s writer is E1 alone · the spill log’s appenders are E2 and E3 · only E1 touches the vault drive</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 2 — THE COUSIN-OVERCOMMIT LEDGER. The self-test’s
// overcommit engine: four guests configured for 8 GB each — 32 GB
// against a 24-GB host at ratio 4/3 — with the identical 25% slabs
// shared down to one copy for a 6-GB saving and an honest footprint
// of 26 GB, still 2 GB over the bar.
// ---------------------------------------------------------------------
function os9RCousinLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  let bars = ''
  for (let i = 0; i < 4; i++) {
    const y = 92 + i * 54
    bars += `
<rect x="24" y="${y}" width="400" height="44" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
<text x="34" y="${y + 27}" font-size="10.5" fill="#1e293b" ${halo}>guest ${String.fromCharCode(65 + i)} · 8 GB configured</text>
<rect x="324" y="${y}" width="100" height="44" rx="6" fill="#94a3b8" fill-opacity="0.5" stroke="#7c3aed" stroke-width="1.3"/>
<text x="374" y="${y + 27}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>2 GB</text>`
  }
  const ledger = [
    'configured: 4 guests × 8 GB = 32 GB',
    'physical: 24 GB → the ratio 32/24 = 4/3',
    'identical pages: 25% of 8 GB = 2 GB each',
    'shared down to one copy: 4 × 2 GB → 2 GB',
    'the dedup saving: 8 − 2 = 6 GB',
    'the honest footprint: 32 − 6 = 26 GB',
    'still 2 GB over the bar — the rest rides',
    'on pages the guests never touch at once',
  ]
  let lines = ''
  for (let i = 0; i < ledger.length; i++) {
    lines += `\n<text x="478" y="${150 + i * 30}" font-size="12" fill="#1e293b" ${halo}>${ledger[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 480" role="img" aria-label="The cousin overcommit ledger: four guest bars of 8 GB configured each, every bar carrying a 2-GB amber slab marking the 25% that is identical across all four, stacked above a host bar of 24 GB physical with 8-GB and 16-GB ticks. The worked ledger at the right: configured 4 guests times 8 GB equals 32 GB; physical 24 GB, so the ratio is 32 over 24, which is 4 thirds; identical pages 25% of 8 GB is 2 GB each; shared down to one copy, 4 times 2 GB becomes one 2-GB copy; the dedup saving is 8 minus 2, which is 6 GB; the honest footprint is 32 minus 6, which is 26 GB — still 2 GB over the bar, the rest riding on pages the guests never touch at once." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="76" r="2"/><circle cx="600" cy="70" r="2"/><circle cx="1000" cy="78" r="2"/>
    <circle cx="60" cy="460" r="2"/><circle cx="520" cy="466" r="2"/><circle cx="980" cy="458" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE COUSIN LEDGER — 32 GB configured on a 24-GB host</text>
  <text x="520" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the ladder’s overcommit engine: our own numbers, the same method as 9.3’s 24-on-16</text>${bars}
  <text x="24" y="312" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>the amber slab: the 25% of each guest that is identical across all four</text>
  <rect x="24" y="336" width="400" height="44" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="224" y="363" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>the host: 24 GB physical</text>
  <line x1="157.3" y1="338" x2="157.3" y2="378" stroke="#d97706" stroke-width="1.4"/>
  <line x1="290.7" y1="338" x2="290.7" y2="378" stroke="#d97706" stroke-width="1.4"/>
  <text x="157" y="375" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>8 GB</text>
  <text x="291" y="375" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>16 GB</text>
  <rect x="458" y="92" width="558" height="332" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="737" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" ${halo}>THE LEDGER, WORKED</text>${lines}
  <text x="520" y="452" text-anchor="middle" font-size="11" fill="#059669" ${halo}>dedup shrinks the bill; it does not close the gap — overcommit is a statistical bet, the honest lever behind cloud oversubscription</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 3 — THE DEPENDENCY ROUTE. Chapters 1 through 9 as
// one chain flowing into chapter 10’s door — the manager on one page,
// the craft census (Gantt traces, banker’s tables, fault arithmetic),
// and the two doorsteps: Distributed Systems and Cloud Computing, with
// the case studies continuing on the Drive.
// ---------------------------------------------------------------------
function os9RDoorstepSvg(): string {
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
  const chips = [
    { n: 'CH. 1', l: ['the dual-mode', 'manager'], hot: false },
    { n: 'CH. 2', l: ['processes,', 'threads, uid'], hot: false },
    { n: 'CH. 3', l: ['scheduling,', 'Gantt traces'], hot: false },
    { n: 'CH. 4', l: ['synchronization', 'and its tools'], hot: false },
    { n: 'CH. 5', l: ['deadlock, the', 'banker’s tables'], hot: false },
    { n: 'CH. 6', l: ['memory, page', 'fault arithmetic'], hot: false },
    { n: 'CH. 7', l: ['files and I/O,', 'the inode'], hot: false },
    { n: 'CH. 8', l: ['the Linux pole', '/etc and /dev'], hot: false },
    { n: 'CH. 9', l: ['THIS UNIT —', 'the trust work'], hot: true },
  ]
  let body = ''
  for (let i = 0; i < chips.length; i++) {
    const c = chips[i]
    const x = 24 + i * 118
    const cx = x + 52
    const fill = c.hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = c.hot ? '#7c3aed' : '#2563eb'
    body += `
<rect x="${x}" y="96" width="104" height="96" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${c.hot ? 1.8 : 1.4}"/>
<text x="${cx}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>${c.n}</text>
<text x="${cx}" y="136" text-anchor="middle" font-size="10" fill="#1e293b">${c.l[0]}</text>
<text x="${cx}" y="152" text-anchor="middle" font-size="10" fill="#1e293b">${c.l[1]}</text>`
  }
  return `<svg viewBox="0 0 1240 590" role="img" aria-label="The dependency route into chapter 10: nine chapter chips in a row — chapter 1 the dual-mode manager, chapter 2 processes, threads and uid, chapter 3 scheduling and the Gantt traces, chapter 4 synchronization and its tools, chapter 5 deadlock and the banker’s tables, chapter 6 memory, page tables and fault arithmetic, chapter 7 files and I/O with the inode, chapter 8 the Linux pole with /etc and /dev, and chapter 9 highlighted as this unit, the trust work — flowing into chapter 10’s tall door panel: the synthesis and the doorstep, holding the manager on one page from boot to file with the mechanisms beside it, and the craft census of Gantt traces, banker’s tables and fault arithmetic. The bridges the unit cashed are named beneath the chips: chapter 1’s mode bit to the ring ladder, chapter 2’s uid to the domain, chapter 6’s page tables to the guest’s shadow tables, chapter 8’s /etc to the shadow file. From the door, two paths lead to the doorsteps: Distributed Systems, which networks the managers — processors that share neither memory nor clock, joined by network — and Cloud Computing, which rents the managers at scale, with 9.3’s virtual machines handed over at the door. The case studies continue on the Drive." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="78" r="2"/><circle cx="620" cy="72" r="2"/><circle cx="1050" cy="80" r="2"/>
    <circle cx="120" cy="520" r="2"/><circle cx="700" cy="540" r="2"/><circle cx="1180" cy="520" r="2"/>
  </g>
  <text x="620" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE DEPENDENCY ROUTE — chapters 1 through 9 into chapter 10’s door</text>
  <text x="620" y="56" text-anchor="middle" font-size="12" fill="#059669" ${halo}>nine chapters of machinery, one door — and the two shelves the door opens onto</text>${body}
  <line x1="1074" y1="144" x2="1086" y2="144" stroke="#d97706" stroke-width="1.8"/>${head(1088, 144, 1, 0, '#d97706')}
  <rect x="1092" y="96" width="124" height="280" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="1154" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>CH. 10</text>
  <text x="1154" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>THE SYNTHESIS</text>
  <text x="1154" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>AND THE DOORSTEP</text>
  <line x1="1104" y1="180" x2="1204" y2="180" stroke="#94a3b8" stroke-width="1"/>
  <text x="1154" y="200" text-anchor="middle" font-size="9.5" fill="#1e293b">the manager on</text>
  <text x="1154" y="215" text-anchor="middle" font-size="9.5" fill="#1e293b">one page — boot</text>
  <text x="1154" y="230" text-anchor="middle" font-size="9.5" fill="#1e293b">to file, the</text>
  <text x="1154" y="245" text-anchor="middle" font-size="9.5" fill="#1e293b">mechanisms beside</text>
  <text x="1154" y="260" text-anchor="middle" font-size="9.5" fill="#1e293b">the craft census:</text>
  <text x="1154" y="275" text-anchor="middle" font-size="9.5" fill="#1e293b">Gantt · banker’s</text>
  <text x="1154" y="290" text-anchor="middle" font-size="9.5" fill="#1e293b">· fault arithmetic</text>
  <text x="548" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>the bridges the unit cashed: ch.1’s mode bit → the ring ladder · ch.2’s uid → the domain · ch.6’s page tables → the guest’s shadow tables · ch.8’s /etc → the shadow file</text>
  <text x="548" y="238" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the craft census at the door: Gantt traces (ch. 3) · banker’s tables (ch. 5) · fault arithmetic (ch. 6) — the book’s engines at gate-exam level</text>
  <path d="M 1154 378 L 1154 400 L 340 400" fill="none" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 1154 400 L 900 400" fill="none" stroke="#d97706" stroke-width="1.8"/>${head(340, 414, 0, 1, '#d97706')}${head(900, 414, 0, 1, '#d97706')}
  <rect x="140" y="420" width="400" height="104" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="340" y="444" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>THE DOORSTEP · DISTRIBUTED SYSTEMS</text>
  <text x="340" y="466" text-anchor="middle" font-size="10.5" fill="#1e293b">networks the managers —</text>
  <text x="340" y="482" text-anchor="middle" font-size="10.5" fill="#1e293b">processors that share neither</text>
  <text x="340" y="498" text-anchor="middle" font-size="10.5" fill="#1e293b">memory nor clock, joined by network</text>
  <rect x="700" y="420" width="400" height="104" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="900" y="444" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155" ${halo}>THE DOORSTEP · CLOUD COMPUTING</text>
  <text x="900" y="466" text-anchor="middle" font-size="10.5" fill="#1e293b">rents the managers at scale —</text>
  <text x="900" y="482" text-anchor="middle" font-size="10.5" fill="#1e293b">9.3’s virtual machines handed</text>
  <text x="900" y="498" text-anchor="middle" font-size="10.5" fill="#1e293b">over at the door</text>
  <text x="620" y="560" text-anchor="middle" font-size="11" fill="#059669" ${halo}>the case studies continue on the Drive — the book’s craft moves from the page to the terminal</text>
</svg>`
}

export const blocks9Rc: Block[] = [
  { kind: 'heading', text: 'The Doorstep: The Synthesis Waits' },
  {
    kind: 'para',
    text: 'One lesson remains in the book, and this review ends at its door. Chapter 10, ‘The Synthesis and the Doorstep’, does what its title says. It puts the manager on one page — the whole arc from boot to file, from the firmware’s first instruction to the read and write of a user’s document. The mechanisms stand beside each stage rather than hidden inside it. The arc is the one this unit kept meeting. Chapter 1’s dual-mode manager became the ring ladder in 9.1 and the hypervisor’s problem in 9.3. Chapter 2’s process identity became the domain. Chapter 6’s page tables became the guest’s shadow tables. Chapter 8’s /etc became the shadow file. When chapter 10 says the manager on one page, it is cashing exactly these bridges — and the review’s concept map is the receipt.',
  },
  {
    kind: 'para',
    text: 'The synthesis also takes a craft census: the whole book’s engines, at gate-exam level. The Gantt traces of the scheduling work, where a CPU burst is drawn and priced. The banker’s tables of the deadlock work, where a state is declared safe or unsafe on paper. The fault arithmetic of the memory work, where effective access times are computed from hit rates. These are the engines the earlier chapters built, and this unit’s examinations will assume them. Gate-exam level means produced, not recognized. The census asks you to draw the trace, fill the table, run the arithmetic, cold. That is why this review ended in a ladder and a drill week rather than a summary. The synthesis will demand the same standard over the whole book. And the unit that just closed was the last chance to practise it on fresh ground.',
  },
  {
    kind: 'para',
    text: 'And then the doorsteps proper. Distributed Systems networks the managers — processors that share neither memory nor a clock, joined by network, each running its own instance of everything this book built. So the chapters on the next shelf begin where ch.9’s hypervisor ends: with several machines that must be made to act like one story. Cloud Computing rents the managers at scale — and 9.3’s virtual machines are handed over at the door. The overcommit ledger, the dedup saving, the type ladder and the image walk are the cloud’s own machinery, seen from the engine room before the business model arrives. The unit declared that echo, and the doorstep cashes it. The case studies continue on the Drive, where the whole book’s craft moves from the page to the terminal. Two doors, one hallway — and both open onto the same fact. The manager this book built is now the commodity being networked and rented.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The matrix drew the law and read it two ways. The war priced the smash, the salt and the login stack. The manager managed ran the operating system one level up and fenced the process that needed less than a machine. Three seats, one boundary, three bloodlines, four honest trades, six engines, one drill week. Say the closing census once more, from memory, without looking. Fourteen of twenty, read both ways. Offset 72, span 80, the canary’s $2^{64}$, sixty-five thousand five hundred and thirty-six variants, the 196,608× multiplier. Twenty-four gigabytes on sixteen at one-and-a-half with the 4-GB saving, four crossings, five layers and the sixth. If that paragraph came out clean, the unit is yours. And chapter 10 is waiting at the end of the hall with the whole book in its hands.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: 'The GATE CSE S8 and UGC NET U5 registers read the unit as census and craft, and the ledger names both lines: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’. Produce: the two readings of the roster with their totals. The smash arithmetic — offset 72, span 80 — and the canary’s $2^{64}$. The salt arithmetic with the 196,608× multiplier. The passwd and shadow field censuses. The PAM control flags. The type ladder with its named products. The overcommit ratio. The layer walk into the 6th COW layer. The repeat marks are the numbers — 14 of 20; 4,4,2,2,2 against 3,3,4,4; 72 and 80; 65,536 and 196,608; 7 and 9; 0 · 1 · 2; 1.5 and the 4-GB saving; 5 layers and the 6th. They are checkable in one line, and wrong in many. The unit’s register in one sentence: the censuses, produced cold, both directions.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Seat 9.1’s engine-verified roster runs four domains against five objects — 20 cells, 14 of them non-empty. Read the roster the ACL way, by column. How do the fourteen entries fall?',
        options: [
          'ledger.txt 3, rates.txt 3, invoice.txt 3, tape drive 3, log stream 2 — the columns fill evenly, one entry per interested domain.',
          'ledger.txt 4, rates.txt 4, invoice.txt 2, tape drive 2, log stream 2 — a grand total of 14, which the capability rows count again as 3, 3, 4, 4.',
          'ledger.txt 5, rates.txt 4, invoice.txt 2, tape drive 2, log stream 1 — every domain appears somewhere in every column that matters.',
          'ledger.txt 4, rates.txt 4, invoice.txt 3, tape drive 2, log stream 1 — still fourteen, but spread differently once the auditor’s invoice right is counted.',
          'The column reading cannot produce fourteen — an ACL lists one entry per object, so five objects give five entries and no more.',
        ],
        answer: 1,
        explain: 'The pinned ACL derivation: ledger.txt 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2 and the log stream 2, totalling 14. The capability rows (D1 3, D2 3, D3 4, D4 4) count the same fourteen the other way — the row-and-column consistency the engine verified. Option 0 invents an even spread: the two text files are the busiest columns at four entries each, and no column in the roster fills to a uniform three. Option 2 invents a five-entry ledger column and demotes the log stream to one. But the appenders census pins the log stream’s appenders as D3 and D4 — two domains, two entries. Option 3 reaches fourteen by the wrong road: invoice.txt holds exactly 2 entries and the log stream exactly 2, so its 3-and-1 split double-counts one object and drops another. Option 4 mistakes what an ACL lists — one entry per domain-and-object pairing in that object’s column, not one per object. The fourteen are the matrix’s non-empty cells, re-shelved by column.',
      },
      {
        q: 'The salt arithmetic of 9.2, pinned: a 16-bit salt, a 10,000-word dictionary, three stored hashes. What does salting cost the attacker, and by what factor does it multiply the attack?',
        options: [
          '10,000 × 3 = 30,000 trials either way — the salt changes how hashes are stored, not how many trials a dictionary attack needs.',
          '10,000 × 65,536 = 655,360,000 trials — a 65,536-fold multiplier, one variant per word in the dictionary.',
          '10,000 × 3 × 65,536 = 1,966,080,000 trials — a 196,608-fold multiplier, the variant count times the hash count.',
          '10,000 × 3 = 30,000 unsalted, and 30,000 × 16 = 480,000 salted — a 16-fold multiplier, one per salt bit.',
          '65,536 trials in total — the dictionary is walked once per salt variant, and the three hashes share the walk.',
        ],
        answer: 2,
        explain: 'The pinned economics: unsalted, one pass of the 10,000-word dictionary covers all three hashes, because the same password hashes the same way everywhere — 10,000 trials. A 16-bit salt gives 65,536 variants per password, so two users with the same password get different hashes. Every stored hash must be attacked under its own salt, word by word and variant by variant: 10,000 × 3 × 65,536 = 1,966,080,000 trials. The multiplier is 196,608 = 3 × 65,536 — the hash count times the variant count. Option 0 misses the whole point: the salt exists precisely to make the trials multiply. Option 1 prices one hash’s variants and forgets the three hashes. Option 3 confuses bits with variants — sixteen bits mean 65,536 variants, not sixteen. Option 4 imagines a shared walk. There is no common pass, because no two hashes share a salt.',
      },
      {
        q: 'A type-2 hosted hypervisor runs a guest that makes one syscall round trip. Count the mode crossings, and name the bill the census says the type-1 world exists to dodge.',
        options: [
          '2 crossings — the trap into the guest kernel and the matching return; the host is never involved in a guest’s syscall.',
          '3 crossings — guest user to guest kernel, guest kernel to the VMM, and the return — with the host kernel sitting below it all and never seeing the call.',
          '8 crossings — each of the four legs doubles at the x86’s four rings, ring 0 through ring 3.',
          '16 crossings — two traps times four rings times two directions, the worst case the ring ladder allows.',
          '4 crossings — 2 forward crossings (guest user → guest kernel, then VMM/host user → host kernel) doubled by the return — and one crossing fewer per call is why the type-1 world exists.',
        ],
        answer: 4,
        explain: 'The pinned mode-crossing census: the guest user traps into the guest kernel — crossing 1. The guest kernel, believing itself privileged on real hardware, is in fact a host user process, so its privileged act traps again into the host kernel through the VMM — crossing 2. And the return walks both crossings back: 2 forward crossings × 2 directions = 4. The type-1 bare-metal hypervisor removes the host-OS layer, so the guest kernel talks to the hypervisor directly — one crossing fewer per call. At syscall rates, that is a bill a datacentre feels. Option 0 forgets the host: a type-2 guest’s kernel is just a process from the host’s point of view. Option 1 stops at the VMM without pricing the host kernel’s trap. Options 2 and 3 multiply by the ring count. But the census counts mode crossings, user to kernel and back — not ring-number arithmetic. The four rings are privilege levels, not a toll schedule.',
      },
      {
        q: 'The honest trade between the ACL column and the capability row — two readings of the same matrix — stated fairly:',
        options: [
          'The capability row revokes with one edit while the ACL column must chase every holder — capability systems bought cheap revocation and the column pays for it.',
          'Neither reading can revoke at all without the back-pointer indirection table — the fourteen cells are frozen until a capability table is rebuilt.',
          'Both readings revoke in one edit, so the real trade is delegation speed — a row copies rights faster than a column admits them.',
          'The ACL column revokes one right with a single edit, while the capability row must chase every holder — cheap revocation on one side, cheap delegation on the other.',
          'Revocation is impossible in any access-matrix scheme — the matrix is a mechanism, and mechanisms never carry policy like revocation.',
        ],
        answer: 3,
        explain: 'The pinned revocation census: revoking one right without indirection means scanning — worst case all 14 non-empty cells. The ACL column revokes with one edit (find the object’s column, strike the entry), while the capability row must chase every holder of the right. Back-pointers — indirection through a capability table — are the fix that drops the chase to the single entry. That is why option 1 reads the law backwards: the plain matrix column revokes fine without them. Option 0 states the trade reversed — it is the column that revokes cheaply and the row that delegates cheaply. A domain holding the transfer right hands rights along its row without touching any column. Option 2 flattens the trade: the two readings differ exactly at revocation, and delegation is where the row wins. Option 4 overstates into nonsense — the matrix is a mechanism that enforces policy, and revocation is policy the mechanism executes, by edit or by scan.',
      },
      {
        q: 'The book’s contract for chapter 10, ‘The Synthesis and the Doorstep’, is pinned. What does the doorstep proper name — and hand over?',
        options: [
          'Distributed Systems networks the managers, and Cloud Computing rents them at scale — 9.3’s virtual machines handed over at the door, with the case studies continuing on the Drive.',
          'Embedded Systems and Distributed Systems — the two poles of the scale trade, one shrinking the manager onto a chip, the other spreading it across a network.',
          'Cloud Computing and Mobile Computing — the two renting models the life-cycle census priced in 9.3’s create, clone and delete walk.',
          'Cybersecurity and Cryptography — the theory 9.2 deferred to the shelf’s own book now returns as the door the synthesis opens onto.',
          'Real-Time Systems and Fault Tolerance — the two engineering disciplines the craft census adds to the Gantt traces and the banker’s tables.',
        ],
        answer: 0,
        explain: 'The pinned doorstep census: chapter 10 puts the manager on one page — from boot to file, with the mechanisms beside — and takes the craft census (Gantt traces, banker’s tables, fault arithmetic) at gate-exam level. Then it names the doorsteps proper: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale — with 9.3’s virtual machines handed over at the door, the modern deployment echo the unit declared, and the case studies continuing on the Drive. Option 1 substitutes embedded systems, a real topic of the wider field but not the named door. Option 2 swaps in mobile computing, which the life-cycle census never priced. Option 3 confuses the declared cross-reference — the Cybersecurity book owns the cryptography theory as a neighbour on the shelf, not as chapter 10’s door. Option 4 invents two disciplines and grafts them onto a craft census that names exactly three engines: the traces, the tables and the arithmetic.',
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
            q: 'The cousin roster, read both ways. Illustration 2 priced the 3×4 cousin — E1 the payments daemon, E2 the audit clerk, E3 the night scanner, over ledger.db, rates.cfg, the vault drive and the spill log. Produce the ACL column census and the capability row census. Check the two totals against each other. Then answer the census questions: who can write ledger.db, who can append to the spill log, and who touches the vault drive at all. The solution figure draws the priced panel.',
            solution: [
              'Take the roster as Illustration 2 priced it: 3 domains × 4 objects — 12 cells, 8 non-empty (E1 fills 3, E2 fills 2, E3 fills 3).',
              'So, read it the column way, object by object: ledger.db is touched by E1, E2 and E3 — 3 entries; rates.cfg by E1 and E3 — 2; the vault drive by E1 alone — 1; the spill log by E2 and E3 — 2.',
              'Now, check the column total: 3 + 2 + 1 + 2 = 8 — the same eight the non-empty census counted.',
              'Now, read it the row way: E1 holds ledger.db {read, write}, rates.cfg {read} and the vault drive {append} — 3; E2 holds ledger.db {read} and the spill log {append} — 2; E3 holds ledger.db {read}, rates.cfg {read, write} and the spill log {read, append} — 3.',
              'Check the row total: 3 + 2 + 3 = 8 — row and column agree, one matrix, two readings, one census.',
              'Hence the census questions, straight off the cells: the writer of ledger.db is E1 alone (only its cell carries write); the appenders of the spill log are E2 and E3; and only E1 touches the vault drive, append and nothing more.',
            ],
            answer: 'ACL columns: ledger.db 3, rates.cfg 2, vault drive 1, spill log 2 — total 8; capability rows: E1 3, E2 2, E3 3 — total 8; ledger.db’s writer is E1 alone; the spill log’s appenders are E2 and E3; only E1 touches the vault drive.',
            figures: [
              {
                caption: 'The cousin roster priced: E1 holds {read, write} on ledger.db, {read} on rates.cfg and {append} on the vault drive; E2 holds {read} on ledger.db and {append} on the spill log; E3 holds {read} on ledger.db, {read, write} on rates.cfg and {read, append} on the spill log — 12 cells, 8 non-empty, the column census 3, 2, 1, 2 against the row census 3, 2, 3.',
                svg: os9RCousinMatrixSvg(),
              },
            ],
          },
          {
            q: 'The smash geometry, produced cold. A 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that. Give the return address’s offset, the span an 80-byte input smashes, and the blind-guess bill a 64-bit canary charges. Then say what the canary is checked against, and what it does not do.',
            solution: [
              'Take the stack’s order: the buffer occupies bytes 0 through 63; the saved frame pointer sits 8 bytes above the buffer’s end; the saved return address sits 8 bytes above that.',
              'So, the offset: 64 + 8 = 72 — the pinned smash offset, the return address’s seat.',
              'Now, the span: an 80-byte input writes 80 − 64 = 16 bytes past the end — exactly the saved frame pointer (8 bytes) plus the saved return address (8 bytes); the smash span is 80.',
              'Check the canary: it is a random value planted below the saved frame pointer and checked on return — a 64-bit canary charges $2^{64} = 18,446,744,073,709,551,616$ blind guesses.',
              'Hence the honest limits: the canary is checked against the value planted at entry, and it does not prevent the overflow — the smash still happens, byte for byte; the canary only prices the hijack.',
            ],
            answer: 'Offset 72; span 80 — the 16 bytes over are the saved FP plus the return address; the canary’s blind-guess bill is $2^{64} = 18,446,744,073,709,551,616$; it is checked against the value planted at entry, and it prices the hijack rather than healing the bug.',
          },
          {
            q: 'The type ladder, identified from products. Classify each of IBM LPAR, Oracle LDOM, Xen, Hyper-V, KVM, vSphere/ESXi, VirtualBox, VMware Workstation and Parallels into the ladder. State the tell you used. Then say what paravirtualization changes about the guest, and what the type-0 rung’s creation rule is.',
            solution: [
              'Take the ladder’s question as the tell: what does the hypervisor boot on — firmware, the bare metal, or a host operating system?',
              'So, type 0, the firmware partition: IBM LPAR and Oracle LDOM — resources dedicated by firmware.',
              'Now, type 1, the bare-metal hypervisor: Xen, Hyper-V, KVM and vSphere/ESXi — the hypervisor owns the box, and the operating systems run inside the VMs it provides.',
              'Now, type 2, the hosted hypervisor: VirtualBox, VMware Workstation and Parallels — each rides a host OS, a program among programs.',
              'Check the side technique: paravirtualization modifies the guest so that it KNOWS it is virtualized and cooperates — the alternative is full emulation, which imitates a machine the guest never heard of.',
              'Hence the type-0 creation rule, the honest price of dedication: the creation fails unless the vCPUs it asks for — the pinned two — are free and unallocated.',
            ],
            answer: 'Type 0: IBM LPAR, Oracle LDOM (firmware, dedicated — creation fails if the vCPUs are not free); type 1: Xen, Hyper-V, KVM, vSphere/ESXi (bare metal, OSes inside the VMs); type 2: VirtualBox, VMware Workstation, Parallels (hosted, rides a host OS); the tell is what it boots on; paravirtualization makes the guest know and cooperate.',
          },
          {
            q: 'The two file censuses, verbatim. Give /etc/passwd’s seven fields and /etc/shadow’s nine. State the three field-2 conventions of passwd and what each means. Then say who may read the shadow file, and which three utilities run setuid root to write it.',
            solution: [
              'Take /etc/passwd first, all seven fields: name, password, uid, gid, gecos, home, shell.',
              'So, /etc/shadow, all nine: login, hash, lastchg, min, max, warn, inactive, expire, flag.',
              'Now, the field-2 conventions of passwd: x means the hash lives in shadow; * means the login is disabled; a blank means no password is required — the red flag.',
              'Check the guard: the shadow file is root-readable only — the hashes left the world-readable passwd — and passwd, chfn and chsh run setuid root, so ordinary users change their own rows through the utilities without ever opening the file.',
              'Hence the split in one sentence: passwd is the public directory, shadow the vault, and the setuid trio is the only legal door between them.',
            ],
            answer: 'passwd: name, password, uid, gid, gecos, home, shell; shadow: login, hash, lastchg, min, max, warn, inactive, expire, flag; x = hash in shadow, * = disabled, blank = no password required; shadow is root-readable only; passwd, chfn and chsh run setuid root.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the cousin salt space. A site salts with 12 bits instead of 9.2’s 16. Give the variant count. Then price an 8,000-word dictionary against 2 stored hashes — the unsalted walk, the salted walk, and the multiplier. Work every multiplication.',
            solution: [
              'Take the variant count first: 12 bits give $2^{12} = 4,096$ variants per password — the cousin of the pinned $2^{16} = 65,536$.',
              'So, the unsalted walk: with no salt, the same password hashes the same way everywhere, so one pass of the dictionary covers every copy — 8,000 trials against the 2 stored hashes.',
              'Now, the salted walk: each hash carries its own salt, so every word must be tried under every variant for each hash — 8,000 × 2 × 4,096 trials.',
              'Check the arithmetic: 8,000 × 2 = 16,000; then 16,000 × 4,096 = 65,536,000 — the salted bill.',
              'Check the multiplier: 65,536,000 ÷ 8,000 = 8,192 = 2 × 4,096 — the hash count times the variant count, exactly the shape of the pinned 196,608 = 3 × 65,536.',
              'Hence the method, which is the keeper: the multiplier is always hashes × variants — the census transfers, the arithmetic is new.',
            ],
            answer: 'A 12-bit salt gives $2^{12} = 4,096$ variants; unsalted, 8,000 trials; salted, 8,000 × 2 × 4,096 = 65,536,000 trials — an 8,192-fold multiplier, the hashes (2) times the variants (4,096).',
          },
          {
            q: 'Complete the PAM verdict table. The pinned stack runs pam_securetty(required), pam_unix(required), pam_tally(required), pam_nologin(requisite) — and the nologin module FAILS. State, for each module, whether it executes and what it contributes, and give the final verdict. Then re-run the table with pam_unix failing instead (required) and nologin passing — and say what changes and what does not.',
            solution: [
              'Take the pinned stack in order: pam_securetty, pam_unix, pam_tally — all required — and pam_nologin, requisite, sitting last.',
              'So, the pinned run: all four modules execute; the three required modules pass and accumulate their verdicts; the requisite fails, and a requisite failure aborts — the verdict is deny, the failure registered fast after the whole stack had already run.',
              'Now, the variation: pam_unix fails, required — and a required failure keeps counting, so execution continues: pam_tally runs and passes, pam_nologin runs and passes.',
              'Check the verdict: the accumulated failure still denies the login — deny again, but by accumulation rather than by abort.',
              'Hence the control census in one line: required keeps counting — every module runs and the verdict sums; requisite stops the count — nothing after it runs. Both tables end in deny, by different roads.',
            ],
            answer: 'Pinned run: all four execute, the three required pass and accumulate, the requisite fails and aborts — deny. Variation: pam_unix fails but is required, so counting continues — all four still execute, and the accumulated failure denies again; the road changes (abort vs accumulate), the verdict does not.',
          },
          {
            q: 'Order the layer lookup. The 5-layer image runs, top to bottom: app code, app config, python runtime, distro base, kernel-adjacent libs. Walk the lookup for the python interpreter. Then for a shell utility that lives in the distro base. Then say what happens when the container writes its own rates file — and what stays true about the 5-layer image throughout.',
            solution: [
              'Take the walk’s law: reads walk top-down, and the first match wins.',
              'So, the python interpreter: the walk consults the app-code layer (miss), the app-config layer (miss), and answers at the third layer — the python runtime: 3 layers consulted, found at the runtime layer, the pinned walk.',
              'Now, the shell utility from the distro base: app code (miss), app config (miss), python runtime (miss), distro base (hit) — 4 layers consulted, found at the fourth.',
              'Check the write: a write edits no layer — the file is copied up into a fresh 6th writable layer, copy-on-write, and later reads find it there first, at the top.',
              'Hence the honesty that holds throughout: the 5-layer image stays immutable — every write lands in the 6th — and the container shares the host kernel, so there is no guest kernel to boot.',
            ],
            answer: 'The interpreter: 3 layers consulted, found at the python runtime layer; the base utility: 4 layers consulted, found at the distro base; a write copies up into the fresh 6th COW layer — and the 5-layer image stays immutable, with the host kernel shared and no guest kernel to boot.',
          },
          {
            q: 'Walk the portals and price the revocation. In 9.1’s roster, D4 holds transfer-to-D2 and D1 holds switch-to-D3. Say what D4 may do to its tape rights, and what happens to D2’s tape cell when it does. Say what a switch actually changes. Then price revoking one right with and without back-pointers, and state the split reading of who revokes cheaply.',
            solution: [
              'Take the copy rule: copy(right, from Di to Dj) is legal only when the transfer right sits in the (Di, Dj) cell — D4 holds transfer-to-D2, so the copy is legal.',
              'So, D4 transfers its tape rights — read and append — to D2: D2’s tape cell becomes {read, append}.',
              'Now, the switch: switch(Di to Dj) is legal only when switch sits in the (Di, Dj) cell; D1 holds switch-to-D3, and a switch is a capability-list rebind — the process changes which row it reads, with ZERO hardware crossings.',
              'Check the contrast: a transfer copies rights between rows — data movement; a switch re-points the process at a different row — a pointer change.',
              'Now, the revocation price: without indirection, revoking one right means scanning for its holder — worst case all 14 non-empty cells; with back-pointers, the cost falls to the single entry.',
              'Hence the split reading: the ACL column revokes with one edit; the capability row must chase every holder — cheap delegation against cheap revocation, the honest trade of the two views.',
            ],
            answer: 'D4 may transfer its tape read and append to D2 (transfer sits in the D4→D2 cell), making D2’s tape cell {read, append}; a switch — D1→D3, switch in the cell — is a rebind with zero hardware crossings; revocation costs worst case 14 cells scanned without indirection, one entry with back-pointers; the column edits once, the row chases.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the cousin overcommit ledger. A 24-GB host runs four guests, each configured for 8 GB, and 25% of each guest’s resident memory is identical across all four. Give the configured total, the overcommit ratio, the dedup saving and the honest footprint. Then say what the remainder rides on, and how the method mirrors 9.3’s pinned ledger. The solution figure draws the ledger.',
            solution: [
              'Take the configured total first: four guests at 8 GB each — 4 × 8 = 32 GB configured against 24 GB physical.',
              'So, the ratio: 32 over 24 = $\\frac{4}{3}$, about 1.33 — the cousin of the pinned 24-on-16 at 1.5, priced by the same division.',
              'Now, the dedup: 25% of each guest’s 8 GB is 2 GB; across four guests that is 4 × 2 = 8 GB of identical pages, shared down to one 2-GB copy.',
              'Check the saving: 8 − 2 = 6 GB — the same slab arithmetic as the pinned 4-GB saving, $(4 - 1) \\times 2$ against the pin’s $(3 - 1) \\times 2$.',
              'Now, the honest footprint: 32 − 6 = 26 GB — still 2 GB over the 24-GB bar, so dedup alone does not close the gap; the remainder rides on pages the guests never touch at once — overcommit is a statistical bet.',
              'Hence the mirror: the pinned ledger ran 24 GB on 16 GB at ratio 1.5 with a 4-GB saving; the cousin runs 32 on 24 at $\\frac{4}{3}$ with a 6-GB saving — the method transfers whole, and the honest lever behind cloud oversubscription is the same lever in both.',
            ],
            answer: '32 GB configured on 24 GB — ratio $\\frac{4}{3}$, about 1.33; the identical 25% is 4 × 2 GB shared down to one copy, saving 6 GB; the honest footprint is 32 − 6 = 26 GB, still 2 GB over — the rest rides on untouched pages, exactly as the pinned 24-on-16 ledger’s 20 GB rode past 16.',
            figures: [
              {
                caption: 'The cousin overcommit ledger: four guest bars of 8 GB each — 32 GB configured — every bar carrying its 2-GB identical slab, stacked above the 24-GB host bar; the worked arithmetic at the right runs 4 × 8 = 32, ratio 32/24 = 4/3, the 4 × 2 GB shared down to one 2-GB copy, the 6-GB saving, and the honest footprint of 26 GB — still 2 GB over the bar.',
                svg: os9RCousinLedgerSvg(),
              },
            ],
          },
          {
            q: 'Count the cousin gate walk. A ring-3 process issues 6 syscalls and takes 2 timer interrupts, then switches from D1 to D3 by a legal switch. Count the gates crossed, split by kind. Say what the switch adds to the hardware count. And compare the walk with the pinned 4-and-1 walk of 9.1.',
            solution: [
              'Take the census’s rule: ring crossings are gates — every syscall instruction is a syscall gate, and every trap or interrupt is a trap gate; the pinned walk priced 4 syscalls and 1 timer interrupt as 5 gates.',
              'So, the cousin: the 6 syscalls contribute 6 syscall gates; the 2 timer interrupts contribute 2 trap gates.',
              'Now, the sum: 6 + 2 = 8 gates — the same arithmetic, new numbers.',
              'Check the switch: switching from D1 to D3 is a capability-list rebind — a policy act inside the matrix that contributes ZERO hardware crossings; the gate count stays 8.',
              'Hence the comparison: the pin’s 4 + 1 = 5 gates and the cousin’s 6 + 2 = 8 gates differ only in the operands — and in both walks, the switch is the one move that never touches the hardware.',
            ],
            answer: '6 syscall gates + 2 trap gates = 8 gates; the switch adds zero crossings, being a rebind rather than a trap; the pinned walk’s 4 syscalls + 1 timer interrupt = 5 gates is the same arithmetic with different operands.',
          },
          {
            q: 'Name the route into chapter 10. Trace the four bridges from the earlier chapters into this unit — chapters 1, 2, 6 and 8. Then state what the synthesis does with each flagship: the manager on one page, the craft census, and the two doorsteps. The solution figure draws the dependency route.',
            solution: [
              'Take the four bridges: chapter 1’s dual-mode bit returns twice — as 9.1’s ring ladder and as 9.3’s hypervisor problem; chapter 2’s uid identity returns as 9.1’s domain; chapter 6’s page tables return as the guest’s shadow tables in 9.3; chapter 8’s /etc returns as the shadow file in 9.2’s practice census.',
              'So, the manager on one page: chapter 10 walks the arc from boot to file with the mechanisms beside it — the whole book’s manager drawn as a single page, the bridges cashed.',
              'Now, the craft census: the engines at gate-exam level — Gantt traces from the scheduling work, banker’s tables from the deadlock work, fault arithmetic from the memory work; produced, not recognized.',
              'Check the doorsteps: Distributed Systems networks the managers — processors that share neither memory nor clock, joined by network; Cloud Computing rents them at scale, with 9.3’s virtual machines handed over at the door — and the case studies continue on the Drive.',
              'Hence the route in one sentence: four bridges in, one page of manager, a census of engines, two doors out — and the unit you just closed is the last room before the door.',
            ],
            answer: 'ch.1 → the ring ladder and the hypervisor’s problem; ch.2 → the domain; ch.6 → the guest’s shadow tables; ch.8 → the shadow file; ch.10 → the manager on one page (boot to file, mechanisms beside), the craft census (Gantt traces, banker’s tables, fault arithmetic), and the doorsteps — Distributed Systems and Cloud Computing, 9.3’s VMs handed over, with the case studies on the Drive.',
            figures: [
              {
                caption: 'The dependency route: nine chapter chips — ch.1’s dual-mode manager, ch.2’s processes and uid, ch.3’s Gantt traces, ch.4’s tools, ch.5’s banker’s tables, ch.6’s page tables and fault arithmetic, ch.7’s files, ch.8’s /etc and /dev, and ch.9 highlighted as this unit — flowing into chapter 10’s door, with the four bridges named beneath and the two doorstep panels — Distributed Systems and Cloud Computing — waiting below the door.',
                svg: os9RDoorstepSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 9.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson91: Lesson = {
  id: 'os-protection-domains-access-matrices',
  number: '9.1',
  title: 'Protection Domains and Access Matrices',
  concepts: [
        'protection vs security: the internal law against the external war',
    'mechanism vs policy: the split that makes both thinkable',
    'the ring census: 4 defined, 2 mainstream-used, the gate arithmetic (5 crossings)',
    'the domain: a set of object-right pairs, the UNIX uid echo',
    'the 4x5 access-matrix roster: 14 non-empty cells, the row and column questions',
    'the two readings: the ACL column [4,4,2,2,2] and the capability row [3,3,4,4] — 14 both ways',
    'the copy-and-switch portals: transfer and switch, the 0-crossing rebind',
    'revocation: the ACL one-edit against the capability chase (14 worst case)',
    'the policy families: RBAC, MAC, capability systems, language-based',
  ],
  objectives: [
        'state the protection-vs-security split and the least-privilege principle',
    'say the ring census from memory and price the gate crossings',
    'read an access matrix by row and by column',
    'derive the ACL and capability lists from one matrix',
    'walk the copy and switch operations under their portal rules',
    'price revocation under both readings',
    'name the four policy families and their one-line laws',
  ],
  prerequisites: [
        'os-unit-8-completion-review',
    'os-system-calls-kernel-versus-user',
  ],
  sources: [
        'cs-os-osc10e-ch16-17',
    'cs-os-hlw3e-ch7',
  ],
  blocks: [...blocks91a, ...blocks91b, ...blocks91c],
}

// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'os-security-mechanism-census',
  number: '9.2',
  title: 'The Security Mechanism Census',
  concepts: [
        'the five violations: confidentiality, integrity, availability, theft of service, denial of service',
    'the program-threat census: trojan, trap door, login spoofer, overflow, virus, worm',
    'the smash geometry: 64-byte buffer, return address at 72, the 80-byte span',
    'the canary: a $2^{64}$ blind guess',
    'cryptography at census level: symmetric, asymmetric, the one-time pad (the Cybersecurity cross-reference declared)',
    'the salt arithmetic: 65,536 variants, the 196,608x dictionary multiplier',
    'the Linux craft: /etc/passwd 7 fields, /etc/shadow 9 fields, the field-2 conventions',
    'the PAM stack: required accumulates, requisite aborts',
    'the defense census: virus protection, auditing, IDS, firewall, hardening',
  ],
  objectives: [
        'recite the five potential violations with their verbs',
    'narrate the smash and the canary defense',
    'price the salt multiplier on a dictionary attack',
    'read a passwd and a shadow line field by field',
    'walk a PAM stack to its verdict',
    'recite the defense census',
  ],
  prerequisites: [
        'os-protection-domains-access-matrices',
    'os-the-process-concept',
  ],
  sources: [
        'cs-os-osc10e-ch16-17',
    'cs-os-hlw3e-ch7',
  ],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}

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

// ---------------------------------------------------------------------------
// Lesson 9.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson9R: Lesson = {
  id: 'os-unit-9-completion-review',
  number: '9.R',
  title: 'Unit 9 Completion Review',
  concepts: [
        'the unit census: three seats, three engine-verified flagships',
    'the concept map: the ring ladder to the domain to the matrix to the two readings to the portals',
    'the three bloodlines: mechanism-vs-policy, least privilege, the manager managed',
    'the honest trades: ACL vs capability, canary vs overflow, VM vs container, the type ladder',
    'the self-test ladder: the cousin matrix, the cousin salt, the cousin ledger',
    'the spaced-repetition week plan',
    'the doorstep: ch.10 the synthesis — the manager on one page, the craft census, Distributed and Cloud',
  ],
  objectives: [
        'recite the unit census and match each flagship to its engine verdict',
    'walk the concept map edge by edge and name each bridge',
    'price the three cousin problems cold',
    'defend the honest trades both ways',
    'schedule the week of drills',
    'state the doorstep into ch.10',
  ],
  prerequisites: [
        'os-protection-domains-access-matrices',
    'os-security-mechanism-census',
    'os-virtual-machines-manager-managed',
  ],
  sources: [
        'cs-os-osc10e-ch16-17',
    'cs-os-osc10e-ch18',
  ],
  blocks: [...blocks9Ra, ...blocks9Rb, ...blocks9Rc],
}

// ---------------------------------------------------------------------------
// Chapter 9 export
// ---------------------------------------------------------------------------

export const chapter9: Chapter = {
  number: 9,
  slug: 'protection-security-and-vms',
  title: 'Protection, Security and Virtual Machines',
  summary: 'The manager as guard, told small: the guard and the fence are different jobs. Protection domains and the access matrix (who may touch what — the castle of round walls, domains as rooms, rights as keys; the ACL/capability two readings, the copy-and-switch portals, the policy families), the security mechanism census (attacks named and defenses priced — the five violations, the chess-clock trojan, the key under the mat, the smash geometry and the canary, the salt arithmetic, one-time passwords, the PAM craft — the Cybersecurity cross-reference declared), and virtual machines as the manager managed (a babysitter for whole computers: the hypervisor type ladder, trap-and-emulate, the overcommit ledger, the container fence — the modern deployment echo handed to Cloud Computing).',
  status: 'complete',
  lessons: [
  lesson91,
  lesson92,
  lesson93,
  lesson9R
  ],
  plannedLessons: [],
}
