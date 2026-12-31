import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

