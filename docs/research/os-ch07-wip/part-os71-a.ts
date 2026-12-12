import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.1 — 'Files, Metadata and the Inode Census' — part A
// (builders for the two body figures + the FIRST third of the blocks:
// the opening bridge from ch.6, the file census, the operations census
// and the two open-file tables. Pinned ground: pins-os7.txt §A.)
// =====================================================================

// Figure 1 — THE NAME-INODE SPLIT (pins-os7.txt §A: the name lives in the
// directory — a mapping name to inode number; EVERYTHING ELSE lives in the
// inode — type, size, timestamps, protection, owner, block pointers).
function os71NameInodeSplitSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const dirRow = (y: number, name: string, num: string, hot: boolean): string =>
    (hot ? `<rect x="32" y="${y - 13}" width="236" height="21" rx="4" fill="#ea580c" fill-opacity="0.10"/>` : ``) +
    `<text x="40" y="${y}" fill="#166534" font-size="12">${name}</text>` +
    `<text x="260" y="${y}" text-anchor="end" fill="#ea580c" font-size="12" font-weight="700">${num}</text>` +
    `<line x1="36" y1="${y + 9}" x2="264" y2="${y + 9}" stroke="#fcd34d" stroke-width="1"/>`
  const inodeRow = (y: number, label: string, value: string, hot: boolean): string =>
    `<text x="398" y="${y}" fill="#0f766e" font-size="11" font-weight="700">${label}</text>` +
    `<text x="622" y="${y}" text-anchor="end" fill="${hot ? '#ea580c' : '#166534'}" font-size="11"${hot ? ' font-weight="700"' : ''}>${value}</text>` +
    `<line x1="394" y1="${y + 8}" x2="626" y2="${y + 8}" stroke="#fcd34d" stroke-width="1"/>`
  return `<svg viewBox="0 0 660 436" role="img" aria-label="The name-inode split: a directory table whose rows todo.txt and daybook.txt both carry inode number 41, with two arrows landing on one inode panel holding the type, location, size, protection, owner, time and date, link count 2, and the block pointers — everything except the name. The directory holds names and numbers only; the inode never knows its own name." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the name-inode split — where every fact of a file lives</text>
<text x="330" y="42" text-anchor="middle" fill="#65a30d" font-size="12">the NAME lives in the directory · EVERYTHING ELSE lives in the inode</text>
<rect x="24" y="60" width="252" height="258" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="150" y="82" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">the directory — a table of names</text>
<text x="40" y="106" fill="#0f766e" font-size="11.5" font-weight="700">name</text>
<text x="260" y="106" text-anchor="end" fill="#0f766e" font-size="11.5" font-weight="700">inode no.</text>
<line x1="36" y1="112" x2="264" y2="112" stroke="#fcd34d" stroke-width="1"/>
${dirRow(134, 'todo.txt', '41', true)}
${dirRow(162, 'daybook.txt', '41', true)}
${dirRow(190, 'kernel.bin', '7', false)}
${dirRow(218, 'photo.raw', '112', false)}
<text x="40" y="246" fill="#65a30d" font-size="12">…</text>
<text x="150" y="272" text-anchor="middle" fill="#65a30d" font-size="10.5">one row per name — the name column</text>
<text x="150" y="290" text-anchor="middle" fill="#65a30d" font-size="10.5">is the only human-readable fact</text>
<rect x="384" y="60" width="252" height="258" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="510" y="82" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">inode 41 — the file itself</text>
<text x="510" y="102" text-anchor="middle" fill="#65a30d" font-size="11">EVERYTHING the file is — except its name</text>
${inodeRow(128, 'type', 'regular file', false)}
${inodeRow(152, 'location', 'the blocks on the device', false)}
${inodeRow(176, 'size', 'current size in bytes', false)}
${inodeRow(200, 'protection', 'rw-r--r--', false)}
${inodeRow(224, 'owner', 'user and group', false)}
${inodeRow(248, 'time/date', 'created · modified · used', false)}
${inodeRow(272, 'link count', '2', true)}
${inodeRow(296, 'block pointers', '12 direct + 3 indirect', true)}
<path d="M 268 130 C 318 130 330 150 376 166" fill="none" stroke="#d97706" stroke-width="1.8"/>
<polygon points="380,167 369,163 371,172" fill="#d97706"/>
<path d="M 268 158 C 318 158 330 170 376 182" fill="none" stroke="#d97706" stroke-width="1.8"/>
<polygon points="380,183 369,179 371,188" fill="#d97706"/>
<text x="330" y="214" text-anchor="middle" fill="#ea580c" font-size="12" font-weight="700" ${halo}>two names</text>
<text x="330" y="230" text-anchor="middle" fill="#ea580c" font-size="12" font-weight="700" ${halo}>one number</text>
<rect x="24" y="336" width="612" height="52" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="330" y="358" text-anchor="middle" fill="#166534" font-size="12">the directory holds names and numbers — the inode holds everything else</text>
<text x="330" y="376" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700">the inode never knows its own name</text>
<text x="330" y="412" text-anchor="middle" fill="#0f766e" font-size="11.5">the second row naming inode 41 is a hard link — the link census audits it later in this lesson</text>
</svg>`
}

// Figure 2 — THE REACH LADDER (pins-os7.txt §A, engine-computed: 4-KB blocks,
// 4-byte pointers, 1024 pointers per block — 12 direct reach 48 KB; the
// single-indirect adds 1024 pointers reaching 4 MB; the double-indirect adds
// 1024 × 1024 reaching 4 GB; the triple squared once more).
function os71ReachLadderSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const cell = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
  const arrow = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" stroke="#d97706" stroke-width="1.5"/>` +
    `<polygon points="${x2},${y} ${x2 - 11},${y - 4} ${x2 - 9},${y + 5}" fill="#d97706"/>`
  const inodeSlot = (y: number): string => cell(190, y, 18, 22, '#fef3c7', '#16a34a')
  const indexBlock = (y: number, title: string): string =>
    `<rect x="246" y="${y}" width="100" height="34" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>` +
    `<text x="296" y="${y + 15}" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">${title}</text>` +
    `<text x="296" y="${y + 28}" text-anchor="middle" fill="#65a30d" font-size="10">1,024 pointers</text>`
  const sep = (y: number): string => `<line x1="24" y1="${y}" x2="636" y2="${y}" stroke="#fcd34d" stroke-width="1"/>`
  const rungLabel = (y1: number, l1: string, l2: string): string =>
    `<text x="24" y="${y1}" fill="#166534" font-size="12.5" font-weight="700">${l1}</text>` +
    `<text x="24" y="${y1 + 16}" fill="#166534" font-size="12.5" font-weight="700">${l2}</text>`
  return `<svg viewBox="0 0 660 474" role="img" aria-label="The inode reach ladder: with 4-KB blocks and 4-byte pointers, one block holds 1,024 pointers. The 12 direct pointers reach 48 KB; the single-indirect block adds 4 MB; the double-indirect rung adds 4 GB; the triple-indirect rung, squared once more, adds 4 TB — the ladder reads 48 KB plus 4 MB plus 4 GB plus 4 TB, and the indirect rungs cost extra reads exactly when a file grows past them." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the inode reach ladder — how far each rung of pointers reaches</text>
<text x="330" y="42" text-anchor="middle" fill="#65a30d" font-size="12">4-KB blocks · 4-byte pointers · 4,096 ÷ 4 = 1,024 pointers per block</text>
${sep(54)}
<text x="24" y="90" fill="#166534" font-size="12.5" font-weight="700">the 12 direct</text>
<text x="24" y="106" fill="#166534" font-size="12.5" font-weight="700">pointers</text>
${cell(190, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(207, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(224, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(241, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(258, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(275, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(292, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(309, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(326, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(343, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(360, 72, 15, 22, '#fef3c7', '#16a34a')}${cell(377, 72, 15, 22, '#fef3c7', '#16a34a')}
<text x="291" y="118" text-anchor="middle" fill="#65a30d" font-size="10.5">12 slots in the inode — no indirection</text>
<text x="430" y="90" fill="#ea580c" font-size="12" font-weight="700">reach: 12 × 4,096 B</text>
<text x="430" y="110" fill="#ea580c" font-size="13.5" font-weight="700">= 48 KB</text>
<text x="430" y="128" fill="#0f766e" font-size="11">cumulative: 48 KB · ONE metadata read</text>
${sep(148)}
${rungLabel(180, 'the single-indirect', 'pointer')}
${inodeSlot(166)}
${arrow(212, 244, 177)}
${indexBlock(160, 'indirect block')}
${arrow(350, 376, 177)}
${cell(378, 166, 12, 22, '#fef3c7', '#16a34a')}${cell(394, 166, 12, 22, '#fef3c7', '#16a34a')}${cell(410, 166, 12, 22, '#fef3c7', '#16a34a')}
<text x="428" y="182" fill="#65a30d" font-size="11">…</text>
<text x="430" y="180" fill="#ea580c" font-size="12" font-weight="700">adds: 1,024 × 4,096 B</text>
<text x="430" y="200" fill="#ea580c" font-size="13.5" font-weight="700">= 4 MB</text>
<text x="430" y="218" fill="#0f766e" font-size="11">cumulative: 48 KB + 4 MB</text>
${sep(242)}
${rungLabel(274, 'the double-indirect', 'pointer')}
${inodeSlot(260)}
${arrow(212, 244, 271)}
${indexBlock(254, 'double block')}
${arrow(350, 376, 271)}
${cell(378, 254, 12, 15, '#ffedd5', '#d97706')}${cell(394, 254, 12, 15, '#ffedd5', '#d97706')}${cell(410, 254, 12, 15, '#ffedd5', '#d97706')}
${cell(378, 271, 12, 15, '#fef3c7', '#16a34a')}${cell(394, 271, 12, 15, '#fef3c7', '#16a34a')}${cell(410, 271, 12, 15, '#fef3c7', '#16a34a')}
<text x="428" y="282" fill="#65a30d" font-size="11">…</text>
<text x="430" y="274" fill="#ea580c" font-size="12" font-weight="700">adds: 1,024 × 1,024 × 4,096 B</text>
<text x="430" y="294" fill="#ea580c" font-size="13.5" font-weight="700">= 4 GB</text>
<text x="430" y="312" fill="#0f766e" font-size="11">cumulative: 48 KB + 4 MB + 4 GB</text>
${sep(336)}
${rungLabel(368, 'the triple-indirect', 'pointer')}
${inodeSlot(354)}
${arrow(212, 244, 365)}
${indexBlock(348, 'triple block')}
<line x1="352" y1="365" x2="384" y2="365" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="3,3"/>
<text x="296" y="400" text-anchor="middle" fill="#65a30d" font-size="10.5">then 1,024 pointer blocks — then the data</text>
<text x="430" y="368" fill="#ea580c" font-size="12" font-weight="700">adds: squared once more</text>
<text x="430" y="388" fill="#ea580c" font-size="13.5" font-weight="700">= 4 TB</text>
<text x="430" y="406" fill="#166534" font-size="11" font-weight="700">the ladder: 48 KB + 4 MB + 4 GB + 4 TB</text>
${sep(424)}
<text x="330" y="444" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" ${halo}>the small-file honesty: most files are small — the 12 direct pointers cover them with ONE metadata read</text>
<text x="330" y="462" text-anchor="middle" fill="#65a30d" font-size="11.5">the indirect rungs cost extra reads exactly when the file grows past them — the design prices the common case</text>
</svg>`
}

export const blocks71a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 6 ended with a promise it never kept. Its virtual memory gave every process the illusion of an endless private address space, and 6.3’s demand paging kept the illusion alive by streaming pages in from somewhere else — a backing store that the chapter named in passing and then politely declined to describe. This chapter opens that store. The somewhere else is a file system living on nonvolatile devices, and everything the pager treated as a distant shelf is, on real hardware, bytes in files: arranged, named, protected and recorded so that data can outlive the process that wrote it — indeed outlive the whole installation. Durability is the file system’s entire reason for existing, and durability is organized as files.',
  },
  {
    kind: 'para',
    text: 'The unit of that durability is the file: a named collection of related information recorded on secondary storage. It is the smallest allotment of logical storage there is — nothing reaches the store except inside a file — and it is deliberately general. Source code, a photograph, an executable, a table of measurements: the store does not care, because (as this lesson’s first honesty will insist) the operating system’s own view of a file’s inside is just a sequence of bytes. What the system does keep, for every file without exception, is a census of facts — and this lesson is organized around that census, around the two structures that divide it between them, and around the pointer arithmetic those structures make possible.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The file census — the eight attributes every system keeps, and the byte-sequence honesty about what a file contains.',
      'The open file — the operations census, the two open-file tables, and the four facts every open file carries.',
      'The name-inode split — the name lives in the directory, everything else in the inode; the rename edits one row and stops.',
      'The reach ladder — 12 direct pointers reach 48 KB; single-indirect adds 4 MB; double-indirect adds 4 GB; the triple, squared once more, 4 TB.',
      'The link census — the count that guards a file’s death, and the symbolic link whose path can dangle.',
    ],
  },
  { kind: 'heading', text: 'The File Census: Eight Attributes and a Byte Sequence' },
  {
    kind: 'para',
    text: 'Begin with what a file system must know about each file it keeps. The details vary from system to system, but eight attributes recur so reliably that they form a census. The name is the symbolic, human-readable name — the only attribute kept in human-readable form, and the only one a user ever says aloud. The identifier is its opposite: a unique tag, usually a number, that names the file within the file system; it is the file’s non-human-readable name, and in a UNIX-style system it is the inode number. The type is needed wherever a system supports more than one kind of file — regular file, directory, device — so the kernel can behave sensibly toward what it is holding. These facts, and all the rest of the census, are the file’s metadata: data about the file rather than the file’s data.',
  },
  {
    kind: 'para',
    text: 'The remaining five run the bookkeeping. The location is a pointer to the device that holds the file and to the file’s position on that device — the fact that lets a byte on a platter or a flash cell be found at all. The size records the current length in bytes or blocks, and sometimes a maximum allowed length as well. The protection is the access-control information: who may read, who may write, who may execute. The owner records which user — and often which group — the file belongs to, the fact the protection rules are written against. The time and date attributes are the timestamps: creation, last modification and last use, kept for protection, for security and for usage monitoring. Some newer systems add extended attributes such as the file’s character encoding or a stored checksum, but the core census is these eight.',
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
    text: 'Ask who reads each fact, because the readers explain the census. A user reads the name; the shell completes it and a directory listing prints it. The system itself reads the identifier — it is the join between the directory and the metadata, the number every internal operation carries. The type is read by tools that must behave differently toward different kinds of files. Protection and owner are read together, on every open, by the permission check that decides whether the requested mode is allowed. Size is read by whoever wants to know how much is coming, and written by whoever extends the file. The timestamps are read by backup programs deciding what changed, by auditors, and — last use especially — by cleanup scripts hunting the stale. The census is not decoration; every row is somebody’s working fact.',
  },
  {
    kind: 'para',
    text: 'The census says what the system keeps; it is just as honest about what it refuses to keep. A file’s contents may be elaborately structured — a text file is characters organized into lines, a source file is functions and declarations, an executable is sections a loader can place — but that structure belongs to the file’s creator and its applications, not to the operating system. The UNIX family takes the minimal line deliberately: a file is a sequence of 8-bit bytes, individually addressable by offset, and the kernel makes no interpretation of them whatsoever. The choice buys maximum flexibility — an encrypted file, which is neither readable text nor runnable code, is still a perfectly legal file — at the price of pushing every interpretation into user programs. One structure no system can refuse: an executable must be laid out so the loader can find it, since the system must at minimum be able to load and run programs. And because storage is allocated in fixed-size blocks, the bytes are packed into 4,096-byte units and the tail of the last block is wasted — chapter 6.1’s internal fragmentation, back again at the file level, an honest debt lesson 7.2 will price in full.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a file is',
    text: 'A file is a named collection of related information recorded on secondary storage. It is the smallest allotment of logical storage — data cannot be written to secondary storage unless it is within a file — and it is general enough to hold anything a program can produce. Once named, the file is independent of the process, the user and even the system that created it: a file copied to another machine keeps its name and its facts. Inside, the operating system’s view is a byte sequence; the meaning of the bytes is the applications’ business.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The identifier is the real name',
    text: 'The human-readable name is a convenience for humans; the file system’s own key is the identifier — the inode number in a UNIX-style system. The name can change by the hour, be duplicated, or be absent entirely, while the identifier is fixed for the file’s life. Hold the thought: the entire second half of this lesson — the split, the rename, the links — is the working-out of that one design decision.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Who keeps this census',
    text: 'The census is older than any one system and is held in different shapes. The UNIX lineage — the original UFS, Berkeley’s FFS, Linux’s ext3 and ext4 — keeps it in the inode. Windows’ lineage — FAT, FAT32, NTFS — keeps the same facts in different containers, NTFS storing them as rows of a master file table. And a UNIX-style system treats a directory exactly as a file, one whose type field says directory — which is why the next section can say so much about directories with so little new machinery.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'file', def: 'A named collection of related information recorded on secondary storage — the smallest allotment of logical storage: nothing is written to the store outside a file.' },
      { term: 'metadata', def: 'Data about a file rather than the file’s data — the attribute census and every structure that keeps it.' },
      { term: 'attribute', def: 'One fact of the file census: name, identifier, type, location, size, protection, owner, or time/date.' },
      { term: 'identifier (inode number)', def: 'The unique tag — usually a number — that names the file inside the file system; the non-human-readable name that the directory maps the human name to.' },
      { term: 'directory', def: 'The file system’s table of names: a structure of entries, each binding one name to one identifier. In a UNIX-style system a directory is itself a file whose type field says directory.' },
      { term: 'byte-sequence view', def: 'The operating system’s deliberately minimal view of a file’s inside: an uninterpreted sequence of bytes, each addressable by offset. Structure is the applications’ business.' },
    ],
  },
  { kind: 'heading', text: 'Opening a File: the Operations Census and the Two Tables' },
  {
    kind: 'para',
    text: 'A file is an abstract data type, and you cannot know a type until you know its operations. The minimal census is seven: create, open, write, read, reposition within the file, delete, truncate. Creating a file is two steps — find space in the file system, then make an entry in a directory. Deleting searches the directory for the named file, releases the file’s space for reuse, and erases the entry — with one honesty we must defer to the link census: on systems that allow several names for one file, the contents survive until the last name is deleted. Repositioning — the file seek — moves a pointer and performs no I/O at all. Truncating keeps every attribute and resets the length to zero, releasing the space. Everything else composes from these seven: an append is a reposition-to-end plus a write; a copy is a create plus read-and-write loops; and a rename, as the next section shows, is something far cheaper than any of them.',
  },
  {
    kind: 'para',
    text: 'Notice what almost every operation begins with: searching a directory for a name. Doing that search on every single read would be absurd, so the system requires that a file be opened before it is used, and open() is where the name is paid for once. The walk: search the directory for the name; read the entry’s inode into memory; install it in a system-wide open-file table; create a per-process entry pointing at that system-wide entry; return a pointer to the per-process entry — the file descriptor in UNIX terms, the file handle in Windows terms. From then on, every operation speaks the descriptor and never the name. When another process opens the same file, no second system-wide entry appears — the new per-process table simply points at the shared one, and an open count records how many interested parties there are. Each close() decrements that count, and when it reaches zero the entry can be reclaimed.',
  },
  {
    kind: 'algorithm',
    title: 'The open() walk',
    lines: [
      { code: 'open(name, mode):', note: 'the one call that still speaks the name — every later call speaks the descriptor' },
      { code: 'search the parent directory for name', note: 'the name lives in the directory; this is the only place it is read' },
      { code: 'entry found: (name, inode number n)', note: 'the directory contributes one fact — the number' },
      { code: 'if inode n is not in the system-wide open-file table:', note: 'another process may already have this file open' },
      { code: '    read inode n into the system-wide table; open count = 1', note: 'the durable facts become resident' },
      { code: 'else: open count = open count + 1', note: 'the share count — many processes, one shared entry' },
      { code: 'create a per-process entry: offset = 0, access mode = mode', note: 'the volatile facts — per process, per open' },
      { code: 'return the descriptor, a pointer to the per-process entry', note: 'the name is never needed again' },
    ],
    note: 'Terminates because the directory search either finds the entry or fails — there is no loop here. create() and delete() are the two operations that work on closed files and speak names; everything else speaks descriptors.',
  },
  {
    kind: 'para',
    text: 'Read the two tables as a division of labor and the design closes cleanly. The per-process table holds what is yours alone: the current-file-position pointer — where your next read or write starts — and the access mode the file was opened under. The system-wide table holds what is shared: the resident inode, so the file’s location is known without touching the directory again, and the open count. Most systems keep everything about an open file except its actual data blocks in memory, and cache recently used directory information as well, so a second open of the same file costs almost nothing. The data blocks, when they are read, land in the page cache that 6.2 built — the cached page is, at bottom, one of the blocks an inode names — and lesson 7.3 walks that road from system call to device. The census of an open file is therefore four facts, split across the two tables.',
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
    text: 'The split inside the split deserves one more look, because it is the classic examination trap. The offset is per-process state: two processes reading the same file walk it independently, each with its own pointer, and neither can see the other’s position. The inode’s facts — size, timestamps, protection, pointers — are everybody’s, shared by every opener. Nothing in the open-file table is an on-disk attribute; the volatile facts live exactly as long as the open does, and when the last close arrives, any updated metadata is copied back to the on-disk structures before the entry is removed. That copy-back is a small promise of durability — and the reason it is far harder to keep than it sounds is lesson 7.4’s whole subject, the journal.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The offset is not in the inode',
    text: 'Two processes open the same file; each gets its own current-file-position pointer and advances it independently. The inode does not record your reading position — it cannot, since its facts must be process-independent and shared. Place the offset among the file’s attributes and you will predict shared reading positions that do not exist. The offset belongs to the per-process open-file table and dies with the descriptor.',
  },
  {
    kind: 'para',
    text: 'One number now does an enormous amount of work. The directory’s row handed open() an identifier — 41, say — and that number fetched a record from which the kernel learned every durable fact about the file. What is that record, what exactly does it hold, and why does keeping the name out of it make renaming a file the cheapest metadata operation in the book? The answer is the spine of this seat.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'file descriptor (file handle)', def: 'The pointer open() returns — an index into the per-process open-file table, used in place of the name by every later operation.' },
      { term: 'open-file table', def: 'The kernel’s pair of tables for open files: a per-process table (offset, access mode, pointer to the shared entry) and a system-wide table (the resident inode, the open count).' },
      { term: 'current-file-position pointer', def: 'The per-process offset where the next read or write starts — runtime state, never an on-disk attribute.' },
      { term: 'file-open count', def: 'The system-wide tally of processes holding a file open; each close() decrements it, and the entry is removed at zero.' },
    ],
  },
]
