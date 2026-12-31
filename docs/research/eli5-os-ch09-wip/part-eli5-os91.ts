import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

