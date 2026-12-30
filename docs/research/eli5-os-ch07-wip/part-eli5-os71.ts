import type { Block, Lesson } from '../../src/data/library/types'
export const blocks71a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 6 ended with a promise it never kept. It told every process: pretend you own an endless private address space. And 6.3’s demand paging kept that pretend game alive by streaming pages in from somewhere else. But the chapter named that somewhere else only in passing, then politely declined to describe it. This chapter opens that store. The somewhere else is a **file system** living on nonvolatile devices — a store that never forgets. Everything the pager treated as a distant shelf is, on real hardware, bytes in files: arranged, named, protected and recorded so that data can outlive the process that wrote it — indeed outlive the whole installation. Lasting and lasting is the file system’s entire reason for existing. That lasting has a name, durability, and durability is organized as files.',
  },
  {
    kind: 'para',
    text: 'The unit of that durability is the **file**: a named collection of related information recorded on secondary storage. Picture a labeled box on a storeroom shelf. Nothing reaches the store except inside a file — the box is the smallest parcel the shelf will accept. And the box is deliberately general. Source code, a photograph, an executable, a table of measurements: the store does not care, because — as this lesson’s first honesty will insist — the operating system’s own view of a file’s inside is just a sequence of bytes. What the system does keep, for every file without exception, is a census of facts about the box — the full card of facts about the box. This lesson is organized around that census, around the two structures that divide it between them, and around the pointer arithmetic those structures make possible.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The file census — the eight attributes every system keeps about every file, and the byte-sequence honesty about what a file holds inside.',
      'The open file — the seven operations and how they compose, the two open-file tables, and the four facts every open file carries.',
      'The name-inode split — the name lives in the directory, everything else lives in the inode; the rename edits one row and stops.',
      'The reach ladder — 12 direct pointers reach 48 KB; single-indirect adds 4 MB; double-indirect adds 4 GB; the triple rung, squared once more, 4 TB.',
      'The link census — the count that guards a file’s death, and the symbolic link whose path can dangle when its target is gone.',
    ],
  },
  { kind: 'heading', text: 'The File Census: Eight Attributes and a Byte Sequence' },
  {
    kind: 'para',
    text: 'Begin with what a file system must know about each file it keeps. Picture the card the school keeps on every child: one card per child, the same questions on every card. The details vary from system to system, but eight attributes recur so reliably that they form a census. The **name** is the symbolic, human-readable name — the only attribute kept in human-readable form, and the only one a user ever says aloud. The **identifier** is its opposite: a unique tag, usually a number, that names the file within the file system. It is the file’s non-human-readable name, and in a UNIX-style system it is the inode number. The **type** is needed wherever a system supports more than one kind of file — regular file, directory, device — so the kernel can behave sensibly toward what it is holding. These facts, and all the rest of the census, are the file’s **metadata**: data about the file rather than the file’s data — the card of facts about the box, never the things inside the box.',
  },
  {
    kind: 'para',
    text: 'The remaining five run the bookkeeping. The **location** is a pointer to the device that holds the file and to the file’s position on that device — the fact that lets a byte on a platter or a flash cell be found at all; without it, the byte is lost in a cupboard with no shelf numbers. The **size** records the current length in bytes or blocks, and sometimes a maximum allowed length as well — how much room the box takes now, and sometimes how much it may ever take. The **protection** is the access-control information: who may read, who may write, who may execute. The **owner** records which user — and often which group — the file belongs to, the fact the protection rules are written against. The **time and date** attributes are the timestamps: creation, last modification and last use, kept for protection, for security and for usage monitoring. Some newer systems add extended attributes such as the file’s character encoding or a stored checksum — extra lines at the bottom of the card — but the core census is these eight.',
  },
  {
    kind: 'table',
    caption: 'The file census — the eight attributes.',
    head: ['Attribute', 'What it records'],
    rows: [
      ['Name', 'The symbolic, human-readable name — the only attribute kept in human-readable form.'],
      ['Identifier', 'A unique tag, usually a number — in a UNIX-style file system, the inode number.'],
      ['Type', 'The kind of file, where the system supports more than one kind.'],
      ['Location', 'The device holding the file, and the file’s position on that device.'],
      ['Size', 'The current length in bytes or blocks, and sometimes a maximum allowed size.'],
      ['Protection', 'Access control: who may read, write or execute.'],
      ['Owner', 'The user — and often the group — the file belongs to.'],
      ['Time/date', 'Creation, last modification and last use — timestamps for protection, security and monitoring.'],
    ],
  },
  {
    kind: 'para',
    text: 'Now ask who reads each fact, because the readers explain why the census exists. A user reads the name; the shell completes it and a directory listing prints it. The system itself reads the identifier — it is the join between the directory and the metadata, the number every internal operation carries. The type is read by the tools that must act differently for different kinds of files. Protection and owner are read together, on every open, by the permission check that decides whether the requested mode is allowed. Size is read by whoever wants to know how much is coming, and written by whoever makes the file longer. The timestamps are read by backup programs deciding what changed, by auditors, and — last use especially — by cleanup scripts hunting the stale and forgotten. The census is not decoration; every row is somebody’s working fact.',
  },
  {
    kind: 'para',
    text: 'The census says what the system keeps. It is just as honest about what it refuses to keep. A file’s contents may be elaborately structured — a text file is characters organized into lines, a source file is functions and declarations, an executable is sections a loader can place — but that structure belongs to the file’s creator and its applications, not to the operating system. The UNIX family takes the minimal line on purpose: a file is a sequence of 8-bit bytes, each one addressable by its offset, and the kernel makes no interpretation of them whatsoever. Think of the file as one long string of beads, with no rule about what the beads mean. The choice buys maximum flexibility — an encrypted file, which is neither readable text nor runnable code, is still a perfectly legal file — at the price of pushing every interpretation into user programs. One structure no system can refuse: an executable must be laid out so the loader can find its way, since the system must at minimum be able to load and run programs. And because storage is allocated in fixed-size blocks, the bytes are packed into 4,096-byte units and the tail of the last block is wasted — chapter 6.1’s internal fragmentation, back again at the file level, an honest debt lesson 7.2 will price in full.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a file is',
    text: 'A file is a named collection of related information recorded on secondary storage. It is the smallest allotment of logical storage — data cannot be written to secondary storage unless it is within a file — and it is general enough to hold anything a program can produce. Once named, the file is independent of the process, the user and even the system that created it: a file copied to another machine keeps its name and its facts. Inside, the operating system’s view is a byte sequence; the meaning of the bytes is the applications’ business. In five-year-old words: a file is a named box on the store’s shelf — the label is the name, and the box is the smallest parcel the shelf will take, so nothing gets stored outside a box. Almost anything can go in the box, and once it has a name it no longer matters who made it or on which machine: a file copied to another machine keeps its name and its facts.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The identifier is the real name',
    text: 'The human-readable name is a convenience for humans — a nickname written on the box. The file system’s own key is the identifier — the inode number in a UNIX-style system. The name can change by the hour, be duplicated, or be absent entirely, while the identifier is fixed for the file’s life. Hold that thought. The entire second half of this lesson — the split, the rename, the links — is the working-out of that one design decision.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Who keeps this census',
    text: 'The census is older than any one system, and different families keep it in different shapes. The UNIX lineage — the original UFS, Berkeley’s FFS, Linux’s ext3 and ext4 — keeps it in the inode. Windows’ lineage — FAT, FAT32, NTFS — keeps the same facts in different containers, NTFS storing them as rows of a master file table. And a UNIX-style system treats a directory exactly as a file — one whose type field says directory. That is why the next section can say so much about directories with so little new machinery.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'file', def: 'A named collection of related information recorded on secondary storage — the smallest parcel of logical storage: nothing is written to the store outside a file.' },
      { term: 'metadata', def: 'Data about a file rather than the file’s data — the attribute census, the card of facts, and every structure that keeps it.' },
      { term: 'attribute', def: 'One fact of the file census: name, identifier, type, location, size, protection, owner, or time/date.' },
      { term: 'identifier (inode number)', def: 'The unique tag — usually a number — that names the file inside the file system; the file’s non-human-readable name, the one the directory maps the human name to.' },
      { term: 'directory', def: 'The file system’s table of names: a structure of entries, each binding one name to one identifier. In a UNIX-style system a directory is itself a file — one whose type field says directory.' },
      { term: 'byte-sequence view', def: 'The operating system’s deliberately minimal view of a file’s inside: an uninterpreted sequence of bytes, each addressable by offset. Structure is the applications’ business.' },
    ],
  },
  { kind: 'heading', text: 'Opening a File: the Operations Census and the Two Tables' },
  {
    kind: 'para',
    text: 'A file is an abstract data type, and you cannot know a type until you know its operations — the things you can ask it to do. The minimal census is seven: create, open, write, read, reposition within the file, delete, truncate. Seven verbs, and every file trick you have ever used is built from them. Creating a file is two steps — find space in the file system, then make an entry in a directory. Deleting searches the directory for the named file, releases the file’s space for reuse, and erases the entry — with one honesty we must save for the link census: on systems that allow several names for one file, the contents survive until the last name is deleted. Repositioning — the file seek — moves a pointer and performs no I/O at all. It is the laziest operation in the book, and here laziness is free. Truncating keeps every attribute and resets the length to zero, releasing the space. Everything else composes from these seven: an append is a reposition-to-end plus a write; a copy is a create plus read-and-write loops; and a rename, as the next section shows, is something far cheaper than any of them.',
  },
  {
    kind: 'para',
    text: 'Notice what almost every operation begins with: searching a directory for a name. Imagine doing that search on every single read — like looking a friend’s house up in the address book before every knock. Absurd. So the system asks that a file be opened before it is used, and open() is where the name is paid for — once. Here is the walk: search the directory for the name; read the entry’s inode into memory; install it in a system-wide open-file table; create a per-process entry pointing at that system-wide entry; return a pointer to the per-process entry — the **file descriptor** in UNIX terms, the **file handle** in Windows terms. From then on, every operation speaks the descriptor and never the name. When another process opens the same file, no second system-wide entry appears — the new per-process table simply points at the shared one, and an open count records how many interested parties there are. Each close() takes one away from that count, and when it reaches zero the entry can be reclaimed.',
  },
  {
    kind: 'algorithm',
    title: 'The open() walk',
    lines: [
      { code: 'open(name, mode):', note: 'the one call that still speaks the name — every later call speaks the descriptor' },
      { code: 'search the parent directory for name', note: 'the name lives in the directory; this is the only place it is read' },
      { code: 'entry found: (name, inode number n)', note: 'the directory gives up one fact only — the number' },
      { code: 'if inode n is not in the system-wide open-file table:', note: 'another process may already have this file open' },
      { code: '    read inode n into the system-wide table; open count = 1', note: 'the durable facts move into memory' },
      { code: 'else: open count = open count + 1', note: 'the share count — many processes, one shared entry' },
      { code: 'create a per-process entry: offset = 0, access mode = mode', note: 'the volatile facts — per process, per open' },
      { code: 'return the descriptor, a pointer to the per-process entry', note: 'the name is never needed again' },
    ],
    note: 'Terminates because the directory search either finds the entry or fails — there is no loop here, no wandering. create() and delete() are the two operations that work on closed files and speak names; everything else speaks descriptors.',
  },
  {
    kind: 'para',
    text: 'Read the two tables as a division of labor, and the design closes cleanly. The per-process table holds what is yours alone: the **current-file-position pointer** — a bookmark saying where your next read or write starts — and the access mode the file was opened under. The system-wide table holds what is shared: the resident inode, so the file’s location is known without touching the directory again, and the open count. Most systems keep everything about an open file except its actual data blocks in memory, and cache recently used directory information as well, so a second open of the same file costs almost nothing. The data blocks, when they are read, land in the page cache that 6.2 built — the cached page is, at bottom, one of the blocks an inode names — and lesson 7.3 walks that road from system call to device. So the census of an open file is four facts, split across the two tables.',
  },
  {
    kind: 'table',
    caption: 'The per-open census — the four facts an open file carries.',
    head: ['The fact', 'Where it lives', 'What it tracks'],
    rows: [
      ['Current-file-position pointer (the offset)', 'the per-process table', 'where the next read or write starts — each process has its own'],
      ['Access rights', 'the per-process table', 'the mode the file was opened in, checked on every later request'],
      ['Open count (the share count)', 'the system-wide table', 'how many processes hold the file open — the entry leaves at zero'],
      ['Location of the file', 'the system-wide table', 'the inode, resident in memory, so the blocks can be found without the directory'],
    ],
  },
  {
    kind: 'para',
    text: 'The split inside the split deserves one more look, because it is the classic examination trap. The offset is per-process state: two processes reading the same file walk it independently, each with its own bookmark, and neither can see the other’s place. The inode’s facts — size, timestamps, protection, pointers — are everybody’s, shared by every opener. Nothing in the open-file table is an on-disk attribute; the volatile facts live exactly as long as the open does, and when the last close arrives, any updated metadata is copied back to the on-disk structures before the entry is removed. That copy-back is a small promise of durability — and the reason it is far harder to keep than it sounds is lesson 7.4’s whole subject, the journal.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The offset is not in the inode',
    text: 'Two processes open the same file; each gets its own current-file-position pointer and advances it independently. The inode does not record your reading position — it cannot, since its facts must be process-independent and shared. In five-year-old words: the inode is the book itself; the bookmark is yours, one bookmark per reader, and the book never keeps a bookmark for anybody. Place the offset among the file’s attributes and you will predict shared reading positions that do not exist. The offset belongs to the per-process open-file table and dies with the descriptor.',
  },
  {
    kind: 'para',
    text: 'One little number now does an enormous amount of work. The directory’s row handed open() an identifier — 41, say — and that one number fetched a record from which the kernel learned every durable fact about the file. What is that record? What exactly does it hold? And why does keeping the name out of it make renaming a file the cheapest metadata operation in the book? The answer is the spine of this lesson.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'file descriptor (file handle)', def: 'The pointer open() returns — an index into the per-process open-file table, spoken in place of the name by every later operation.' },
      { term: 'open-file table', def: 'The kernel’s pair of tables for open files: a per-process table (offset, access mode, pointer to the shared entry) and a system-wide table (the resident inode, the open count).' },
      { term: 'current-file-position pointer', def: 'The per-process bookmark saying where the next read or write starts — runtime state, never an on-disk attribute.' },
      { term: 'file-open count', def: 'The system-wide tally of processes holding a file open; each close() takes one away, and the entry is removed at zero.' },
    ],
  },
]

// ==================== seat 71 — part-os71-b.ts ====================

// =====================================================================
// Seat 7.1 — 'Files, Metadata and the Inode Census' — part B
// (builders for the two SOLUTION figures of the exercises + the MIDDLE
// third of the blocks: the name-inode split (the seat's spine, with the
// two body figures built in part A) and the inode reach ladder (the
// seat's engine). Pinned ground: pins-os7.txt §A.)
// =====================================================================

// Solution figure — THE HARD-LINK PANEL (pins-os7.txt §A: the hard-link
// census — a hard link is a second directory entry pointing at the SAME
// inode; the link count goes 1 to 2; the data dies only when the count
// reaches zero AND no process holds the file open).
function os71HardLinkPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const dirPanel = (y: number, header: string, name: string): string =>
    `<rect x="24" y="${y}" width="178" height="58" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="113" y="${y + 18}" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">${header}</text>` +
    `<text x="38" y="${y + 42}" fill="#1e293b" font-size="11.5">${name}</text>` +
    `<text x="188" y="${y + 42}" text-anchor="end" fill="#7c3aed" font-size="11.5" font-weight="700">41</text>`
  const ledgerRow = (y: number, text: string, fill: string): string =>
    `<text x="460" y="${y}" fill="${fill}" font-size="11">${text}</text>`
  return `<svg viewBox="0 0 660 278" role="img" aria-label="The hard-link census: two directories each hold a row — share.txt pointing at inode 41 and report.txt also pointing at inode 41 — and the inode panel shows link count 2. The count ledger reads: create share.txt, count 1; link report.txt to it, count 1 to 2; rm share.txt, count 2 to 1, the file lives; rm report.txt, count 0, but an editor still holds it open, so the data lives until the last close. The data dies only when the count reaches zero AND no process holds the file open." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the hard-link census — one inode, two names, one count</text>
${dirPanel(48, 'directory /team', 'share.txt')}
${dirPanel(124, 'directory /final', 'report.txt')}
<path d="M 206 84 C 226 84 234 96 246 100" fill="none" stroke="#d97706" stroke-width="1.6"/>
<polygon points="250,101 239,97 241,106" fill="#d97706"/>
<path d="M 206 160 C 226 160 234 148 246 142" fill="none" stroke="#d97706" stroke-width="1.6"/>
<polygon points="250,141 239,137 241,146" fill="#d97706"/>
<rect x="250" y="48" width="178" height="134" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="339" y="68" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">inode 41</text>
<text x="262" y="90" fill="#334155" font-size="11">type: regular file</text>
<text x="262" y="108" fill="#334155" font-size="11">size · timestamps · pointers</text>
<text x="262" y="126" fill="#334155" font-size="11">protection · owner</text>
<text x="339" y="152" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700" ${halo}>link count: 2</text>
<text x="262" y="172" fill="#1e293b" font-size="10.5">one file — named twice</text>
<rect x="448" y="48" width="188" height="134" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="542" y="68" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the count ledger</text>
${ledgerRow(90, 'create share.txt → count 1', '#1e293b')}
${ledgerRow(108, 'link report.txt → count 1 → 2', '#1e293b')}
${ledgerRow(126, 'rm share.txt → 2 → 1 — lives', '#1e293b')}
${ledgerRow(144, 'rm report.txt → 0', '#1e293b')}
${ledgerRow(162, 'still open → lives to last close', '#7c3aed')}
<rect x="24" y="200" width="612" height="64" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="330" y="222" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">the data dies only when the count reaches zero AND no process holds the file open</text>
<text x="330" y="240" text-anchor="middle" fill="#1e293b" font-size="11.5">a hard link is a second directory entry to the SAME inode — no copy is made</text>
<text x="330" y="256" text-anchor="middle" fill="#64748b" font-size="11">the symbolic link is a separate small file whose CONTENT is a path — delete the target and it dangles</text>
</svg>`
}

// Solution figure — THE RENAME WALK (pins-os7.txt §A: the rename witness —
// renaming edits one directory entry, the old name replaced by the new;
// the inode untouched: same number, same link count, same timestamps; the
// cheapest possible metadata operation).
function os71RenameWalkSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrow = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="#d97706" stroke-width="1.6"/>` +
    `<polygon points="${x2},${y} ${x2 - 11},${y - 4} ${x2 - 9},${y + 5}" fill="#d97706"/>`
  return `<svg viewBox="0 0 660 310" role="img" aria-label="The rename walk: renaming todo.txt to daybook.txt edits one directory entry — the old name out, the new name in — while inode 41 is untouched: same inode number 41, same link count, same timestamps, same block pointers, and no data block moves. One directory block is written and zero data blocks are touched — the cheapest metadata operation in the book." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the rename walk — one directory edit, the inode untouched</text>
<rect x="24" y="46" width="180" height="62" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="114" y="64" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">directory · before</text>
<text x="38" y="88" fill="#1e293b" font-size="11.5">todo.txt</text>
<text x="190" y="88" text-anchor="end" fill="#7c3aed" font-size="11.5" font-weight="700">41</text>
<text x="330" y="62" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700" ${halo}>the rename:</text>
<text x="330" y="80" text-anchor="middle" fill="#64748b" font-size="11.5">one entry rewritten —</text>
<text x="330" y="96" text-anchor="middle" fill="#64748b" font-size="11.5">the old name out, the new name in</text>
${arrow(208, 250, 77)}
${arrow(410, 452, 77)}
<rect x="456" y="46" width="180" height="62" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="546" y="64" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">directory · after</text>
<text x="470" y="88" fill="#1e293b" font-size="11.5">daybook.txt</text>
<text x="622" y="88" text-anchor="end" fill="#7c3aed" font-size="11.5" font-weight="700">41</text>
<line x1="330" y1="110" x2="330" y2="142" stroke="#7c3aed" stroke-width="1.8"/>
<polygon points="330,150 325,139 335,139" fill="#7c3aed"/>
<rect x="24" y="150" width="192" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="170" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">what was edited:</text>
<text x="120" y="188" text-anchor="middle" fill="#64748b" font-size="11.5">one directory entry —</text>
<text x="120" y="204" text-anchor="middle" fill="#64748b" font-size="11.5">nothing else</text>
<rect x="232" y="150" width="196" height="124" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="330" y="170" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">inode 41 — untouched</text>
<text x="330" y="192" text-anchor="middle" fill="#334155" font-size="11.5">same inode number: 41</text>
<text x="330" y="210" text-anchor="middle" fill="#334155" font-size="11.5">same link count</text>
<text x="330" y="228" text-anchor="middle" fill="#334155" font-size="11.5">same timestamps</text>
<text x="330" y="246" text-anchor="middle" fill="#334155" font-size="11.5">same pointers · no data moves</text>
<rect x="444" y="150" width="192" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="540" y="170" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the bill:</text>
<text x="540" y="188" text-anchor="middle" fill="#64748b" font-size="11.5">one directory block written</text>
<text x="540" y="204" text-anchor="middle" fill="#64748b" font-size="11.5">zero data blocks touched</text>
<text x="330" y="296" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the cheapest metadata operation in the book — the file’s size never enters the price</text>
</svg>`
}

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'The Name-Inode Split' },
  {
    kind: 'para',
    text: 'The census is closed; now the storage question opens it again. Which on-disk structure holds which fact? The UNIX family’s answer is a division of labor so clean that it organizes everything else in this chapter. A **directory** is a file whose content is a table of entries, and each entry — a **directory entry** — maps exactly one name to exactly one identifier: the inode number. Think of a cloakroom list: one line per coat, the child’s name and one ticket number. The name lives in the directory, and nowhere else. Everything else — the type, the size, the timestamps, the protection, the owner, the link count, and the pointers that say where the file’s blocks are — lives in the **inode**: a per-file record, fixed in size, identified by its number. The split is total. The inode never knows its own name. A file can carry one name, two names, or — for a while, as the link census will show — none at all, and its inode sits unchanged through all of it.',
  },
  {
    kind: 'para',
    text: 'The split pays immediately, twice. First, it makes the name cheap: a directory row is a short pair — (todo.txt, 41) — so looking up a name hands back a small, fixed-width number that the kernel can carry, copy into tables, and use as an index into the file system’s array of inodes. Second, it makes the name disposable: once open() has resolved the name to a number and fetched the inode, the name has no further role — many systems do not even keep it in the open-file table, since nothing downstream needs it. The identifier, not the name, is the file’s system-wide identity; the name is just a label a directory happens to store. And because a directory is just a file with a table inside it, everything this chapter says about reading and writing files applies to directories too — with one extra caution: the kernel updates a directory’s table itself, because two structures claiming to be the same table is a consistency problem that lesson 7.4’s journal exists to solve.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The split walked.',
    steps: [
      'Take a user opening /team/daybook.txt. **Name resolution** walks the path component by component, but the decisive step is the last one: search the directory of /team for the name daybook.txt.',
      'So, the directory gives up exactly one fact — the entry (daybook.txt, 41): a name and an inode number, and nothing else.',
      'Now, the kernel reads inode 41, and the durable census arrives: type regular file, size, protection rw-r--r--, owner, the three timestamps, the link count, and the block-pointer array.',
      'Check what is absent: inode 41 contains no name at all. The string daybook.txt appears nowhere inside the inode — it lives only in the directory row that pointed here.',
      'Now, notice the second row of the same directory table: (todo.txt, 41) — a different name, the same number, the same inode. Two names, one file: that is a **hard link**, and the link census audits it at the end of this lesson.',
      'Hence the split: the NAME lives in the directory; EVERYTHING ELSE lives in the inode.',
    ],
    answer: 'The directory row (daybook.txt, 41) hands over one fact only — the number; inode 41 supplies every durable fact except the name; the second row (todo.txt, 41) is a hard link to the very same file.',
  },
  {
    kind: 'figure',
    caption: 'The name-inode split. A directory is a table of (name, inode number) rows — todo.txt and daybook.txt both carry the number 41, and both arrows land on one inode. That inode holds the type, location, size, protection, owner, time and date, link count 2, and the block pointers: everything except the name. The inode never learns its own name; the second row naming inode 41 is a hard link, and the link census audits it later in this lesson.',
    svg: os71NameInodeSplitSvg(),
  },
  {
    kind: 'para',
    text: 'The cheapest operation in the book follows at once. Rename daybook.txt to journal.txt: the system edits one directory entry — the old name goes out, the new name comes in — and the work stops right there. The inode is untouched: same number, same link count, same timestamps, same pointers; not one data block is read, written or moved. On a file system where a directory is just a table of rows, a rename is a one-row edit. That is why renaming a file of any size takes the same instant — the file’s size is nowhere in the price. Now compare what a copy costs: every block read and written, twice the space afterwards. The split’s economy becomes visible. The copy moves the whole body; the rename moves only the label.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The rename witness',
    text: 'The rename edits exactly one structure: the directory entry. The inode keeps its number, its link count, its timestamps and its pointers — nothing else is read or written, and the data blocks do not move. In five-year-old words: renaming is swapping the sticker on a box — the box and everything inside it stay exactly where they were. It is the cheapest metadata operation in the book, and it is cheap for a structural reason: the name is the only fact kept outside the inode, and it is the only fact a rename needs to touch. The exam-ready formulation: the rename edits only the directory entry; the inode does not know a rename happened.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'inode', def: 'The per-file metadata record — type, size, timestamps, protection, owner, link count and the block-pointer array. It never holds a name.' },
      { term: 'directory entry', def: 'One row of a directory: a (name, inode number) pair — the only place a file’s name lives, the one line in the cloakroom list.' },
      { term: 'name resolution', def: 'The walk from a name to the inode number: search the directory, take the number, fetch the inode. After open(), the name is not needed again.' },
    ],
  },
  { kind: 'heading', text: 'The Inode Reach Ladder' },
  {
    kind: 'para',
    text: 'The inode’s hardest job is its pointer array. Files range from a few bytes to gigabytes, but the inode is one fixed-size record — it cannot hold a pointer for every block of every file, and it must not grow with the file. The combined scheme solves the problem with a ladder of indirection. Fix the census first, because every number in this section is built from it: blocks of 4,096 bytes, pointers of 4 bytes. One block filled with nothing but pointers therefore holds 4,096 ÷ 4 = 1,024 pointers. Now climb the rungs. The first 12 pointer slots in the inode are **direct pointers**: each names one data block outright. The thirteenth names a **single-indirect block** — a block of 1,024 pointers, each naming a data block. The fourteenth names a **double-indirect block** — a block of 1,024 pointers, each naming another block of 1,024 pointers. The fifteenth squares the trick once more into the **triple-indirect** rung. Fifteen slots in a fixed record, and the reach is enormous.',
  },
  {
    kind: 'derivation',
    title: 'The reach ladder, computed',
    statement: 'With 4,096-byte blocks and 4-byte pointers, how far does each rung of the inode ladder reach?',
    steps: [
      { label: 'Pointers per block', formula: '4096 \\div 4 = 1024', explanation: 'One block holds 1,024 four-byte pointers — this number is the multiplier at every rung of the ladder.' },
      { label: 'The direct rung', formula: '12 \\times 4096\ \\text{B} = 49{,}152\ \\text{B} = 48\ \\text{KB}', explanation: 'The 12 direct pointers name 12 data blocks outright — no helper, no indirection at all.' },
      { label: 'The single-indirect rung', formula: '1024 \\times 4096\ \\text{B} = 4{,}194{,}304\ \\text{B} = 4\ \\text{MB}', explanation: 'One indirect block adds 1,024 more data blocks, just past the direct twelve.' },
      { label: 'The double-indirect rung', formula: '1024 \\times 1024 \\times 4096\ \\text{B} = 4\ \\text{GB}', explanation: 'The double block names 1,024 indirect blocks, each naming 1,024 data blocks.' },
      { label: 'The triple-indirect rung', formula: '1024^3 \\times 4096\ \\text{B} = 4\ \\text{TB}', explanation: 'The ladder squared once more — the last rung, kept for the rare giant.' },
    ],
    result: 'The ladder reads $48\ \\text{KB} + 4\ \\text{MB} + 4\ \\text{GB} + 4\ \\text{TB}$ — each rung the reach of the rung below it multiplied by 1,024.',
  },
  {
    kind: 'formula',
    name: 'The reach ladder (4-KB blocks, 4-byte pointers)',
    latex: '12 \\times 4096 = 48\ \\text{KB};\\quad 1024 \\times 4096 = 4\ \\text{MB};\\quad 1024^2 \\times 4096 = 4\ \\text{GB};\\quad 1024^3 \\times 4096 = 4\ \\text{TB}',
    note: 'Pointers per block: 4,096 ÷ 4 = 1,024 — the multiplier at every rung. The direct rung is the small file’s one-metadata-read zone; every later rung is the rung below it multiplied by 1,024 — one helper added, reach multiplied.',
  },
  {
    kind: 'para',
    text: 'Read the ladder as a design, not just as arithmetic, and a familiar shape appears. A small fixed root — the inode’s fifteen slots — addresses 48 KB immediately and then buys three more orders of magnitude, one indirection at a time, reaching 4 GB through the double rung and 4 TB through the triple. You have met this idea before: 6.2’s multi-level page tables let one small resident table address a huge space by deferring the lower levels, and the inode ladder is the same trick worn at the file level. The price is equally familiar — each level of indirection is an extra block read on the way to the data. Reading a byte inside the first 48 KB costs the inode read and nothing else. A byte out in the single-indirect region adds the indirect block’s read. The double region adds two more. The triple, three. The ladder does not decide where the blocks physically sit — that is the allocation question 7.2 takes up — it only decides how they are found.',
  },
  {
    kind: 'para',
    text: 'Now watch the same ladder from the writer’s side, because growth is where the rungs are actually crossed. A file is born needing nothing but its 12 direct slots; the first writes land in data blocks the inode names outright. As the file passes 48 KB, the kernel must allocate a first indirect block and record its number in the inode’s thirteenth slot; until that moment the slot was null and the indirect rung was pure potential — a stair that exists only when someone builds it. Past 48 KB + 4 MB a double-indirect block must be built, then a block of pointers under it; past 48 KB + 4 MB + 4 GB the triple machinery begins. Each crossing charges its extra reads exactly then — never before — and each new block the file needs comes from the free-space manager, which is 7.2’s first exhibit. The ladder is therefore not a static table but a growth history: the rungs a file touches are a census of how far it has grown.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One fixed record, any size',
    text: 'Hold the whole mechanism at arm’s length and admire the shape of the trade. The inode stays one fixed-size record no matter what it names — a note that fits in a single block and a 4-GB video both get the same fifteen slots — and the reach scales by indirection, each new rung multiplying the last by 1,024. The price is paid only on demand: the indirect blocks are read only when the file has grown past the rung below, and allocated only when a pointer must be stored. It is the same bargain 6.2 struck between the page table and the address space: a small resident root, an enormous deferred tail, and the common case kept cheap on purpose. Small file, small bill; giant file, giant bill.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The ladder computed on a 200-KB file.',
    steps: [
      'Take the file: 200 KB. Convert to the census’s units first — 200 KB is 204,800 bytes, and 204,800 ÷ 4,096 = 50 blocks.',
      'So, the direct rung holds the first 12 blocks — a reach of 12 × 4,096 bytes = 49,152 bytes = 48 KB — at the cost of one metadata read, the inode itself.',
      'Now, the remaining 50 − 12 = 38 blocks: they live past the direct rung, so the kernel reads the single-indirect block and follows its first 38 pointers.',
      'Check the boundary: the single rung’s ceiling is 12 + 1,024 = 1,036 blocks — 48 KB + 4 MB — and 50 is nowhere near it, so the double rung is never entered.',
      'Hence the audit: a 200-KB file touches two rungs, and its tail costs exactly one extra metadata read past the inode — the read the indirect ladder charges precisely because the file grew past the direct rung.',
    ],
    answer: '50 blocks: 12 direct (48 KB) plus 38 in the single-indirect rung; one extra metadata read for those 38; the double rung untouched.',
  },
  {
    kind: 'figure',
    caption: 'The inode reach ladder. With 4-KB blocks and 4-byte pointers, one block holds 1,024 pointers. The 12 direct slots reach 48 KB with one metadata read; the single-indirect block adds 4 MB; the double-indirect rung adds 4 GB; the triple, squared once more, adds 4 TB. The ladder reads 48 KB + 4 MB + 4 GB + 4 TB, and each indirect rung charges its extra read exactly when a file grows past it.',
    svg: os71ReachLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Now the honesty that justifies the whole shape. Measure real systems, and the same finding keeps coming back: most files are small. The ladder’s answer is to make the common case nearly free. The 12 direct pointers cover every file up to 48 KB with a single metadata read and zero indirection, so the typical file is fully addressed by the inode alone. A file must grow past 48 KB before the first indirect block is ever read, past 48 KB + 4 MB before the double rung is touched, past 48 KB + 4 MB + 4 GB before the triple. The extra reads are charged exactly then, and almost nothing ever grows that far. The design prices the common case and lets the rare giant pay for its own rarity — a design instinct you will meet again in every cache, every scheduler and every allocator in this book.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'A repeat mark: the ladder arithmetic',
    text: 'The GATE CSE and UGC NET lines ask exactly this computation: given the block size and the pointer size, compute the reach of each rung. Fix the census first — 4-KB blocks, 4-byte pointers, 1,024 pointers per block — and every answer is one multiplication: 12 × 4,096 B = 48 KB; 1,024 × 4,096 B = 4 MB; 1,024 × 1,024 × 4,096 B = 4 GB; and the triple rung, squared once more, 4 TB. The favorite trap is the cumulative boundary: through the single rung a file holds 12 + 1,024 = 1,036 blocks — 48 KB + 4 MB — not 4 MB flat. Add the small-file read cost — one metadata read to 48 KB — and every numerical answer this structure can ask is already in your hand.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'direct pointers', def: 'The first 12 pointer slots of the inode, each naming one data block outright — the one-metadata-read zone that covers files to 48 KB.' },
      { term: 'single-indirect block', def: 'A block of 1,024 pointers, each naming a data block — adds 4 MB of reach past the direct rung.' },
      { term: 'double-indirect block', def: 'A block of 1,024 pointers, each naming a single-indirect block — adds 4 GB of reach.' },
      { term: 'triple-indirect block', def: 'The rung squared once more — adds 4 TB of reach, kept for the rare giant.' },
    ],
  },
]

// ==================== seat 71 — part-os71-c.ts ====================

// =====================================================================
// Seat 7.1 — 'Files, Metadata and the Inode Census' — part C
// (builder for the ladder-arithmetic solution figure + the LAST third of
// the blocks: the hard-link and symbolic-link census, the close and the
// doorstep to 7.2, the quiz (key V-OS71: [2, 0, 1, 3, 4]) and the
// exercises. Pinned ground: pins-os7.txt §A.)
// =====================================================================

// Solution figure — THE LADDER ARITHMETIC (pins-os7.txt §A: the ladder
// read 48 KB + 4 MB + 4 GB — a 5-MB file: 5,242,880 bytes = 1,280 blocks;
// the direct rung holds 12, the single-indirect 1,024 (cumulative 1,036
// blocks = 48 KB + 4 MB), so the last 244 blocks sit in the double rung).
function os71LadderArithmeticSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const band = (y: number, left: string, right: string, touched: boolean): string =>
    `<rect x="24" y="${y}" width="612" height="32" rx="4" fill="${touched ? '#e2e8f0' : '#e2e8f0'}" stroke="${touched ? '#7c3aed' : '#94a3b8'}" stroke-width="1.5"/>` +
    `<text x="36" y="${y + 20}" fill="#1e293b" font-size="11.5" font-weight="700">${left}</text>` +
    `<text x="624" y="${y + 20}" text-anchor="end" fill="${touched ? '#7c3aed' : '#64748b'}" font-size="11.5" font-weight="700">${right}</text>`
  return `<svg viewBox="0 0 660 332" role="img" aria-label="The 5-MB audit: a file of 5 MB is 5,242,880 bytes, or 1,280 blocks of 4,096 bytes. The 12 direct pointers take the first 12 blocks; the single-indirect rung takes the next 1,024; the cumulative 1,036 blocks equal 48 KB plus 4 MB, which is less than 5 MB, so the file must descend into the double-indirect rung, where its last 244 blocks sit. The triple rung is untouched. Reading a tail byte costs the double-indirect block plus one pointer block plus the data block — two extra reads past the inode." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the 5-MB audit — which rungs of the ladder a 5-MB file touches</text>
<rect x="24" y="42" width="612" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="330" y="63" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the file: 5 MB = 5,242,880 bytes = 1,280 blocks of 4,096 bytes</text>
${band(88, 'the 12 direct pointers · 48 KB', 'first 12 blocks — touched', true)}
${band(128, 'the single-indirect rung · adds 4 MB', 'next 1,024 blocks — touched', true)}
<text x="330" y="176" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="700" ${halo}>12 + 1,024 = 1,036 blocks = 48 KB + 4 MB &lt; 5 MB — the file must descend</text>
${band(186, 'the double-indirect rung · adds 4 GB', 'the last 244 blocks — touched', true)}
${band(226, 'the triple-indirect rung · adds 4 TB', 'untouched — 5 MB is far below', false)}
<rect x="24" y="274" width="612" height="44" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="330" y="292" text-anchor="middle" fill="#1e293b" font-size="11">the tail byte: the double-indirect block + one pointer block + the data block — two extra reads past the inode</text>
<text x="330" y="310" text-anchor="middle" fill="#64748b" font-size="11">a 48-KB file never pays them — ONE metadata read, the small-file honesty</text>
</svg>`
}

export const blocks71c: Block[] = [
  { kind: 'heading', text: 'Hard Links and Symbolic Links' },
  {
    kind: 'para',
    text: 'The split left a loose thread: the directory held two rows — (daybook.txt, 41) and (todo.txt, 41) — naming one inode. That second row is a **hard link**: a second directory entry pointing at the SAME inode. Creating one copies nothing at all. It writes one new row in some directory’s table and adjusts a counter — a second name line pointing at the same cloakroom ticket. Every inode carries a **link count** — a tally of the directory entries that name it — and the census of that counter is this section’s engine. Create the second name and the count goes 1 → 2. Delete one of the names and the count steps down by one. The data dies only when the count reaches zero AND no process still holds the file open — both conditions, jointly. Until the last name goes, the file is alive. After the last name goes but with a handle still open, the file is alive still — unnamed now, waiting for the final close.',
  },
  {
    kind: 'para',
    text: 'The zero-count-but-open case deserves its own paragraph, because it is the one that surprises everyone. A process opens a file, someone else deletes its last name, and the reading continues undisturbed — the open handle holds the inode alive exactly as a name would. The name was only ever a label; the process holds the number directly. The data is reclaimed only when the last close arrives, and at that moment count and handles are both gone. This is not an oddity of the design but its point: files outlive their names, so an open file cannot be sabotaged by a rival who happens to have write permission on the directory. Programs that want a scratch file that vanishes when it closes — a temporary file no other process can hijack by guessing its name — rely on exactly this guarantee.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The links audited.',
    steps: [
      'Take the file at birth: one row (share.txt, 41), and inode 41 carrying link count 1.',
      'So, make a hard link: a second row (report.txt, 41) appears in another directory, nothing is copied, and the count goes 1 → 2 — both names now reach the same metadata and the same blocks.',
      'Now, delete share.txt: its row is removed, the count goes 2 → 1, and the file survives — the count has not reached zero, so no data dies.',
      'Now, delete report.txt while an editor still holds the file open: the count reaches zero, but the open handle keeps the inode alive — the data waits for the editor’s last close, unnamed but intact.',
      'Check the death condition both ways: with the count at 2 nothing dies at any close; with the count at zero and no handle the death is immediate — zero AND no open handle, jointly.',
      'Now, the contrast: had report.txt been a **symbolic link** instead, it would be a separate small file whose CONTENT is a path — and deleting share.txt would leave it holding a path to nothing.',
      'Hence the audit: hard links share the inode and live by the count; symbolic links point by name and live — or dangle — by the target’s existence.',
    ],
    answer: 'The counts walk 1 → 2 on the link, 2 → 1 on the first deletion, 0 on the second; the data dies only at zero AND no open handle; a symlink never moves the count and dangles when its target dies.',
  },
  {
    kind: 'para',
    text: 'The symbolic link answers a different question — sharing by name rather than by number. The system creates a separate small file with its own inode, whose content is a path: the name of another file. Resolving the link means resolving that path, so the target’s link count never moves — the symlink is not a second name for the target’s inode; it is a name for a file that stores a name. The consequence is the dangle. Delete the target, and the link still exists, still holding its path, pointing at nothing. The next open fails, treated exactly as any other illegal file name. The UNIX family leaves such links in place — it is the user’s job to notice the original is gone, and Windows takes the same line — rather than pay for a file-system-wide hunt for links to a deleted file.',
  },
  {
    kind: 'para',
    text: 'Set the two side by side and every difference is a priced trade. A hard link cannot cross a file-system boundary, because an inode number is only meaningful inside its own volume — the row and the inode it names must live in the same numbering world. A symbolic link crosses freely, because a path can lead anywhere, across mounts and machines. A hard link cannot name a directory: letting directories gain second names would let the directory tree grow cycles, and the acyclic guarantee is what keeps traversal and deletion sane — the link count guards shared files, and the no-links-to-directories rule guards the tree itself. A symbolic link may name a directory, and pays for that reach by dangling. Even the aliasing honesty differs: with hard links, two names are one file — change it through one name and the other name sees the change, the aliasing problem in a new key — while a symlink can be replaced without its target ever noticing. Neither is better; they are different contracts.',
  },
  {
    kind: 'table',
    caption: 'The honest trade — hard link versus symbolic link.',
    head: ['The question', 'Hard link', 'Symbolic link'],
    rows: [
      ['What is created?', 'A second directory entry carrying the same inode number', 'A separate small file whose content is a path'],
      ['The target’s link count', 'Goes 1 → 2', 'Untouched — the target never learns'],
      ['If one name is deleted?', 'The count decrements; the data lives on the count', 'The target keeps living; the link may dangle later'],
      ['Crosses file-system boundaries?', 'No — an inode number is meaningless outside its own volume', 'Yes — a path can lead across a mount'],
      ['Can name a directory?', 'No — the tree must stay acyclic', 'Yes'],
      ['Failure mode', 'The data dies only at count zero AND no open handle', 'The dangling link: a path to a file that is gone'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The dangling link',
    text: 'Delete a target and its symbolic link survives, holding a path to nothing. The failure is honest and lazy by design: the next open fails as an illegal name, and the system does not hunt links on deletion. In five-year-old words: the link is a signpost pointing at a house; knock the house down and the signpost keeps standing, pointing at grass. The examination trap inverts the trade: hard links cannot cross file systems or name directories, while symbolic links can do both — and dangle. Learn the trade as a pair: the symlink’s reach is exactly as wide as the hard link’s is narrow.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'hard link', def: 'A second directory entry carrying the same inode number as an existing file — no copy is made; the inode’s link count goes 1 → 2.' },
      { term: 'link count', def: 'The inode’s tally of the directory entries that name it; the data dies only when the count reaches zero AND no process holds the file open.' },
      { term: 'symbolic link', def: 'A separate small file whose content is a path. It can cross file systems and name directories — and it dangles when the target dies.' },
      { term: 'dangling link', def: 'A symbolic link whose target no longer exists: the path resolves to an illegal name and the open fails.' },
    ],
  },
  { kind: 'heading', text: 'What the Inode Does Not Say' },
  {
    kind: 'para',
    text: 'Close the census with what it leaves open. The inode says where the file’s blocks are — the pointer array names them — but nothing about how those blocks are arranged on the device: neighbours or scattered, one run or many, an index per file or a table for the whole volume. That arrangement is the allocation question, and it is lesson 7.2’s entire subject: the contiguous, linked and indexed methods, the free-space maps that feed them, and the fragmentation disease returning at the file level. The connection reaches backward too: 6.2’s cached page is one of the blocks an inode names, 7.3 walks the road a read travels from system call through that cache to the device, and 7.4’s journal exists because updating an inode is not atomic — a crash between two of its writes is the consistency problem the journal replay answers. But the next step is 7.2’s alone: the inode promised the blocks; who arranges them is the allocator’s business.',
  },
  {
    kind: 'para',
    text: 'Carry the five witnesses out of this lesson, and check each one against the engine’s table:',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The file census — name, identifier, type, location, size, protection, owner, time/date; the identifier, not the name, is the system’s key.',
      'The open file — the descriptor, the per-process offset and rights, the system-wide inode and share count; the offset is not an attribute.',
      'The split — the name in the directory, everything else in the inode; the rename edits one row and nothing else.',
      'The ladder — 12 direct pointers reach 48 KB, single-indirect adds 4 MB, double-indirect adds 4 GB, the triple squared once more 4 TB; the small file pays one metadata read.',
      'The links — the count guards the data’s death (zero AND no open handle); the symlink is a path that can cross volumes and can dangle.',
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In a UNIX-style file system, where does a file’s name live, and where does its size live?',
        options: [
          'Both live in the inode — the inode is the file’s complete record.',
          'The name lives in the inode; the size lives in the directory entry beside it.',
          'The name lives in the directory entry; the size lives in the inode, with every other attribute.',
          'Both live in the directory entry, so a rename can update them together.',
          'The name lives in the superblock’s name table; the size lives in the inode.',
        ],
        answer: 2,
        explain: 'The split is this lesson’s spine, and it is a simple one: a directory is a table of (name, inode number) pairs and holds nothing else, while the inode carries the type, size, timestamps, protection, owner, link count and the block pointers — everything except the name. Option 0 is the classic inversion: the inode is the file’s complete record except for its name — and that one exception is what makes the rename cheap. Option 1 swaps the two sides: the directory holds no size, and the inode holds no name. Option 3 would force a rename to touch two structures, and it cannot explain two directory rows sharing one inode — which the split explains effortlessly. Option 4 invents a superblock name table; the superblock describes the volume as a whole, never per-file names.',
      },
      {
        q: 'Blocks are 4,096 bytes and pointers are 4 bytes. How many pointers fit in one block, and how far do the inode’s 12 direct pointers reach?',
        options: [
          '1,024 pointers; the 12 direct pointers reach 48 KB.',
          '1,024 pointers; the 12 direct pointers reach 12 KB.',
          '512 pointers; the 12 direct pointers reach 48 KB.',
          '4,096 pointers; the 12 direct pointers reach 4 KB.',
          '256 pointers; the 12 direct pointers reach 24 KB.',
        ],
        answer: 0,
        explain: 'The pointer census is one division — 4,096 ÷ 4 = 1,024 pointers per block — and the direct reach is one multiplication — 12 × 4,096 bytes = 49,152 bytes = 48 KB, the engine-pinned pair. Option 1 gets the division right but prices a pointer at one kilobyte: each pointer names a whole 4-KB block, so twelve of them reach twelve blocks, not twelve kilobytes. Option 2 halves the pointer census, as if a pointer were 8 bytes. Option 3 confuses the block’s byte count with the pointer count. Option 4 quarters the census and misreads the reach besides — 24 KB would price a pointer at two kilobytes, which is 512-byte quarters, not the census at all.',
      },
      {
        q: 'Within one directory, a user renames todo.txt to daybook.txt. What does the file system edit?',
        options: [
          'The inode’s name field — the inode must learn its new name.',
          'Only the directory entry: the old name is replaced by the new one, and the inode is untouched.',
          'The directory entry and the inode’s timestamps, since every change updates time and date.',
          'Every block pointer, because the data blocks move to reflect the new name.',
          'A new inode is allocated and the data is copied, so the old inode can be freed.',
        ],
        answer: 1,
        explain: 'The rename witness: the old name goes out of one directory row, the new name comes in, and the work stops right there — same inode number, same link count, same timestamps, same pointers, and not one data block read, written or moved. Option 0 names a field that does not exist: the inode never knows its own name, which is precisely why the rename is the cheapest metadata operation in the book. Option 2 invents a timestamp update the engine-pinned witness explicitly denies — the inode is untouched. Option 3 has the pointers doing work a label change never asks of them; the blocks do not care what the file is called. Option 4 describes a copy-and-delete, which would move every block and cost time proportional to the file’s size — the exact cost the rename is famous for not having.',
      },
      {
        q: 'A file has exactly one hard link. A second hard link is created, then one of the two names is deleted. What is the link count after each step, and when does the data actually die?',
        options: [
          'The count stays 1 throughout — each name carries its own private count, and the data dies when its own name is deleted.',
          'The count goes to 2, and the data dies the moment the first of the two names is deleted.',
          'The count goes to 2, and the data dies when both names are deleted, regardless of open handles.',
          'The count goes 1 → 2, back to 1 on the deletion, and the data dies only when the count reaches zero AND no process still holds the file open.',
          'The count goes 1 → 2 → 4, because deletion first doubles the count before decrementing it.',
        ],
        answer: 3,
        explain: 'The hard-link census: the second entry makes the count 1 → 2, deleting one name takes it 2 → 1, and the data dies only at count zero AND no open handle — the two conditions jointly, so a file whose last name is deleted still lives until the last close. Option 0 denies the shared count, which is the entire mechanism: both rows point at one inode, and the inode keeps one tally. Option 1 is the everyday fear — deleting a name deletes the file — and it is true only when the count is 1, not 2. Option 2 gets the count right but forgets the open handle: at zero with a process still reading, the inode survives unnamed until the final close. Option 4 is arithmetic without a mechanism; nothing in the design doubles a count on deletion.',
      },
      {
        q: 'Which statement about a symbolic link is honest?',
        options: [
          'Creating one increments the target inode’s link count, exactly as a hard link does.',
          'A symbolic link stores the target’s inode number, so it cannot dangle.',
          'A symbolic link cannot cross file-system boundaries; hard links can.',
          'Deleting the target is safe: the link resolves to a fresh empty file of the same name.',
          'A symbolic link is a separate small file whose content is a path — delete the target and the link dangles.',
        ],
        answer: 4,
        explain: 'The symlink census: a separate small file, its own inode, whose CONTENT is a path; resolution follows the path, so deleting the target leaves the link pointing at nothing — it dangles, and the next open fails as an illegal name. Option 0 confuses the two mechanisms: a symlink never touches the target’s count, because it is not a second name for the target’s inode. Option 1 describes the hard link’s machinery; a link that stored the inode number could not dangle, and dangling is exactly what a symlink does. Option 3 inverts the trade — it is the hard link that cannot cross volumes, while the symlink’s path leads anywhere. Option 2 invents a magic fresh file; deletion removes the target, and nothing recreates it.',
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
            q: 'Open the file /team/daybook.txt. Name three things: the one fact the directory contributes, the structure that holds every other durable fact of the file, and the table where the current-offset pointer lives after open() returns.',
            solution: [
              'Take the open walk as it happens: the resolver searches the directory of /team and finds the entry (daybook.txt, 41).',
              'So, the directory contributes exactly one fact — the inode number 41. The name is the directory’s business, and it lives only in that table.',
              'Now, the kernel reads inode 41 for the durable census: type, size, protection, owner, time/date, link count and the block-pointer array — everything except the name.',
              'Check the runtime side: open() creates a per-process entry carrying the current-offset pointer and the access mode, plus a system-wide entry carrying the resident inode and the open count.',
              'Hence the division of labor: the name in the directory, the durable facts in the inode, and the volatile facts — the offset and the rights — in the per-process open-file table.',
            ],
            answer: 'The directory contributes the inode number 41; the inode holds every durable fact except the name; the offset lives in the per-process open-file table, not in the inode.',
          },
          {
            q: 'Our census fixes 4-KB blocks and 4-byte pointers. Compute two things: the number of pointers in one block and the reach of the direct rung. Then say what a 48-KB file pays for indirection.',
            solution: [
              'Take the census as given: blocks of 4,096 bytes, pointers of 4 bytes.',
              'So, one block of pure pointers holds 4,096 ÷ 4 = 1,024 pointers — the multiplier at every rung of the ladder.',
              'Now, the 12 direct pointers name 12 data blocks outright: 12 × 4,096 bytes = 49,152 bytes = 48 KB.',
              'Check the boundary: a 48-KB file fills the direct rung exactly — 12 blocks — so it never reads an indirect block at all.',
              'Hence the small-file honesty: to 48 KB a file pays one metadata read (the inode) and zero indirection — the design prices the common case, because most files are small.',
            ],
            answer: '1,024 pointers per block; the direct rung reaches 12 × 4,096 bytes = 48 KB; a 48-KB file pays one metadata read and no indirection.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A file is exactly 5 MB. On the census ladder (4-KB blocks, 4-byte pointers, 12 direct), which rungs hold its blocks? How many blocks sit in each rung it touches? And what does a byte in the file’s tail cost in extra reads past the inode?',
            solution: [
              'Take the size in the census’s units: 5 MB = 5,242,880 bytes, and 5,242,880 ÷ 4,096 = 1,280 blocks.',
              'So, the direct rung holds the first 12 blocks — the 48 KB zone, one metadata read, no indirection.',
              'Now, the single-indirect rung holds the next 1,024 blocks; through this rung the file has placed 12 + 1,024 = 1,036 blocks.',
              'Check the boundary: 1,280 is greater than 1,036 — and 1,036 blocks is exactly 48 KB + 4 MB, which is less than 5 MB — so the file does not fit below the double rung and must descend.',
              'Now, the double-indirect rung holds the remaining 1,280 − 1,036 = 244 blocks: the double-indirect block, then one block of pointers under it, then the 244 data blocks.',
              'Hence the audit: three rungs touched — 12 direct, 1,024 single-indirect, 244 double-indirect — and a byte in the tail costs two extra reads past the inode (the double-indirect block plus one pointer block), the reads the indirect rungs charge exactly when the file grows past them.',
            ],
            answer: '5 MB = 1,280 blocks: 12 direct, 1,024 single-indirect, and the last 244 in the double-indirect rung; a tail byte costs two extra metadata reads past the inode.',
            figures: [
              {
                caption: 'The 5-MB audit for this solution: the file’s 1,280 blocks are placed 12 in the direct rung, 1,024 in the single-indirect rung (cumulative 1,036 blocks = 48 KB + 4 MB), and the last 244 in the double-indirect rung, with the triple rung untouched.',
                svg: os71LadderArithmeticSvg(),
              },
            ],
          },
          {
            q: 'mv todo.txt daybook.txt inside one directory. Audit the edit: what is written, what is not, and why is this the cheapest metadata operation in the book? Prove the inode untouched, field by field.',
            solution: [
              'Take the two structures in play: the directory table, whose rows are (name, inode number) pairs, and the inode itself, with its type, size, timestamps, protection, owner, link count and pointers.',
              'So, the rename rewrites exactly one row: the entry (todo.txt, 41) is replaced by (daybook.txt, 41). One directory block is written.',
              'Now, audit the inode field by field: the number is still 41; the link count is the same, because one name went out and one name came in; the timestamps are the same — the engine-pinned witness records the inode untouched.',
              'Now, the data blocks: none is read, none written, none moved — the file’s size never enters the price, so a giant file renames exactly as fast as a small one.',
              'Check why it must be cheap: the name is the only fact kept outside the inode, and a rename changes only a name.',
              'Hence the witness: one directory edit, zero inode edits, zero data blocks — the cheapest metadata operation in the book, and cheap for a structural reason, not an optimized one.',
            ],
            answer: 'One directory entry is rewritten — (todo.txt, 41) becomes (daybook.txt, 41) — and nothing else: same inode number, same link count, same timestamps, same pointers, no data block touched.',
            figures: [
              {
                caption: 'The rename walk for this solution: the directory row (todo.txt, 41) is rewritten to (daybook.txt, 41) — one directory block written — while inode 41 keeps its number, link count, timestamps and pointers, and no data block moves.',
                svg: os71RenameWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Audit the life and death of a shared file. A file is created as share.txt (one link); a hard link report.txt is added; share.txt is deleted; then report.txt is deleted while an editor still holds the file open. Give the link count after each step and say exactly when the data dies. Then say what changes if report.txt is a symbolic link instead.',
            solution: [
              'Take the creation: the directory gains the row (share.txt, 41), and inode 41 is born with link count 1.',
              'So, the hard link adds one row — (report.txt, 41) — copies nothing, and the count goes 1 → 2.',
              'Now, deleting share.txt removes its row and decrements the count 2 → 1: the data survives, because a name was deleted, not the file.',
              'Now, deleting report.txt takes the count to zero — but the editor’s open handle keeps the inode alive: the data dies only at count zero AND no open handle, so it waits for the last close.',
              'Check the condition both ways: with the count at 2 nothing dies at any close, and with the count at zero and no handle the death would be immediate — the two clauses are joint.',
              'Now, the symbolic variant: report.txt is a separate small file whose content is a path, so share.txt’s count never rises above 1; deleting share.txt takes its count to zero with no handle open, the data dies outright — and the symlink is left holding a path to nothing: it dangles, and its next open fails as an illegal name.',
              'Hence the census: hard links share the inode and live by the count; symbolic links point by path and live — or dangle — by the target’s existence.',
            ],
            answer: 'Counts: 1 → 2 on the link, 2 → 1 on the first deletion, 0 on the second — and the data dies only at zero AND no open handle, here at the editor’s last close. A symlink never moves the count; with it, the data dies with its target’s name and the link dangles.',
            figures: [
              {
                caption: 'The hard-link census for this solution: two directory rows — share.txt and report.txt — both carry inode number 41; the count ledger walks 1 → 2 on the link, 2 → 1 on the first deletion, and 0 on the second, where the open handle keeps the data alive to the last close.',
                svg: os71HardLinkPanelSvg(),
              },
            ],
          },
          {
            q: 'Price the whole ladder and place a 1-GB file on it. (a) Compute the reach the triple-indirect rung adds and the ladder’s total addressable size. (b) A file of exactly 1 GB: which rungs hold its blocks, and how many blocks sit in the deepest rung it uses?',
            solution: [
              'Take the multiplier first: 4,096 ÷ 4 = 1,024 pointers per block — every rung is the rung below it multiplied by 1,024.',
              'So, the rungs: the direct rung reaches 12 × 4,096 bytes = 48 KB; the single-indirect rung adds 1,024 × 4,096 bytes = 4 MB; the double-indirect rung adds 1,024 × 1,024 × 4,096 bytes = 4 GB.',
              'Now, the triple rung, squared once more, adds 4 GB × 1,024 = 4 TB — and the ladder’s total is 48 KB + 4 MB + 4 GB + 4 TB.',
              'Now, the 1-GB file in the census’s units: 1 GB = 1,073,741,824 bytes, and 1,073,741,824 ÷ 4,096 = 262,144 blocks.',
              'So, the placement: 12 blocks in the direct rung, 1,024 in the single-indirect rung (cumulative 1,036 blocks = 48 KB + 4 MB), and the rest below the double rung’s ceiling of 1,049,612 blocks (12 + 1,024 + 1,048,576) — so the deepest rung used is the double-indirect.',
              'Check the arithmetic of the deepest rung: 262,144 − 1,036 = 261,108 blocks sit in the double rung, and 262,144 is nowhere near the 4 GB that would force the triple.',
              'Hence: (a) the triple adds 4 TB, and the ladder totals 48 KB + 4 MB + 4 GB + 4 TB; (b) the 1-GB file touches the direct, single-indirect and double-indirect rungs, with 261,108 blocks in the double rung and the triple untouched.',
            ],
            answer: '(a) The triple rung adds 4 TB; the ladder totals 48 KB + 4 MB + 4 GB + 4 TB. (b) 1 GB = 262,144 blocks: 12 direct, 1,024 single-indirect, and 261,108 in the double-indirect rung; the triple is untouched.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 72 — part-os72-a.ts ====================

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part A (first third).
// Body Figure 1: THE THREE METHODS (pins §B) — one five-block file drawn
// three ways: the contiguous run (start 20, length 5 → blocks 20–24,
// file block i at 20 + i); the linked chain 20 → 21 → 22 → 25 → 30 with
// next-pointers inside the blocks; the index block holding the pointer
// array [20, 21, 22, 25, 30] with entry i naming block i.
// =====================================================================

// Figure 1 — one file, priced three ways: where each method keeps its map.
function os72ThreeMethodsSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const arc = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, color: string): string => {
    const dx = x2 - cx
    const dy = y2 - cy
    const len = Math.hypot(dx, dy)
    return `<path d="M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}" fill="none" stroke="${color}" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, color)}`
  }
  const dir = (x: number, y: number, line3: string): string =>
    `<rect x="${x}" y="${y}" width="148" height="58" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="${x + 74}" y="${y + 16}" text-anchor="middle" fill="#059669" font-size="10.5">directory</text>
<text x="${x + 74}" y="${y + 32}" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
<text x="${x + 74}" y="${y + 48}" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="600">${line3}</text>`
  // Band 1 — CONTIGUOUS: cells for blocks 18..29; the extent is 20–24.
  let run = ''
  for (let k = 0; k < 12; k++) {
    const n = 18 + k
    const x = 216 + 42 * k
    const file = n >= 20 && n <= 24
    run += file
      ? `<rect x="${x}" y="70" width="42" height="42" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="${x + 21}" y="96" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" ${halo}>${n}</text>`
      : `<rect x="${x}" y="70" width="42" height="42" fill="none" stroke="#2563eb" stroke-width="1"/><text x="${x + 21}" y="96" text-anchor="middle" fill="#059669" font-size="11">${n}</text>`
  }
  // Band 2 — LINKED: cells for blocks 18..30; the chain is 20→21→22→25→30.
  let chain = ''
  const inChain = (n: number) => n === 20 || n === 21 || n === 22 || n === 25 || n === 30
  const nextOf: Record<number, string> = { 20: '→21', 21: '→22', 22: '→25', 25: '→30', 30: 'end' }
  for (let k = 0; k < 13; k++) {
    const n = 18 + k
    const x = 216 + 41 * k
    chain += inChain(n)
      ? `<rect x="${x}" y="240" width="41" height="46" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="${x + 20.5}" y="258" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>${n}</text><text x="${x + 20.5}" y="277" text-anchor="middle" fill="#7c3aed" font-size="10" font-weight="600">${nextOf[n]}</text>`
      : `<rect x="${x}" y="240" width="41" height="46" fill="none" stroke="#2563eb" stroke-width="1"/><text x="${x + 20.5}" y="266" text-anchor="middle" fill="#059669" font-size="10.5">${n}</text>`
  }
  // Band 3 — INDEXED: the pointer array plus the scattered blocks it names.
  const idxRow = (y: number, text: string, hot: boolean): string =>
    `<text x="232" y="${y}" fill="${hot ? '#7c3aed' : '#1e293b'}" font-size="11.5"${hot ? ' font-weight="700"' : ''}>${text}</text>`
  const chip = (y: number, label: string, hot: boolean): string =>
    `<rect x="560" y="${y}" width="150" height="22" rx="4" fill="#e2e8f0" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="635" y="${y + 15}" text-anchor="middle" fill="#1e293b" font-size="10.5"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const hop = (y1: number, y2: number, hot: boolean): string => {
    const x1 = 382
    const y1a = y1
    const x2 = 552
    const y2a = y2
    const dx = x2 - x1
    const dy = y2a - y1a
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1a}" x2="${x2 - (dx / len) * 6}" y2="${y2a - (dy / len) * 6}" stroke="${hot ? '#7c3aed' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(x2, y2a, dx / len, dy / len, hot ? '#7c3aed' : '#d97706')}`
  }
  return `<svg viewBox="0 0 780 636" role="img" aria-label="Ledger.dat, a five-block file, drawn under three allocation methods. Contiguous: one unbroken run, blocks 20 through 24, directory entry start 20 and length 5; file block i lives at 20 plus i. Linked: the chain 20 to 21 to 22 to 25 to 30, each block carrying a next-pointer, hopping over the neighbour's blocks. Indexed: the index block holds the pointer array 20, 21, 22, 25 and 30; entry i names block i, and the directory points at the index block." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">one file, priced three ways — where the map lives</text>
<rect x="16" y="36" width="748" height="158" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="30" y="56" fill="#1e293b" font-size="12.5" font-weight="700">CONTIGUOUS — one run · the map is arithmetic</text>
${dir(30, 68, 'start 20 · length 5')}
<line x1="180" y1="97" x2="206" y2="97" stroke="#d97706" stroke-width="2"/>
${run}
<text x="390" y="136" text-anchor="middle" fill="#1e293b" font-size="11.5">the extent — blocks 20–24, one unbroken run · file block i lives at 20 + i: one addition, nothing on the disk consulted</text>
<text x="390" y="156" text-anchor="middle" fill="#334155" font-size="11.5">sequential order = store order — neighbours are neighbours, and the disk arm barely moves</text>
<text x="390" y="176" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: the run must EXIST — external fragmentation, 6.1's disease back for files — and the size must be GUESSED at creation</text>
<rect x="16" y="202" width="748" height="178" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="30" y="220" fill="#1e293b" font-size="12.5" font-weight="700">LINKED — the map distributed inside the data blocks</text>
${dir(30, 238, 'first 20 · last 30')}
<line x1="180" y1="267" x2="206" y2="267" stroke="#d97706" stroke-width="2"/>
${chain}
${arc(318, 290, 339, 304, 359, 290, '#d97706')}
${arc(359, 290, 380, 304, 400, 290, '#d97706')}
${arc(400, 290, 462, 312, 523, 290, '#7c3aed')}
${arc(523, 290, 626, 312, 728, 290, '#7c3aed')}
<text x="626" y="326" text-anchor="middle" fill="#d97706" font-size="10">the chain hops over blocks it cannot use</text>
<text x="390" y="344" text-anchor="middle" fill="#1e293b" font-size="11.5">file block 3 → the walk: read 20 (next 21), read 21 (next 22), read 22 (next 25), then read 25 itself — four reads, three of them pure map traffic</text>
<text x="390" y="360" text-anchor="middle" fill="#334155" font-size="11.5">any free block serves — no run to find, no size to guess; growth is one link on the tail</text>
<text x="390" y="376" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: random access walks · the pointer eats payload · one lost pointer orphans the tail</text>
<rect x="16" y="388" width="748" height="232" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="30" y="406" fill="#1e293b" font-size="12.5" font-weight="700">INDEXED — the map concentrated in one index block</text>
${dir(30, 422, 'index block →')}
<line x1="180" y1="451" x2="204" y2="451" stroke="#d97706" stroke-width="2"/>
${head(208, 451, 1, 0, '#d97706')}
<rect x="210" y="404" width="168" height="130" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
<text x="294" y="422" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the index block</text>
<line x1="222" y1="430" x2="366" y2="430" stroke="#94a3b8" stroke-width="1"/>
${idxRow(448, '0 → 20', false)}
${idxRow(466, '1 → 21', false)}
${idxRow(484, '2 → 22', false)}
${idxRow(502, '3 → 25', true)}
${idxRow(520, '4 → 30', false)}
${chip(414, 'block 20', false)}
${chip(440, 'block 21', false)}
${chip(466, 'block 22', false)}
<text x="635" y="497" text-anchor="middle" fill="#059669" font-size="9.5">23 · 24 — a neighbour's</text>
${chip(506, 'block 25', true)}
<text x="635" y="545" text-anchor="middle" fill="#059669" font-size="9.5">26 – 29 — a neighbour's</text>
${chip(554, 'block 30', false)}
${hop(445, 425, false)}
${hop(463, 451, false)}
${hop(481, 477, false)}
${hop(499, 517, true)}
${hop(517, 565, false)}
<text x="390" y="594" text-anchor="middle" fill="#1e293b" font-size="11.5">any free block serves · file block 3 → entry 3 reads 25 → read block 25 — two reads (one, with the index cached)</text>
<text x="390" y="612" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="600">price: a whole index block per file — the small-file tax · large files chain or ladder the index: 6.2's page tables, one level up</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson71: Lesson = {
  id: 'os-files-metadata-inode-census',
  number: '7.1',
  title: 'Files, Metadata and the Inode Census',
  concepts: ['the file census: name, identifier, type, location, size, protection, owner, times', 'the open-file table: the descriptor, the offset pointer, the share count', 'the name-inode split: the name in the directory, everything else in the inode', 'the rename witness: one directory edit, the inode untouched', 'the inode reach ladder: 12 direct reach 48 KB, single-indirect adds 4 MB, double-indirect adds 4 GB', 'the small-file honesty: the direct pointers cover most files with one metadata read', 'hard links and symbolic links: the link count, the dangling symlink'],
  objectives: ['recite the file-attribute census and the open-file table fields', 'explain the name-inode split and why the rename is the cheapest metadata operation', 'compute the reach of each ladder level for a given block size and pointer size', 'decide which ladder levels a given file size touches', 'walk the hard-link census and the unlink order of operations', 'distinguish hard links from symbolic links by what breaks when the target dies'],
  prerequisites: ['os-unit-6-completion-review', 'os-paging-translation-walked'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks71a, ...blocks71b, ...blocks71c],
}

