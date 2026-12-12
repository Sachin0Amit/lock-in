import type { Block } from '../../../src/data/library/types'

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
      return `<rect x="36" y="${y}" width="132" height="24" rx="4" fill="${hot ? '#ffedd5' : 'none'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.6 : 1}"/>
  <text x="42" y="${y + 16}" font-size="9.5" fill="${hot ? '#ea580c' : '#166534'}" ${F}>${label}</text>`
    })
    .join('\n  ')
  const holders = ['D1 — 3 entries · holds tape', 'D2 — 3 entries · a copy?', 'D3 — 4 entries', 'D4 — 4 entries · holds tape']
  const holderRows = holders
    .map((t, i) => `<text x="280" y="${132 + i * 22}" font-size="10" fill="#166534" ${F}>${t}</text>`)
    .join('\n  ')
  return `<svg viewBox="0 0 760 450" role="img" aria-label="Revocation, the asymmetric bill. Card one, the ACL way: the tape column is stored with the object — D1 append, D4 read plus append — so revoking D4 is one edit in one place. Card two, the capability way: the holders are scattered — D1 with 3 entries, D2 with 3, D3 with 4, D4 with 4 — and rights may have been copied on, so the worst case chases through all 14 non-empty cells. Card three, with indirection: a capability points at an entry in a global table, which points at the object; deleting the one entry kills every capability through it. The bottom band: the ACL revokes in one edit; the capability chase falls from 14 cells to 1 entry with indirection." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>REVOCATION — THE ASYMMETRIC BILL OF THE TWO READINGS</text>

  <!-- card 1: the ACL way -->
  <rect x="24" y="64" width="228" height="280" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="36" y="88" font-size="11" font-weight="700" fill="#166534" ${F}>THE ACL WAY</text>
  <text x="36" y="104" font-size="9.5" fill="#0f766e" ${F}>edit the column — one place</text>
  <text x="36" y="126" font-size="9.5" font-weight="700" fill="#166534" ${F}>tape drive — the stored ACL</text>
  ${miniColumn}
  <line x1="40" y1="222" x2="164" y2="210" stroke="#dc2626" stroke-width="2"/>
  <text x="176" y="222" font-size="10.5" font-weight="700" fill="#ea580c" ${F}>ONE edit</text>
  <text x="36" y="254" font-size="10" fill="#166534" ${F}>the list is stored WITH the</text>
  <text x="36" y="270" font-size="10" fill="#166534" ${F}>object — immediate, selective,</text>
  <text x="36" y="286" font-size="10" fill="#166534" ${F}>partial or total, permanent</text>
  <text x="36" y="302" font-size="10" fill="#166534" ${F}>or temporary: your choice.</text>

  <!-- card 2: the capability way -->
  <rect x="268" y="64" width="228" height="280" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="280" y="88" font-size="11" font-weight="700" fill="#166534" ${F}>THE CAPABILITY WAY</text>
  <text x="280" y="104" font-size="9.5" fill="#0f766e" ${F}>chase every holder</text>
  ${holderRows}
  <text x="280" y="226" font-size="9.5" fill="#166534" ${F}>the tokens are scattered — a right</text>
  <text x="280" y="242" font-size="9.5" fill="#166534" ${F}>may have been copied on, so every</text>
  <text x="280" y="258" font-size="9.5" fill="#166534" ${F}>holder must be FOUND first</text>
  <rect x="280" y="272" width="204" height="44" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="382" y="292" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>worst case: ALL 14</text>
  <text x="382" y="308" text-anchor="middle" font-size="10" fill="#166534" ${F}>non-empty cells of the roster</text>

  <!-- card 3: with indirection -->
  <rect x="512" y="64" width="224" height="280" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="524" y="88" font-size="11" font-weight="700" fill="#166534" ${F}>WITH INDIRECTION</text>
  <text x="524" y="104" font-size="9.5" fill="#0f766e" ${F}>the cost falls to 1</text>
  <rect x="530" y="124" width="116" height="24" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="588" y="140" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>a capability</text>
  <line x1="588" y1="148" x2="588" y2="172" stroke="#d97706" stroke-width="1.6"/>
  <path d="M 588 176 L 583 166 L 593 166 Z" fill="#d97706"/>
  <text x="656" y="166" font-size="9" fill="#65a30d" ${F}>points at</text>
  <rect x="530" y="176" width="116" height="24" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="588" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c" ${F}>a table entry</text>
  <line x1="588" y1="200" x2="588" y2="224" stroke="#d97706" stroke-width="1.6"/>
  <path d="M 588 228 L 583 218 L 593 218 Z" fill="#d97706"/>
  <text x="656" y="218" font-size="9" fill="#65a30d" ${F}>names</text>
  <rect x="530" y="228" width="116" height="24" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="588" y="244" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>the object</text>
  <line x1="532" y1="198" x2="644" y2="178" stroke="#dc2626" stroke-width="2"/>
  <text x="524" y="276" font-size="9.5" fill="#166534" ${F}>delete the ONE entry — every</text>
  <text x="524" y="292" font-size="9.5" fill="#166534" ${F}>capability pointing through it</text>
  <text x="524" y="308" font-size="9.5" font-weight="700" fill="#ea580c" ${F}>dies at its next use</text>
  <text x="524" y="330" font-size="9.5" fill="#0f766e" ${F}>back-pointers price it the same: 1</text>

  <!-- the asymmetric bill -->
  <rect x="24" y="358" width="712" height="66" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="382" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>THE ASYMMETRIC BILL — the ACL revokes in ONE edit; the capability chase, unaided, touches 14 cells</text>
  <text x="380" y="404" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>with indirection through a capability table, the chase’s cost falls to 1 — the single entry every token points through</text>
</svg>`
}

function os91GateWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const xs = [110, 254, 398, 542, 686]
  const arrows = xs
    .map((x, i) => {
      const tag = i < 4 ? 'syscall' : 'timer trap'
      return `<line x1="${x}" y1="104" x2="${x}" y2="300" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M ${x} 310 L ${x - 6} 297 L ${x + 6} 297 Z" fill="#ea580c"/>
  <circle cx="${x}" cy="140" r="11" fill="#ea580c"/>
  <text x="${x}" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${i + 1}</text>
  <text x="${x}" y="174" text-anchor="middle" font-size="10" font-weight="600" fill="#ea580c" ${F}>${tag}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The ring-crossing walk for one ring-3 process. Top band: user mode, where the process runs. Bottom band: kernel mode, the predefined guarded path. Five gate arrows between them — gates 1 through 4 are the syscall instruction, gate 5 is the timer’s interrupt, a trap gate. The count: 4 plus 1 equals 5 crossings; every crossing lands on the predefined guarded path, and the caller picks arguments, never the destination." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE RING-CROSSING WALK — ONE RING-3 PROCESS, FIVE GATES</text>

  <rect x="24" y="56" width="712" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${F}>RING 3 — USER MODE · the process runs</text>
  <text x="380" y="91" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>no privileged instruction executes here — the outermost ring’s reach</text>

  ${arrows}

  <text x="380" y="212" text-anchor="middle" font-size="10.5" fill="#0f766e" ${halo} ${F}>gates 1–4: the syscall instruction · gate 5: the timer’s interrupt — a trap gate</text>
  <text x="380" y="234" text-anchor="middle" font-size="10" fill="#166534" ${halo} ${F}>the count the census pins: 4 + 1 = 5 — chapter 1’s mode-bit census, priced again</text>

  <rect x="24" y="312" width="712" height="44" rx="8" fill="#16a34a"/>
  <text x="380" y="330" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>RING 0 — KERNEL MODE · the predefined guarded path</text>
  <text x="380" y="347" text-anchor="middle" font-size="9.5" fill="#ffffff" ${F}>every crossing lands here — the caller picks arguments, never the destination</text>

  <rect x="24" y="370" width="712" height="48" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="390" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>THE GATE ARITHMETIC — 4 syscall gates + 1 trap gate = 5 crossings</text>
  <text x="380" y="408" text-anchor="middle" font-size="10" fill="#166534" ${F}>every crossing lands on the predefined guarded path — arguments in, work done, control returned</text>
</svg>`
}

export const blocks91c: Block[] = [
  { kind: 'heading', text: 'Revocation: The Asymmetric Bill' },
  {
    kind: 'para',
    text: 'Every right granted is a loan, and revocation is the repossession. In a dynamic protection system the shop must be able to take rights back: the contractor’s account closes at midnight, and the compromised domain must be shut off now. Before comparing mechanisms, the honest questions are four — is revocation immediate or delayed, and if delayed, can you learn when? Is it general — every holder — or selective, a chosen subset? Is it partial — one right out of a cell — or total, the whole cell? Is it temporary — grantable again later — or permanent? The answers differ by storage, and the difference is the trade’s second half.',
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
    text: 'The ACL way is the easy case, and the ease is structural: the list is stored WITH the object, so the object’s column is the single place a right lives. To revoke, search the object’s access list, delete the entry, done — ONE edit in ONE place, immediate, general or selective as you please, partial or total, permanent or temporary. The capability way is the hard case, and the hardness is structural too: the tokens are held by DOMAINS, scattered across the system — in our roster, D1’s 3 entries, D2’s 3, D3’s 4, D4’s 4 — and a right may have been copied on since it was granted. You cannot edit what you cannot find; without help, the worst case must chase through ALL 14 non-empty cells of the roster to be sure no holder is missed.',
  },
  {
    kind: 'para',
    text: 'The rescues are classic, and the census prices them. REACQUISITION deletes capabilities periodically and forces processes to ask again — revocation lands when the asker is refused. BACK-POINTERS keep, with each object, a list of every capability pointing at it — chase the pointers, change or kill the tokens. INDIRECTION makes each capability point at an entry in a global table, the entry at the object: delete the entry, and every capability through it points at nothing legal — its next use fails. KEYS attach an unmodifiable bit pattern to each capability, checked against the object’s master key at use; replace the master key and every old capability dies. All four turn the hunt into arithmetic — our pinned census prices the fall from the unaided worst case of 14 cells to the single entry: the cost falls to 1.',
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
    text: 'Linux prices the whole machinery in one command. A user wants to change a password; the password database is root’s; the changing program must therefore run, briefly, with root’s reach. The setuid bit is the portal: when a setuid executable runs, the kernel rebinds the process’s EFFECTIVE uid to the file’s owner for the duration — while the real uid, which says who started the process, stays the user’s own. Read that in this lesson’s vocabulary and nothing is new: the euid names the ROW — root’s row of the matrix, root’s capability list; the ruid names the OWNER — the user who can still signal and kill the process; and the setuid bit is a switch cell written into the file’s mode bits, exercised at exec. The sudo program is the composition the ground describes: setuid root to get in, then the setuid family of system calls to become whoever the task actually needs — the general gate, used sparingly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'setuid, priced',
    text: 'Think of the effective uid as the ACTOR — which row of the matrix the process runs in, whose files it may touch — and the real uid as the OWNER — who may signal and kill it. A setuid-root password changer rebinds the actor to root’s row but keeps the owner honest, and the program itself is the policy: it demands the old password and edits only the caller’s entry. The danger is the degenerate portal: a setuid-root SHELL rebinds the row with no policy at all — instant omnipotence for anyone who can execute it — which is why setuid binaries are expected to be sterile and hermetic, and why their count on a system is a security metric worth watching.',
  },
  { kind: 'heading', text: 'The Policy Families' },
  {
    kind: 'para',
    text: 'The matrix is deliberately empty of opinion: it ENFORCES whatever a policy pours into it. The policy families are the standard pouring disciplines — four of them by this lesson’s census, each answering the same question differently: who fills the cells, and by what rule?',
  },
  {
    kind: 'para',
    text: 'Role-based access control attaches privileges to ROLES, not users: a user takes a role for the duration of a task and drops it when done. The named home is Solaris’s least-privilege facility, where a privilege is the right to execute a system call — or to use an option within one, such as opening a file for writing — and privileges attach to roles that users take on as needed. The design cuts two classic dangers at once: the superuser, whose omnipotence is a single point of failure, and the setuid program, whose little elevations are a thousand small ones. Our roster was RBAC in miniature all along: build service, billing service, night auditor, on-call engineer — four roles, four rows.',
  },
  {
    kind: 'para',
    text: 'Mandatory access control moves the decision upstream of ownership. In the discretionary world — classic UNIX permissions, settable by chmod — the OWNER of a resource decides who may touch it, and root can touch everything; both grants are too generous for the serious cases. MAC replaces the owner’s discretion with LABELS: identifiers attached to subjects (processes) and objects (files, devices), ruled by a system policy that even root cannot bend unless the policy allows it. The classic ladder is unclassified, secret, top secret: a process running at secret may read unclassified and secret, and a top-secret file does not merely refuse it — the system filters the file out entirely, so the process is not even aware the file exists. The pin is the sharp edge: owners cannot declassify; the label rules. SELinux in Linux, the macOS enforcement line, and Windows’s integrity controls are the named modern homes.',
  },
  {
    kind: 'para',
    text: 'Capability systems make the ROW the whole truth: the right IS the token — unforgeable, delegable, and sufficient. Possession is permission; there is no second lookup. The named modern echo is Linux’s capability facility, which slices root’s powers into distinct areas, each a bit in a bitmask — three bitmasks actually: permitted, effective, and inheritable — so a process can open its network port and then DROP the port-opening capability, after which it cannot be reacquired: least privilege enacted as arithmetic. Android leans on the same facility so its system server can run without owning root. The strength and the weakness are the same coin: delegation is a handoff — cheap, natural, the capability list’s native move — and revocation is a chase, which is the census of the previous section.',
  },
  {
    kind: 'para',
    text: 'Language-based protection moves the guard into the compiler and the runtime. Java is the named exhibit: the JVM loads classes from anywhere, so it assigns each class to a protection DOMAIN based on where it was loaded from and what signatures it carries, and a policy file grants each domain its permissions — classes from a trusted server may touch the user’s home directory; classes from an untrusted one get no file access at all. When a request arrives deep inside a call stack, the JVM runs a STACK INSPECTION: it walks the stack looking for a frame that has asserted the privilege — the doPrivileged annotation — or for a frame whose domain lacks the right, and whichever it meets first decides. The foundation underneath is TYPE SAFETY, enforced by load-time and run-time checks: a Java program cannot treat an integer as a pointer, write past the end of an array, or forge a reference — so it cannot reach the machinery it would need to lie about its rights. Protection moved into the compiler: the cells are declared, not negotiated.',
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
    text: 'The ledger’s line — “Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication” — names this lesson’s ground outright, and the ring law and the ACL-versus-capability trade are the repeat marks: four rings defined with two used; ring i a subset of ring j; the ACL totals against the capability totals, both 14; the copy and switch rules; the revocation asymmetry (one edit against fourteen cells against one entry). Virtualization’s line — types and implementations — is 9.3’s, and this lesson’s ring below zero is its doorstep.',
  },
  { kind: 'heading', text: 'The Matrix Is the Mechanism' },
  {
    kind: 'para',
    text: 'Collect the lesson’s one idea. The matrix is the MECHANISM: rows of domains, columns of objects, cells of rights, portals for the changes, and two storages that price its questions differently. WHO fills it is a policy question — and the war over the filling is 9.2’s subject: the threats come from outside the matrix (the trojan horse that runs in your own rights, the overflow that overwrites the rules), and the defenses there — the canary, the salt, the PAM stack — are mechanism’s answer to an enemy who no longer bothers to ask the matrix at all. The cryptography that underwrites serious authentication belongs to the Cybersecurity book, by the shelf’s own division of labor: declared here, not duplicated. And the deployment echo — the hypervisor hosting operating systems the way this system hosts processes — is Cloud Computing’s doorstep, opened properly in lesson 9.3.',
  },
  {
    kind: 'para',
    text: 'The chapter’s payoffs to its ancestors deserve their own line. Chapter 1’s dual mode returned here as the ring ladder — and will return AGAIN as the hypervisor’s problem: the mode bit, three times over. Chapter 2’s uid identity returned as the domain, and the effective-versus-real uid as the priced switch. Chapter 8’s permissions arithmetic returns in 9.2’s practice pole, where the password files and the PAM stack walk these very ideas on a live Linux system. The concept chain, end to end:',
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
        explain: 'The census is 4 defined / 2 used: mainstream systems place kernel mode in ring 0 and user mode in ring 3, leaving rings 1 and 2 defined by the architecture but unpopulated — that is the correct option. Option 0 invents a driver/service split that the mainstream convention never adopted; the middle rings exist in the architecture and stay empty in practice. Option 2 inverts the numbering — ring 0 is the innermost and most privileged ring, and user mode is the outermost. Option 3 describes a single-mode system, which no multiprogrammed operating system can afford: without the separation, a faulty user program could execute privileged instructions. Option 4 gets the usage right but the census wrong — the architecture defines four rings whether or not a given system uses them all.',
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
        explain: 'The writers census: D1’s rates cell holds write (it recomputes the tariff table nightly), and D4 shares D1’s rights on ledger.txt and rates.txt, so D4 holds write too — D1 and D4 is correct. Option 0 names the two READERS: D2 and D3 hold read on rates.txt and never write it. Option 1 overgrants: the billing service consumes the tariff table and the auditor verifies it; neither edits it. Options 3 and 4 each drop one of the two writers — option 3 forgets that D4 shares D1’s rights on the file, and option 4 forgets that D1 holds the write in the first place; the strictly-wider relation between D1 and D4 is on the TAPE, not on rates.txt.',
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
        explain: 'The ACL totals — ledger 4, rates 4, invoice 2, tape 2, log 2 — sum to 14; the capability totals — D1 3, D2 3, D3 4, D4 4 — sum to 14. Both readings count the same set of non-empty cells, one partitioned by column and one by row, so the totals cannot disagree; 14 and 14 is correct. Options 1 and 2 wrongly bring the empty cells into a total: an empty cell contributes nothing to either reading, and 20 is the full cell count, not a grand total of entries. Option 3 invents an entry-sharing rule that no reading has — each non-empty cell is counted exactly once by each side. Option 4 double-counts rights: D4’s tape cell holds two rights (read and append) but is ONE cell, and cells — not rights — are what the two censuses count.',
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
        explain: 'A switch rebinds the process from one ROW of the matrix to another: the capability list is software state, and changing which row a process runs in moves no bit of privilege at the hardware level — the pinned census prices it at ZERO hardware crossings, so the last option is correct. Options 0 and 1 confuse domain switches with ring crossings: gates exist for the kernel/user boundary, and a domain switch is not a kernel call. Option 2 drags in the ring ladder’s ordering — rings are nested, but domains are not rings and need not be adjacent or ordered at all; the switch is authorized by a cell, not by geometry. Option 3 invents a table copy — the matrix is edited in place when rights change, and a switch does not even edit it; it rebinds the process’s pointer to a different existing row.',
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
        explain: 'The ACL is stored with the object, so revoking is one edit in one column — immediate and selective. The capability way must FIND every holder before it can kill the right, and since rights may have been copied on, the unaided worst case chases through all 14 non-empty cells of the roster; with indirection through a capability table the cost falls to the single entry — that is the correct option. Option 0 ignores the scatter of capabilities, which is exactly the asymmetry. Option 1 swaps the two readings — it is the ACL that edits one column and the capability chase that scans; it also scans the wrong number (the chase touches non-empty cells, not all 20). Option 2 is false: dynamic protection — granting and revoking while the system runs — is the whole point of the model. Option 4 inverts the trade: capabilities win at DELEGATION and lose at revocation, which is the bill this question prices.',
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
              'Now, count the ink: 14 cells are non-empty (the roster census), so 20 − 14 = 6 cells sit empty — and every empty cell is the deny, stored as data.',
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
              'Hence what the gates never allow: the caller chooses arguments and a call number, never a destination address — no crossing can land on an arbitrary kernel address, so ring-3 code cannot use a gate to promote itself.',
            ],
            answer: '5 crossings — 4 syscall gates + 1 trap gate; every crossing lands on the predefined guarded path, never on an address of the caller’s choosing',
            figures: [
              {
                caption: 'The ring-crossing walk: the ring-3 process’s timeline — 4 syscall gates and 1 timer trap gate, each arrow delivering execution to ring 0’s predefined guarded path; the count 4 + 1 = 5.',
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
              'Hence both readings return 14: they count the same non-empty cells of the same matrix, partitioned by column in one sum and by row in the other — the ACL answers who may touch this object, the capability answers what may this process touch, and the census beneath both is one number.',
            ],
            answer: 'ACL 4 + 4 + 2 + 2 + 2 = 14 · capability 3 + 3 + 4 + 4 = 14 — one matrix, two readings, one census',
          },
          {
            q: 'The (D4, D2) portal cell holds transfer. Walk D4’s tape right through it: what does D2’s tape cell become, what happens to D4’s own cell, and what would the sibling switch cell (D1, D3) cost at the hardware level?',
            solution: [
              'Take the source: D4’s tape cell holds {read, append} — the strictly wider tape right, against D1’s append only.',
              'So, check the portal: the (D4, D2) cell says transfer, which authorizes D4 to copy one of its rights into D2’s row — within the same column, the tape column.',
              'Now, run the copy: D2’s tape cell — empty until this moment — becomes {read, append}.',
              'Check the source cell: a copy leaves it untouched — D4 keeps {read, append} — so the roster’s census of 14 non-empty cells grows to 15; a transfer in the strict sense would instead have emptied D4’s cell.',
              'Hence the sibling portal: the (D1, D3) cell says switch, and a switch rebinds a process’s capability list from D1’s row to D3’s row — bookkeeping priced at ZERO hardware crossings: no gate, no trap, no ring.',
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
              'Hence the trade stated honestly: the ACL revokes cheaply and answers the object’s question; the capability delegates cheaply and answers the process’s question — revocation is where the bill comes due, and indirection is how the capability reading pays it down.',
            ],
            answer: 'ACL: 1 edit in the tape column · capability worst case: all 14 non-empty cells · with indirection: 1 entry',
            figures: [
              {
                caption: 'The revocation chase: the ACL way edits the tape column in one place; the capability way, unaided, must chase holders through all 14 non-empty cells; with indirection through a global table, the cost falls to a single entry.',
                svg: os91RevocationSvg(),
              },
            ],
          },
          {
            q: 'Price the setuid mechanism as a domain switch: when a user runs the setuid-root password program, which identities change, which row of the matrix does the process run in, and why does this not simply hand the user the whole machine?',
            solution: [
              'Take the two identities: every process carries a real uid — who initiated it, the owner — and an effective uid — the actor, which defines the access rights, most significantly the file permissions.',
              'So, take the setuid bit: executing a setuid-root program rebinds the effective uid to root for the duration of the run, while the real uid stays the user’s own.',
              'Now, read it in matrix terms: the euid names the row — the process runs in root’s row, holding root’s rights, exactly while the program runs; the ruid keeps the owner honest, since it names who may signal and kill the process.',
              'Check the containment: the program itself is the policy — a properly written setuid tool demands the caller’s old password and edits only that caller’s entry, and it can drop the elevated euid back to the real or saved uid when the work is done.',
              'Hence the danger the census names: a setuid-root SHELL would rebind the row with no policy at all — instant omnipotence for anyone who can execute it — which is why setuid binaries must be sterile and hermetic, and why the principle of least privilege wants as few of them as the system can manage.',
            ],
            answer: 'the euid becomes root’s (the actor’s row — root’s capability list); the ruid stays the user’s (the owner); the program itself is the policy that contains the switch',
          },
        ],
      },
    ],
  },
]
