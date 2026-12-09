import type { Block } from '../../../src/data/library/types'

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
      return `<rect x="24" y="${y}" width="346" height="60" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="36" y="${y + 22}" font-size="10.5" font-weight="700" fill="#166534" font-family="ui-sans-serif, system-ui, sans-serif">${title}</text>
  <text x="36" y="${y + 42}" font-size="10" fill="#166534" font-family="ui-sans-serif, system-ui, sans-serif">${entries}</text>`
    })
    .join('\n  ')
  const cap = capCards
    .map(([title, line1, line2], i) => {
      const y = 76 + i * 90
      return `<rect x="390" y="${y}" width="346" height="84" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="402" y="${y + 22}" font-size="10.5" font-weight="700" fill="#166534" font-family="ui-sans-serif, system-ui, sans-serif">${title}</text>
  <text x="402" y="${y + 44}" font-size="10" fill="#166534" font-family="ui-sans-serif, system-ui, sans-serif">${line1}</text>
  <text x="402" y="${y + 62}" font-size="10" fill="#166534" font-family="ui-sans-serif, system-ui, sans-serif">${line2}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 530" role="img" aria-label="The two readings of the access matrix. Left, the column view — one access list per object: ledger.txt with 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2, the log stream 2. Right, the row view — one capability list per domain: D1 3 entries, D2 3, D3 4, D4 4. The bottom band: both grand totals equal 14 — the same non-empty cells counted two ways; the ACL answers who may touch this object, the capability answers what may this process touch." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SAME MATRIX, TWO READINGS — COLUMN AND ROW</text>

  <text x="197" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>THE COLUMN VIEW — ACCESS LISTS</text>
  <text x="197" y="64" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>one list per object, stored with the object</text>
  <text x="563" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>THE ROW VIEW — CAPABILITY LISTS</text>
  <text x="563" y="64" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>one list per domain, held by the domain</text>

  ${acl}
  ${cap}

  <rect x="24" y="446" width="712" height="68" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="470" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${F}>GRAND TOTAL 14 = GRAND TOTAL 14 — the same non-empty cells, counted two ways</text>
  <text x="380" y="490" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>ACL 4 + 4 + 2 + 2 + 2 · capability 3 + 3 + 4 + 4 — one matrix, two readings</text>
  <text x="380" y="506" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the ACL answers WHO MAY TOUCH THIS OBJECT · the capability answers WHAT MAY THIS PROCESS TOUCH</text>
</svg>`
}

function os91PortalsSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const names = ['D1', 'D2', 'D3', 'D4']
  const headerCells = names
    .map((n, j) => {
      const x = 106 + j * 50
      return `<rect x="${x}" y="76" width="50" height="24" fill="#16a34a"/>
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
            return `<rect x="${x}" y="${y}" width="50" height="50" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="${x + 25}" y="${y + 30}" text-anchor="middle" font-size="9" font-weight="700" fill="#ea580c" ${F}>transfer</text>`
          }
          if (i === 0 && j === 2) {
            return `<rect x="${x}" y="${y}" width="50" height="50" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="${x + 25}" y="${y + 30}" text-anchor="middle" font-size="9" font-weight="700" fill="#166534" ${F}>switch</text>`
          }
          return `<rect x="${x}" y="${y}" width="50" height="50" fill="none" stroke="#fcd34d" stroke-width="1" stroke-dasharray="3 3"/>`
        })
        .join('\n  '),
    )
    .join('\n  ')
  const rowLabels = names
    .map((n, i) => {
      const y = 100 + i * 50
      return `<text x="102" y="${y + 30}" text-anchor="end" font-size="9.5" font-weight="600" fill="#166534" ${F}>${n} →</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 432" role="img" aria-label="The copy-and-switch portals. Left: the extended access matrix with domains as objects — a 4 by 4 grid whose only populated cells are (D4, D2) holding transfer and (D1, D3) holding switch. Right: the walk — D4’s tape cell holds read plus append; the copy through the transfer portal fills D2’s empty tape cell with read plus append, growing the census from 14 to 15 filled cells while D4 keeps its own right; the switch portal rebinds a process’s capability list to another row at zero hardware crossings. The bottom band states the two rules." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE COPY-AND-SWITCH PORTALS — DOMAINS AS OBJECTS</text>

  <!-- left: the extended matrix, domains as objects -->
  <text x="183" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${F}>DOMAINS AS OBJECTS</text>
  ${headerCells}
  ${rowLabels}
  ${gridCells}
  <text x="183" y="320" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the extended matrix — the domains as</text>
  <text x="183" y="336" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>objects; only two portal cells populate</text>
  <text x="183" y="354" text-anchor="middle" font-size="10" fill="#166534" ${F}>(D4, D2) = transfer · (D1, D3) = switch</text>

  <!-- right: the walk -->
  <rect x="330" y="64" width="406" height="52" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="342" y="86" font-size="11" font-weight="700" fill="#166534" ${F}>D4’s tape cell — {read, append}</text>
  <text x="342" y="104" font-size="9.5" fill="#65a30d" ${F}>the source of the copy — the strictly wider tape right</text>

  <line x1="620" y1="120" x2="620" y2="148" stroke="#ea580c" stroke-width="2"/>
  <path d="M 620 156 L 614 144 L 626 144 Z" fill="#ea580c"/>
  <text x="342" y="134" font-size="10" font-weight="700" fill="#ea580c" ${halo} ${F}>copy via the (D4, D2) transfer portal</text>
  <text x="342" y="150" font-size="10" fill="#166534" ${halo} ${F}>same column (the tape) · new row (D2)</text>

  <rect x="330" y="156" width="406" height="58" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="342" y="178" font-size="11" font-weight="700" fill="#ea580c" ${F}>D2’s tape cell — empty until now — becomes {read, append}</text>
  <text x="342" y="196" font-size="9.5" fill="#166534" ${F}>the census of 14 non-empty cells grows to 15</text>
  <text x="342" y="210" font-size="9.5" fill="#0f766e" ${F}>a COPY: D4 keeps its right — a transfer would remove it</text>

  <rect x="330" y="230" width="406" height="72" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="342" y="254" font-size="11" font-weight="700" fill="#166534" ${F}>the sibling portal — (D1, D3) says switch</text>
  <text x="342" y="272" font-size="10.5" fill="#166534" ${F}>a switch REBINDS the process’s capability list to D3’s row</text>
  <text x="342" y="290" font-size="10.5" font-weight="700" fill="#ea580c" ${F}>ZERO hardware crossings — no gate, no trap, no ring</text>

  <!-- the rules -->
  <rect x="24" y="368" width="712" height="52" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="390" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${F}>THE RULES — copy(right, Di → Dj) only when the (Di, Dj) cell says TRANSFER</text>
  <text x="380" y="408" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>switch(Di → Dj) only when the cell says SWITCH — a switch is a rebind: ZERO hardware crossings</text>
</svg>`
}

export const blocks91b: Block[] = [
  { kind: 'heading', text: 'Reading It Two Ways: The Column and the Row' },
  {
    kind: 'para',
    text: 'A full access matrix is almost never stored, and the reason is arithmetic honesty: real matrices are sparse. Our roster fills 14 of 20 cells and looks busy on the page, but a real system has thousands of objects and hundreds of domains, and the overwhelming majority of its cells are empty — no right, no entry, nothing to keep. So implementations do not keep the grid; they keep its non-empty cells, grouped one of two ways: by COLUMN, which yields an access-control list for each object, or by ROW, which yields a capability list for each domain. Same matrix, two storages — and, as this section will price, two very different bills for the questions you may ask and the changes you may make.',
  },
  {
    kind: 'para',
    text: 'Read it by column first. The access-control list for an object is its column with the empties discarded: a list of (domain, rights) pairs naming every domain that holds a non-empty set of rights on that object. In the roster: ledger.txt’s ACL has 4 entries (D1 read, D2 read, D3 read, D4 read); rates.txt’s has 4 (D1 write, D2 read, D3 read, D4 write); invoice.txt’s has 2 (D2 write, D3 read); the tape drive’s has 2 (D1 append, D4 read + append); the log stream’s has 2 (D3 append, D4 append). The grand total is 4 + 4 + 2 + 2 + 2 = 14 — of course it is: the columns ARE the census. Real ACLs extend the idea with a default entry — rights granted when the list itself has no word for the asker — so that an unread list is not automatically a refusal.',
  },
  {
    kind: 'para',
    text: 'Now read it by row. The capability list for a domain is its row with the empties discarded: D1 holds 3 entries (ledger read, rates write, tape append); D2 holds 3 (ledger read, rates read, invoice write); D3 holds 4 (ledger read, rates read, invoice read, log append); D4 holds 4 (ledger read, rates write, tape read + append, log append). The grand total is 3 + 3 + 4 + 4 = 14 — and the two totals had better agree, because both count the same non-empty cells of the same matrix. The entries of a capability list are capabilities: an object named by a protected handle — often its physical name or address — such that POSSESSION of the handle is the permission. A process does not argue its way past a guard; it presents a token, and the token either names the object or it does not. The list itself never sits in the process’s own address space where it could be forged: it is a protected object, kept by the operating system and reached only indirectly.',
  },
  {
    kind: 'figure',
    caption: 'The two readings. Left — the column view: one access list per object, with entry counts ledger 4, rates 4, invoice 2, tape 2, log 2. Right — the row view: one capability list per domain, with entry counts D1 3, D2 3, D3 4, D4 4. The bottom band: both grand totals are 14 — the same non-empty cells counted two ways; the ACL answers who may touch this object, the capability answers what may this process touch.',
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
    statement: 'The roster’s column totals and row totals are not two facts but one fact read twice. Show that the two grand totals must agree, and compute both.',
    steps: [
      { label: 'Sum the columns', formula: '4 + 4 + 2 + 2 + 2', explanation: 'the ACL reading stores one list per object: ledger.txt 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2, the log stream 2 — the sum counts the non-empty cells, object by object.' },
      { label: 'Sum the rows', formula: '3 + 3 + 4 + 4', explanation: 'the capability reading stores one list per domain: D1 3 entries, D2 3, D3 4, D4 4 — the sum counts the same non-empty cells, domain by domain.' },
      { label: 'Why they must agree', formula: '14 = 14', explanation: 'each reading counts the same set — the non-empty cells of the one matrix — partitioned by column in one sum and by row in the other; a set partitioned two ways keeps its size.' },
    ],
    result: 'ACL grand total 14 = capability grand total 14 — one matrix, two readings, and the census of 14 non-empty cells is the single fact beneath both.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The ACL and capability split.',
    steps: [
      'Take the column reading first: store each object’s non-empty entries with the object itself — ledger.txt keeps 4 entries (D1, D2, D3, D4, all read), rates.txt keeps 4 (D1 write, D2 read, D3 read, D4 write), invoice.txt keeps 2 (D2 write, D3 read), the tape drive keeps 2 (D1 append, D4 read + append), and the log stream keeps 2 (D3 append, D4 append).',
      'So, sum the columns: 4 + 4 + 2 + 2 + 2 = 14 — the ACL grand total, and the answer to the object’s question: the tape drive’s ACL names exactly D1 and D4 and nobody else.',
      'Now, take the row reading: store each domain’s non-empty entries with the domain itself — D1 keeps 3 (ledger read, rates write, tape append), D2 keeps 3 (ledger read, rates read, invoice write), D3 keeps 4 (ledger read, rates read, invoice read, log append), D4 keeps 4 (ledger read, rates write, tape read + append, log append).',
      'Check the sum: 3 + 3 + 4 + 4 = 14 — the capability grand total, and the answer to the process’s question: D3’s capability list names four objects and no more, which is exactly the auditor’s need-to-know.',
      'Hence the trade in one breath: the ACL answers WHO MAY TOUCH THIS OBJECT and revokes with one edit in one column; the capability answers WHAT MAY THIS PROCESS TOUCH and delegates with one handoff of one token — and both grand totals are the same 14, because both count the same non-empty cells of one matrix.',
    ],
  },
  {
    kind: 'para',
    text: 'Two more implementations complete the zoo, because the examination names them. The GLOBAL TABLE is the brute-force reading: one flat table of (domain, object, rights) triples, searched on every operation — simple, and hopeless at scale, since the table grows too large for memory and exploits no structure (if every domain may read an object, that is one triple per domain, repeated). The LOCK–KEY mechanism is the deliberate compromise: unique bit patterns called locks attach to objects, keys live in domains, and access is granted when a key matches one of the object’s locks — keys may be passed freely from domain to domain, and revocation is as cheap as changing the object’s locks. And most real systems COMBINE the two main readings exactly the way chapter 8’s open() quietly did: check the ACL when the object is first opened, then mint a capability and attach it to the process’s file-table entry, so later references are approved by token and the capability dies at close. One law, two storages, one hybrid — and the hybrid is the UNIX you already own.',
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
    text: 'The ACL answers the OBJECT’s question — who may touch this object? — and revokes cheaply: one edit in one column. The capability answers the PROCESS’s question — what may this process touch? — and delegates cheaply: hand over the token. Each is bad at the other’s job: to learn a process’s reach from ACLs you must search every list; to revoke an object’s reach from capabilities you must chase every holder. The revocation bill arrives two sections downstream — carry the asymmetry with you.',
  },
  {
    kind: 'para',
    text: 'So far the matrix has been a photograph — a static snapshot of who holds what. Protection is a movie: processes start, objects are created, rights are granted, and the grantor must sometimes take back. The model’s answer is beautifully self-referential: make the DOMAINS objects too. Add the domains to the columns of the matrix, and now a domain switch is an operation on an object (a domain), and editing the matrix is an operation on the matrix itself — each entry a small object the matrix guards exactly as it guards a file. The matrix becomes the referee of its own modification: no change to the protection state happens unless some cell already says it may.',
  },
  { kind: 'heading', text: 'The Copy-and-Switch Portals' },
  {
    kind: 'para',
    text: 'Two portal rights run the show in our roster, and the pin table names both cells. The (D4, D2) cell holds TRANSFER: D4 is authorized to copy one of its rights into D2’s row. The (D1, D3) cell holds SWITCH: a process executing in D1 may rebind itself to D3’s row. The rules read as laws: copy(right, Di → Dj) is allowed only when the (Di, Dj) cell says transfer; switch(Di → Dj) is allowed only when the (Di, Dj) cell says switch. And one geometric restriction keeps copies honest: a copied right stays INSIDE its column — the copy moves a right within one object’s column, from one domain’s row to another’s, never sideways to a different object. D4 can share its tape reach with D2; it cannot turn a tape right into a ledger right.',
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
    note: 'Three variants exist in the literature: a COPY leaves the source’s right in place; a TRANSFER removes it; a LIMITED COPY carries no right to copy on further. Our walk uses the copy — so D4 keeps its tape reach even as D2 gains one.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The transfer walk.',
    steps: [
      'Take the source cell: D4’s tape entry holds {read, append} — the strictly wider tape right (D1 holds append only).',
      'So, check the portal: the extended matrix’s (D4, D2) cell holds the right transfer — D4 is authorized to copy one of its rights into D2’s row.',
      'Now, perform the copy within the tape column: the right travels from row D4 to row D2, and D2’s tape cell — empty until this moment — becomes {read, append}.',
      'Check the source: a copy leaves it untouched — D4 still holds {read, append} — so the roster’s census of 14 non-empty cells grows to 15; a transfer in the strict sense would instead have emptied D4’s cell.',
      'Hence the sibling portal: the (D1, D3) cell holds switch, and a switch rebinds a process’s capability list from D1’s row to D3’s row — a bookkeeping change priced at ZERO hardware crossings; no gate, no trap, no ring is crossed.',
    ],
    figures: [
      {
        caption: 'The copy-and-switch portals. Left: the extended matrix — the domains as objects, with exactly two populated portal cells: (D4, D2) holds transfer and (D1, D3) holds switch. Right: the walk — D4’s tape cell {read, append} is copied through the transfer portal into D2’s empty tape cell, which becomes {read, append}; the census grows from 14 to 15 filled cells, D4 keeps its own right, and the switch portal rebinds a process’s capability list to a new row at zero hardware crossings.',
        svg: os91PortalsSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two more rights complete the editing kit. The OWNER right, held in a cell, lets its domain add and remove any right in that object’s COLUMN — the owner of the invoice column can grant D4 a write there, or take D2’s away. The CONTROL right applies only to domain objects: it lets one domain remove rights from ANOTHER domain’s row — the auditor’s power to trim the on-call engineer, written as a cell. Copy and owner between them limit how rights propagate; neither can promise where information, once read, will stop flowing. That promise has a name — the confinement problem — and a reputation: it is, in general, unsolvable. A domain that can read the ledger and append to the log can copy facts between them, and no matrix cell can unring that bell.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confinement honesty',
    text: 'The access matrix is a superb mechanism for RIGHTS and a helpless one for INFORMATION. Guaranteeing that data read inside an environment never migrates out of it is the confinement problem, and it cannot be solved in general: a process that holds read on one object and any output right on another is a channel. Do not let an examination option talk you into a matrix rule that “prevents leakage” — the honest answer is that rights can be confined and information cannot.',
  },
  {
    kind: 'para',
    text: 'Granting, then, is understood; the ledger’s other half is taking back. When the on-call engineer’s shift ends, the shop must be able to say: the tape is no longer yours — and how expensive that sentence is depends entirely on which storage the system chose. The two readings now present their bill.',
  },
]
