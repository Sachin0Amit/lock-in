import type { Block } from '../../../src/data/library/types'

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
      x: 24, y: 64, fill: '#fef3c7', inner: '#ffedd5', title: 'TRADE 1 · THE COLUMN vs THE ROW',
      aLabel: 'THE ACL COLUMN',
      a: ['one edit revokes a right', 'the object’s door list —', 'cheap at the door'],
      bLabel: 'THE CAPABILITY ROW',
      b: ['the token is the right —', 'delegation is a copy', 'revocation chases holders'],
      bill: 'the bill: cheap revocation against cheap delegation — the same 14 cells, read two ways',
    },
    {
      x: 588, y: 64, fill: '#ffedd5', inner: '#fef3c7', title: 'TRADE 2 · THE CANARY vs THE OVERFLOW',
      aLabel: 'THE OVERFLOW',
      a: ['the saved return address', 'sits at offset 72 — an', '80-byte span smashes it'],
      bLabel: 'THE CANARY',
      b: ['a random value checked', 'on return: 2⁶⁴ = 18,446,', '744,073,709,551,616 tries'],
      bill: 'the bill: the smash is cheap until the canary is random — a blind 2⁶⁴ guess',
    },
    {
      x: 24, y: 344, fill: '#ffedd5', inner: '#fef3c7', title: 'TRADE 3 · THE VM vs THE CONTAINER',
      aLabel: 'THE VM',
      a: ['a whole machine — its own', 'kernel boots; a VM is a', 'file, so migration moves it'],
      bLabel: 'THE CONTAINER',
      b: ['a fenced process — the', 'host’s kernel is shared,', 'no guest kernel to boot'],
      bill: 'the bill: a machine’s isolation against a process’s boot speed — the shared kernel',
    },
    {
      x: 588, y: 344, fill: '#fef3c7', inner: '#ffedd5', title: 'TRADE 4 · THE TYPE LADDER, PRICED',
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
<rect x="${p.x}" y="${p.y}" width="536" height="260" rx="10" fill="${p.fill}" stroke="#16a34a" stroke-width="1.6"/>
<text x="${cx}" y="${p.y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e" ${halo}>${p.title}</text>
<rect x="${aX}" y="${p.y + 44}" width="244" height="140" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.3"/>
<text x="${aX + 122}" y="${p.y + 68}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>${p.aLabel}</text>
<text x="${aX + 122}" y="${p.y + 92}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[0]}</text>
<text x="${aX + 122}" y="${p.y + 108}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[1]}</text>
<text x="${aX + 122}" y="${p.y + 124}" text-anchor="middle" font-size="10.5" fill="#166534">${p.a[2]}</text>
<rect x="${bX}" y="${p.y + 44}" width="244" height="140" rx="8" fill="${p.inner}" stroke="#d97706" stroke-width="1.3"/>
<text x="${bX + 122}" y="${p.y + 68}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>${p.bLabel}</text>
<text x="${bX + 122}" y="${p.y + 92}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[0]}</text>
<text x="${bX + 122}" y="${p.y + 108}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[1]}</text>
<text x="${bX + 122}" y="${p.y + 124}" text-anchor="middle" font-size="10.5" fill="#166534">${p.b[2]}</text>
<text x="${cx}" y="${p.y + 222}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>${p.bill}</text>`
  }
  return `<svg viewBox="0 0 1152 648" role="img" aria-label="The four honest trades of the unit as four panels. Trade one, the ACL column against the capability row: one edit revokes a right at the object’s door list, while the capability row’s token is the right itself — delegation is a copy and revocation chases holders; the bill is cheap revocation against cheap delegation. Trade two, the canary against the overflow: the saved return address sits at offset 72 and an 80-byte span smashes it, while the canary is a random value checked on return — 2 to the 64 equals 18,446,744,073,709,551,616 blind tries; the bill is a cheap smash priced out by a random value. Trade three, the VM against the container: a whole machine with its own kernel, migratable because a VM is a file, against a fenced process sharing the host’s kernel with no guest kernel to boot; the bill is a machine’s isolation against a process’s boot speed. Trade four, the type ladder priced: dedicated firmware that fails creation unless the vCPUs are free, against bare metal owning the box and hosted convenience riding a host OS; the bill runs from dedicated isolation to hosted ease." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="300" cy="48" r="2"/><circle cx="860" cy="44" r="2"/><circle cx="1100" cy="50" r="2"/>
    <circle cx="120" cy="330" r="2"/><circle cx="700" cy="616" r="2"/><circle cx="1060" cy="610" r="2"/>
  </g>
  <text x="576" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE HONEST TRADES — four prices restated, both sides of every bill</text>
  <text x="576" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>never which design is better — always which bill each design pays</text>${body}
  <text x="576" y="628" text-anchor="middle" font-size="11.5" fill="#0d9488" ${halo}>the ledger prices; it does not rank — every column buys something and pays something</text>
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
    const chipStroke = i === 6 ? '#0d9488' : '#ea580c'
    body += `
<rect x="${x}" y="84" width="144" height="216" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${d.day}</text>
<text x="${cx}" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo}>${d.focus}</text>
<text x="${cx}" y="142" text-anchor="middle" font-size="10.5" fill="#166534">${d.lines[0]}</text>
<text x="${cx}" y="158" text-anchor="middle" font-size="10.5" fill="#166534">${d.lines[1]}</text>
<text x="${cx}" y="174" text-anchor="middle" font-size="10.5" fill="#166534">${d.lines[2]}</text>
<text x="${cx}" y="190" text-anchor="middle" font-size="10.5" fill="#166534">${d.lines[3]}</text>
<text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="#166534">${d.lines[4]}</text>
<rect x="${x + 22}" y="268" width="100" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
<text x="${cx}" y="282" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">${d.chip}</text>`
  }
  return `<svg viewBox="0 0 1120 360" role="img" aria-label="The spaced-repetition week as seven day cards. Day 1, the matrix — the 4 by 5 roster redrawn cold, 14 of 20 filled, ACL columns 4,4,2,2,2 against rows 3,3,4,4, the readings aloud both ways — a keeper. Day 2, the threats and the smash — the five violations, the program threats, offset 72 and span 80, the canary’s 2 to the 64 — a keeper. Day 3, the salt and the shadow census — 65,536 variants, the 196,608-times bill, passwd 7 fields and shadow 9, root-readable only — a keeper. Day 4, the type ladder and the crossings — types 0, 1 and 2 priced, the popf honesty, the 4-crossing trip, why type 1 exists — a keeper. Day 5, the containers and the layer walk — namespaces plus cgroups, the 5-layer image, the 6th copy-on-write layer, no guest kernel boots — a keeper. Day 6, the mixed ladder — the six engines cold: matrix, salt, ledger, types, PAM, layers — a keeper. Day 7, rest and the census — the three flagships restated from memory, then rest; the proof of the week." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="180" cy="70" r="2"/><circle cx="520" cy="66" r="2"/><circle cx="860" cy="72" r="2"/><circle cx="1090" cy="64" r="2"/>
    <circle cx="90" cy="330" r="2"/><circle cx="640" cy="326" r="2"/><circle cx="1000" cy="332" r="2"/>
  </g>
  <text x="560" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE SPACED-REPETITION WEEK — keepers re-derived, forgettables merely re-named</text>
  <text x="560" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>every keeper returns at least twice; day 7 asks only for the census, from memory</text>${body}
  <text x="560" y="336" text-anchor="middle" font-size="11.5" fill="#0d9488" ${halo}>the load alternates — no day is heavy, and the only thing day 7 asks is the census, from memory</text>
</svg>`
}

export const blocks9Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'A bloodline is a line of descent — one design commitment, inherited and re-priced at every seat. The three seats are the unit’s geography; the three bloodlines are its logic, and they cut across all three seats. The first is the load-bearing split itself: mechanism versus policy. The second is the one principle every seat serves: least privilege. The third is the recursion the unit names outright: the manager managed. Learn the seats and you can pass a quiz on this unit; learn the lines and you can read a protection scheme, a login stack or a hypervisor you have never seen — which is the difference between owning a chapter and owning a subject.',
  },
  {
    kind: 'para',
    text: 'The mechanism-versus-policy line. In 9.1 the matrix is pure mechanism — a table of cells the system consults, nothing more — and every right in it was placed by policy: who may write rates.txt, who may append to the log stream, are decisions, and the matrix only records and enforces them. The copy and switch portals obey the same split: the markers transfer and switch are policy, placed in cells; the portals are the mechanism that reads them. The policy families are the ways of filling the table: RBAC assigns privileges to roles rather than users — the Solaris least-privilege facility is the named witness; mandatory access control lets labels rule and owners cannot declassify; capability systems make the right itself the token, unforgeable and delegable; and language-based protection moves the checks into the compiler, Java’s load-time and run-time type-safety the named witness there. In 9.2 the same split returns: the canary, the salt and the PAM stack are mechanisms — arithmetic and counters — while the password policy, the shadow file’s root-only permission and the verdict rules are the decisions they enforce. In 9.3 the hypervisor provides the interface identical to the bare machine — mechanism — while which guests run, how many, and at what overcommit is policy. One line, three dressings: the machinery never decides; the decisions never execute.',
  },
  {
    kind: 'para',
    text: 'The least-privilege line. Grant the minimum rights the task needs, and revoke them when done — need-to-know, the goals census said, and it is the one principle all three seats serve. In 9.1 it is the matrix’s whole point: a domain is only the pairs it holds, D1 holds three rights, D2 three, D3 four, D4 four — and the portals exist so that rights can be narrow and temporary: a transfer hands a right along without widening the giver’s world, and revocation exists to close what delegation opened. In 9.2 it appears as minimum exposure: the password hash moved out of the world-readable passwd into the shadow file that root alone reads; the salt narrows the attacker to one hash at a time, abolishing the shared walk; and the login stack grants nothing until the count is done — three required modules and a requisite, each a smaller door than the login it guards. In 9.3 it is the fence: the container sees only its namespace views — pid, net, mnt, uts, ipc, user — and spends only its cgroup ceilings on CPU, memory and IO; and the type-0 rung grants only resources that are free and unallocated, refusing the request outright otherwise. Rights, secrets, machines: each needs its own minimum, which is why the principle needed three seats.',
  },
  {
    kind: 'para',
    text: 'The manager-managed line. The hypervisor runs the operating system the way the operating system runs the process — that is the recursion, and the unit names it rather than leaving it as a feeling. Popek and Goldberg formalized the requirements in 1974, and the practical core is the one chapter 1 built: privilege levels, and a crossing that is guarded. The dual-mode bit returns twice in this unit — first as 9.1’s ring ladder, where the kernel guards its privilege with rings and the crossings are gates; then as 9.3’s hypervisor problem, where the guest kernel’s privileged instruction must trap to the VMM exactly as a user process’s syscall traps to the kernel. The x86 honesty is the recursion meeting hardware that refused to cooperate: popf does not trap in user mode, so the pure building block failed, and binary translation — the 1998 answer — rewrote the guest’s privileged instructions until Intel VT-x and AMD-V made the traps real again. The same arc, one level up: chapter 1’s manager, which multiplexed one machine among many processes, becomes 9.3’s manager managed, which multiplexes one machine among many operating systems. The book’s own framing, and the review’s favourite sentence to say aloud.',
  },
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: 'The unit’s deepest lessons are prices, and prices decay into slogans the moment they are chipped. So the four trades are repriced here in full sentences, both sides stated, every cost named as a mechanism rather than a feeling. They are not opinions; each is a census with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which design is better, always which bill each design pays — and notice as you read that all four trades are the same trade, scarcity, wearing four coats.',
  },
  {
    kind: 'para',
    text: 'The column against the row. Read the matrix the ACL way and each object owns a door list: strike one line and the right is gone — revocation is a single edit. Read it the capability way and each domain owns tokens: delegation is a copy, the transfer right lets a domain hand a token along its row, and nothing touches any column at all. The bill on the column side: delegation means editing lists on objects the delegator may not own. The bill on the row side: revoking one right means chasing every holder — worst case all 14 non-empty cells scanned — which is why capability systems add back-pointers, indirection through a capability table that drops the chase to the single entry. Cheap revocation against cheap delegation, and the access-control world has never found a design that buys both at list price. The examination’s version of this trade is a one-line question about which reading edits once and which must chase — and now you can answer it in both directions.',
  },
  {
    kind: 'para',
    text: 'The canary against the overflow. The overflow is geometry: a 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — so the return address sits at offset 72, and an 80-byte input writes 16 bytes past the end, exactly the saved frame pointer plus the return address: the smash span is 80. The canary is a bet about that geometry: a random value planted below the saved frame pointer and checked on return, so that whoever overwrites the return address has also overwritten the canary, and whoever would use the return address must first reproduce the canary — a 64-bit canary makes the reproduction a blind guess among $2^{64} = 18,446,744,073,709,551,616$ values. The trade: the smash still happens, byte for byte, and nothing is repaired — but the hijack the smash existed for is priced out of reach, because a defender who sets the odds need not fix the bug to survive it. The honest statement: the canary does not prevent the overflow; it makes the overflow’s payload a lottery the defender drew.',
  },
  {
    kind: 'para',
    text: 'The machine against the fence. The VM gives the guest the interface of the bare machine — its own kernel, its own boot, its own page tables shadowed by the VMM — and because a VM is ultimately a file, it migrates: move the file, move the machine. The container gives no machine at all: the fence is namespaces for the views and cgroups for the ceilings, wrapped around one process, and the host kernel is shared — there is no guest kernel to boot, which is the whole speed story, and the shared kernel is the whole isolation story, the census’s honesty that the container’s fence is weaker than a VM’s and that a privileged container is a danger. The bill on the VM side: a boot to pay, and crossings — the type-2 round trip costs 4. The bill on the container side: isolation bought at the kernel’s expense, and the pitfalls census — the shared kernel, the root container, the image sprawl cousin of VM sprawl. A whole machine against a fenced process, and the choice between them is a price, not a verdict.',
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
    caption: 'The four honest trades as four panels: the ACL column’s cheap revocation against the capability row’s cheap delegation; the overflow’s cheap smash against the canary’s random $2^{64}$ price; the VM’s whole machine against the container’s fenced process — the kernel shared or not; and the type ladder priced from dedicated firmware to hosted convenience. Both sides of every bill are stated beneath each trade.',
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
    text: 'The beginner’s mistake on this unit is treating one side of each trade as the winner because the book walked it first or longer. The ledger’s honesty runs both ways: the column’s cheap revocation is paid for by the row’s cheap delegation; the canary’s lottery is paid for by an unhealed overflow; the container’s instant boot is paid for by the shared kernel; the hosted hypervisor’s convenience is paid for at every crossing. Four trades, and every column buys something and pays something. The examination never asks which is better; it asks which bill each design pays — and that question has a one-line answer only if you have priced both sides.',
  },
  { kind: 'heading', text: 'The Self-Test Ladder and the Drill Week' },
  {
    kind: 'para',
    text: 'The content is complete, and what remains is proof of ownership. A completion review that ends in prose has told you what you read; this one ends in a climb. The self-test ladder runs on six engines, and every engine runs on cousins — new numbers, derived by the flagship’s own method, with the arithmetic shown rather than assumed, because the examination will not hand you the flagship’s numbers either. Take the ladder cold: no notes, no scrolling back, grading against the keys rather than against the feeling of having understood.',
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
    text: 'The matrix engine is worked in front of you first, as Illustration 2, because a ladder is best demonstrated by climbing its first rung in daylight. The roster below is our own cousin, derived the way the flagship was derived — and note as you read it that the cousin discipline is the unit’s discipline in miniature: new numbers, same method, every count shown.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The cousin matrix priced',
    steps: [
      'Take the cousin roster as given: three domains — E1 the payments daemon, E2 the audit clerk, E3 the night scanner — against four objects: ledger.db, rates.cfg, the vault drive and the spill log. E1 holds {read, write} on ledger.db, {read} on rates.cfg and {append} on the vault drive; E2 holds {read} on ledger.db and {append} on the spill log; E3 holds {read} on ledger.db, {read, write} on rates.cfg and {read, append} on the spill log.',
      'So, count the frame: 3 domains × 4 objects = 12 cells; E1 fills 3 of them, E2 fills 2, E3 fills 3 — 8 non-empty, the cousin of the flagship’s 14 of 20.',
      'Now, read it the column way: ledger.db is touched by E1, E2 and E3 — 3 entries; rates.cfg by E1 and E3 — 2; the vault drive by E1 alone — 1; the spill log by E2 and E3 — 2. Check the total: 3 + 2 + 1 + 2 = 8.',
      'Check it the row way: E1 holds 3 rights, E2 holds 2, E3 holds 3 — 3 + 2 + 3 = 8. Row and column agree, which is the consistency the engine demanded of the flagship: one matrix, two readings, one census.',
      'Hence the questions the ladder asks, answerable straight off the priced panel: the writers of ledger.db are E1 alone — only its cell carries write; the appenders of the spill log are E2 and E3; and only E1 touches the vault drive at all, append and nothing more.',
    ],
    answer: 'A 3×4 cousin — 12 cells, 8 non-empty; the ACL columns count 3, 2, 1, 2 and the capability rows 3, 2, 3 — the same eight read two ways; ledger.db’s writer is E1 alone, the spill log’s appenders are E2 and E3.',
  },
  {
    kind: 'para',
    text: 'The bar is set before the climb and it does not move. The L1 rung is owned verbatim or not at all — the censuses, the field lists, the type ladder with its products. Every L2 engine is walked with every number named — every offset, every variant count, every ratio, every crossing, every layer consulted. And at least one L3 question is defended in full sentences — the choice, the refused alternative, and the price. Each exercise carries its rung and its seat, so a failure is not a grade, it is an address: it names exactly where to return. The full ladder — eleven questions on three rungs, three of them carrying solution figures — closes this lesson, after the drill week is on the table.',
  },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers: the two readings of the same fourteen; the smash geometry — offset 72, span 80 — with the canary’s $2^{64}$; the salt’s 65,536 variants and the 196,608× multiplier; the overcommit ratio 1.5 with the 4-GB dedup saving; the 4-crossing round trip and the one-crossing-fewer argument; the five-layer walk into the sixth. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: which product name rides which rung of the type ladder, the full nine shadow field names, the six namespace names — recognition knowledge, cheap to look up, and safe to look up precisely because the keepers give them the structure to attach to.',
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
    caption: 'The spaced-repetition week as seven cards: days 1 through 5 re-derive the keepers one seat at a time — the matrix and its two readings, the threats and the smash, the salt and the shadow census, the type ladder and the crossings, the containers and the layer walk; day 6 runs the mixed ladder cold across all six engines; and day 7 asks only for the census again, from memory, then rests.',
    svg: os9RWeekSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Recognition is not recall',
    text: 'The temptation after a capstone unit is to grade yourself on recognition — the flagships look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, redraw the 4×5 roster cold with both readings, restate the smash and the salt arithmetic with every number named, walk the ledger from 24 GB configured to the 4-GB saving aloud, and only then compare against the keys. The comparison is honest only if it happens after the writing, never before — and the drill week exists precisely because one honest climb is not yet ownership.',
  },
]
