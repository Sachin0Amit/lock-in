import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 7 "File Systems and I/O"
 * (whole-chapter 5-of-5: CS RUN 39, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 23/23 before any prose — OUR OWN inode reach ladder
 * (4-KB blocks, 4-byte pointers: 12 direct reach 48 KB, the
 * single-indirect adds 4 MB, the double-indirect adds 4 GB), the
 * bitmap walk (16 blocks, 9 free in runs 0-3, 7-8, 11-13; the
 * 5-block refusal), the disk queue (head at 40, requests 12, 78, 9,
 * 90, 34, 58: FCFS 324 / SSTF 112 / SCAN 131 / C-SCAN 84), and the
 * three-transaction journal replay (tx1 and tx2 committed and
 * re-applied, tx3 uncommitted and ignored — the idempotent redo)).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch11-14 (Silberschatz OSC 10e
 * ch.11 Mass-Storage + ch.12 I/O Systems + ch.13 File-System
 * Interface + ch.14 File-System Implementation, the banked extract
 * osc-ch11-14-ref.txt — pp.571-729) and cs-os-hlw3e-ch1-5-6 (the
 * banked How Linux Works extracts — the real ext4 craft).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os7.py and closed per-lesson by the Z
 * census (verify-cs-os-ch07.ts).
 */
// ==================== seat 71 — part-os71-a.ts ====================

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
    (hot ? `<rect x="32" y="${y - 13}" width="236" height="21" rx="4" fill="#7c3aed" fill-opacity="0.10"/>` : ``) +
    `<text x="40" y="${y}" fill="#1e293b" font-size="12">${name}</text>` +
    `<text x="260" y="${y}" text-anchor="end" fill="#7c3aed" font-size="12" font-weight="700">${num}</text>` +
    `<line x1="36" y1="${y + 9}" x2="264" y2="${y + 9}" stroke="#94a3b8" stroke-width="1"/>`
  const inodeRow = (y: number, label: string, value: string, hot: boolean): string =>
    `<text x="398" y="${y}" fill="#334155" font-size="11" font-weight="700">${label}</text>` +
    `<text x="622" y="${y}" text-anchor="end" fill="${hot ? '#7c3aed' : '#1e293b'}" font-size="11"${hot ? ' font-weight="700"' : ''}>${value}</text>` +
    `<line x1="394" y1="${y + 8}" x2="626" y2="${y + 8}" stroke="#94a3b8" stroke-width="1"/>`
  return `<svg viewBox="0 0 660 436" role="img" aria-label="The name-inode split: a directory table whose rows todo.txt and daybook.txt both carry inode number 41, with two arrows landing on one inode panel holding the type, location, size, protection, owner, time and date, link count 2, and the block pointers — everything except the name. The directory holds names and numbers only; the inode never knows its own name." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the name-inode split — where every fact of a file lives</text>
<text x="330" y="42" text-anchor="middle" fill="#64748b" font-size="12">the NAME lives in the directory · EVERYTHING ELSE lives in the inode</text>
<rect x="24" y="60" width="252" height="258" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="150" y="82" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the directory — a table of names</text>
<text x="40" y="106" fill="#334155" font-size="11.5" font-weight="700">name</text>
<text x="260" y="106" text-anchor="end" fill="#334155" font-size="11.5" font-weight="700">inode no.</text>
<line x1="36" y1="112" x2="264" y2="112" stroke="#94a3b8" stroke-width="1"/>
${dirRow(134, 'todo.txt', '41', true)}
${dirRow(162, 'daybook.txt', '41', true)}
${dirRow(190, 'kernel.bin', '7', false)}
${dirRow(218, 'photo.raw', '112', false)}
<text x="40" y="246" fill="#64748b" font-size="12">…</text>
<text x="150" y="272" text-anchor="middle" fill="#64748b" font-size="10.5">one row per name — the name column</text>
<text x="150" y="290" text-anchor="middle" fill="#64748b" font-size="10.5">is the only human-readable fact</text>
<rect x="384" y="60" width="252" height="258" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="510" y="82" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">inode 41 — the file itself</text>
<text x="510" y="102" text-anchor="middle" fill="#64748b" font-size="11">EVERYTHING the file is — except its name</text>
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
<text x="330" y="214" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700" ${halo}>two names</text>
<text x="330" y="230" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700" ${halo}>one number</text>
<rect x="24" y="336" width="612" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="330" y="358" text-anchor="middle" fill="#1e293b" font-size="12">the directory holds names and numbers — the inode holds everything else</text>
<text x="330" y="376" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">the inode never knows its own name</text>
<text x="330" y="412" text-anchor="middle" fill="#334155" font-size="11.5">the second row naming inode 41 is a hard link — the link census audits it later in this lesson</text>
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
  const inodeSlot = (y: number): string => cell(190, y, 18, 22, '#e2e8f0', '#2563eb')
  const indexBlock = (y: number, title: string): string =>
    `<rect x="246" y="${y}" width="100" height="34" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="296" y="${y + 15}" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">${title}</text>` +
    `<text x="296" y="${y + 28}" text-anchor="middle" fill="#64748b" font-size="10">1,024 pointers</text>`
  const sep = (y: number): string => `<line x1="24" y1="${y}" x2="636" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`
  const rungLabel = (y1: number, l1: string, l2: string): string =>
    `<text x="24" y="${y1}" fill="#1e293b" font-size="12.5" font-weight="700">${l1}</text>` +
    `<text x="24" y="${y1 + 16}" fill="#1e293b" font-size="12.5" font-weight="700">${l2}</text>`
  return `<svg viewBox="0 0 660 474" role="img" aria-label="The inode reach ladder: with 4-KB blocks and 4-byte pointers, one block holds 1,024 pointers. The 12 direct pointers reach 48 KB; the single-indirect block adds 4 MB; the double-indirect rung adds 4 GB; the triple-indirect rung, squared once more, adds 4 TB — the ladder reads 48 KB plus 4 MB plus 4 GB plus 4 TB, and the indirect rungs cost extra reads exactly when a file grows past them." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the inode reach ladder — how far each rung of pointers reaches</text>
<text x="330" y="42" text-anchor="middle" fill="#64748b" font-size="12">4-KB blocks · 4-byte pointers · 4,096 ÷ 4 = 1,024 pointers per block</text>
${sep(54)}
<text x="24" y="90" fill="#1e293b" font-size="12.5" font-weight="700">the 12 direct</text>
<text x="24" y="106" fill="#1e293b" font-size="12.5" font-weight="700">pointers</text>
${cell(190, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(207, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(224, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(241, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(258, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(275, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(292, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(309, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(326, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(343, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(360, 72, 15, 22, '#e2e8f0', '#2563eb')}${cell(377, 72, 15, 22, '#e2e8f0', '#2563eb')}
<text x="291" y="118" text-anchor="middle" fill="#64748b" font-size="10.5">12 slots in the inode — no indirection</text>
<text x="430" y="90" fill="#7c3aed" font-size="12" font-weight="700">reach: 12 × 4,096 B</text>
<text x="430" y="110" fill="#7c3aed" font-size="13.5" font-weight="700">= 48 KB</text>
<text x="430" y="128" fill="#334155" font-size="11">cumulative: 48 KB · ONE metadata read</text>
${sep(148)}
${rungLabel(180, 'the single-indirect', 'pointer')}
${inodeSlot(166)}
${arrow(212, 244, 177)}
${indexBlock(160, 'indirect block')}
${arrow(350, 376, 177)}
${cell(378, 166, 12, 22, '#e2e8f0', '#2563eb')}${cell(394, 166, 12, 22, '#e2e8f0', '#2563eb')}${cell(410, 166, 12, 22, '#e2e8f0', '#2563eb')}
<text x="428" y="182" fill="#64748b" font-size="11">…</text>
<text x="430" y="180" fill="#7c3aed" font-size="12" font-weight="700">adds: 1,024 × 4,096 B</text>
<text x="430" y="200" fill="#7c3aed" font-size="13.5" font-weight="700">= 4 MB</text>
<text x="430" y="218" fill="#334155" font-size="11">cumulative: 48 KB + 4 MB</text>
${sep(242)}
${rungLabel(274, 'the double-indirect', 'pointer')}
${inodeSlot(260)}
${arrow(212, 244, 271)}
${indexBlock(254, 'double block')}
${arrow(350, 376, 271)}
${cell(378, 254, 12, 15, '#e2e8f0', '#d97706')}${cell(394, 254, 12, 15, '#e2e8f0', '#d97706')}${cell(410, 254, 12, 15, '#e2e8f0', '#d97706')}
${cell(378, 271, 12, 15, '#e2e8f0', '#2563eb')}${cell(394, 271, 12, 15, '#e2e8f0', '#2563eb')}${cell(410, 271, 12, 15, '#e2e8f0', '#2563eb')}
<text x="428" y="282" fill="#64748b" font-size="11">…</text>
<text x="430" y="274" fill="#7c3aed" font-size="12" font-weight="700">adds: 1,024 × 1,024 × 4,096 B</text>
<text x="430" y="294" fill="#7c3aed" font-size="13.5" font-weight="700">= 4 GB</text>
<text x="430" y="312" fill="#334155" font-size="11">cumulative: 48 KB + 4 MB + 4 GB</text>
${sep(336)}
${rungLabel(368, 'the triple-indirect', 'pointer')}
${inodeSlot(354)}
${arrow(212, 244, 365)}
${indexBlock(348, 'triple block')}
<line x1="352" y1="365" x2="384" y2="365" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3"/>
<text x="296" y="400" text-anchor="middle" fill="#64748b" font-size="10.5">then 1,024 pointer blocks — then the data</text>
<text x="430" y="368" fill="#7c3aed" font-size="12" font-weight="700">adds: squared once more</text>
<text x="430" y="388" fill="#7c3aed" font-size="13.5" font-weight="700">= 4 TB</text>
<text x="430" y="406" fill="#1e293b" font-size="11" font-weight="700">the ladder: 48 KB + 4 MB + 4 GB + 4 TB</text>
${sep(424)}
<text x="330" y="444" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" ${halo}>the small-file honesty: most files are small — the 12 direct pointers cover them with ONE metadata read</text>
<text x="330" y="462" text-anchor="middle" fill="#64748b" font-size="11.5">the indirect rungs cost extra reads exactly when the file grows past them — the design prices the common case</text>
</svg>`
}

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

export const blocks72a: Block[] = [
  {
    kind: 'para',
    text: `Lesson 7.1 ended with a little box of papers holding one file together. That box is the **inode** — the file's ID card. It keeps the size, the dates, who may read the file, and the ladder of block pointers that claims the file's blocks on the store: 12 direct pointers reaching 48 KB, then the indirect rungs climbing through 4 MB to 4 GB. But 7.1 priced the ladder and stopped before one question. What do the pointers point at? A pointer's number is decided by an **allocation method** — a parking rule with a price list. This lesson prices the three classical policies. Then it meets the table that pulls one policy's pointers into a single place. And last it builds the free map, which every policy must read before it claims anything.`,
  },
  {
    kind: 'para',
    text: `Have you seen this question before? We met it one level down. Lesson 6.1 asked where a process's pieces could live in memory. Contiguous placement died there of external fragmentation — think of a toy shelf shattered into little gaps. Enough total space, but no gap big enough for the new toy, and the fit policies merely reading the same gap list three different ways. Files reopen the identical ledger on a slower medium. A file's blocks may be laid as one run, threaded as a chain, or catalogued in an array. The shattering that killed contiguity in memory comes back for files that demand runs. And the escape that rescued memory — scatter the pieces, keep a map — returns here looking uncannily like 6.2's page tables.`,
  },
  {
    kind: 'para',
    text: `Names come second, and they come last in the lesson for a reason: until the blocks are placed, there is nothing to name. A store of numbered blocks means nothing to a person. People think in names. The **directory** is the table that maps names to inode numbers — the phone book of the file system — and it has its own census: the linear list against the hash table, with the dentry cache riding above both. The lesson ends where honest directories end. A **hard link** gives one file two names. The tidy tree becomes a directed acyclic graph. And a single integer — the **link count** — stands guard over every deletion. Getting the bytes themselves to the platter is 7.3's work.`,
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '7.2 — the three methods priced: contiguous, linked, indexed — one file, three bills.',
      '7.2 — the FAT echo: the linked method with its pointers pulled into one cached table.',
      '7.2 — the free-space map: a 16-block bitmap walked — first fit, best fit, and a refusal.',
      '7.2 — the directory census: linear list, hash table, the dentry cache on top.',
      '7.2 — the DAG honesty: two paths to one inode, and the link-count guard.',
    ],
  },
  { kind: 'heading', text: 'What the Pointers Point At' },
  {
    kind: 'para',
    text: `Fix the store first. To the file system, the device is a numbered sequence of fixed-size blocks — block 0, block 1, block 2, onward to the end of the volume — and on our reference geometry, carried over from 7.1, blocks are 4 KB and pointers are 4 bytes. A file is a sequence of logical blocks: file block 0, file block 1, and so on up to its size. The allocation method is the rule that binds logical block numbers to physical ones, and every method must answer three questions. Placement: where on the store may a file's blocks live — together in a run, or scattered anywhere? Lookup: when a program asks for file block i, how does the system find it — arithmetic, a walk, or a read of a table? And overhead: what does the binding itself cost — directory entries, pointers inside blocks, whole blocks of nothing but map?`,
  },
  {
    kind: 'para',
    text: `Two access patterns will price every answer. Sequential access reads a file front to back — block 0, then block 1 — the pattern of logs, media streams, a compiler reading source. Direct access (the older books say random access) jumps: give me file block 40 right now, the pattern of database indexes, binary search over sorted records, a scrubbing video player. A method may serve both patterns cheaply, or one, or neither; the census below prices each method against both, and the pattern a workload actually uses is usually what should choose the method.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'allocation method', def: `the rule that ties a file's logical block numbers to physical blocks — where the blocks may live (placement), how block i is found (lookup), and what the map costs (overhead). Think of it as the parking rule for file blocks.` },
      { term: 'extent', def: 'a run of neighbour blocks handed to a file all in one piece. A contiguous file is one extent; extent-based files add further runs and link them when they grow.' },
      { term: 'sequential access', def: 'reading a file front to back, block after block, like reading a story from page 1 — the pattern of logs and streams.' },
      { term: 'direct access', def: 'jumping straight to file block i, skipping every block before it — like opening a book right at page 40 — the pattern of indexes and databases; also called random access.' },
    ],
  },
  { kind: 'heading', text: 'The Three Methods, Priced' },
  {
    kind: 'para',
    text: `One file will serve the whole census, and it is ours: ledger.dat, five blocks long. Meet it once, and carry it everywhere. Under each discipline we ask the same three questions. Where do the blocks sit? How does the system reach file block 3? And what does the map cost? We answer with our own numbers: the scattered footprint [20, 21, 22, 25, 30], and the run a contiguous allocator would claim, beginning at block 20. The three disciplines are contiguous, linked and indexed. Some systems historically supported more than one, but a file-system type typically commits to a single discipline for every file it holds.`,
  },
  {
    kind: 'para',
    text: `**Contiguous allocation** requires each file to occupy one unbroken run of blocks — all the toys on one shelf, side by side, nothing else between them. Our five-block file is stored as a single extent starting at block 20: blocks 20, 21, 22, 23, 24, in order. The directory entry shrinks to two numbers: start = 20, length = 5. That pair is the whole map. Direct access becomes arithmetic. File block i lives at physical block start + i, so file block 3 is 20 + 3 = 23 — one addition, and nothing on the disk is consulted. Sequential access is just as cheap, because the block after 23 is 24, one step over on the store. Close logical blocks are close physical blocks, and the disk arm that 7.3's scheduler will be managing barely moves at all.`,
  },
  { kind: 'formula', name: 'The contiguous lookup', latex: `b_i = b_{\\text{start}} + i`, note: `One addition finds any block of a contiguous file — no map to consult. It is the only method whose random access is this free.` },
  {
    kind: 'para',
    text: `The price arrives in two instalments, and the first is an old debt. External fragmentation — 6.1's disease, back for files — returns the moment files of different sizes are created and deleted. The free space shatters into runs, and one day a five-block request arrives that no run can serve, though plenty of blocks are free in total. Can you see the trap? The space is there. The neighbours are not. The cure is the same ugly one 6.1 priced: compaction — copy every file off the volume, erase it, and copy back into one packed region. On a large volume that is hours of I/O, sometimes demanded offline with the file system unmounted. That is why production machines avoid it at almost any cost. Later this lesson we will watch the shattering on an actual bitmap and count the exact moment a five-block request dies against nine free blocks.`,
  },
  {
    kind: 'para',
    text: `The second instalment is the size guess. A contiguous file must find its extent at creation time. But who knows the final size of a log that is being written, a database that is being filled, an export that is still running? Guess too large and the tail of the extent sits idle — internal fragmentation in miniature, wasted space you paid for. Guess too small and the file collides with its neighbours, which cannot be asked to move. The escape hatch is the extent chain: allocate a run, and when it overflows, add another run elsewhere and link the two. Contiguity's speed inside each run; linked freedom between runs. That compromise, with runs kept small, is where the real file systems this book walks in chapter 8 actually live. The pure single-run version survives mainly where size is known in advance — a swap area, a disc image burned whole.`,
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: `6.1's disease, inherited by files`,
    text: `External fragmentation was 6.1's verdict on contiguous placement in main memory: free space in pieces, the total sufficient, every hole insufficient — every fit policy defeated, because the disease lived in the demand for contiguity, not in the policy reading the list. In five-year-old words: the toy box has room left, but the room lies in bits and pieces, and the big toy will not fit in any one bit. Contiguous file allocation inherits the disease identically, with runs of blocks playing the role of holes. When this lesson's bitmap refuses a five-block file with nine blocks free, you are watching 6.1's witness replayed one level up the hierarchy — the blocks are there, the contiguity is not.`,
  },
  {
    kind: 'para',
    text: `**Linked allocation** dissolves the run. Think of a treasure hunt: each clue tells you where the next clue hides. Each block of the file carries a pointer to the file's next block, and the blocks may sit anywhere. The directory holds a pointer to the first and often the last block. Our file lands at blocks 20, 21, 22, 25 and 30 — the first three happen to be adjacent, then the free list jumps past a neighbour's blocks to 25, and again to 30 — and nothing about the scattering costs anything. There is no run to find and no size to guess. A file grows one block at a time, taking any free block and linking it onto the tail. External fragmentation simply cannot arise, because no request ever needs neighbours.`,
  },
  {
    kind: 'para',
    text: `The first bill is direct access. To find file block i, the system must start at the first block and follow i pointers — and under this discipline each pointer lives inside a data block on the disk, so every hop is a device read. File block 3 of our file costs four reads: read block 20 (its pointer says 21), read 21 (pointer 22), read 22 (pointer 25), and only then read block 25 itself. Three of the four reads are pure map traffic — the hunt for the clue, not the treasure. Sequential access pays no such tax, because the pointer you need next arrives inside the block you just finished. Linked allocation suits logs and streams read front to back, and starves workloads that jump.`,
  },
  {
    kind: 'para',
    text: `The second bill is the pointer itself: it eats payload. On our geometry each block surrenders 4 of its 4,096 bytes to the link — about 0.1 percent — and the file occupies slightly more store than its bytes justify. The classic remedies all cost more than the disease. Clustering blocks into multiples amortizes one pointer over more bytes, but re-imports internal fragmentation in the half-empty cluster. A doubly linked chain survives a broken pointer, but doubles the tax. Storing the block's name and relative number inside each block aids diagnosis and costs more still. Beneath both bills sits the quiet third: reliability. The chain is only as strong as its weakest link — one corrupted pointer, and every block after it is orphaned, paid for on the free map and invisible to the file.`,
  },
  {
    kind: 'para',
    text: `**Indexed allocation** keeps the scattering and repairs the lookup: it brings all the pointers together into one place — all the clues on one card. Each file owns an **index block** — an array of block addresses in which the ith entry points at the ith block of the file — and the directory's pointer aims at the index block. Our scattered file is recorded exactly as it landed: entries [20, 21, 22, 25, 30], so entry 3 holds 25. Direct access becomes a read of the index: file block 3 means read entry 3, then read block 25 — two reads when the index block lives on the disk, and only one when it is cached in memory, against linked allocation's four. And as with linked allocation, any free block serves. The map does not care where the blocks are, so external fragmentation cannot arise here either.`,
  },
  {
    kind: 'para',
    text: `The bill is the index block itself, and it lands hardest on small files. Every file pays for a whole index block, even when it holds one or two pointers. A one-block file drags a second 4-KB block that exists to hold a single 4-byte pointer, with 1,023 of its 1,024 slots idle — a thousand-to-one tax on that pointer. Linked allocation's per-block pointer is far kinder to small files, and — as 7.1's small-file honesty recorded — most files are small. Large files press from the other side: at 4 bytes per pointer, one 4-KB index block holds 1,024 pointers and so maps only 1,024 blocks, which is 4 MB of file. Beyond that the index must grow by structure: chain a second index block onto the first, or go multi-level, with a first-level index of pointers to second-level indexes reaching 1,024 × 1,024 = 1,048,576 blocks — 4 GB of file.`,
  },
  {
    kind: 'para',
    text: `Read that ladder again and check the sense of recognition, because it is real: this is 6.2's page-table structure, echoed one level up the stack. The page table mapped a flat logical space onto scattered frames so that placement would be free; the index block maps a flat file onto scattered blocks for the same reason. The page table grew by levels when the space outgrew one table; so does the index. And the combined scheme — the arrangement the UNIX family actually shipped — folds the first pointers into the inode itself: 12 direct pointers covering 48 KB with no separate index block, then a single-indirect block reaching 4 MB, then double-indirect reaching 4 GB. That is 7.1's reach ladder, and it should now read differently. The ladder was never an inode trick. It is indexed allocation with the first index block unrolled into the metadata.`,
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: `Where the map lives`,
    text: `Everything in this seat follows from one question: where does each method keep its map? Contiguous — the map is two numbers in the directory, and the rest is arithmetic. Linked — the map is distributed, one pointer riding inside each data block. Indexed — the map is concentrated, one block of pointers per file. Random-access cost, small-file overhead, growth, even reliability are consequences of that address. In five-year-old words: before you judge a rule for finding toys, ask where the list of hiding places is written down. The FAT, coming next, moves the linked method's map one more time — off the data blocks entirely, into one table for the whole volume — and one of the method's complaints dies with the move.`,
  },
  {
    kind: 'example',
    title: 'Illustration 1. One file, priced three ways',
    steps: [
      `Take ledger.dat, five blocks, and ask the same question three times: what does it cost to reach file block 3?`,
      `So, contiguous: the extent is (start = 20, length = 5). File block 3 sits at 20 + 3 = 23 — one arithmetic step, then one block read. Nothing else is consulted.`,
      `Now, linked: the chain is 20 → 21 → 22 → 25 → 30, and the pointer to block 3's location rides inside blocks 0 through 2. Read 20, then 21, then 22 to follow the pointers, then 25 itself — four block reads, three of them pure map traffic.`,
      `Now, indexed: the index block holds [20, 21, 22, 25, 30]; entry 3 says 25. Read the index block, then read block 25: two reads, or one when the index block is cached.`,
      `Check the pattern: linked and indexed give the same answer, 25, because they record the same scattered placement — but linked paid four reads for what indexed paid two. The difference is where the map lives.`,
      `Hence the census in one line: contiguous buys speed with contiguity's risks, indexed buys direct access with a per-file index tax, linked buys cheap growth with a walk.`,
    ],
    answer: `contiguous: 1 read (arithmetic gives block 23); linked: 4 reads (the walk 20 → 21 → 22 → 25); indexed: 2 reads (index entry 3 → block 25), or 1 with the index cached.`,
  },
  {
    kind: 'figure',
    caption: `One five-block file under three disciplines, drawn on the same store. Top — contiguous: one run, blocks 20–24, directory entry (start 20, length 5), file block i at 20 + i. Middle — linked: the chain 20 → 21 → 22 → 25 → 30, each block carrying its next-pointer, hopping over the neighbour's blocks. Bottom — indexed: the index block holds the pointer array [20, 21, 22, 25, 30]; the directory points at the index block, and entry i names block i.`,
    svg: os72ThreeMethodsSvg(),
  },
  {
    kind: 'table',
    caption: 'The three-method census, priced on our own file.',
    head: ['The question', 'Contiguous', 'Linked', 'Indexed'],
    rows: [
      ['Where the map lives', 'Two numbers in the directory: start + length', 'Distributed: one pointer inside each data block', 'Concentrated: one index block per file'],
      ['Random access to block i', 'Arithmetic: start + i — one read', 'A walk: i pointer-hops, each a device read', 'Read index entry i, then the block — two reads, one if cached'],
      ['Sequential access', 'Excellent — neighbours are neighbours on the store', 'Excellent — the pointer arrives with the data', 'Good — the map is read once; the blocks still scatter'],
      ['External fragmentation', 'Yes — the 6.1 disease returns at file level', 'None — any free block serves', 'None — any free block serves'],
      ['The size guess', 'Must be made at creation; extents soften it', 'None — the file grows block by block', 'None for data; the index itself must chain or ladder'],
      ['The honest overhead', 'Compaction when the map shatters', 'The pointer eats payload; a lost pointer orphans the tail', 'A whole index block per file — the small-file tax'],
    ],
  },
  {
    kind: 'para',
    text: `One reading of the table deserves to be said aloud, because examination papers return to it: the method should be chosen for the access pattern. Mostly-sequential workloads — logs, media — live happily linked. Jumping workloads — databases, indexes — demand contiguous or indexed. And real systems have cheated in every direction: some historically demanded the access type at creation and allocated accordingly, and the modern compromise is small extents plus the indexed ladder inside the inode. Note also what the census does not say: no method wins every row. A census is not a ranking; it is a price list, and the designer's job is to match the prices to the workload.`,
  },
]

// ==================== seat 72 — part-os72-b.ts ====================

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part B (middle third).
// Body Figure 2: THE FAT CHAIN (pins §B) — the linked method's pointers
// pulled out of the data blocks into one table: directory start = 20;
// FAT[20]=21, FAT[21]=22, FAT[22]=25, FAT[25]=30, FAT[30]=end-of-file;
// 0-valued entries are the free map.
// Body Figure 3: THE FREE-MAP LEDGER (pins §B) — the 16-block volume,
// 9 free blocks in runs 0–3, 7–8, 11–13; the 3-block file first-fits at
// 0,1,2 (the engine's best-fit alternative: 11,12,13); the 4-block file
// fits at 0–3; the 5-block file is refused (longest run 4).
// =====================================================================

// Figure 2 — the FAT echo: the chain pulled into one cached table.
function os72FatChainSvg(): string {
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
  const arc = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number): string => {
    const dx = x2 - cx
    const dy = y2 - cy
    const len = Math.hypot(dx, dy)
    return `<path d="M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, '#7c3aed')}`
  }
  const row = (y: number, block: string, value: string, hot: boolean): string =>
    `<text x="258" y="${y}" text-anchor="middle" fill="#059669" font-size="12" font-weight="600">${block}</text><text x="336" y="${y}" text-anchor="middle" fill="${hot ? '#7c3aed' : '#1e293b'}" font-size="12.5" font-weight="700">${value}</text>`
  const chip = (y: number, label: string, hot: boolean): string =>
    `<rect x="520" y="${y}" width="210" height="28" rx="5" fill="#e2e8f0" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="625" y="${y + 18}" text-anchor="middle" fill="#1e293b" font-size="11"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const hop = (y1: number, y2: number, hot: boolean): string => {
    const x1 = 456
    const x2 = 514
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (dx / len) * 6}" y2="${y2 - (dy / len) * 6}" stroke="${hot ? '#7c3aed' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(x2, y2, dx / len, dy / len, hot ? '#7c3aed' : '#d97706')}`
  }
  return `<svg viewBox="0 0 780 438" role="img" aria-label="The FAT echo on our file. The directory holds start equals 20. The file-allocation table, one entry per block indexed by block number, carries the chain: entry 20 says 21, entry 21 says 22, entry 22 says 25, entry 25 says 30, and entry 30 holds the end-of-file mark. The data blocks carry pure payload, with no pointers inside them. Random access to file block 3 walks the cached table — 20, 21, 22, 25 — and then reads block 25 once. Zero-valued entries mark free blocks, so the table doubles as the free map." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the FAT echo — the chain pulled out of the blocks into one table</text>
<rect x="24" y="44" width="152" height="80" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="100" y="66" text-anchor="middle" fill="#059669" font-size="10.5">directory</text>
<text x="100" y="84" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
<text x="100" y="108" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="700">start = 20</text>
<line x1="180" y1="84" x2="210" y2="84" stroke="#d97706" stroke-width="2"/>
${head(214, 84, 1, 0, '#d97706')}
<text x="197" y="76" text-anchor="middle" fill="#d97706" font-size="10">start</text>
<rect x="220" y="44" width="232" height="284" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="336" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the FAT — one entry per block</text>
<text x="258" y="82" text-anchor="middle" fill="#059669" font-size="10">block</text>
<text x="336" y="82" text-anchor="middle" fill="#059669" font-size="10">entry · next block</text>
<line x1="232" y1="88" x2="440" y2="88" stroke="#94a3b8" stroke-width="1"/>
${row(106, '20', '→ 21', false)}
${row(128, '21', '→ 22', false)}
${row(150, '22', '→ 25', true)}
<text x="297" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">· · ·</text>
${row(188, '25', '→ 30', false)}
${row(210, '30', '→ –1 · end of file', true)}
<text x="297" y="228" text-anchor="middle" fill="#94a3b8" font-size="11">· · ·</text>
${arc(390, 102, 432, 113, 390, 124)}
${arc(390, 124, 432, 135, 390, 146)}
${arc(390, 146, 448, 163, 390, 184)}
${arc(390, 184, 432, 195, 390, 206)}
<line x1="236" y1="246" x2="436" y2="246" stroke="#94a3b8" stroke-width="1"/>
<text x="336" y="266" text-anchor="middle" fill="#1e293b" font-size="10.5">entry = the block that FOLLOWS in the chain</text>
<text x="336" y="284" text-anchor="middle" fill="#334155" font-size="10.5">0 marks a free block · –1 marks end of file</text>
<text x="336" y="308" text-anchor="middle" fill="#1e293b" font-size="10.5">one entry for EVERY block of the volume —</text>
<text x="336" y="324" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700">so the 0-valued entries ARE the free map</text>
${chip(84, 'block 20 — pure payload', false)}
${chip(106, 'block 21 — pure payload', false)}
${chip(128, 'block 22 — pure payload', false)}
${chip(166, 'block 25 — pure payload', true)}
${chip(188, 'block 30 — pure payload', false)}
${hop(102, 98, false)}
${hop(124, 120, false)}
${hop(146, 142, true)}
${hop(184, 180, false)}
${hop(206, 202, false)}
<text x="625" y="246" text-anchor="middle" fill="#334155" font-size="10.5">pure payload — the pointers</text>
<text x="625" y="262" text-anchor="middle" fill="#334155" font-size="10.5">moved out of the blocks</text>
<rect x="16" y="346" width="748" height="76" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="390" y="370" text-anchor="middle" fill="#1e293b" font-size="11.5">random access to file block 3: start 20 — the table says 21, 21 says 22, 22 says 25 — three lookups in the CACHED table, then ONE disk read: block 25</text>
<text x="390" y="396" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="600">the chain did not die — it moved into memory · and the 0-valued entries ARE the free map: one table runs the whole volume</text>
</svg>`
}

// Figure 3 — the free-map ledger: the 16-bit bitmap walked, and the refusal.
function os72FreeMapLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const free = (k: number) => k <= 3 || k === 7 || k === 8 || (k >= 11 && k <= 13)
  let strip = ''
  for (let k = 0; k < 16; k++) {
    const x = 22 + 44 * k
    strip += free(k)
      ? `<rect x="${x}" y="48" width="44" height="48" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">1</text>`
      : `<rect x="${x}" y="48" width="44" height="48" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/><text x="${x + 22}" y="68" text-anchor="middle" fill="#059669" font-size="11.5">${k}</text><text x="${x + 22}" y="88" text-anchor="middle" fill="#7c3aed" font-size="11">0</text>`
  }
  const brace = (x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="106" x2="${x2}" y2="106" stroke="#2563eb" stroke-width="1.5"/><line x1="${x1}" y1="102" x2="${x1}" y2="106" stroke="#2563eb" stroke-width="1.5"/><line x1="${x2}" y1="102" x2="${x2}" y2="106" stroke="#2563eb" stroke-width="1.5"/><text x="${cx}" y="121" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">${label}</text>`
  const mini = (y: number, placed: number[], refusedRun: boolean): string => {
    let s = ''
    for (let k = 0; k < 16; k++) {
      const x = 210 + 29 * k
      if (placed.includes(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="#7c3aed"/>`
      } else if (refusedRun && k <= 3) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#dc2626" stroke-width="1.8"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#dc2626" font-size="9.5">1</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#2563eb" stroke-width="1.2"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#1e293b" font-size="9.5">1</text>`
      } else {
        s += `<rect x="${x}" y="${y}" width="29" height="24" fill="none" stroke="#94a3b8" stroke-width="1"/><text x="${x + 14.5}" y="${y + 16}" text-anchor="middle" fill="#d97706" font-size="9.5">0</text>`
      }
    }
    return s
  }
  return `<svg viewBox="0 0 780 414" role="img" aria-label="The free-map ledger: a 16-block volume with free blocks 0 through 3, 7, 8, and 11 through 13 — nine free blocks in runs of 4, 2 and 3; blocks 4, 5, 6, 9, 10, 14 and 15 in use; the bit vector reads 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0. A 3-block file first-fits at blocks 0, 1 and 2, with best fit preferring the exact run 11, 12, 13. A 4-block file fits at 0 through 3, the only run that long. A 5-block file is refused: the longest run is 4, though 9 of 16 blocks are free." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the free-map ledger — a 16-block volume, 9 blocks free in three runs</text>
${strip}
${brace(22, 198, 'run 0–3 · 4 free', 110)}
${brace(330, 418, 'run 7–8 · 2 free', 374)}
${brace(506, 638, 'run 11–13 · 3 free', 572)}
<text x="390" y="143" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">the vector, read from block 0: 1 1 1 1 0 0 0 1 1 0 0 1 1 1 0 0 — 9 of 16 blocks free (56 percent)</text>
<rect x="16" y="158" width="748" height="56" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="28" y="180" fill="#1e293b" font-size="11.5" font-weight="700">a 3-block file</text>
<text x="28" y="196" fill="#059669" font-size="10.5">first fit</text>
${mini(168, [0, 1, 2], false)}
<text x="684" y="186" fill="#7c3aed" font-size="12" font-weight="700">→ 0, 1, 2</text>
<text x="210" y="205" fill="#d97706" font-size="10">best fit would take the exact run — 11, 12, 13 — no fragment left behind</text>
<rect x="16" y="222" width="748" height="56" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="28" y="244" fill="#1e293b" font-size="11.5" font-weight="700">a 4-block file</text>
<text x="28" y="260" fill="#059669" font-size="10.5">first fit — the only 4-run</text>
${mini(232, [0, 1, 2, 3], false)}
<text x="684" y="250" fill="#7c3aed" font-size="12" font-weight="700">→ 0 – 3</text>
<text x="210" y="269" fill="#d97706" font-size="10">run 0–3 is the only run of length at least 4 — no choice to make</text>
<rect x="16" y="286" width="748" height="64" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="28" y="308" fill="#1e293b" font-size="11.5" font-weight="700">a 5-block file</text>
<text x="28" y="324" fill="#059669" font-size="10.5">first fit, best fit — every fit</text>
${mini(298, [], true)}
<text x="684" y="316" fill="#dc2626" font-size="12.5" font-weight="700">REFUSED</text>
<text x="210" y="338" fill="#dc2626" font-size="10.5" font-weight="600">the longest run is 4 — no run reaches 5 — though 9 of 16 blocks (56 percent) are free</text>
<rect x="16" y="358" width="748" height="40" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="390" y="383" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">6.1's witness, one level up: the blocks are there — 9 free — the contiguity is not: a 5-block request dies against runs of 4, 2 and 3</text>
</svg>`
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The FAT Echo: One Table for Every Chain' },
  {
    kind: 'para',
    text: `Linked allocation's two complaints — the walk on the disk, the pointer in the payload — have one shared root: the map is distributed, scattered across the very blocks it describes. The **file-allocation table**, FAT for short, is linked allocation with that root pulled out. A section at the start of the volume is set aside for one big table, with one entry per block, indexed by block number. The next-pointers move out of the data blocks and into the table. The data blocks revert to pure payload. The directory entry changes only in kind, not in spirit: where linked allocation stored a pointer to the first block, the FAT world stores the first block's NUMBER, and the chase now runs through the table.`,
  },
  {
    kind: 'para',
    text: `Walk it on our file. The directory says start = 20. Table entry 20 holds 21 — the number of the next block. Entry 21 holds 22; entry 22 holds 25; entry 25 holds 30; and entry 30 holds the end-of-file mark, conventionally a reserved value such as –1. Free blocks are marked by a third reserved value, conventionally 0. Direct access to file block 3 still walks a chain — nothing about the linked structure has changed — but the walk now runs through the table, and the table lives in memory. Three table lookups (20 → 21 → 22 → 25), then one disk read, against linked allocation's four disk reads. The chain did not die; it moved to cache.`,
  },
  {
    kind: 'para',
    text: `Two consequences follow, one for performance and one for structure. Performance: unless the FAT is cached, the disk head must visit the table at the volume's start and then the data block elsewhere — two seeks where one would do. So the whole win depends on the cached table, which is also why the scheme scaled as far as it did. Structure: the FAT absorbs the free map. A 0-valued entry IS a free block, so allocating a new block is finding a 0 entry and splicing it in — no separate bitmap, no separate free list. One table runs the whole volume: every file's chain and every free block, side by side.`,
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: `MS-DOS, and the stick in your drawer`,
    text: `The FAT is not a thought experiment; it is the file system MS-DOS popularized, and its lineage carried the desktop through the 1980s and 1990s. The reason it outlived its operating system is a compatibility story: it is small, simple and documented, and therefore the one file system every device could be assumed to read. The USB stick you last formatted, and every camera card whose box says FAT, is the echo of that decision — an allocation method that became a lingua franca. The modern Linux craft, ext4 with its extents, is chapter 8's ground; this lesson prices what that craft had to answer first.`,
  },
  {
    kind: 'figure',
    caption: `The FAT echo on our file. The directory holds start = 20; the table (one entry per block, indexed by block number) carries the chain: 20 → 21, 21 → 22, 22 → 25, 25 → 30, 30 → end-of-file; 0-valued entries mark free blocks. The data blocks carry pure payload — the pointers have moved out of them. Direct access to file block 3 walks the cached table (20 → 21 → 22 → 25) and then reads block 25 once.`,
    svg: os72FatChainSvg(),
  },
  { kind: 'heading', text: 'The Free-Space Map: The Bitmap Walked' },
  {
    kind: 'para',
    text: `Every method above ends its allocations with the same request: give me a free block — or, for contiguous, a run of free blocks. Like asking for a free seat, or a row of seats together. Something must track which blocks of the volume are free, and that something is the **free-space list**, a name it keeps even when it is not a list at all. The classic implementation is the **bit vector**, or **bitmap**: one bit per block, 1 for free, 0 for in use. The bitmap's whole value is that it is small enough to hold in memory and simple enough to scan with a machine's word instructions. A word of all-zero bits is 32 or 64 allocated blocks dismissed in one test, and the first 1-bit in the first non-zero word is the first free block, its position pure arithmetic.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The bit vector (bitmap)',
    text: `The free-space map as one bit per block: 1 marks a free block, 0 marks a block in use. In five-year-old words: a long row of light switches, one switch per block — switch on means free, switch off means taken. Finding the first free block, or the first run of n consecutive free blocks, is a scan of the vector — fast in memory, expensive if the vector must be read from the disk for every decision, which is why the bitmap is held in RAM and written back to the store only occasionally, for recovery's sake.`,
  },
  {
    kind: 'para',
    text: `Now walk our own volume — a small teaching volume of exactly 16 blocks, chosen so that every step fits in your head. Nine blocks are free, in three runs: blocks 0–3 (four free), blocks 7–8 (two), and blocks 11–13 (three). The other seven — blocks 4, 5, 6, 9, 10, 14 and 15 — belong to files. Read as a string of bits from block 0, the vector is 1111 000 11 00 111 00 — two bytes on a real machine. Now the requests, each judged against this same map. A three-block file, first fit: scan from block 0, find the run 0–3 of length 4, which is at least 3 — place at 0, 1, 2. Best fit scans the same map and prefers the exact run, 11, 12, 13, which leaves no fragment behind. A four-block file fits too, at 0–3, the only run that long. A five-block file fits nowhere: the longest run is 4, and the request dies with nine blocks free.`,
  },
  {
    kind: 'para',
    text: `Sit on that refusal, because it is 6.1's witness replayed at the map's level. The volume is 56 percent free — more than half empty — and a five-block contiguous request still fails, because the free space lies in runs of 4, 2 and 3. That is external fragmentation in its purest file-system form, and it is why pure contiguous allocation did not survive: the disease is not in the policy but in the demand for neighbours. Linked and indexed allocation never make this request — any five free blocks would serve them. That is the second half of the census, and the bitmap's refusal is precisely the pressure that pushed file systems toward them.`,
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bitmap, walked',
    steps: [
      `Take the map: 16 blocks, 9 free — runs 0–3 (length 4), 7–8 (2), 11–13 (3) — so the vector, read from block 0, is 1111 000 11 00 111 00.`,
      `So, request a 3-block extent, first fit: the scan starts at bit 0, counts a run of four, and 4 is at least 3 — place at blocks 0, 1, 2, leaving block 3 as a fragment of length 1.`,
      `Now check the alternative: best fit scans all runs and keeps the smallest sufficient one — 11, 12, 13, the exact fit, nothing left behind.`,
      `Now request 4 blocks: the run 0–3 is the only run of length at least 4 — place at 0–3.`,
      `Now request 5 blocks: no run reaches 5 — the longest is 4 — so the request is REFUSED, with 9 of 16 blocks free.`,
      `Hence the ledger: first fit is fast and fragments; best fit leaves the tightest fits but pays a full scan; and contiguity itself is the reason a 56-percent-free volume says no.`,
    ],
    answer: `3 blocks first-fit at 0, 1, 2 (best-fit alternative: 11, 12, 13); 4 blocks at 0–3; 5 blocks refused — the longest run is 4.`,
  },
  {
    kind: 'figure',
    caption: `The free-map ledger: a 16-block volume, 9 free blocks in runs 0–3, 7–8 and 11–13 (vector 1111 000 11 00 111 00). The 3-block file first-fits at 0, 1, 2 (best fit would take the exact run 11, 12, 13); the 4-block file takes 0–3, the only run that long; the 5-block file is refused everywhere — the longest run is 4, though 9 of 16 blocks are free.`,
    svg: os72FreeMapLedgerSvg(),
  },
  {
    kind: 'algorithm',
    title: 'First fit over the bitmap (the scan the engine ran)',
    lines: [
      { code: 'for each word w in bitmap[]:', note: 'a word of 0 is 32 (or 64) allocated blocks — dismissed in one test' },
      { code: '  if bitmap[w] == 0: continue', note: 'skip the all-zero words; the run cannot live there' },
      { code: '  for each bit b in bitmap[w]:', note: 'the first non-zero word is scanned bit by bit' },
      { code: '    if b == 1: run = run + 1', note: 'a 1 bit extends the current free run' },
      { code: '    else:     run = 0', note: 'a 0 bit breaks it — an allocated block stands in the way' },
      { code: '    if run == n: return (block number of the run start)', note: 'block = (bits per word) × (zero words skipped) + (offset of the first 1 bit)' },
      { code: 'return FAIL', note: 'no run of n — the contiguous request dies here; the caller may retry scattered' },
    ],
    note: 'One pass finds the first run of n consecutive free blocks. Best fit runs the same scan to the end and keeps the smallest sufficient run — a full pass, not a prefix; first fit is generally faster, which is the trade our ledger priced.',
  },
  {
    kind: 'derivation',
    title: 'What the bitmap itself costs',
    statement: 'A volume of 1 TiB is managed with 4-KiB blocks — the reference geometry. How much memory does the free-space bitmap need?',
    steps: [
      { label: 'Count the blocks', formula: `2^{40} / 2^{12} = 2^{28}`, explanation: 'The volume holds 2 to the 40 bytes of store, cut into little blocks of 2 to the 12 bytes each — 2 to the 28 blocks in all.' },
      { label: 'One bit per block', formula: `2^{28} \\text{ bits}`, explanation: 'The bitmap spends exactly one bit on each block, free or used — one tick on the checklist per block — so the map is 2 to the 28 bits.' },
      { label: 'Convert to bytes', formula: `2^{28} / 8 = 2^{25}`, explanation: 'Eight bits to the byte, as always: 2 to the 25 bytes of bitmap.' },
      { label: 'Read the size', explanation: '2 to the 25 bytes is 32 MiB — one bit of map for every 4 KiB of store. Small enough to keep in memory, always.' },
    ],
    result: `A 1-TiB volume at 4-KiB blocks needs $2^{25}$ bytes = 32 MiB of bitmap — small enough to live in memory (the bitmap's whole value), and written back to the store only occasionally.`,
  },
  { kind: 'formula', name: 'The bitmap size', latex: `\\text{bitmap bits} = \\frac{\\text{volume bytes}}{\\text{block size}}`, note: `One bit per block: a 1-TiB volume at 4-KiB blocks costs $2^{25}$ bytes = 32 MiB of free map.` },
  {
    kind: 'para',
    text: `The bitmap is not the only free map, and its honesty is that it must live in memory. The alternative spends the free blocks themselves on the bookkeeping: the linked free list threads every free block into a chain, with a cached pointer to the first free block, and each free block holding the address of the next. No memory footprint, no size problem — but a traversal costs a device read per block, which is why traversals are rare: allocation usually takes just the head, one block, one read. Two refinements soften even that. Grouping banks the addresses of n free blocks inside the first free block, so a single read yields n candidates. And counting records free space as (address, length) pairs — a free map of extents rather than blocks — which pairs naturally with extent allocation, shrinks the list when runs are long, and is often kept in a balanced tree. And one volume needs none of it: a FAT volume's 0-valued entries are already the free map, free of charge, because the allocation table visits every block anyway.`,
  },
  {
    kind: 'table',
    caption: 'The free-map census — how a volume remembers what is free.',
    head: ['The map', 'What it records', 'The honesty'],
    rows: [
      ['The bit vector (bitmap)', 'One bit per block: 1 free, 0 in use; runs found by scanning', 'Must be held in memory to be fast; written back occasionally for recovery'],
      ['The linked free list', 'Free blocks threaded into a chain; each holds the next address', 'No memory footprint — but a traversal costs a read per block; usually only the head is taken'],
      ['Grouping', 'The addresses of n free blocks banked in the first free block', 'One read yields n candidates — the compromise between bitmap and chain'],
      ['Counting', 'Runs recorded as (address, length) pairs', 'A free map of extents; shortest when runs are long; at home in a balanced tree'],
      ['The FAT itself', '0-valued entries mark free blocks', 'The allocation table doubles as the free map — no separate structure at all'],
    ],
  },
  { kind: 'heading', text: 'The Directory: Names to Numbers' },
  {
    kind: 'para',
    text: `Now the front door. 7.1 drew the split everything here stands on: the NAME lives in the directory — a mapping from name to inode number — and everything else, the size, the timestamps, the protection, the block pointers, lives in the inode. The directory is therefore a table of (name, inode) pairs. And the census of its implementations is a census of table lookups, because the operations hammer it: search (every open begins here), create, delete, list, and rename. Rename, 7.1 noted, is the cheapest operation in the file system — edit one entry, touch nothing else. It is cheap precisely because the name lives in exactly one place.`,
  },
  {
    kind: 'para',
    text: `The **linear list** is the obvious implementation: one entry per (name, inode) pair, searched front to back — like finding a name by reading a guest list from the top. It is simple to program and painful to run. A lookup is a linear scan, on average half the entries, and a directory users notice being slow is a directory users complain about. So the entries are kept SORTED, buying binary search at the price of shuffling entries on every insert and delete. Deletion leaves holes that must be managed: mark the entry unused, thread it onto a list of free entries, or compact by copying the last entry into the gap. Sorting pays one more dividend: the listing comes out in order with no separate sort step.`,
  },
  {
    kind: 'para',
    text: `The **hash table** attacks the lookup directly: keep the linear list, but add a hash structure that turns the name into a position — a pointer straight to the entry, like a coat-check ticket that says which hook your coat is on. Average lookup drops to constant time, insertion and deletion stay straightforward, and the first honesty is the collision: two names that hash to the same slot must be told apart, usually by chaining the colliding entries into a short list at that slot. The deeper honesty is the fixed size: the hash function's arithmetic depends on the table's size, so a table that fills up cannot simply grow — it must be rebuilt at the new size with a new function, every entry rehashed. The chained-overflow variant softens this: each slot is a linked list, and the table grows its chains instead of rebuilding — a trade of a slower worst case for no reorganization.`,
  },
  {
    kind: 'para',
    text: `Whichever table wins, the performance layer is the same: the **dentry cache**, the memory cache of resolved directory entries — name-to-inode results from recent lookups, held so that the second reference to a name costs no table search at all. Directory information is used constantly, because every path walk consults a directory once per component. So caching it is not an optimization bolted on late; it is the difference between a file system that feels instant and one that feels like disk. The reader who hears 6.2 in this is hearing correctly: the dentry cache is the translation look-aside buffer's arithmetic, one level up — cache what is used repeatedly, and price the average by the hit ratio.`,
  },
  {
    kind: 'para',
    text: `But the census so far hides an assumption: that each name maps to one inode, one file, one place in a tree. The tree is the story — a root, subdirectories within it, a unique absolute path for every file, relative paths measured against a current directory — and it is the story every path-walking algorithm is written against. It is also, the moment sharing enters, a lie. A **hard link**, which 7.1 defined as a second directory entry pointing at an inode that already has a name, breaks the tree. Drawn honestly, the structure is a directed acyclic graph, a **DAG**. And the audit of what that costs — deletion above all — is where this lesson finishes.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'file allocation table (FAT)', def: 'linked allocation with the next-pointers pulled out of the data blocks into one volume-wide table, indexed by block number; 0-valued entries mark free blocks, and an end-of-file value ends each chain. The chain survives — it just moved into memory.' },
      { term: 'bit vector (bitmap)', def: 'the free-space map as one bit per block — 1 free, 0 in use, like a row of light switches; runs of free blocks are found by scanning.' },
      { term: 'free-space list', def: `whatever structure records the volume's free blocks — bitmap, chain of free blocks, grouped addresses, or (address, length) runs — despite the name, often not a list. Its one job: answer “which blocks are free?” fast.` },
      { term: 'directory', def: 'the table of (name, inode number) pairs mapping the names users think in onto the inodes the file system thinks in — the phone book of the file system.' },
      { term: 'dentry cache', def: 'the in-memory cache of resolved directory entries — recent name-to-inode results — so repeated lookups cost no table search at all.' },
    ],
  },
]

// ==================== seat 72 — part-os72-c.ts ====================

// =====================================================================
// Seat 7.2 — "Allocation Methods and Directories" — part C (last third):
// the DAG honesty (two paths to one inode, the link-count guard), the
// close, the quiz (key V-OS72: [1, 0, 2, 3, 4]) and the exercises.
// Solution figures: THE DIRECTORY COMPARE (linear list vs hash table,
// the dentry cache) and THE DAG WITNESS (two paths, one inode).
// =====================================================================

// Solution figure — the directory census: linear list, hash table, dentry.
function os72DirectoryCompareSvg(): string {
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
  const names = ['atlas.dat', 'brief.md', 'core.bin', 'delta.csv', 'ledger.dat', 'notes.txt']
  let rows = ''
  for (let i = 0; i < 6; i++) {
    const y = 76 + 26 * i
    const hot = names[i] === 'ledger.dat'
    rows += `<rect x="52" y="${y}" width="302" height="24" fill="${hot ? '#e2e8f0' : 'none'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1}"/><text x="62" y="${y + 16.5}" fill="#1e293b" font-size="11"${hot ? ' font-weight="700"' : ''}>${names[i]}</text><text x="340" y="${y + 16.5}" text-anchor="end" fill="#059669" font-size="10">→ inode</text>`
  }
  let slots = ''
  for (let k = 0; k < 6; k++) {
    const x = 436 + 52 * k
    const cx = x + 20
    const hot = k === 4
    slots += `<rect x="${x}" y="104" width="40" height="26" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="121" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">${k}</text>`
  }
  const chip = (cx: number, y: number, label: string, hot: boolean): string =>
    `<rect x="${cx - 44}" y="${y}" width="88" height="22" rx="4" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.2}"/><text x="${cx}" y="${y + 15}" text-anchor="middle" fill="#1e293b" font-size="10"${hot ? ' font-weight="700"' : ''}>${label}</text>`
  const down = (cx: number, y1: number, y2: number, hot: boolean): string =>
    `<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2 - 5}" stroke="${hot ? '#7c3aed' : '#d97706'}" stroke-width="${hot ? 2 : 1.2}"/>${head(cx, y2, 0, 1, hot ? '#7c3aed' : '#d97706')}`
  return `<svg viewBox="0 0 780 410" role="img" aria-label="The directory census. Left: the linear list — six (name, inode) entries kept sorted, atlas.dat through notes.txt, with the lookup a front-to-back scan of O(n), improved to binary search once sorted. Right: the hash table — the name hashes to a slot which points at the entry, average O(1), with a collision on brief.md and notes.txt chained at one slot. Below both: the dentry cache, holding recent name-to-inode results in memory." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the directory census — linear list against hash table, the dentry cache above both</text>
<rect x="20" y="44" width="350" height="254" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="195" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the linear list — (name, inode) entries, kept sorted</text>
<line x1="36" y1="76" x2="36" y2="198" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(36, 204, 0, 1, '#d97706')}
<text x="44" y="90" fill="#d97706" font-size="9.5">the scan</text>
${rows}
<text x="195" y="248" text-anchor="middle" fill="#d97706" font-size="10.5">lookup = a front-to-back scan, O(n) — on average half the entries</text>
<text x="195" y="266" text-anchor="middle" fill="#1e293b" font-size="10.5">kept sorted → binary search, O(log n) — but inserts shuffle</text>
<text x="195" y="284" text-anchor="middle" fill="#334155" font-size="10.5">deletion leaves holes — mark, thread, or compact</text>
<rect x="410" y="44" width="350" height="254" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="585" y="64" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the hash table — the name hashes to a slot</text>
<text x="585" y="88" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="600">h(ledger.dat) → slot 4 → the entry · average O(1)</text>
${slots}
${down(456, 130, 148, false)}
${down(508, 130, 148, false)}
${down(560, 130, 148, false)}
${down(612, 130, 148, false)}
${down(664, 130, 148, true)}
${chip(456, 150, 'atlas.dat', false)}
${chip(508, 150, 'brief.md', false)}
${chip(560, 150, 'core.bin', false)}
${chip(612, 150, 'delta.csv', false)}
${chip(664, 150, 'ledger.dat', true)}
${chip(508, 176, 'notes.txt', false)}
<text x="508" y="172" text-anchor="middle" fill="#d97706" font-size="9">↳ chained</text>
<text x="716" y="166" text-anchor="middle" fill="#94a3b8" font-size="12">·</text>
<text x="585" y="214" text-anchor="middle" fill="#d97706" font-size="10">a collision — two names, one slot: a short chain, told apart by name</text>
<text x="585" y="248" text-anchor="middle" fill="#1e293b" font-size="10.5">average lookup O(1) · insertion and deletion straightforward</text>
<text x="585" y="266" text-anchor="middle" fill="#334155" font-size="10.5">fixed size: grow the table → a new hash function → rehash all</text>
<text x="585" y="284" text-anchor="middle" fill="#059669" font-size="10.5">chained overflow: the slots grow chains instead of rebuilding</text>
<rect x="20" y="310" width="740" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="390" y="330" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the dentry cache — the performance layer above EITHER table</text>
<text x="390" y="350" text-anchor="middle" fill="#334155" font-size="11">name → inode results from recent lookups, held in memory — the second reference to a name costs no search at all</text>
<text x="390" y="368" text-anchor="middle" fill="#1e293b" font-size="11">every path walk consults a directory per component — cache what is used repeatedly: 6.2’s TLB arithmetic, one level up</text>
<text x="390" y="386" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="600">hit → served from memory · miss → the table underneath pays the search</text>
</svg>`
}

// Solution figure — the DAG witness: two paths, one inode, the guard.
function os72DagWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (dx / len) * 7}" y2="${y2 - (dy / len) * 7}" stroke="${color}" stroke-width="1.8"/>${head(x2, y2, dx / len, dy / len, color)}`
  }
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  return `<svg viewBox="0 0 780 456" role="img" aria-label="The DAG witness. The root directory branches to team and audit; both directories hold an entry named ledger.dat, and both entries point at ONE shared inode with link count 2 — one size, one set of block pointers, claiming blocks 20, 21, 22, 25 and 30 once. The link-count guard: deleting one entry takes the count 2 to 1 and the file stays alive; deleting the last entry takes it 1 to 0 and only then do the blocks return to the free map. Hard links to directories are forbidden, because an upward link would close a cycle; a symbolic link is a separate small file holding a path — safe, but it dangles when the target dies." ${font}>
<text x="390" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the DAG witness — two paths, one inode, the link-count guard</text>
${box(330, 44, 120, 32, '#e2e8f0', '#2563eb', '1.5')}
<text x="390" y="64" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the root /</text>
${arrow(350, 78, 240, 102, '#d97706')}
${arrow(430, 78, 540, 102, '#d97706')}
${box(150, 106, 130, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="215" y="125" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="600">team /</text>
${box(500, 106, 130, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="565" y="125" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="600">audit /</text>
${arrow(200, 138, 180, 160, '#d97706')}
${arrow(580, 138, 600, 160, '#d97706')}
${box(118, 162, 130, 30, '#e2e8f0', '#7c3aed', '1.8')}
<text x="183" y="181" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
${box(532, 162, 130, 30, '#e2e8f0', '#7c3aed', '1.8')}
<text x="597" y="181" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">ledger.dat</text>
<text x="390" y="182" text-anchor="middle" fill="#059669" font-size="11">two directory ENTRIES — two names, one file</text>
${arrow(195, 194, 325, 220, '#7c3aed')}
${arrow(585, 194, 455, 220, '#7c3aed')}
${box(310, 216, 160, 58, '#e2e8f0', '#7c3aed', '2')}
<text x="390" y="236" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the ONE shared inode</text>
<text x="390" y="254" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">link count = 2</text>
<text x="390" y="270" text-anchor="middle" fill="#059669" font-size="10">size · timestamps · the block pointers</text>
${arrow(390, 276, 390, 296, '#2563eb')}
${box(290, 300, 200, 30, '#e2e8f0', '#2563eb', '1.5')}
<text x="390" y="319" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">blocks 20, 21, 22, 25, 30</text>
<text x="390" y="350" text-anchor="middle" fill="#059669" font-size="10.5">one set of blocks — claimed once, seen from two doors</text>
<rect x="16" y="300" width="256" height="118" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="144" y="318" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">why directories may not be hard-linked</text>
<text x="28" y="338" fill="#059669" font-size="9.5">a link pointing upward closes a cycle —</text>
<text x="28" y="354" fill="#059669" font-size="9.5">an unmarked traversal never terminates</text>
<text x="28" y="374" fill="#dc2626" font-size="9.5" font-weight="700">hard links to directories: FORBIDDEN</text>
<text x="28" y="392" fill="#dc2626" font-size="9.5">the DAG stays acyclic by decree</text>
<text x="28" y="408" fill="#334155" font-size="9.5">a symlink holds a PATH — but dangles</text>
<rect x="508" y="300" width="256" height="118" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="636" y="318" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the link-count guard</text>
<text x="520" y="338" fill="#1e293b" font-size="10">link the second name: count 1 → 2</text>
<text x="520" y="356" fill="#334155" font-size="10">rm one entry: 2 → 1 · the file ALIVE</text>
<text x="520" y="376" fill="#dc2626" font-size="10" font-weight="700">rm the last entry: 1 → 0 · blocks FREED</text>
<text x="520" y="396" fill="#7c3aed" font-size="10" font-weight="600">freed at ZERO — never before</text>
<text x="520" y="412" fill="#059669" font-size="9.5">zero is the only door to the free map</text>
<text x="390" y="442" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">sharing is not copying — one edit through either path is visible through the other: one inode, one truth</text>
</svg>`
}

export const blocks72c: Block[] = [
  {
    kind: 'para',
    text: `The audit, concretely. Two programmers share a project, and the project’s ledger should appear in both of their directories without being copied — a copy would fork, and the two would drift apart silently, like two friends keeping two different copies of the same diary. The **hard link** does it honestly: /team/ledger.dat and /audit/ledger.dat are two entries, in two directories, pointing at ONE inode. The inode’s link count — the number of directory entries that claim it — goes from 1 to 2. There is still one file: an edit through either name is visible through the other, because there is nothing to synchronize. The file in two places at once is one set of blocks and one metadata box, seen from two doors.`,
  },
  {
    kind: 'para',
    text: `Deletion is where the DAG bites. In a tree, deleting an entry means the file is gone — its blocks return to the free map. In a DAG, deleting /team/ledger.dat must NOT free the blocks: /audit still points at them. The guard is the link count. Deleting an entry decrements it, 2 → 1; the blocks return to the free map only when the count reaches 0. Run the audit backwards to see what the guard prevents: without it, deleting one path would leave the other pointing into blocks the free map had already handed to a new file, and reads through the surviving path would return a stranger’s data. The count is one integer doing the work of a ledger of references — the same trick reference counting does for memory, and 7.4’s crash machinery will lean on this very bookkeeping.`,
  },
  {
    kind: 'para',
    text: `Two more honesties complete the audit. Traversal: utilities that walk the whole file system — backup, quota, search — must not visit a shared subtree twice, so the DAG is walked with visited-marks, or the backup doubles the file and the quota counts it twice. Cycles: a hard link pointing at a directory above itself would close a loop, and an unmarked traversal would not terminate — which is why systems forbid hard links to directories outright; the acyclic in DAG is enforced, not assumed. And the alternative: the **symbolic link** avoids the DAG entirely, because it is a separate small file whose CONTENT is a path — the graph stays a tree with a few leaf-side notes on it — but it pays with the dangling reference: delete the target, and the symlink points at a name that no longer resolves. Hard link: shared ownership, a count to guard it. Symlink: an arrow that can outlive its target. Both are honest; they price differently.`,
  },
  {
    kind: 'example',
    title: 'Illustration 3. The DAG, audited',
    steps: [
      `Take the witness: two entries — /team/ledger.dat and /audit/ledger.dat — both pointing at one inode; the link count reads 2.`,
      `So, audit the sharing first: one inode, one size, one set of block pointers — blocks 20, 21, 22, 25, 30 claimed once, not twice — so an append through either path updates the one size both paths see.`,
      `Now delete /team/ledger.dat: the entry goes, the count decrements 2 → 1, and nothing else happens — the blocks stay allocated, and /audit’s file is untouched.`,
      `Now delete /audit/ledger.dat: the count 1 → 0 — no entry claims the inode — so the inode and its blocks return to the free map.`,
      `Check the guard’s edge: had the first deletion freed the blocks, the second path would now read a stranger’s file; the count exists to make that impossible.`,
      `Hence the census: the directory graph is a tree made DAG by hard links; the link count is the guard; cycles are prevented by refusing hard links to directories.`,
    ],
    answer: `delete one path: count 2 → 1, the file alive under the other; delete the other: 1 → 0, the blocks freed — the guard holds.`,
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One integer guarding a DAG',
    text: `The link count is the cheapest possible reference ledger: increment on link, decrement on delete, free at zero. In five-year-old words: a tally of how many name-tags hang on one toy — only when the last tag comes off does the toy get put away. It is also the reason the tree-to-DAG step is safe at all — without it, shared files would need a full list of the paths that reference them, searched on every delete. Compare 7.1’s definition: the data dies only when the count reaches zero AND no process holds the file open. That one integer is the last guard standing between a DAG and its deletion disasters.`,
  },
  {
    kind: 'terms',
    items: [
      { term: 'hard link', def: `a second directory entry pointing at an inode that already has a name — the link count rises, and one file now has two paths; deletion decrements the count, and the blocks die only at zero. One toy, two name-tags.` },
      { term: 'acyclic-graph directory (DAG)', def: `what the directory tree becomes once hard links share files: one file may have several absolute paths, and traversal must mark what it has visited, like checking off rooms already cleaned.` },
      { term: 'symbolic link', def: `a separate small file whose content is a path — a signpost, not the toy itself; it avoids making the tree a DAG, but it dangles if the target is deleted.` },
    ],
  },
  { kind: 'heading', text: 'The Arrangement, Priced' },
  {
    kind: 'para',
    text: `Stand back and read the seat whole. 7.1 gave the inode its pointers and left the question: pointers to what, arranged how? The answer is a policy choice with a price list. Contiguous: arithmetic for lookup, minimal motion on the device, and 6.1’s disease plus the size guess. Linked: freedom of placement and growth, and a walk for every direct access. Indexed: direct access restored by concentrating the map, taxed on small files and laddered for large ones — 6.2’s page tables one level up. The FAT: the linked method’s map pulled into one cached table, which doubled as the free map and outlived its century. The bitmap: the free map as one bit per block, first fit scanning it — and refusing five blocks at nine free. The directory: names to numbers, linear or hashed, cached in the dentry layer, and honest enough to admit that sharing turns the tree into a DAG guarded by a count.`,
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: two repeat marks from this seat',
    text: `The allocation trades arrive as census comparisons — which method makes random access arithmetic, which fragments externally, where each method keeps its map, what a small file pays under indexing. The bitmap walk arrives with numbers: given a bit vector and a request size, place it first fit and best fit, then say whether it fits at all. Practice until the refusal no longer surprises: our 16-block map, runs of 4, 2 and 3, places a 3-block file at 0, 1, 2 (best fit: 11, 12, 13), a 4-block file at 0–3, and refuses a 5-block request outright — 9 free blocks notwithstanding. Both marks are numerical, which is why the papers return to them.`,
  },
  {
    kind: 'para',
    text: `What this seat has not yet done is move a byte. Every structure priced here — the extent, the chain, the index, the bitmap, the dentry — is a map of where bytes WILL go; the act of writing them, through the page cache, out the block layer and past a scheduler queueing the device, is 7.3’s ground. And the write path will meet this seat’s ledger again almost immediately: an append touches the data block, the free map and the size — writes that a crash can split apart, which is exactly the crash-consistency problem that 7.4’s journal exists to solve. The arrangement is priced. The motion starts next.`,
  },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Under which allocation method is a direct access to file block i pure arithmetic — no map consulted, no pointer followed?',
      options: [
        'Linked — each block’s pointer names file block i directly',
        'Contiguous — file block i lives at start + i, and the directory already holds the start',
        'Indexed — the index block computes the address of file block i by formula',
        'The FAT — table entry i holds the address of file block i, computed on the fly',
        'All three — every method locates file block i with a single operation',
      ],
      answer: 1,
      explain: `The contiguous pair (start = 20, length = 5) is the whole map: file block i lives at start + i — 20 + 3 = 23 — one addition, nothing on the disk consulted. Option 0 mistakes the chain for a directory: linked pointers name the NEXT block, and reaching block i means following them one read at a time. Option 2 is close but wrong in kind — indexed allocation READS entry i out of the index block, a lookup rather than arithmetic, and pays a second read for the data. Option 3 misreads the FAT’s rows: the table is indexed by block number and each entry names the next block of a chain, so entry i is not file block i, and the chain still gets walked. Option 4 is the census’s point exactly reversed — only contiguous makes random access free; linked walks and indexed looks up.`,
    },
    {
      q: 'A contiguous-allocation file system holds a 16-block volume whose free map shows runs 0–3, 7–8 and 11–13 — 9 free blocks in all. A request arrives for a 5-block extent. What does the allocator answer?',
      options: [
        'Refused — the longest free run is 4, though 9 of 16 blocks are free',
        'Placed at blocks 0–4 — first fit takes the first five free blocks it meets',
        'Placed at blocks 11–15 — the last free run stretches to the volume edge',
        'Placed by stitching runs 0–3 and 7–8 — the allocator may combine free runs',
        'Placed anywhere at all — five free blocks serve, wherever they lie',
      ],
      answer: 0,
      explain: `The runs are 0–3 (length 4), 7–8 (2) and 11–13 (3); the longest is 4, and a contiguous request needs ONE run of length 5 — so it is refused with 9 of 16 blocks (56 percent) free: external fragmentation at the free-map level, 6.1’s disease one level up. Option 1 invents a run that does not exist — block 4 is in use, so the run 0–3 ends at four blocks, and first fit needs five free NEIGHBOURS, not five free blocks. Option 2 misreads the tail: the last free run is 11–13, three blocks; 14 and 15 are allocated. Option 3 describes compaction, not placement — free runs are separated by live data, and combining them means moving files, which is the expensive cure, not the allocator’s job. Option 4 smuggles in the second half of the census: for linked or indexed allocation any five free blocks would serve — but the question asks for a contiguous extent.`,
    },
    {
      q: 'What, precisely, does the file-allocation table change about linked allocation?',
      options: [
        'It makes random access arithmetic — the table computes file block i directly',
        'It removes the chain altogether — blocks are found through one pointer array per file',
        'It pulls the pointers out of the data blocks into one cached table — the chain survives, but the walk runs through memory, not the disk',
        'It doubles the pointers — each block carries forward and backward links for reliability',
        'It stores the file’s name and relative block number inside every block, so lost blocks can identify their owner',
      ],
      answer: 2,
      explain: `The FAT’s single move is a relocation of the map: the next-pointers leave the data blocks and live in one table at the volume’s start, indexed by block number. The chain survives — finding file block 3 still walks 20 → 21 → 22 → 25 — but through the cached table rather than block-by-block disk reads, and the data blocks revert to pure payload. Option 0 overstates: only contiguous allocation makes lookup arithmetic; the FAT still walks a chain, just a cached one. Option 1 describes indexed allocation — the method that replaces the chain with one pointer array per file. Option 3 describes the doubly linked reliability fix, which stays inside the data blocks and doubles the pointer tax. Option 4 names a real diagnostic remedy for linked allocation’s lost-pointer problem — block name and relative number inside each block — but it is a patch, not the FAT’s move.`,
    },
    {
      q: 'A directory is implemented as a linear list of (name, inode) entries, kept sorted. What does the sorted order buy, and what does it cost?',
      options: [
        'Constant-time lookup — sorting makes every entry directly addressable',
        'Nothing — sorted or not, the search is a full linear scan',
        'Constant-time inserts — sorted order makes appends free',
        'Binary search — lookup in O(log n) — at the price of shuffling entries on every create and delete',
        'Collision handling — sorted order separates names that hash alike',
      ],
      answer: 3,
      explain: `Sorting buys binary search: a sorted list of n entries is probed in O(log n) instead of O(n), and the listing comes out in order with no separate sort — but every create and delete must now find the slot and move entries to keep the order, and deletions leave holes that are marked, threaded or compacted. Option 0 promises direct addressing that sorting cannot give — constant time is the hash table’s claim. Option 1 denies the binary search that is the entire point of keeping the list sorted. Option 2 has the cost backwards: an insert into a sorted list must find its position and shift everything after it — sorting makes insertion dearer, not cheaper. Option 4 mixes implementations: collisions belong to the hash table, where two names hash to one slot; a sorted list never collides, it only searches.`,
    },
    {
      q: 'Two directory entries — /team/ledger.dat and /audit/ledger.dat — name the same inode, whose link count is 2. The /team entry is deleted. What happens?',
      options: [
        'The file is destroyed — a deleted path means deleted data',
        'The file survives but becomes read-only — half its names are gone',
        'The remaining entry is converted into a symbolic link pointing at the old path',
        'The link count stays at 2 — the count changes only when the data is written',
        'The link count drops to 1; the file and its blocks stay fully alive under /audit; only when the count reaches 0 do the blocks return to the free map',
      ],
      answer: 4,
      explain: `The link count is the guard: deleting one entry decrements it (2 → 1) and nothing else happens — the inode, its data and its blocks stay fully alive under the surviving path, and only the count reaching 0 returns the blocks to the free map. Option 0 applies the tree’s rulebook to a DAG — the entry is a reference, not the file, and the file dies with its last reference. Option 1 invents a protection change: removing a path touches the count, not the permissions. Option 2 describes a conversion no system performs — the surviving hard link is already a first-class name for the inode, not a pointer to a path (that is what a symbolic link is). Option 3 denies the guard’s whole job — the count tracks references, so every deletion updates it, and a count left stale at 2 would leak the blocks forever when the last name goes.`,
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Reach file block 3, priced three ways. Our file ledger.dat is stored three ways: contiguous as the run (start = 20, length = 5); linked as the chain 20 → 21 → 22 → 25 → 30; indexed with the index block [20, 21, 22, 25, 30] held in memory. Count the device reads for one direct access to file block 3 under each method, and say what each read is for.',
          solution: [
            'Take contiguous: file block 3 sits at 20 + 3 = 23 — pure arithmetic, no map read — so the only device read is block 23 itself: 1 read.',
            'Now linked: the pointers ride inside the data blocks, so the walk must READ every block that carries a pointer — read 20 (its pointer says 21), read 21 (pointer 22), read 22 (pointer 25), then read 25, the data: 4 reads, three of them pure map traffic.',
            'So, indexed with the index block in memory: entry 3 is consulted from memory — 0 device reads for the map — and names block 25: 1 device read.',
            'Check the uncached variant: if the index block lives on the disk, it is read first and then block 25 — 2 reads.',
            'Hence the ladder: contiguous 1, indexed 1 cached (2 uncached), linked 4 — the cost of the walk is the address of the map.',
          ],
          answer: 'contiguous: 1 read (block 23, found by arithmetic); linked: 4 reads (20, 21, 22, then 25); indexed: 1 read with the index cached, 2 if the index block must be read first.',
        },
        {
          q: 'The bitmap, walked cold. A volume of 16 blocks reports 9 free blocks in the runs 0–3, 7–8 and 11–13. (a) Place a 3-block file first fit. (b) Where would best fit place it, and why? (c) Place a 4-block file. (d) Can a 5-block file be placed? Justify the refusal with arithmetic.',
          solution: [
            'Take the map as bits, block 0 first: 1111 000 11 00 111 00 — free where the bit is 1, used where it is 0.',
            'So, (a) first fit scans from block 0: the run 0–3 has length 4, and 4 is at least 3 — place at blocks 0, 1, 2, leaving block 3 as a fragment of length 1.',
            'Now (b): best fit scans ALL runs and keeps the smallest sufficient one — the run 11–13 has length exactly 3 — place at 11, 12, 13, leaving no fragment behind.',
            'Now (c): the 4-block file needs a run of length 4 — only 0–3 qualifies — place at 0–3.',
            'Now (d): the 5-block file needs a run of 5; the runs are 4, 2 and 3, longest 4 — REFUSED.',
            'Check the totals: 9 of 16 blocks free — 56 percent — and the request still dies.',
            'Hence the exam reflex: first fit takes the first sufficient run, best fit the smallest sufficient run, and the refusal is always the longest run against the request.',
          ],
          answer: '(a) 0, 1, 2; (b) 11, 12, 13 — the exact fit, no fragment; (c) 0–3, the only 4-run; (d) refused — the longest run is 4, the request 5, though 9 of 16 blocks are free.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The FAT chain, walked and grown. A volume’s directory holds ledger.dat with start = 20; the FAT reads FAT[20] = 21, FAT[21] = 22, FAT[22] = 25, FAT[25] = 30, FAT[30] = end-of-file, and 0 marks a free entry. (a) List the file’s blocks in order. (b) With the table cached in memory, how many disk reads serve a direct access to file block 3? (c) The file appends one block — describe exactly how the table changes.',
          solution: [
            'Take the chase from the directory: start 20, and each entry names the block that follows — 20, 21, 22, 25, 30, ending at the end-of-file mark.',
            'So, (a) the file is five blocks, in order 20, 21, 22, 25, 30.',
            'Now (b): file block 3 is the fourth block, 25. The walk runs 20 → 21 → 22 → 25 through the CACHED table — no disk reads for the hops — and then reads block 25 once: 1 disk read, against linked allocation on the disk at 4.',
            'Now (c): the append scans the FAT for a 0-valued entry — a free block — and splices: the old end-of-file entry FAT[30] is overwritten with the new block’s number, and the new block’s entry receives the end-of-file mark.',
            'Check the invariants: the chain still starts at 20, still ends at exactly one end-of-file entry, and one 0 has left the free map — the accounting balances.',
            'Hence the FAT’s double life: it is the file’s chain AND the volume’s free map, which is why a FAT volume needs no separate bitmap.',
          ],
          answer: '(a) 20, 21, 22, 25, 30; (b) 1 disk read — the hops run in the cached table; (c) find a 0 entry, write its number into FAT[30], write the end-of-file mark into the new entry.',
        },
        {
          q: 'Price the small-file tax. With 4-KB blocks and 4-byte pointers (the reference geometry), compare the map overhead for a one-block file under linked and under indexed allocation; then explain how the combined scheme — the inode ladder of 7.1 — refunds the tax.',
          solution: [
            'Take the one-block file: exactly one 4-KB data block, whatever the method.',
            'So, linked: the block carries one 4-byte pointer (the last block carries the end mark) — 4 bytes out of 4,096, about 0.1 percent.',
            'Now indexed: the file must own a whole index block — 4 KB holding 1,024 pointer slots, of which exactly 1 is used: 1,023 slots idle.',
            'Check the ratio: 4 bytes against 4,096 — a thousand-to-one tax on the same file.',
            'Hence the combined scheme: fold the first pointers INTO the inode — 12 direct pointers cover 48 KB with no separate index block — and go to indirect blocks only when the file grows past them: 7.1’s ladder is the small-file tax, refunded.',
          ],
          answer: 'linked: 4 bytes per block, about 0.1 percent; indexed: one whole 4-KB index block for a single used slot (1,023 idle) — a thousand-to-one; the combined scheme keeps 12 direct pointers (48 KB) in the inode and pays indirect blocks only on growth.',
        },
        {
          q: 'The directory, priced two ways. A directory must support search on every open, plus create, delete, list and rename. Price the linear list and the hash table against these operations; say where the dentry cache sits and what it changes; and name each structure’s honest weakness.',
          solution: [
            'Take the linear list: one (name, inode) entry per file; search is a front-to-back scan — O(n), on average half the entries — and every open pays it.',
            'So, sort the list: binary search drops lookup to O(log n), and listing comes out in order for free — but create and delete now shuffle entries to keep the order, and deletion leaves holes that must be marked, threaded or compacted.',
            'Now the hash table: the name hashes to a slot that points into the entries — average lookup O(1), insertion and deletion straightforward.',
            'Now its honesty: collisions — two names, one slot — are chained into a short list told apart by name; and the table size is baked into the hash function, so growth means rebuilding at the new size, every entry rehashed (chained overflow grows chains instead, at a slower worst case).',
            'Check the dentry cache: it sits in memory ABOVE either table, holding name → inode results from recent lookups — the second reference to a name costs no table search at all, whichever table is underneath.',
            'Hence the trade: the list is simple and slow, the hash fast and rigid, and the cache makes either feel instant for hot names — 6.2’s TLB arithmetic, one level up.',
          ],
          answer: 'linear list: O(n) scan, O(log n) once sorted, at the cost of shuffles on create and delete; hash table: O(1) average with chained collisions and a rebuild-to-grow honesty; the dentry cache rides above both, caching lookups in memory.',
          figures: [
            {
              caption: 'The directory census side by side: the linear list — six sorted (name, inode) entries, the front-to-back scan, binary search once sorted, holes on deletion; the hash table — the name hashes to a slot pointing into the entries, with the collision on brief.md and notes.txt chained; the dentry cache above both, holding recent name → inode results in memory.',
              svg: os72DirectoryCompareSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The compaction question. Against the 16-block map (free runs 0–3, 7–8, 11–13), a 5-block contiguous request has just been refused. (a) Explain the refusal in one sentence of arithmetic. (b) The administrator copies every file off the volume and copies them back packed; what does the free map read afterwards? (c) Why do production systems refuse to do this routinely, and what did file systems do instead?',
          solution: [
            'Take the refusal\'s arithmetic: 9 blocks free in total, but the longest single run is 4 — and a contiguous request needs one run, not a sum.',
            'So, (b): the volume holds 7 used blocks; packed back contiguously they occupy blocks 0–6, and the free map reads ONE run — blocks 7–15 — 9 free blocks in a single piece, ready to serve an extent of 9.',
            'Now (c): compaction copies the whole volume — for large volumes, hours of I/O — and the classic systems demanded it offline, the volume unmounted; production machines cannot afford the pause.',
            'Check what history did instead: stop demanding contiguity — linked and indexed allocations never need compaction, because any free block serves — and keep contiguity only in miniature, as small extents, where each run is short enough that a fit is usually found.',
            'Hence the design lesson: the refusal was never the map\'s fault; it was contiguity\'s — and the industry chose to stop asking for neighbours rather than to keep repacking the store.',
          ],
          answer: '(a) longest run 4, request 5 — refused with 9 blocks free; (b) 7 packed blocks at 0–6, the free map one run: blocks 7–15; (c) hours of offline I/O — so allocation went scatter-tolerant, with contiguity kept only as small extents.',
        },
        {
          q: 'The DAG, audited. /team/ledger.dat and /audit/ledger.dat are hard links to one inode whose link count is 2 and whose blocks are 20, 21, 22, 25, 30. Walk the audit: what one edit through one path does, what deleting each path does, why traversal must mark visits, and why hard links to directories are forbidden while symlinks to directories are fine.',
          solution: [
            'Take the witness: two entries, one inode — the count reads 2, and the five blocks are claimed once, not twice.',
            'So, an edit through either path: one inode, one size — an append through /team is instantly visible through /audit, because there is nothing to synchronize.',
            'Now delete /team/ledger.dat: the entry goes, the count 2 → 1 — the blocks stay allocated, and /audit\'s file is untouched.',
            'Now delete /audit/ledger.dat: the count 1 → 0 — no entry claims the inode — the inode and its blocks return to the free map.',
            'Check traversal: a whole-file-system walk (backup, quota) must mark visited inodes, or the shared file is counted twice.',
            'Now the cycle question: a hard link to a directory above it would close a loop, and an unmarked traversal would never terminate — so hard links to directories are FORBIDDEN; a symbolic link is a separate small file holding a PATH, treated as data by the traversal, so it is safe — at the price that deleting the target leaves it dangling.',
          ],
          answer: 'edit: one size, both paths see it; delete one path: 2 → 1, the file alive; delete both: 1 → 0, the blocks freed; traversal marks visits; hard links to directories forbidden (cycles), symlinks safe but dangling.',
          figures: [
            {
              caption: 'The DAG witness: two directory entries — team / ledger.dat and audit / ledger.dat — both pointing at ONE shared inode, link count 2, claiming blocks 20, 21, 22, 25, 30 once; the guard: rm one entry → 2 → 1 (alive), rm the last → 1 → 0 (blocks freed); hard links to directories forbidden (cycles), the symlink safe but dangling.',
              svg: os72DagWitnessSvg(),
            },
          ],
        },
      ],
    },
  ] },
]

// ==================== seat 73 — part-os73-a.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 7.3 part a (used in this file)                  */
/* ------------------------------------------------------------------ */

function os73IoStackSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const levels = [
    { y: 40, n: 1, name: 'application', detail: 'write(fd, buf, 4096) — the call', fill: '#e2e8f0' },
    { y: 110, n: 2, name: 'system-call layer', detail: 'checks parameters, traps to kernel mode', fill: '#e2e8f0' },
    { y: 180, n: 3, name: 'page cache', detail: 'the write lands here first — dirty', fill: '#e2e8f0' },
    { y: 250, n: 4, name: 'block / device drivers', detail: 'the per-device queue — order decided here', fill: '#e2e8f0' },
    { y: 320, n: 5, name: 'device controller', detail: 'status · control · data-in · data-out', fill: '#e2e8f0' },
    { y: 390, n: 6, name: 'device', detail: 'platters · cylinders · the arm', fill: '#e2e8f0' },
  ]
  const boxes = levels
    .map(
      (l) =>
        `<rect x="90" y="${l.y}" width="310" height="52" rx="8" fill="${l.fill}" stroke="#2563eb" stroke-width="1.5"/>` +
        `<circle cx="112" cy="${l.y + 26}" r="10" fill="#2563eb"/>` +
        `<text x="112" y="${l.y + 30}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${l.n}</text>` +
        `<text x="255" y="${l.y + 22}" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">${l.name}</text>` +
        `<text x="255" y="${l.y + 40}" text-anchor="middle" fill="#64748b" font-size="11">${l.detail}</text>`
    )
    .join('')
  const downs = [0, 1, 2, 3, 4]
    .map((i) => {
      const y1 = levels[i].y + 52
      const y2 = levels[i + 1].y
      return `<line x1="160" y1="${y1 + 4}" x2="160" y2="${y2 - 11}" stroke="#059669" stroke-width="2"/>` + head(160, y2 - 4, 0, 1, '#059669')
    })
    .join('')
  const ups = [1, 2, 3]
    .map((i) => {
      const yTop = levels[i].y
      const yBot = levels[i + 1].y
      return `<line x1="330" y1="${yBot - 4}" x2="330" y2="${yTop + 60}" stroke="#d97706" stroke-width="2"/>` + head(330, yTop + 58, 0, -1, '#d97706')
    })
    .join('')
  return `<svg viewBox="0 0 660 480" role="img" aria-label="The I/O stack as a ladder: an application write descends through the system-call layer, the page cache, and the block and device drivers to the device controller and the device itself; the completion interrupt climbs back up in amber, and a dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the I/O stack — a write’s six-floor ladder, and the bypass around the CPU</text>
<line x1="78" y1="40" x2="78" y2="92" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="110" x2="78" y2="302" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="320" x2="78" y2="442" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>
<text x="24" y="70" fill="#334155" font-size="10.5">user</text>
<text x="24" y="210" fill="#334155" font-size="10.5">kernel</text>
<text x="24" y="388" fill="#334155" font-size="10.5">hardware</text>
${boxes}
${downs}
${ups}
<polyline points="400,206 560,206 560,346 424,346" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(416, 346, -1, 0, '#7c3aed')}
<text x="416" y="248" fill="#7c3aed" font-size="11">DMA — the controller</text>
<text x="416" y="264" fill="#7c3aed" font-size="11">moves the block itself;</text>
<text x="416" y="280" fill="#7c3aed" font-size="11">the CPU is freed —</text>
<text x="416" y="296" fill="#7c3aed" font-size="11">one interrupt at the end</text>
<text x="330" y="468" text-anchor="middle" fill="#334155" font-size="10.5">teal = the request’s way down · amber = the completion interrupt · orange dashed = the DMA bypass</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — first third: opening, the I/O stack, the write path begins */
/* ------------------------------------------------------------------ */

export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The road down: how a write travels',
  },
  {
    kind: 'para',
    text: 'Here is a puzzle about mail. You can write a letter. You can fold it neatly. You can even give it a tidy address. But none of that moves it — somebody still has to carry it to the door. Lesson 7.2 ended the same way. It left every one of a file’s blocks neatly arranged on the platter — one run for the contiguous method, a chain of pointers for the linked method, one index block for the indexed method — with Lesson 7.1’s inode supplying the pointers that reach them. That arrangement is a map. It says where every block lives. It says nothing about how a block gets there. This lesson follows one write all the way down: from the application’s call, through the kernel’s caches and drivers, onto the device queue, and finally under the arm of the disk. Two questions organise everything we will meet. First, what does the write meet on the way down — and at which level is it allowed to stop? Second, when many requests wait together at the bottom, who decides the order in which the arm serves them? The first question is the write path. The second is disk scheduling. They meet at two places: the page cache above, the device queue below.',
  },
  {
    kind: 'para',
    text: 'Why do both questions matter? Because of speed — or the lack of it. The storage device is not a little slower than the processor. It is slower by a factor too big to hold in your head. We will price the factor exactly in the final section: roughly a quarter of a million, memory to disk. Picture carrying one cookie at a time across a very wide bridge. You would invent tricks. Keep a box of cookies on your side of the bridge, so nobody crosses for a single cookie. Save the crossings for later, and carry many cookies at once. Choose the best order for the trips. Every structure in this lesson is one of those tricks — the cache that intercepts the write, the write-back policy that delays it, the read-ahead that anticipates the read, the scheduler that orders the queue. The rule behind them all is the same. Never cross the chasm when you can avoid it. When you must cross, cross in the best order, carrying as much as possible per trip.',
  },
  {
    kind: 'para',
    text: 'This lesson also closes a circle. Two chapters ago, Lesson 6.2 built virtual memory — page tables, dirty bits, the pretend game of an address space far larger than physical memory — on a backing store we never inspected. This chapter owns that store. The meeting point is the **page cache**: the shelf where a frame of memory and a block of a file become the same object, where 6.2’s page tables and this chapter’s files shake hands. Hold one more thread as we descend. When the kernel delays a write to be fast, what happens if the power fails before the delay ends? That gap is the crash window, and it is the entire subject of Lesson 7.4. This lesson opens the window. The next one installs the glass.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The write path in one sentence',
    text: 'A write is a promise the cache makes instantly and the disk keeps eventually. In five-year-old words: you tell your friend you will bring the toy tomorrow — saying it takes a second, fetching it takes a night. Everything in this lesson is about how fast the promise can be made. Everything in Lesson 7.4 is about what must be true when the keeping is interrupted.',
  },
  {
    kind: 'heading',
    text: 'The I/O stack: the ladder the request walks down',
  },
  {
    kind: 'para',
    text: 'Start at the top, where you are. An application wants to save something, so it calls write — usually through a library wrapper — handing the kernel an open file handle, a pointer to the buffer holding the data, and the number of bytes to move. That is the entire request as the application sees it: direction, target, source, length. From there the request walks down a ladder of six levels, and at each level the operating system adds what the level below needs. The census, top to bottom, is worth memorising as a single line:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'the application — the one who asks: it issues the read or the write;',
      'the system call — the kernel’s front door: parameters checked, the trap into kernel mode taken;',
      'the page cache — the intercept: most requests stop right here;',
      'the block and device drivers — they turn file requests into block requests and speak each device’s own dialect;',
      'the device controller — the little processor on the device’s side of the bus, told what to do through its registers;',
      'the device — the platter itself, where an arm must really travel.',
    ],
  },
  {
    kind: 'para',
    text: 'First, a word about the wires, because the last two levels sit at the two ends of them. A device attaches at a **port** — its own docking spot. When several devices share one set of wires under a rigidly defined message protocol, the shared wires are a **bus** — the one street every delivery must drive down. A typical machine has a fast system bus (PCIe, organised into lanes) connecting the processor-memory complex to the quick controllers, and a slower expansion bus for keyboards and serial ports; four disks may hang off one SAS controller in a daisy chain that behaves as a bus. Every byte must take that road. That is why the DMA story near the end of this section is a story about who is allowed to drive on it.',
  },
  {
    kind: 'para',
    text: 'The second level is the kernel’s front door — and its border checkpoint too. The system-call layer checks the papers: is the handle open, is the buffer address valid, is the count sane. Then it runs the trap instruction that switches the CPU into kernel mode; Lesson 6.2 met this mechanism as the software interrupt. Notice one small fact: a system call is given a relatively low interrupt priority — serving a device before its buffer overflows is more urgent than starting a request for an application. Everything below this line is privileged. I/O instructions are protected instructions. The controller’s registers — often mapped into the processor’s own address space — are guarded like any other kernel memory. A user process may not program a controller, full stop. If it could, any buggy or merely curious program could corrupt a disk. The ladder’s second level exists to make that impossible.',
  },
  {
    kind: 'para',
    text: 'The third level is the one this lesson is named for: the **page cache**, sitting in kernel memory, holding pages that are copies of file blocks — the computer’s school bag. It keeps your pages close, so you need not run to the store for every single one. On a read, if the wanted block is already there, the request is served on the spot and never descends further — reads are served from the cache on hits. On a write, the data lands here first, and the level below is told only later, at a moment of policy. How much later is the single biggest decision in the whole write path, and it gets its own section below. For now, fix the cache’s position on the ladder: above it the system-call layer, below it the drivers — and inside it, for a while, the only copy of your data the machine will admit to having.',
  },
  {
    kind: 'para',
    text: 'The fourth level splits into two helpers that work together. The generic block layer receives requests addressed to files and emits requests addressed to blocks — the translation that Lesson 7.2’s allocation methods made possible. The **device driver** is the kernel’s expert on one particular piece of hardware: it knows the controller’s command language, its queue depths, its bad-sector manners. Each device owns a wait queue — a line, like children waiting for one slide. And a device-status table tracks every device’s state — idle, busy, malfunctioning — together with the requests pending against it. Notice what this means: by the time a request reaches level four, it has joined a crowd. Which member of the crowd goes first is a decision, not an accident. That decision is disk scheduling, the subject of this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'The fifth level is the **device controller**: a processor in its own right, with microcode and private memory, sitting across the bus. The disk’s own controller board does its own prefetching, buffering and bad-sector remapping — a small operating system of its own. The host converses with it through four registers: data-in, which the host reads; data-out, which the host writes; status, in which the controller reports busy, ready or error; and control, through which the host starts commands. The classical handshake reads like a dance with very strict steps. The host waits for the busy bit to clear. It writes a byte into data-out and sets the command-ready bit. The controller notices, sets busy, moves the byte, then clears command-ready and busy again. If the host simply spins in a loop reading the status register, that is **polling** — three instruction cycles per check. That is cheap when the device answers quickly. It is ruinous when the device is a disk that takes milliseconds per request while useful work waits.',
  },
  {
    kind: 'para',
    text: 'Which is why completion is announced, not awaited. The processor has an **interrupt**-request line, sensed between instructions; when a controller asserts it, the CPU saves state, jumps through the interrupt vector — a table of handler addresses, like a phone list of who to call — to the handler for that device, and later resumes exactly where it left off. Priorities matter: high-priority interrupts can preempt low ones. Kernels commonly split the work in two. The urgent part — record the status, clear the device, start the next pending I/O — runs immediately. The merely necessary part — copy the data out to the waiting process, wake it — runs later at lower priority. Lesson 6.2’s page fault is this same machinery in different clothes: the fault suspends the process, the handler schedules the page-in, and a second process runs while the device works. An I/O completion is the mirror image — the interrupt carries the news that the wait is over, and the waiter goes back on the ready queue. This happens constantly: a quiet desktop counts tens of thousands of interrupts in ten seconds, and a loaded server counts hundreds of thousands per second.',
  },
  {
    kind: 'figure',
    caption:
      'The I/O stack as a ladder: an application’s write walks down through the system-call layer, the page cache and the block/device drivers, to the device controller and the device itself. The completion interrupt (amber) climbs back up. The dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end.',
    svg: os73IoStackSvg(),
  },
  {
    kind: 'para',
    text: 'One more actor completes the stack. For a device that moves whole blocks, feeding the controller one byte per register write would burn a general-purpose CPU on courier duty — that is **programmed I/O**, and on a disk it is precisely as wasteful as it sounds. Picture the fastest runner in the school sent to carry one sheet of paper at a time, all day long. The cure is **DMA (direct memory access)**. The driver writes a small command block into memory — a pointer to the source, a pointer to the destination, a count of bytes — and hands the DMA controller that block’s address. From then on the DMA controller runs the memory bus itself, seizing bus cycles one at a time (stealing them, in the honest phrase — the CPU keeps executing as long as its working set sits in its caches, merely finding the bus occasionally occupied). It moves the entire block without the CPU’s help. And when the last byte has crossed, it raises exactly one interrupt.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The DMA honesty',
    text: 'The controller moves the block without the CPU, then interrupts once. In five-year-old words: you hire a loader for the heavy boxes. You only tell him what goes where — he does all the carrying, and he knocks once on the door when the truck is empty. One knock per job, not one knock per box. Not one interrupt per byte, not a polling loop, not the application’s problem — the CPU’s entire involvement in a block transfer is a setup, a few stolen bus cycles, and a single wake-up call at the end.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'port / bus',
        def: 'the docking spot where a device attaches, and the shared set of wires (under a rigid message protocol) that several devices may share — the one road every byte must take.',
      },
      {
        term: 'device controller',
        def: 'the electronics that operate a port, a bus or a device; the disk’s controller is the little processor on the drive’s own board, told what to do through its registers.',
      },
      {
        term: 'device driver',
        def: 'the kernel module that knows one device’s dialect: it takes generic block requests and speaks the commands that device’s controller understands.',
      },
      {
        term: 'polling',
        def: 'busy-waiting on the controller’s status register — each check is cheap, but it ruins you when the device is slow and other work waits.',
      },
      {
        term: 'interrupt',
        def: 'the hardware door-knock: the mechanism by which a controller announces an event. The CPU senses the request line between instructions, saves state, and dispatches through the interrupt vector.',
      },
      {
        term: 'programmed I/O',
        def: 'the do-it-yourself way: the CPU itself carries the data through the controller’s registers, a byte or a word at a time.',
      },
      {
        term: 'DMA (direct memory access)',
        def: 'the offload: a DMA controller moves a whole block between memory and the controller across the bus, cycle-stealing from the CPU, and raises one single interrupt at the end.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The write path: where a write is allowed to stop',
  },
  {
    kind: 'para',
    text: 'Now follow one write down the ladder, and watch where it is allowed to stop. The census is short enough to memorise. A write lands in the page cache first. The target page is updated and marked **dirty**: changed in memory, owed to the disk — like a promise note pinned to the page. Reads are served from the cache on hits. The trip down to the platter is then a policy choice with two honest poles. **Write-through** pushes through to disk at each write: the call does not return success until the block is durable on the platter. **Write-back** flushes lazily: the call returns the moment the page is dirty in the cache, and the real transfer happens later — seconds later, perhaps, batched with its neighbours, at a moment of the kernel’s choosing.',
  },
  {
    kind: 'para',
    text: 'Write-through is the safe pole. A write that is acknowledged is already a durable write — a promise already kept — and its failure modes are boring in the best way. Databases buy this on purpose: the open call carries a flag asking for synchronous writes, because a database’s atomic transactions need data to reach stable storage in a demanded order — a demand whose full story is Lesson 7.4’s. But safe and slow travel together here. Every write pays the chasm in full — the seek, the rotation, the transfer — while the application waits. A workload that writes a hundred small records in a row buys a hundred round trips to the slowest component in the machine. One trip per record, with the CPU idling between them.',
  },
  {
    kind: 'para',
    text: 'The dirty mark itself is an old friend in new clothes. Lesson 6.2’s page-table entries carry a dirty bit meaning exactly this — the page has changed in memory and the backing store’s copy is stale. Lesson 7.1’s inode carries the timestamps and the block pointers — the metadata any eventual flush must respect. And when the page cache unifies with virtual memory, as it does on Linux, Solaris and Windows, the same physical frame plays all the roles at once — a file’s block, a process’s page, a cache entry — with one dirty bit telling the truth for all of them. That unification is close ahead. First comes the lazy pole of the policy, and the window it opens.',
  },
]

// ==================== seat 73 — part-os73-b.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 7.3 part b (all used in this file)              */
/* ------------------------------------------------------------------ */

function os73WriteBackPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const box = (x: number, y: number, w: number, fill: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
  const label = (x: number, y: number, t: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="#1e293b" font-size="11">${t}</text>`
  return `<svg viewBox="0 0 680 300" role="img" aria-label="Two panels contrast write-through and write-back for one write call: write-through passes through the page cache to the platter and returns only after the disk confirms; write-back marks the page dirty, returns immediately, and a lazy flush reaches the platter later — the gap between return and flush is the crash window that lesson 7.4’s journal closes." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">one write, two policies — the moment of return is the whole difference</text>
<rect x="16" y="36" width="316" height="226" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="174" y="56" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">write-through — safe, slow</text>
${box(94, 70, 160, '#e2e8f0')}
${label(174, 90, 'the write() call')}
${box(94, 118, 160, '#e2e8f0')}
${label(174, 138, 'page cache — passes through')}
${box(94, 166, 160, '#e2e8f0')}
${label(174, 186, 'the platter — confirmed')}
<line x1="174" y1="104" x2="174" y2="112" stroke="#7c3aed" stroke-width="2"/>
${head(174, 114, 0, 1, '#7c3aed')}
<line x1="174" y1="152" x2="174" y2="160" stroke="#7c3aed" stroke-width="2"/>
${head(174, 162, 0, 1, '#7c3aed')}
<polyline points="258,182 292,182 292,86 264,86" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
${head(258, 86, -1, 0, '#059669')}
<text x="174" y="232" text-anchor="middle" fill="#64748b" font-size="10.5">the call returns only after the platter confirms</text>
<text x="174" y="246" text-anchor="middle" fill="#64748b" font-size="10.5">— every write pays the chasm, every time</text>
<rect x="348" y="36" width="316" height="226" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="506" y="56" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">write-back — lazy, fast, honest risk</text>
${box(426, 70, 160, '#e2e8f0')}
${label(506, 90, 'the write() call')}
${box(426, 118, 160, '#e2e8f0')}
${label(506, 138, 'page cache — marked dirty')}
<circle cx="586" cy="118" r="9" fill="#7c3aed"/>
<text x="586" y="122" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">D</text>
${box(426, 166, 150, '#e2e8f0')}
${label(501, 186, 'the platter — eventually')}
<line x1="506" y1="104" x2="506" y2="112" stroke="#7c3aed" stroke-width="2"/>
${head(506, 114, 0, 1, '#7c3aed')}
<line x1="506" y1="152" x2="506" y2="160" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>
${head(506, 162, 0, 1, '#d97706')}
<text x="432" y="161" fill="#d97706" font-size="9">lazy flush</text>
<polyline points="422,134 398,134 398,86 414,86" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
${head(420, 86, 1, 0, '#059669')}
<line x1="636" y1="138" x2="636" y2="180" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(636, 136, 0, -1, '#dc2626')}
${head(636, 182, 0, 1, '#dc2626')}
<text x="628" y="156" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">the crash</text>
<text x="628" y="170" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">window</text>
<text x="506" y="232" text-anchor="middle" fill="#dc2626" font-size="10.5">a crash inside the window loses the dirty write</text>
<text x="506" y="246" text-anchor="middle" fill="#dc2626" font-size="10.5">— lesson 7.4’s journal closes it</text>
<text x="340" y="282" text-anchor="middle" fill="#334155" font-size="10">solid orange = the write descends · dashed teal = the call returns · dashed amber = the lazy flush · red = the crash window</text>
</svg>`
}

function os73StarvationWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const cx = (c: number) => 60 + 5.6 * c
  const cyls = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const reqs = [9, 12, 34, 58, 78]
  const ticks = cyls
    .map((c) => `<line x1="${cx(c).toFixed(1)}" y1="47" x2="${cx(c).toFixed(1)}" y2="57" stroke="#334155" stroke-width="1.2"/>`)
    .join('')
  const dots = reqs.map((c) => `<circle cx="${cx(c).toFixed(1)}" cy="52" r="3.5" fill="#d97706"/>`).join('')
  const nums = cyls
    .map((c) => `<text x="${cx(c).toFixed(1)}" y="70" text-anchor="middle" fill="#334155" font-size="10">${c}</text>`)
    .join('')
  const rows = [
    ['1', 'cylinder 34', '6', '56 away', '#1e293b'],
    ['2', 'cylinder 12', '22', '78 away', '#1e293b'],
    ['3', 'cylinder 9', '3', '81 away — the peak', '#dc2626'],
    ['4', 'cylinder 58', '49', '32 away', '#1e293b'],
    ['5', 'cylinder 78', '20', '12 away', '#1e293b'],
    ['6', 'cylinder 90', '12', 'served — the queue is empty', '#2563eb'],
  ]
  const seps = [106, 130, 156, 182, 208, 234, 260]
    .map((y) => `<line x1="70" y1="${y}" x2="610" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const table = rows
    .map(
      (r, i) =>
        `<text x="90" y="${124 + 26 * i}" fill="#1e293b" font-size="11">${r[0]}</text>` +
        `<text x="170" y="${124 + 26 * i}" fill="#1e293b" font-size="11">${r[1]}</text>` +
        `<text x="330" y="${124 + 26 * i}" fill="#d97706" font-size="11" font-weight="700">${r[2]}</text>` +
        `<text x="430" y="${124 + 26 * i}" fill="${r[4]}" font-size="11"${r[4] === '#1e293b' ? '' : ' font-weight="700"'}>${r[3]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 680 308" role="img" aria-label="The starvation witness: on the pinned queue with head at 40, SSTF’s greedy picks are 34, 12, 9, 58, 78 and finally 90 — although 90 arrived fourth of six. Its distance from the head grows from 50 to 56, 78 and 81 cylinders before shrinking to 32 and 12; under a sustained stream of nearer requests it would never be served." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the starvation witness — request 90 arrived fourth; SSTF serves it sixth</text>
<line x1="60" y1="52" x2="615" y2="52" stroke="#334155" stroke-width="1.5"/>
${ticks}
${dots}
<circle cx="${cx(90).toFixed(1)}" cy="52" r="4.5" fill="#dc2626"/>
<polygon points="284,46.5 289.5,52 284,57.5 278.5,52" fill="#059669"/>
${nums}
<text x="${cx(90).toFixed(1)}" y="38" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">90 — arrived 4th</text>
<text x="90" y="98" fill="#1e293b" font-size="11" font-weight="700">pick</text>
<text x="170" y="98" fill="#1e293b" font-size="11" font-weight="700">chosen (nearest)</text>
<text x="330" y="98" fill="#1e293b" font-size="11" font-weight="700">walked</text>
<text x="430" y="98" fill="#1e293b" font-size="11" font-weight="700">where 90 sits now</text>
${seps}
${table}
<text x="340" y="284" text-anchor="middle" fill="#dc2626" font-size="10.5">90 starts 50 cylinders away and drifts out to 81 while nearer requests keep winning the greed</text>
<text x="340" y="298" text-anchor="middle" fill="#dc2626" font-size="10.5">under a sustained middle-band stream the queue never drains — 90 is never served: starvation</text>
</svg>`
}

function os73FourSchedulersSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const X = (c: number) => 70 + 5.4 * c
  const gridC = [9, 12, 34, 58, 78, 90]
  const grid = gridC
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="90" x2="${X(c).toFixed(1)}" y2="528" stroke="#94a3b8" stroke-width="0.75" stroke-dasharray="1,6"/>`)
    .join('')
  const rulerC = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const ticks = rulerC
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="44" x2="${X(c).toFixed(1)}" y2="52" stroke="#334155" stroke-width="1.2"/>`)
    .join('')
  const nums = rulerC
    .map((c) => `<text x="${X(c).toFixed(1)}" y="64" text-anchor="middle" fill="#334155" font-size="10">${c}</text>`)
    .join('')
  const dots = [9, 12, 34, 58, 78, 90]
    .map((c) => `<circle cx="${X(c).toFixed(1)}" cy="48" r="3.5" fill="#d97706"/>`)
    .join('')
  const seps = [96, 204, 312, 420]
    .map((y) => `<line x1="36" y1="${y}" x2="644" y2="${y}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,4"/>`)
    .join('')
  const diamond = (y: number) => `<polygon points="286,${y - 5} 291,${y} 286,${y + 5} 281,${y}" fill="#059669"/>`
  const badge = (x: number, y: number, n: number, fill: string) =>
    `<circle cx="${x.toFixed(1)}" cy="${y}" r="7.5" fill="${fill}"/>` +
    `<text x="${x.toFixed(1)}" y="${y + 3.5}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${n}</text>`
  const walk = (top: number, seq: number[], color: string, dashedWrap: boolean): string => {
    const Y = (i: number) => top + 96 - 11 * i
    const pts = seq.map((c, i) => [X(c), Y(i)] as [number, number])
    const start = `<line x1="${pts[0][0].toFixed(1)}" y1="${Y(0)}" x2="${pts[1][0].toFixed(1)}" y2="${Y(1)}" stroke="${color}" stroke-width="2"/>`
    let body = ''
    for (let i = 1; i < pts.length - 1; i++) {
      const dash = dashedWrap && (seq[i] === 90) ? ' stroke-dasharray="6,4"' : ''
      body += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1]}" x2="${pts[i + 1][0].toFixed(1)}" y2="${pts[i + 1][1]}" stroke="${color}" stroke-width="2"${dash}/>`
    }
    const badges = seq
      .slice(1)
      .map((c, j) => badge(X(c), Y(j + 1), j + 1, color))
      .join('')
    return (
      diamond(Y(0)) + start + body + badges +
      `<line x1="70" y1="${top + 103}" x2="605" y2="${top + 103}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>`
    )
  }
  const lanes = [
    { top: 100, color: '#7c3aed', seq: [40, 12, 78, 9, 90, 34, 58], title: 'FCFS — the arrival order: 12 · 78 · 9 · 90 · 34 · 58', total: 'total 324' },
    { top: 208, color: '#d97706', seq: [40, 34, 12, 9, 58, 78, 90], title: 'SSTF — greed picks the nearest: 34 · 12 · 9 · 58 · 78 · 90', total: 'total 112' },
    { top: 316, color: '#2563eb', seq: [40, 58, 78, 90, 34, 12, 9], title: 'SCAN (up) — the elevator: up 58 · 78 · 90, down 34 · 12 · 9', total: 'total 131' },
    { top: 424, color: '#059669', seq: [40, 58, 78, 90, 9, 12, 34], title: 'C-SCAN — one-way: up 58 · 78 · 90, wrap to 0, up 9 · 12 · 34', total: 'total 84 charged' },
  ]
  const laneArt = lanes
    .map(
      (l) =>
        `<text x="70" y="${l.top + 16}" fill="#1e293b" font-size="11">${l.title}</text>` +
        `<text x="604" y="${l.top + 16}" text-anchor="end" fill="${l.color}" font-size="12.5" font-weight="700">${l.total}</text>` +
        walk(l.top, l.seq, l.color, l === lanes[3])
    )
    .join('')
  return `<svg viewBox="0 0 680 548" role="img" aria-label="Four disk-scheduling walks on one cylinder axis from 0 to 99: head starts at cylinder 40 with requests 12, 78, 9, 90, 34 and 58. FCFS follows arrival order for 324 cylinders; SSTF picks 34, 12, 9, 58, 78, 90 for 112; SCAN sweeps up through 58, 78, 90 then down through 34, 12, 9 for 131; C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34 for 84 charged cylinders." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">one queue, four walks — head at 40 · requests arrive 12, 78, 9, 90, 34, 58</text>
<line x1="70" y1="48" x2="605" y2="48" stroke="#334155" stroke-width="1.5"/>
${ticks}
${dots}
<polygon points="286,42.5 291.5,48 286,53.5 280.5,48" fill="#059669"/>
${nums}
<text x="286" y="36" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">head at 40</text>
<text x="340" y="80" text-anchor="middle" fill="#334155" font-size="10">amber dots = the six pending requests · teal diamond = the head starts at cylinder 40</text>
${seps}
${grid}
${laneArt}
<text x="568" y="377" fill="#2563eb" font-size="9.5" ${halo}>the turn at 90 —</text>
<text x="568" y="389" fill="#2563eb" font-size="9.5" ${halo}>no request above it</text>
<text x="330" y="472" text-anchor="middle" fill="#059669" font-size="9.5" ${halo}>wrap to 0 — the return services nobody</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — middle third: the write path (continued) + disk scheduling */
/* ------------------------------------------------------------------ */

export const blocks73b: Block[] = [
  {
    kind: 'para',
    text: 'Write-back is the fast pole — and the honest one. The call returns as soon as the page is dirty: microseconds of CPU work, none of it waiting on the platter. The flush happens later, in bulk. A kernel thread — the flusher — walks the dirty pages in batches. It sorts what it gathers so the arm moves once per region rather than once per page, and pays the chasm once for a whole neighbourhood of writes. A hundred small records become a few large, well-ordered transfers. But the price is printed on the label. Between the moment write() returns success and the moment the flush completes, the platter does not yet hold your data. If the power fails inside that gap, the dirty pages die in memory, and the file on disk is stale — possibly inconsistent with its own metadata: a size updated for data that never landed, or data landed with no size to name it. That gap is the crash window. It is not a corner case to mumble about. It is the single most consequential design trade in storage, the reason journals exist, and the whole subject of Lesson 7.4. Write-back is not a bug. It is a loan. Journals are the repayment insurance.',
  },
  {
    kind: 'para',
    text: 'Reads get the mirror-image treatment. A read that misses the cache must cross the chasm and wait. But the kernel suspects what you will ask next. **Read-ahead** is the prefetch: when a page is requested, the block layer also reads several subsequent pages and caches them, so the next sequential read hits in memory. For a file being read front to back, this turns a thousand small trips into a few large ones — and large transfers are exactly what the efficiency principles of the final section prescribe. The honest complement is free-behind: for a strictly sequential reader, the page just read will never be wanted again, so it is released rather than hoarded. Both directions of the path are managed by prediction, and prediction is the whole game.',
  },
  {
    kind: 'para',
    text: 'Now the unification — this is where Lesson 6.2 returns in earnest. A page cache uses virtual-memory machinery to cache file data as pages, not as file-system-shaped blocks. Several systems — Linux, Solaris and Windows — go further: they cache process pages and file pages in the same pool. That is **unified virtual memory**. Before unification, systems kept a buffer cache for block I/O and a separate page cache for mapped files — and a file touched both ways was cached twice. Double caching wastes memory on the second copy and wastes CPU cycles moving data between two pools that must never be allowed to disagree. After unification there is one pool, one copy, one replacement policy. Notice what this means physically: the frame holding a cached file page is the very frame a process’s page table can point at. Lesson 6.2’s mapped file and this chapter’s cached block are one object with two names. When a process maps a file and writes through the mapping, it is writing the page cache directly — and the dirty bit it sets is the same dirty bit the write() path sets.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One save, told from start to end',
    steps: [
      'Take a plain scene: an editor saves a 4-KB block to a file it has open, under the default policy — write-back.',
      'So, the call walks down the ladder: write() hands the kernel the handle, the buffer and the length; the system-call layer checks them and traps; the page cache finds the file’s page, copies the new bytes in, and marks the page dirty.',
      'Now, the call returns — success, in microseconds. Nothing has touched the platter. The dirty page is the only copy of the new bytes that exists anywhere.',
      'So, seconds later, the flusher gathers this page with its dirty neighbours. It sorts them so the arm sweeps once, and DMA carries them down: the controller moves each block without the CPU, then interrupts once per batch.',
      'Now, check the other road: under write-through, step three would instead have pushed the block through to the platter before returning — the same write, plus a seek, a rotation and a transfer, all spent waiting.',
      'Hence the honest summary: under write-back the write was fast because, for a while, it was only a promise. The platter caught up at the flusher’s convenience. And a power failure inside the gap is exactly the event Lesson 7.4’s journal is built to survive.',
    ],
    figures: [
      {
        caption:
          'One write, two policies. Write-through: the call returns only after the platter confirms — every write pays the chasm. Write-back: the call returns the moment the page is dirty; the lazy flush reaches the platter later. The red gap between them is the crash window Lesson 7.4 closes.',
        svg: os73WriteBackPanelSvg(),
      },
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'page cache',
        def: 'kernel memory holding pages that are copies of file blocks — the school bag: the level where reads hit and writes land.',
      },
      {
        term: 'dirty page',
        def: 'a cached page changed in memory while its backing block is now stale — a promise note: the flush owes the disk.',
      },
      {
        term: 'write-through',
        def: 'the policy that pushes every write through to the disk before the call may return: safe, and slow.',
      },
      {
        term: 'write-back',
        def: 'the policy that returns as soon as the page is dirty and flushes later, in batches: fast — and it opens the durability question Lesson 7.4 answers.',
      },
      {
        term: 'read-ahead',
        def: 'the prefetch: a requested page plus several pages after it are read and cached together, betting you will keep reading forward.',
      },
      {
        term: 'unified virtual memory',
        def: 'one cache pool holding both process pages and file pages, so a mapped file and a read file share a single copy — Lesson 6.2 and this chapter meeting in one frame.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Disk scheduling: one queue, four walks, four prices',
  },
  {
    kind: 'para',
    text: 'Back down at level four of the ladder: the crowd. When many processes read and write at once, requests pile up on each device’s wait queue — a line at the one water tap. On a hard disk, the order they are served changes how far the arm travels. HDD access time has three parts: the **seek time** (the arm moving to the cylinder), the **rotational latency** (the platter turning the wanted sector under the head), and the transfer itself. The scheduler attacks the seek term — the largest, and the only one queue ordering can control; rotational position is hidden inside the drive and usually left alone. Modern drives do not even expose real cylinder numbers: the kernel sees logical block addresses and assumes, roughly, that nearby LBAs mean nearby physical locations — a good-enough approximation that keeps all of this arithmetic alive.',
  },
  {
    kind: 'para',
    text: 'Now meet our own queue — we will walk it four ways. The head rests at cylinder 40. Six requests arrive, in this order: 12, 78, 9, 90, 34, 58. Number the platter’s cylinders 0 to 99 for the picture. Same six requests. Four service orders. Four very different totals.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four walks, worked out',
    steps: [
      'Take FCFS first — the do-nothing policy: serve strictly in arrival order — 12, 78, 9, 90, 34, 58.',
      'So, walk the legs: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, 34 to 58 is 24 — the total is 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders.',
      'Now SSTF — shortest seek time first: at each moment, serve whichever request is nearest the head. From 40 the nearest is 34 (6 away); from 34 it is 12 (22); from 12, 9 (3); from 9, 58 (49); from 58, 78 (20); from 78, 90 (12). Total: 6 + 22 + 3 + 49 + 20 + 12 = 112.',
      'Now SCAN, moving up — the elevator: sweep one direction, serving as you go, then reverse. Up from 40: 58, 78, 90. Nothing waits above 90, so the arm turns and walks down: 34, 12, 9. Total: 50 up + 81 down = 131.',
      'Now C-SCAN — service upward only. Up from 40 through 58, 78, 90; wrap to 0 without servicing anybody; then rise through 9, 12, 34. The ledger charges the two serving sweeps — 50 up, then 34 up from zero — for a total of 84. The return flight books nothing.',
      'Check the pattern the four numbers print: SSTF 112 < SCAN 131 < FCFS 324, with C-SCAN’s 84 charged under its one-way convention. Order alone cut the travel by nearly two-thirds. That is the whole trick.',
      'Hence the punchline every examination wants: same queue, same disk, same arm — the service order IS the performance.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'One cylinder axis (0 to 99), four walks, one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS zigzags in arrival order for 324 cylinders. SSTF’s greed (34, 12, 9, 58, 78, 90) walks 112. SCAN sweeps up through 58, 78, 90, then down through 34, 12, 9, for 131. C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34, for 84 charged cylinders.',
    svg: os73FourSchedulersSvg(),
  },
  {
    kind: 'para',
    text: 'Read the spread slowly, because each number is a character study. FCFS at 324 is fairness without thought. No request jumps the queue — and the arm pays for the principle by thrashing. The run from 78 down to 9 and back up to 90 is a wild cross-platter commute that serving 9 and 90 together would have avoided. SSTF at 112 is greed: at every single moment it does the locally cheapest thing, and on this queue the greed happens to be nearly globally kind. SCAN at 131 is the elevator. It gives up a little total travel compared to greed, and buys something no greedy policy can make: everyone in the building gets served when the arm comes by. C-SCAN’s charged 84 comes with an asterisk worth printing. The return sweep from 90 back to 0 crosses 90 cylinders while servicing nobody. Charge the return, and the arm has physically travelled 50 + 90 + 34 = 174 cylinders — more than double the charged 84. The uniform wait is bought with a long empty flight. The convention that books only the serving sweeps is the usual examination ledger, and it is the one our 84 pins.',
  },
  {
    kind: 'table',
    caption: 'The four-scheduler score sheet on our queue (head at 40; requests arrive 12, 78, 9, 90, 34, 58).',
    head: ['policy', 'service order', 'total cylinders', 'character'],
    rows: [
      ['FCFS', '12 · 78 · 9 · 90 · 34 · 58', '324', 'fair without thinking — and the arm thrashes'],
      ['SSTF', '34 · 12 · 9 · 58 · 78 · 90', '112', 'greed: fewest cylinders, longest faces'],
      ['SCAN (up)', '58 · 78 · 90 · 34 · 12 · 9', '131', 'the elevator — one direction, then the other'],
      ['C-SCAN', '58 · 78 · 90 · 9 · 12 · 34', '84 charged', 'one-way service — the same wait for everyone'],
    ],
  },
  {
    kind: 'para',
    text: 'The SSTF number hides a debt. On our queue, the request at 90 arrived fourth of six and was served sixth of six — the greed walked away from it three times over before it ever turned back. Worse: while nearer requests kept winning, 90’s distance from the head grew. The arm’s pursuit of local bargains took it steadily further from the far request. If the middle of the platter keeps feeding the queue — and on a busy system, it does — the far request can wait indefinitely. SSTF can starve far requests; that is the closest-first greed’s price. None of the others has this failure by design. FCFS serves strictly in order. SCAN’s sweep is a promise that the arm will pass your way. C-SCAN’s one-way loop with the wrap is the same promise made uniform — everyone waits at most one revolution of the policy. Absolute fairness is still not guaranteed under crushing load, which is why real kernels added aging on top: Linux’s deadline scheduler kept separate read and write queues (reads prioritised, because processes block on reads far more often than on writes), sorted by logical block order, and switched to any request older than a configured age — about half a second by default.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The starvation, watched live',
    steps: [
      'Take request 90 from our queue: it arrives fourth, in the arrival order 12, 78, 9, 90, 34, 58.',
      'So, at the start the head sits at 40, and 90 lies 50 cylinders away — the farthest of the six.',
      'Now, watch the greed pick: 34 (6 away), then 12 (22), then 9 (3). After each pick, 90’s distance reads 56, then 78, then 81. The far request is getting farther — backwards!',
      'Now, 58 (49 away) and 78 (20) win next — 90 shrinks to 32, then to 12. Only when the queue has drained does the greedy picker finally walk to 90.',
      'Check the ledger: 90 waited through five services that each looked cheaper. Its wait had no bound except the queue going dry.',
      'Hence the honesty: had anything kept arriving nearer the middle, 90 would still be waiting. The greed is a policy, and starvation is its price. On an SSD none of this drama exists: no arm, no seek, no starvation geometry — the scheduler degenerates.',
    ],
    figures: [
      {
        caption:
          'The SSTF walk as a score sheet of greed: each row is one pick (chosen, cylinders walked) beside request 90’s current distance — 50 at the start, drifting out to 81 while nearer requests win, until the queue drains and 90 is finally served sixth of six.',
        svg: os73StarvationWitnessSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two refinements close the census. LOOK is SCAN with the empty ride removed: the arm goes only as far as the last request in its current direction and turns there — it looks before it travels to the edge. On our queue the SCAN walk already turned at 90 because nothing lay above it, so SCAN and LOOK coincide at 131. Had a request waited at 95, pure SCAN would have ridden past it to the edge and back, while LOOK would have turned at 95 — the refinement never pays for cylinders no request asked to reach. C-LOOK applies the same trim to C-SCAN’s sweep. And then comes the honest admission that retires the whole subject: none of this arithmetic applies to a solid-state device. An SSD has no seek arm — from the scheduler’s point of view every logical block is equally far. The seek-minimising game has no board to play on, and the scheduler degenerates: NVM devices commonly use a simple FCFS policy, with merging of adjacent requests (Linux’s NOOP scheduler was built exactly so). Reads on flash cost about the same wherever they land. Writes do not — erase blocks, wear and garbage collection make write service time uneven — so some solid-state schedulers merge only adjacent writes and leave reads in FCFS order. The gap between the device classes is not subtle. An HDD manages hundreds of input-output operations per second. An SSD manages hundreds of thousands. Scheduling matters exactly where the mechanics does.',
  },
  {
    kind: 'algorithm',
    title: 'SSTF — the closest-first greed',
    lines: [
      { code: 'queue Q = {12, 78, 9, 90, 34, 58};  head c = 40;  total = 0' },
      { code: 'while Q is not empty:' },
      { code: '    r = the request in Q minimising |r − c|', note: 're-decided from the head’s new position after every service' },
      { code: '    total = total + |r − c|;  c = r;  remove r from Q', note: 'on the pinned queue: 34, 12, 9, 58, 78, 90 — total 112' },
    ],
    note: 'The greed is local: nothing in the loop guarantees that every request is ever picked — that is the starvation hole, and the reason the elevator policies exist.',
  },
  {
    kind: 'formula',
    name: 'HDD access time',
    latex: 't_{\\text{access}} = t_{\\text{seek}} + t_{\\text{rot}} + t_{\\text{transfer}}',
    note: 'the scheduler attacks the seek term — the largest part, and the only one queue ordering controls.',
  },
  {
    kind: 'formula',
    name: 'Total head movement of a service order',
    latex: '\\sum_{i=0}^{n-1} \\left| c_{i+1} - c_i \\right|',
    note: 'c₀ is the head’s start; the four policies differ only in the order they visit the same six requests.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: this arithmetic is a repeat mark',
    text: 'The disk-scheduling walk is one of the most reliably numerical questions in the systems syllabus: you get a head position and a request list, and you compute the total head movement under FCFS, SSTF, SCAN and C-SCAN. The totals 324, 112, 131 and 84 on our queue are the pattern to internalise. The traps are conventional, so learn the conventions: charge both sweeps for SCAN (50 up + 81 down); SSTF is re-decided after every service, never sorted once; C-SCAN’s return sweep is usually left uncharged or charged whole — say which convention you use; and LOOK turns at the last request, not the disk edge, so on a queue with nothing beyond the extreme request, SCAN’s total is LOOK’s total.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'seek time',
        def: 'the arm’s trip to the wanted cylinder — the thing disk scheduling exists to make small.',
      },
      {
        term: 'rotational latency',
        def: 'the platter’s spin bringing the wanted sector under the head; usually left unscheduled, because the drive hides the rotational position.',
      },
      {
        term: 'FCFS',
        def: 'first come, first served: fairness without thought, and a thrashing arm — 324 cylinders on our queue.',
      },
      {
        term: 'SSTF',
        def: 'shortest seek time first: serve the nearest request next — fewest cylinders here (112), but it can starve the far ones.',
      },
      {
        term: 'SCAN',
        def: 'the elevator: sweep one direction, serving as you go, then turn around; LOOK is the trim that turns at the last request instead of the edge — 131 on our queue, where SCAN and LOOK coincide.',
      },
      {
        term: 'C-SCAN',
        def: 'circular SCAN: serve only while moving one way, wrap to the start, repeat — everyone waits about the same, paid for with an empty return flight (84 charged here).',
      },
    ],
  },
]

// ==================== seat 73 — part-os73-c.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builder — seat 7.3 part c (used in this file)                   */
/* ------------------------------------------------------------------ */

function os73LatencyChasmSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const decades = [
    ['1 ns', 40],
    ['10 ns', 67.3],
    ['100 ns', 94.5],
    ['1 µs', 121.8],
    ['10 µs', 149.1],
    ['100 µs', 176.4],
    ['1 ms', 203.6],
    ['10 ms', 230.9],
    ['100 ms', 258.2],
    ['1 s', 285.5],
    ['10 s', 312.7],
    ['100 s', 340],
  ]
  const ruler =
    `<line x1="120" y1="40" x2="120" y2="340" stroke="#334155" stroke-width="1.5"/>` +
    decades
      .map(
        (d) =>
          `<line x1="114" y1="${d[1]}" x2="126" y2="${d[1]}" stroke="#334155" stroke-width="1.2"/>` +
          `<text x="108" y="${Number(d[1]) + 3}" text-anchor="end" fill="#334155" font-size="9.5">${d[0]}</text>`
      )
      .join('')
  const tiers = [
    { y: 64.6, name: 'L2 cache — 8 ns', note: 'the CPU’s own pocket' },
    { y: 88.5, name: 'main memory — 60 ns', note: 'the page cache lives here' },
    { y: 236.0, name: 'HDD access — 15 ms', note: 'seek + rotation: 15,000,000 ns' },
    { y: 334.2, name: 'tape access — 60 s', note: 'the cold archive' },
  ]
  const tierArt = tiers
    .map(
      (t) =>
        `<line x1="120" y1="${t.y}" x2="148" y2="${t.y}" stroke="#2563eb" stroke-width="2"/>` +
        `<text x="156" y="${t.y - 1}" fill="#1e293b" font-size="12" font-weight="700">${t.name}</text>` +
        `<text x="156" y="${t.y + 13}" fill="#64748b" font-size="10">${t.note}</text>`
    )
    .join('')
  const bracket = (y1: number, y2: number) =>
    `<line x1="470" y1="${y1}" x2="470" y2="${y2}" stroke="#7c3aed" stroke-width="1.5"/>` +
    head(470, y1 - 2, 0, -1, '#7c3aed') +
    head(470, y2 + 2, 0, 1, '#7c3aed')
  return `<svg viewBox="0 0 680 384" role="img" aria-label="A logarithmic ladder of access latency: L2 cache at 8 nanoseconds, main memory at 60 nanoseconds, hard-disk access at 15 milliseconds, and tape at 60 seconds. The memory-to-disk step alone is a factor of 250,000 — at human scale, if one memory access took a second, one disk access would take about 2.9 days; disk to tape is another factor of 4,000." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the latency chasm — a logarithmic ladder of one machine’s speeds</text>
${ruler}
${tierArt}
${bracket(72, 84)}
<text x="480" y="81" fill="#7c3aed" font-size="11" font-weight="700">×7.5</text>
${bracket(96, 228)}
<text x="480" y="150" fill="#7c3aed" font-size="13" font-weight="700">×250,000</text>
<text x="480" y="166" fill="#64748b" font-size="10">memory to disk</text>
<text x="480" y="182" fill="#64748b" font-size="9.5">human scale: if memory took 1 s,</text>
<text x="480" y="196" fill="#64748b" font-size="9.5">one disk access takes about 2.9 days</text>
${bracket(244, 326)}
<text x="480" y="278" fill="#7c3aed" font-size="13" font-weight="700">×4,000</text>
<text x="480" y="294" fill="#64748b" font-size="10">disk to tape</text>
<text x="340" y="370" text-anchor="middle" fill="#059669" font-size="11">the page cache exists because the chasm does — a cache hit never crosses it</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — last third: the performance ledger, the close, quiz, exercises */
/* ------------------------------------------------------------------ */

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The performance ledger: how slow is slow?',
  },
  {
    kind: 'para',
    text: 'Every trick in this lesson answers one measurement — so here is the measurement. Take a representative ledger of one machine’s floors. The L2 cache answers in about 8 nanoseconds. Main memory answers in about 60. A hard-disk access takes about 15 milliseconds. A tape robot takes about 60 seconds. On a straight ruler these are not four points on one line — they are four different worlds. So the honest picture is logarithmic, each rung a factor of ten. The step from memory to disk is a factor of 250,000, and it deserves a human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days. That is how long you would wait for a letter. The step from disk to tape is another factor of 4,000, which at the same scale is decades. This is the latency chasm, and it is the reason the page cache exists: a cache hit answers from the 60-nanosecond floor and never crosses at all.',
  },
  {
    kind: 'para',
    text: 'The chasm also prices the ladder itself. A blocking write is not one action — it is a chain of costly steps. The system call and its trap. The copy from the application’s buffer into the page cache. The context switch that moves the writer from the run queue onto the device’s wait queue. The driver’s work. The DMA transfer with its stolen cycles. The interrupt and its handler. The signal back up through the kernel. The move from the wait queue to the ready queue. The dispatch back onto a CPU. Each copy and each switch is processor time that moves no data. Each interrupt is a state save, a handler and a state restore. A single 4-KB write is cheap. A thousand small writes per second make the overhead itself the workload. The efficiency principles write themselves, and they read like a summary of the whole subsystem:',
  },
  {
    kind: 'list',
    items: [
      'fewer context switches and state changes per transfer;',
      'fewer copies of the data between buffers on its way through;',
      'a lower interrupt rate — larger transfers, smarter controllers, batching;',
      'more happening at once — let DMA controllers and channels do the copying while the CPU computes;',
      'move work that never changes down into the hardware, where it runs alongside the processor;',
      'keep the CPU, the memory, the buses and the devices in balance — an overload anywhere idles everything else.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice how this lesson’s structures carry out those principles one by one. The page cache removes trips — a hit never crosses. Write-back batches trips — many dirty pages, one flight. Read-ahead loads trips — one crossing carries many future pages. The scheduler shortens trips — the arm sweeps once through a neighbourhood instead of once per request. DMA removes the CPU from trips — the block crosses without it. And the last honesty: caching has limits. Stream a movie file larger than the cache, and the I/O settles at raw drive speed no matter what the kernel does. The cache is a bet on reuse and locality, and a long cold stream is the bet losing. Even the small-transfer intuition inverts at scale. Writes are more nearly asynchronous than reads, so small writes feel faster than small reads. But for large transfers an HDD reads faster than it writes, and the ledger turns upside down again.',
  },
  {
    kind: 'heading',
    text: 'The close: the window write-back leaves open',
  },
  {
    kind: 'para',
    text: 'Here is the write path in one breath. The call walks down the ladder. The page cache intercepts it. The page turns dirty. write() returns on the kernel’s promise. The queue below orders the arm’s day. The flusher redeems the promise in batches. DMA carries the blocks. The interrupt closes the loop. Two honest numbers to keep. First, SSTF 112 < SCAN 131 < FCFS 324 on our six-request queue — order alone nearly cut the arm’s travel by two-thirds. Second, a factor of 250,000 between memory and disk — which is why every level of the machine conspires to avoid the crossing, and why the few unavoidable crossings are scheduled, batched and offloaded with such care.',
  },
  {
    kind: 'para',
    text: 'And one honest window remains open. Write-back’s speed is a loan against the platter. A crash before the flush forfeits the loan mid-repayment: dirty pages die in memory, the file’s data and its metadata can disagree, and the disk is left telling a story nobody authorised. That window is not a flaw to patch quietly. It is the defining problem of storage reliability, and the next lesson walks straight at it. Lesson 7.4 builds the journal: the write-ahead log, the commit record, the idempotent replay — the machinery that lets the kernel be lazy and honest at the same time.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A blocking write of one 4-KB block has reached the device driver. The driver programs the controller and returns. Which statement honestly describes how the block crosses, and how the kernel learns the transfer is done?',
        options: [
          'The CPU executes a tight polling loop, feeding the controller one byte at a time through the data-out register until the whole block has moved.',
          'The DMA controller moves the block, and the kernel learns of completion by polling the busy bit once every millisecond.',
          'The CPU is interrupted once for every byte transferred, so 4,096 interrupts signal the block’s arrival.',
          'The DMA controller moves the whole block across the bus without the CPU — stealing bus cycles as it goes — and raises exactly one interrupt when the transfer completes.',
          'The application itself copies the block from its own buffer into the controller’s registers and then signals the kernel directly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the DMA honesty: once the driver has written the command block (source, destination, count), the DMA controller runs the memory bus itself and moves the block without the CPU — cycle stealing slows the processor only slightly — and a single interrupt announces the end of the whole transfer. One knock on the door, per job. Option 0 describes programmed I/O, the byte-at-a-time courier duty DMA was invented to eliminate; it is the wasteful path, not the honest one. Option 1 keeps the polling burden the interrupt exists to remove — polling the busy bit every millisecond burns exactly the cycles the offload saved. Option 2 multiplies the overhead a thousand-fold: one interrupt per byte is the opposite of the design; the whole point is one wake-up call per block. Option 4 breaks the ladder: I/O instructions are privileged, the controller’s registers are kernel-guarded, and an application can never program a controller — that is what the system-call layer exists to prevent.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. FCFS serves them strictly in arrival order. What is the total head movement?',
        options: [
          '324 cylinders — the six legs are 28, 66, 69, 81, 56 and 24.',
          '174 cylinders — the wrap-inclusive count on this queue.',
          '131 cylinders — 50 up to the highest request, then 81 down.',
          '112 cylinders — the closest-first greed’s total.',
          '300 cylinders — the six legs summed with the final 24-cylinder leg dropped.',
        ],
        answer: 0,
        explain:
          'Option 0 walks the arrival order honestly: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, and 34 to 58 is 24. The sum is 28 + 66 + 69 + 81 + 56 + 24 = 324. Option 1, 174, is a different policy’s number — it is C-SCAN’s travel when the empty return sweep is charged (50 up + 90 wrap + 34 up), so it answers a question that was not asked. Option 2 quotes SCAN’s elevator total (50 up to 90, then 81 down to 9), which serves in sweeps, not in arrival order. Option 3 quotes SSTF’s greedy total (34, 12, 9, 58, 78, 90), which re-decides at every step. Option 5 is the classic dropped-leg slip: 28 + 66 + 69 + 81 + 56 is 300, and forgetting the final 34-to-58 hop loses the last 24 cylinders.',
      },
      {
        q: 'An application calls write() on a file, and the call returns success right away. Under a pure write-back policy, where is the data at that instant — and what has not yet happened?',
        options: [
          'It is safely on the platter — write-back means the disk confirms the write before the call returns.',
          'It is only in the controller’s track cache; main memory never sees it.',
          'It is still solely in the application’s buffer; the kernel copied nothing.',
          'It is nowhere — write-back discards the data and re-requests it from the application at flush time.',
          'It is in the page cache, marked dirty — the disk has not been touched, and a later flush (or a crash) decides what the platter sees.',
        ],
        answer: 4,
        explain:
          'Option 4 is the write path census: a write lands in the page cache first — the page is updated and marked dirty, changed-in-memory and owed to the disk — and write-back returns the instant that marking is done. The durable copy arrives only when the flusher later redeems the batch (or never, if a crash gets there first). Option 0 describes write-through, the other pole of the trade — the very difference between the policies is whether the platter must confirm before the call returns. Option 1 places the data one floor too low: the controller’s cache sees the block only when the flush fires; at return time nothing has crossed the bus. Option 2 forgets the copy: the kernel did take the bytes into the page cache — the dirty page is that copy, which is precisely why the call may honestly report success. Option 3 invents a discard that never happens: nothing is thrown away, the dirty page holds the data until the flush — the risk is a crash inside the window, not a policy of losing writes by design.',
      },
      {
        q: 'On our queue (head at 40), the SCAN walk totals 131 cylinders: up through 58 and 78 to 90, then down through 34, 12, 9. The arm turned around at cylinder 90, the highest pending request. What does that reveal?',
        options: [
          'The walk is actually C-SCAN — 90 must be the disk’s outer edge, and the arm wrapped around to 0.',
          'On this queue SCAN coincides with LOOK: the turn happens at the last request (90), not the disk edge — so 131 is LOOK’s total too, and a pure edge-riding SCAN would pay more.',
          'SCAN services requests in one direction only; the downward pass proves the direction flipped, so this cannot be SCAN.',
          'SCAN starves the request at 90 — sitting at the turn point, it is served last of all.',
          'SCAN’s total counts the wrap-around return from 90 to 0 as uncharged travel.',
        ],
        answer: 1,
        explain:
          'Option 1 is the LOOK refinement: LOOK turns at the last request in the direction of travel instead of riding to the disk edge. Since nothing waits above 90, the two policies turn in the same place — both total 50 up plus 81 down, 131. Had the edge lain beyond 90 (or a request waited at 95), pure SCAN would pay cylinders that LOOK refuses. Option 0 mislabels the walk: C-SCAN never reverses to service — it wraps and serves one way only — while this walk serves both up and down; nothing in the queue says 90 is the edge, only that it is the highest request. Option 2 forgets what the elevator is: SCAN is one direction, then the other — the turn is the algorithm, not evidence against it. Option 3 is doubly wrong: 90 is served at the top of the sweep, the third service, not last — and the starvation reputation belongs to SSTF’s greed, not to the sweep’s guarantee. Option 4 attaches C-SCAN’s convention to the wrong policy: SCAN charges both of its sweeps (that is exactly the 50 + 81 = 131); it is C-SCAN whose empty return goes uncharged.',
      },
      {
        q: 'Two honest admissions close the scheduling census. Which pair is the right one?',
        options: [
          'SCAN is the policy that starves far requests; SSDs require SCAN because flash has no request queue.',
          'FCFS starves far requests by always serving middle cylinders first; SSDs use SSTF to avoid seeks.',
          'SSTF can starve far requests when a stream of near ones keeps arriving; on an SSD the whole discipline degenerates — there is no seek arm, and simple FCFS with merging is the common choice.',
          'C-SCAN starves far requests by construction; SSDs need C-SCAN’s one-way sweep to level wear.',
          'No scheduling policy starves requests on an HDD; SSDs cannot schedule I/O at all.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census, both halves. SSTF’s closest-first greed serves whatever is nearest, so a sustained stream of middle-band arrivals keeps beating a far request, whose wait then has no bound — our own 90, arrived fourth and served sixth, is the small-scale witness. And on an SSD the seek arm does not exist: every logical block is equally far, the seek-minimising game has no board, and NVM devices commonly fall back to simple FCFS with adjacent-request merging (Linux’s NOOP is the named example). Option 0 inverts the design: SCAN is the anti-starvation elevator — its sweep guarantees the arm passes your way — and SSDs require nothing of the sort. Option 1 picks the one policy with no starvation at all: FCFS serves strictly in order; its fault is a thrashing arm (324 cylinders on our queue), not hunger. Option 3 blames the policy built precisely for the uniform wait — C-SCAN’s one-way service with the wrap exists to equalise the queue — and its SSD claim confuses queue order with wear levelling, which is the flash controller’s internal business, not the scheduler’s. Option 4 is wrong in both clauses: SSTF starves on HDDs, and SSDs certainly schedule — just degenerately, which is a different honesty.',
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
            q: 'Name, in order, the six levels a write passes through, from the application’s call to the platter. Then say where the DMA bypass and the completion interrupt sit beside that ladder.',
            solution: [
              'Take the census from the top: the application asks for the write; the system-call layer checks the parameters and traps into kernel mode.',
              'So, next comes the page cache — the intercept, where reads hit and writes land as dirty pages.',
              'Now, below it, the block and device drivers keep each device’s queue and speak each controller’s dialect.',
              'Now, the device controller — the registers the driver programs — and last of all the device itself: the platter and the arm.',
              'Check the two side-paths: the DMA bypass runs between memory and the controller, crossing the ladder without the CPU; the completion interrupt climbs from the controller, through the interrupt vector, to the handler that wakes the waiter.',
              'Hence the ladder: application → system call → page cache → block and device drivers → controller → device, with DMA underneath and the interrupt coming back up.',
            ],
            answer:
              'application → system call → page cache → block / device drivers → controller → device; DMA bypasses the CPU between memory and controller, and one interrupt climbs back on completion.',
          },
          {
            q: 'An editor saves a 4-KB block to a file. Tell the block’s story under write-through, then under write-back — and name the window write-back opens.',
            solution: [
              'Take the write under write-through: the call walks down, the page cache passes the data through, and the platter confirms before write() returns — every write pays the chasm in full.',
              'So, under write-back the same write stops at the cache: the page is marked dirty and the call returns at once, in microseconds.',
              'Now, the flusher later gathers the dirty page with its neighbours, sorts them so the arm sweeps once, and DMA carries them down — the controller moves each block without the CPU, then interrupts once.',
              'Check the risk honestly: between the return and the flush, the only copy of the new bytes lives in memory — that gap is the crash window.',
              'Hence the trade: write-through buys durability at chasm prices; write-back buys speed with a window — and Lesson 7.4’s journal is what closes the window without giving the speed back.',
            ],
            answer:
              'Write-through: cache passed through, platter confirms before return. Write-back: dirty page, immediate return, lazy batched flush later — the gap between return and flush is the crash window.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A second disk queue, walked cold: the head rests at cylinder 26 when requests arrive in the order 88, 4, 52, 30, 70, 14. Work out the FCFS total. Then walk SSTF greedily and work out its total.',
            solution: [
              'Take the fresh queue: head at 26; requests in arrival order 88, 4, 52, 30, 70, 14.',
              'So, FCFS walks the arrival order: 26 to 88 is 62, 88 to 4 is 84, 4 to 52 is 48, 52 to 30 is 22, 30 to 70 is 40, and 70 to 14 is 56.',
              'Now, sum the legs: 62 + 84 + 48 + 22 + 40 + 56 = 312 cylinders — the fair, thrashy total.',
              'Now, SSTF re-decides after every service: from 26 the nearest is 30 (4 away); from 30 it is 14 (16); from 14, 4 (10); from 4, 52 (48); from 52, 70 (18); from 70, 88 (18).',
              'Check the sum: 4 + 16 + 10 + 48 + 18 + 18 = 114 cylinders, with service order 30, 14, 4, 52, 70, 88.',
              'Hence the spread on the fresh queue: SSTF 114 < FCFS 312 — greed cut the travel by nearly two-thirds, exactly the pattern the pinned queue printed (112 against 324).',
            ],
            answer: 'FCFS walks 312 cylinders; SSTF walks 114 cylinders (order 30, 14, 4, 52, 70, 88).',
          },
          {
            q: 'Show that the SCAN total of 131 is also LOOK’s total on our queue. Then explain exactly what a pure edge-riding SCAN would add — the ride LOOK refuses to pay for.',
            solution: [
              'Take the pinned walk: up from 40 through 58 and 78 to 90 — 50 cylinders — then down through 34, 12, 9 — 81 more; total 131.',
              'So, ask where the turn happened: at 90, the highest pending request, because nothing waits above it.',
              'Now, LOOK’s rule: turn at the last request in the direction of travel, never ride onward to the disk edge — so on this queue LOOK turns exactly where SCAN did.',
              'Check the totals agree: 50 up + 81 down = 131 for both walks, one service order (58, 78, 90, 34, 12, 9).',
              'Hence the refinement’s value shows only when the edge lies farther out: pure SCAN would ride past 90 to the outer edge — buying cylinders no request asked to reach — while LOOK never pays for a requestless stretch. The pinned 131 is simultaneously SCAN’s and LOOK’s number because this queue happens to end at the turn.',
            ],
            answer:
              'Both SCAN and LOOK turn at 90 here, so both total 50 + 81 = 131; LOOK’s saving is the ride from 90 to the edge, which this queue never charges.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'On our queue, SSTF serves request 90 sixth and last, although it arrived fourth. Track 90’s distance through each greedy pick. Then explain the starvation honesty — including what changes on an SSD.',
            solution: [
              'Take the pinned SSTF order: 34, 12, 9, 58, 78, 90 — and 90’s arrival position: fourth of six, in the arrival order 12, 78, 9, 90, 34, 58.',
              'So, track the distance: 90 lies 50 away at the start; 56 after serving 34; 78 after 12; 81 after 9; 32 after 58; 12 after 78; then served.',
              'Now, the honest reading: for five consecutive decisions there was always something nearer than 90 — the greed never once chose it while the middle fed the queue, and its distance grew to 81 before the queue drained.',
              'Check the mechanism, not just this queue: any sustained stream of middle-band arrivals beats the far request the same way, and its wait then has no bound — SSTF can starve far requests.',
              'Hence the cure the census names: SCAN and C-SCAN exist because their sweeps guarantee the arm comes by; and on an SSD the whole geometry vanishes — no seek arm, every block equally far — so the scheduler degenerates to something near FCFS with merging, and the starvation question dissolves with the mechanics that posed it.',
            ],
            answer:
              "90’s distance runs 50 → 56 → 78 → 81 → 32 → 12 → served: greed starves far requests under a sustained middle stream; on an SSD no seek arm means no starvation geometry and a degenerate, FCFS-like scheduler.",
          },
          {
            q: 'Price the chasm with the representative ledger: L2 cache 8 ns, main memory 60 ns, HDD access 15 ms, tape 60 s. Work out the memory-to-disk and disk-to-tape ratios. Give the human-scale reading. Then explain why the page cache exists at all.',
            solution: [
              'Take the ledger: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s.',
              'So, put the disk in nanoseconds: 15 ms = 15,000,000 ns.',
              'Now, the memory-to-disk ratio: 15,000,000 / 60 = 250,000 — the disk is a quarter-million times slower than memory (and the cache-to-memory step is already a factor of 7.5).',
              'Now, the human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days.',
              'Check the next rung: 60 s / 15 ms = 4,000 — tape is another four thousand times slower than the disk.',
              'Hence the design conclusions this lesson has been drawing all along: the page cache answers from the 60-nanosecond floor what it can, so a hit never crosses the chasm; write-back and read-ahead cross as rarely and as fully loaded as possible; and the queue scheduler makes each unavoidable crossing serve the most requests per arm-sweep.',
            ],
            answer:
              'Memory to disk is a factor of 250,000 (human scale: 1 s → about 2.9 days); disk to tape another 4,000; the page cache exists so that most requests never pay the crossing.',
            figures: [
              {
                caption:
                  'The latency chasm on a logarithmic ruler: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s — the memory-to-disk step is ×250,000, disk-to-tape ×4,000.',
                svg: os73LatencyChasmSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 74 — part-os74-a.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part A
// (builders for the two body figures + the FIRST third of the blocks:
// the opening on 7.3’s crash window, the crash-consistency witness and
// the fsck honesty. Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Body figure 1 — THE CRASH WINDOW (pins-os7.txt §D: appending a block
// touches TWO structures — the data block itself, and the inode’s size
// plus the free-map update; a crash between the writes leaves (i) the
// orphaned block — paid for, invisible — or (ii) the file claiming
// garbage; the reorder is the whole problem).
function os74CrashWindowSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const bolt = (cx: number): string =>
    `<polygon points="${cx - 7},176 ${cx - 1},176 ${cx - 5},194 ${cx - 1},194 ${cx - 6},214 ${cx + 5},196 ${cx + 1},196 ${cx + 7},176" fill="#dc2626"/>`
  const chip = (x: number, w: number, label: string, dead: boolean): string =>
    `<rect x="${x}" y="182" width="${w}" height="24" rx="5" fill="#e2e8f0" stroke="${dead ? '#dc2626' : '#2563eb'}" stroke-width="1.4"${dead ? ' stroke-dasharray="4,3"' : ''}/>` +
    `<text x="${x + w / 2}" y="198" text-anchor="middle" fill="${dead ? '#dc2626' : '#1e293b'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const flowRow = (x1: number, x2: number, cx: number): string =>
    `<line x1="${x1}" y1="194" x2="${x1 + 14}" y2="194" stroke="#059669" stroke-width="1.6"/>` +
    head(x1 + 22, 194, 1, 0, '#059669') +
    bolt(cx) +
    `<line x1="${x2 - 22}" y1="194" x2="${x2 - 8}" y2="194" stroke="#059669" stroke-width="1.6"/>` +
    head(x2, 194, 1, 0, '#059669')
  const detail = (x: number, y: number, txt: string, color: string, bold: boolean): string =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="10.6"${bold ? ' font-weight="700"' : ''} ${halo}>${txt}</text>`
  return `<svg viewBox="0 0 680 432" role="img" aria-label="The crash window for one append: the payload write puts data C into block 30, and the bookkeeping write updates the inode size from 4100 to 4600 plus the free-map bit — two separate disk writes with no atomicity between them. Under order A, data first, a crash between the writes leaves the orphaned block: the bytes are on the platter but the size still reads 4100, so the block is paid for and invisible, and the free-map bit may say used while nothing reaches it — space leaked. Under order B, metadata first, a crash leaves the file claiming garbage: the size says 500 more bytes exist at offsets 4100 through 4599, but block 30 still holds its old stale bytes, so readers get lies. The reorder is the whole problem: order only chooses which lie." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the crash window — one append, two writes, and the lightning between them</text>
<rect x="24" y="40" width="306" height="62" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="40" y="62" fill="#1e293b" font-size="12.5" font-weight="700">write 1 — the payload</text>
<text x="40" y="82" fill="#64748b" font-size="11">block 30 ← data C · the record’s bytes</text>
<rect x="350" y="40" width="306" height="62" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="366" y="62" fill="#1e293b" font-size="12.5" font-weight="700">write 2 — the bookkeeping</text>
<text x="366" y="82" fill="#64748b" font-size="11">inode.size ← 4100 → 4600 · the free-map bit</text>
<text x="340" y="122" text-anchor="middle" fill="#334155" font-size="11.5" ${halo}>one logical append = two separate disk writes — the disk sells no all-or-nothing pair</text>
<rect x="24" y="140" width="306" height="248" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="177" y="164" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">order A — data first</text>
${chip(40, 80, 'payload ✓', false)}
${flowRow(124, 190, 155)}
${chip(190, 92, 'size ✗ lost', true)}
<text x="177" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="177" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (i) — the orphaned block</text>
${detail(40, 278, 'block 30 holds C, the size still reads 4100', '#1e293b', false)}
${detail(40, 296, 'paid for, invisible — no path reaches it', '#64748b', false)}
${detail(40, 314, 'the free-map bit may say used: space leaked', '#64748b', false)}
<rect x="40" y="334" width="274" height="26" rx="5" fill="#e2e8f0" stroke="#059669" stroke-width="1.2"/>
<text x="177" y="351" text-anchor="middle" fill="#334155" font-size="10.2" font-weight="600" ${halo}>the lesser lie — wasted space, not falsehood</text>
<rect x="350" y="140" width="306" height="248" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="503" y="164" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">order B — metadata first</text>
${chip(366, 92, 'size 4600 ✓', false)}
${flowRow(462, 524, 489)}
${chip(524, 80, 'payload ✗', true)}
<text x="503" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="503" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (ii) — the file claims garbage</text>
${detail(366, 278, 'the size says 500 more bytes — 4100..4599', '#1e293b', false)}
${detail(366, 296, 'block 30 still holds its old, stale bytes', '#64748b', false)}
${detail(366, 314, 'readers get lies with the system’s blessing', '#64748b', false)}
<rect x="366" y="334" width="274" height="26" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
<text x="503" y="351" text-anchor="middle" fill="#dc2626" font-size="10.2" font-weight="600" ${halo}>the worse lie — falsehood, served as content</text>
<text x="340" y="414" text-anchor="middle" fill="#059669" font-size="11.5" ${halo}>the reorder is the whole problem — order only chooses which lie</text>
</svg>`
}

// Body figure 2 — THE JOURNAL LEDGER (pins-os7.txt §D: the write-ahead log
// records each transaction BEFORE the disk structures are touched; tx1 and
// tx2 carry commit records, tx3 does not; the replay re-applies tx1 and tx2
// and ignores tx3).
function os74JournalLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const txCard = (
    x: number,
    name: string,
    op1: string,
    op2: string,
    committed: boolean,
  ): string => {
    const stroke = committed ? '#2563eb' : '#dc2626'
    const badge = `<rect x="${x + 10}" y="82" width="44" height="20" rx="10" fill="${stroke}"/>` +
      `<text x="${x + 32}" y="96" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${name}</text>`
    const ops = `<text x="${x + 10}" y="124" fill="#1e293b" font-size="11.5" font-weight="600" ${halo}>${op1}</text>` +
      `<text x="${x + 10}" y="142" fill="#1e293b" font-size="11.5" font-weight="600" ${halo}>${op2}</text>`
    const status = committed
      ? `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="#2563eb"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">COMMITTED</text>`
      : `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">no commit record</text>`
    return `<rect x="${x}" y="72" width="190" height="118" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"${committed ? '' : ' stroke-dasharray="5,4"'}/>` +
      badge + ops + status
  }
  const verdictChip = (x: number, label: string, ok: boolean): string =>
    `<rect x="${x}" y="322" width="190" height="22" rx="6" fill="#e2e8f0" stroke="${ok ? '#2563eb' : '#dc2626'}" stroke-width="1.4"${ok ? '' : ' stroke-dasharray="4,3"'}/>` +
    `<text x="${x + 95}" y="337" text-anchor="middle" fill="${ok ? '#1e293b' : '#dc2626'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  return `<svg viewBox="0 0 680 470" role="img" aria-label="The write-ahead journal as the crash left it: three transactions in the log area. tx1 records inode.size set to 4100 and block 25 set to data A, and carries a commit record. tx2 records free_map.clear of 26 and block 26 set to data B, and carries a commit record. tx3 records inode.size set to 4600 and block 30 set to data C, but has no commit record — the crash landed after tx2’s commit record and before tx3’s. On reboot the replay re-applies tx1 and tx2 — the applied list in order is (1) inode.size set to 4100, (1) block 25 set to A, (2) free_map.clear of 26, (2) block 26 set to B — and ignores tx3: block 30 is never written and the size stays 4100, so C is never promised." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the journal — the write-ahead ledger as the crash left it</text>
<rect x="24" y="40" width="632" height="222" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="340" y="60" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700" ${halo}>the log area — every change recorded BEFORE the structures are touched</text>
${txCard(44, 'tx1', 'op 1 · inode.size ← 4100', 'op 2 · block 25 ← data A', true)}
${txCard(251, 'tx2', 'op 1 · free_map.clear(26)', 'op 2 · block 26 ← data B', true)}
${txCard(458, 'tx3', 'op 1 · inode.size ← 4600', 'op 2 · block 30 ← data C', false)}
<polygon points="442,96 448,96 444,116 448,116 443,140 453,118 449,118 455,96" fill="#dc2626"/>
<text x="449" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>the crash — after tx2’s commit</text>
<line x1="139" y1="266" x2="139" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(139, 286, 0, 1, '#d97706')}
<line x1="346" y1="266" x2="346" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(346, 286, 0, 1, '#d97706')}
<line x1="553" y1="266" x2="553" y2="278" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
<rect x="24" y="290" width="632" height="140" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="340" y="310" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" ${halo}>the reboot replay — re-apply the committed, ignore the rest</text>
${verdictChip(44, 'tx1 — re-applied ✓', true)}
${verdictChip(251, 'tx2 — re-applied ✓', true)}
${verdictChip(458, 'tx3 — ignored ✗', false)}
<text x="340" y="364" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600" ${halo}>applied in log order: (1) inode.size ← 4100 · (1) block 25 ← data A</text>
<text x="340" y="382" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600" ${halo}>(2) free_map.clear(26) · (2) block 26 ← data B — and tx3 skipped, never promised</text>
<text x="340" y="404" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="700" ${halo}>final state: size 4100 · A durable in block 25 · B durable in block 26 · C never promised</text>
<text x="340" y="452" text-anchor="middle" fill="#334155" font-size="11" ${halo}>the commit record is the promise — no record, no promise</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — first third: the window 7.3 left open, the crash-consistency
// witness, the fsck honesty.
// =====================================================================

export const blocks74a: Block[] = [
  {
    kind: 'heading',
    text: 'The window write-back left open',
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 ended on a promise half-kept. Write-back is the lazy pole of the write path. It lets write() return success the instant the page cache marks the target page dirty. The data is copied into memory. The caller is told the write succeeded. The platter has not been touched at all. The flusher redeems the batch later — seconds later, perhaps. And if the power dies inside that gap, the dirty pages die with it: unwritten and unremembered. 7.3 named that gap the crash window and promised that Lesson 7.4 would install the glass. This is that lesson. It owns the crash itself — not the cache’s death, which is over in a millisecond, but the question the death leaves behind. When the machine comes back up, what story does the platter tell? And can that story be a lie?',
  },
  {
    kind: 'para',
    text: 'Start by demolishing a comfortable picture of what a crash does. A crash does not scratch the platter. Every byte the disk actually received is still there — the magnet holds its pattern, the cell holds its charge. Storage does not forget what it has written. What breaks is something quieter: agreement. Think of a sticker album. The pictures live on the pages, and a list at the front says how many you own. Lesson 7.1 taught the file system’s version of that list — the bookkeeping census. The inode holds the size and the block pointers. The free map holds which blocks are unclaimed. The directories hold the names. Each of these lives in its own blocks on the volume, written by its own write, at its own moment. The file system is not one story but several, told in several books — and a crash can stop the telling between two entries. When the books disagree with each other, or with the platter, the file system is no longer describing a disk. It is describing a fiction.',
  },
  {
    kind: 'para',
    text: 'The deep cause is simple: one logical operation is several physical operations. Take the commonest operation in storage — appending to a file, the very thing logs, mail spools and databases do all day — and count what it touches. First, the data block that will carry the new bytes. Then the metadata that makes those bytes reachable: the inode’s size field, plus the free-map bit when a fresh block must be claimed from the allocator. The disk offers no instruction that makes two writes all-or-nothing. It will complete the first and drop the second, or the other way round, with perfect indifference — nothing on the device knows that the two writes belong to one story. And the window between them is not a razor’s edge. 7.3 showed that write-back holds metadata in memory precisely so it can batch the flushing, so the two halves of one append can be separated by seconds of laziness. The wider the latency chasm — that quarter-of-a-million-fold gap which made 7.3 build the cache in the first place — the wider the window the cache politely holds open.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The third product of a file system',
    text: 'Lesson 7.2 sold space: blocks arranged on the volume. Lesson 7.3 sold speed: the cache, the batching, the scheduled arm. This lesson sells the third product — the one without which the first two are worthless. It is a state that survives the crash without lying. Speed lost can be regained by waiting a moment. A lie in the structures outlives every reboot that trusts it.',
  },
  {
    kind: 'para',
    text: 'This lesson walks one arc, and you can count it on one hand. First, the crash-consistency witness: the two writes of one append, and the two different lies a crash between them can leave. Second, the old cure — the boot-time whole-disk audit, fsck — and its honest, intolerable price. Third, the cure that replaced it: the write-ahead journal. We will build it as an actual three-transaction ledger, then replay it by hand, transaction by transaction, exactly as an examiner would ask you to. Fourth, the journaling census: the three-step discipline, and the two modes — the metadata journal, ext4’s default, against the full-data journal, the original ext3 mode, at a throughput price. Fifth, the two honest footnotes: ordering the writes when there is no journal, and the flash device that reorders everything internally, leaving the flush command the only true barrier. Last, the close, where durability is priced and paid, and Chapter 8 — The Linux Practice Pole — takes the story onto the real ext4 ground. For the GATE CSE and UGC NET lines, flag this now: the journaling walk is a repeat mark with numerical answers — given a log with commit flags, say what survives.',
  },
  {
    kind: 'heading',
    text: 'The crash-consistency witness',
  },
  {
    kind: 'para',
    text: 'Now we set up the witness on our own ground — and we will keep this same file for the whole lesson, so the numbers grow into one story. Our file is a log file called ledger.dat. It ends the morning at 4100 bytes, and that is its durable truth: the size field in its inode reads 4100, and every byte under that size is reachable through the block pointers, so every read the file serves is honest. Now a new record arrives. Record C is an append of 500 bytes (the arithmetic is pinned: 4600 − 4100), its bytes bound for block 30. Two structures must change together. The data write puts C’s bytes into block 30. The metadata write updates the bookkeeping: the inode’s size must go from 4100 to 4600, and — because block 30 is being freshly claimed — the free-map bit for block 30 must clear as well. One logical story: the record is stored, and the record is reachable. But on the disk it is two (arguably three) separate writes.',
  },
  {
    kind: 'para',
    text: 'Hold the two camps apart, because the whole lesson hangs on the split. The payload is the point: the bytes the user asked to store. The bookkeeping is the truth-teller: the structures that make the payload findable. The size says how far the file reaches. The pointers say where. The free-map bit says the block is no longer anyone else’s to give away. A file system is honest exactly when payload and bookkeeping agree. Our ledger keeps the model to two operations per transaction so every walk fits on one page — a production journal records every field an operation touches, sizes and pointers and free-map bits alike — but the camps are unchanged: what is stored, and what says it is stored.',
  },
  {
    kind: 'para',
    text: 'Now the crash, and the first lie. Write the payload first. The data write completes: block 30 holds all 500 bytes of C. Then the crash lands, before the metadata write. The platter now holds a block nobody can reach — the size still reads 4100, so no reader will ever be directed past byte 4099 into block 30, and the record’s content is invisible. This is the orphaned block: paid for, invisible. What about the free-map bit? Two cases. If it cleared already, the volume has leaked a block — marked used, referenced by nothing, recoverable only by someone willing to walk the whole disk to find it. If it never cleared, the allocator will one day hand block 30 to a different file, and C’s bytes will be overwritten without ceremony. Either way the books disagree with the platter. And notice the character of the damage: wasted space, quiet, structural — not served to any reader as content.',
  },
  {
    kind: 'para',
    text: 'Now the second lie. This time write the bookkeeping first. The metadata write completes, the size reads 4600, and the crash kills the payload write. Now the file itself is lying. The size says 500 more bytes exist — bytes 4100 through 4599 — and every read in that range is served from block 30, which still holds whatever it held before: stale bytes from a file deleted long ago, or the zeros of a fresh block. This is the file claims garbage. And here is the twist that makes this lie the worse one: the books balance. The size, the pointers and the free map agree with each other perfectly. The audit finds nothing. Readers consume falsehood with the file system’s formal blessing, and nothing in the metadata ever confesses.',
  },
  {
    kind: 'para',
    text: 'Here is the punchline that names this section’s witness: the reorder is the whole problem. Data-before-metadata crashes into the orphan. Metadata-before-data crashes into the garbage claim. Choosing the order chooses which lie the crash leaves — and no order at all escapes, because the pair is not atomic. The disk does not sell all-or-nothing multi-block writes. That is the entire deficit the rest of this lesson has to engineer around: first with an audit that finds the damage, then with a protocol that prevents it.',
  },
  {
    kind: 'figure',
    caption:
      'The crash window for one append. Two writes must land: the payload write (block 30 ← data C) and the bookkeeping write (inode.size ← 4100 → 4600, plus the free-map bit) — and the crash lands between them. Order A, data first, leaves the orphaned block — paid for, invisible, the size still 4100. Order B, metadata first, leaves the file claiming garbage — size 4600 over stale bytes at 4100..4599. The reorder only chooses which lie.',
    svg: os74CrashWindowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The crash window walked.',
    steps: [
      'Take the file’s durable truth: ledger.dat ends at 4100 bytes — the inode’s size reads 4100, and every byte under it is reachable. Record C, an append of 500 bytes (4600 − 4100), arrives, its bytes bound for block 30.',
      'So, name the pair: the data write block 30 ← data C, and the bookkeeping write inode.size ← 4600 (with the free-map bit claiming block 30). One story, two writes — and nothing makes them all-or-nothing.',
      'Now, walk order A — payload first: block 30 receives C; the crash lands before the size write; the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible — and if the free-map bit cleared, the space is leaked until a full disk walk finds it.',
      'Now, walk order B — bookkeeping first: the size reads 4600; the crash kills the payload write; block 30 still holds its old bytes. Outcome (ii), the file claims garbage: reads of bytes 4100..4599 return stale content, and the books balance the whole time.',
      'Check the platter in both walks: not one received byte was lost — what broke is the agreement between the size and the block, never the medium itself.',
      'Hence the witness: the order only chooses the lie. The pair needs a protocol that stands above the disk — and the next two sections build first the audit, then the protocol.',
    ],
    answer:
      'Payload-first crashes into the orphaned block (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes, books balanced, readers lied to); neither order is safe because the two writes are not atomic.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No ordering survives the crash',
    text: 'Data-before-metadata buys the orphan. Metadata-before-data buys the garbage claim. The two writes of one append cannot be made atomic by ordering them — only by a protocol that stands above the disk and speaks for both. In five-year-old words: you cannot finish two drawings on two pages with one crayon stroke — so first write your plan in a little notebook, sign it, and only then draw. That protocol is the journal; before it, the audit.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'crash consistency',
        def: 'after any interrupted sequence of writes — a story stopped mid-telling — the file system’s structures must still agree with each other and with the platter: payload and bookkeeping in step.',
      },
      {
        term: 'the two-structure append',
        def: 'an append touches two camps that must agree: the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed).',
      },
      {
        term: 'orphaned block',
        def: 'a data block written but never made reachable — the size never moved, so the bytes are paid for and invisible; the free map may say used while nothing references them.',
      },
      {
        term: 'the garbage claim',
        def: 'the size updated but the data not written — the file covers bytes that were never stored, and serves whatever the block already held, while the books agree perfectly.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The old cure: walk the whole disk',
  },
  {
    kind: 'para',
    text: 'Before journals, file systems lived with the crash window and repaired after the fact. The tool is the consistency checker — fsck in the UNIX lineage — and its method is an audit so literal it is almost touching: on boot, walk the whole disk. Read every inode. Read every directory entry. Read every block of the free map. Then sit down with the ledgers and compare. Every block marked used in the free map should be claimed by exactly one file. Every block a file’s pointers reach should be marked used. Every count should count. Where the audit finds an orphan — a block marked used that no inode reaches — it can re-free it or attach it. Where it finds a lie — a size or a count that does not match the platter — it corrects the bookkeeping to match what the medium actually holds. Fix orphans and lies: that is the whole program, and for decades it was the only one.',
  },
  {
    kind: 'para',
    text: 'Two honest limits, before the price. First, the audit reads books, not payloads: it verifies that structures agree, never that content is true. Outcome (ii), the garbage claim, passes a bookkeeping audit with full marks — the size, the pointers and the free map agree with each other perfectly, while block 30 serves stale bytes to every reader. Second, the audit can fail: some inconsistencies are irreparable, and some repairs need a human decision the machine cannot make alone. The banked extract is blunt that consistency checking can lose files and whole directories, and can leave the system unavailable until someone tells it how to proceed. The checker is an honest accountant, not a magician. It can balance the books, but it cannot restore a story nobody recorded.',
  },
  {
    kind: 'para',
    text: 'And then the price — which is what actually ended the design’s reign. The audit reads the whole volume: every inode, every block, every map bit. So its cost scales with the disk, not with the damage: minutes on big disks, and on the terabyte scale the extract is blunt about, hours of clock time. Worse, it pays on every crash. The power blip that interrupted one 500-byte append bills the machine a full-volume walk before it will boot — because the checker cannot know the damage was small without looking everywhere. A recovery cost independent of the damage, charged on every failure, with the machine unavailable while it runs — that asymmetry is the design smell. And the industry smelled it for exactly as long as it had no alternative.',
  },
  {
    kind: 'para',
    text: 'The cure for the cure is a change of philosophy: stop repairing breaks after they happen, and prevent the visible break instead. The insight is an accountant’s rule older than computers: never move the money and the books at the same time. Write the intent in the day-book first. Sign it. Only then move the money. Applied to a volume: before touching the real structures, record what you intend to do in a log kept on the disk itself, so that after any crash the machine can read the short, sequential record of the interrupted work instead of auditing the entire empire. That log is the journal — the durability ledger this lesson is named for. The next section builds it, transaction by transaction. Then we crash it. Then we replay it, in the open.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From databases to disks',
    text: 'The technique is database log-based recovery, imported wholesale. Computer scientists found that the algorithms built to keep transactions honest in databases solved crash consistency on volumes too. The resulting journaling file systems became the norm — NTFS carries the lineage on Windows, and Linux’s ext3 and ext4, Veritas and Solaris’s UFS all journal. The family name in the literature: log-based, transaction-oriented file systems.',
  },
  {
    kind: 'heading',
    text: 'The write-ahead ledger: the journal walk',
  },
  {
    kind: 'para',
    text: 'Here is the whole idea in one breath. Before the file system changes any structure that matters, it writes down what it is about to do — on the disk, in a reserved log area — and marks the entry committed only when the intent is complete. The log write happens first. That is the write-ahead in the name, and it is not a suggestion. If every on-disk change is preceded by a durable record of that change, then after any crash the machine holds a short, sequential, complete account of the interrupted work. Recovery is reading — not guessing, and not auditing the empire. The accountant’s day-book, made literal: a small area of the volume, written strictly in order, read once on boot.',
  },
  {
    kind: 'para',
    text: 'Now walk our own ledger — the one this lesson carries, the one an examiner would hand you. The volume’s journal holds the morning’s traffic. We print three transactions exactly as the log holds them after the crash. Each transaction is the set of writes belonging to one logical operation, recorded as absolute values: where to write, and what. Our model keeps two operations per transaction so every walk fits on one page. A production journal records every field an operation touches — sizes, pointers, free-map bits — and every one of them rides the identical discipline.',
  },
  {
    kind: 'table',
    caption: 'The journal as the crash left it — the morning’s traffic in three transactions',
    head: ['transaction', 'its operations (absolute writes)', 'commit record'],
    rows: [
      [
        'tx1 — ledger.dat’s append of A',
        'inode.size ← 4100 · block 25 ← data A',
        'present — committed',
      ],
      [
        'tx2 — block 26 claimed and filled',
        'free_map.clear(26) · block 26 ← data B',
        'present — committed',
      ],
      [
        'tx3 — ledger.dat’s append of C',
        'inode.size ← 4600 · block 30 ← data C',
        'ABSENT — the crash landed first',
      ],
    ],
  },
  {
    kind: 'figure',
    caption:
      'The write-ahead journal as the crash left it. tx1 (inode.size ← 4100, block 25 ← data A) and tx2 (free_map.clear(26), block 26 ← data B) both carry commit records. tx3 (inode.size ← 4600, block 30 ← data C) has none — the crash landed after tx2’s commit record and before tx3’s. The reboot replay re-applies tx1 and tx2 and ignores tx3. The applied list, in order, is (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B.',
    svg: os74JournalLedgerSvg(),
  },
]

// ==================== seat 74 — part-os74-b.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part B
// (the MIDDLE third of the blocks: the replay walk of the journal the
// seat opened in part A — the engine — and the journaling census. The
// body figures were built in part A; the solution figures of the
// exercises are built in part C, each part self-contained. Pinned
// ground: pins-os7.txt §D.)
// =====================================================================

export const blocks74b: Block[] = [
  {
    kind: 'para',
    text: 'Read the log’s state at the moment the power died. The crash lands after tx2’s commit record — the morning’s first two transactions are fully logged and signed — but before tx3’s. tx3’s two operations have been written into the log area, yet the signature never came. The real structures are meanwhile anywhere at all. Some of tx1’s and tx2’s writes may already have been applied to their true homes (the log’s whole purpose is to permit that lazily — apply now or apply later, the log guarantees both), and a racing byte of tx3 may even have landed too. But the log is the only structure whose contents we trust to be complete, because it is written first and written sequentially. That is the entire bet.',
  },
  {
    kind: 'para',
    text: 'Now the reboot. The replay’s rule is one sentence long, and it is the sentence to carry into any examination. Every transaction that carries a commit record is re-applied, operation by operation, in log order. Every transaction without one is ignored, because its operations were never promised. Walk it on our ledger. tx1 is committed, so re-apply inode.size ← 4100, then block 25 ← data A. tx2 is committed, so re-apply free_map.clear(26), then block 26 ← data B. tx3 has no commit record, so the replay never touches its operations — block 30 is not written by the replay, and the size is never taken to 4600 by tx3’s hand. The applied list, in order, is exactly: (1) inode.size ← 4100; (1) block 25 ← A; (2) free_map.clear(26); (2) block 26 ← B. Four absolute writes, one ignored transaction.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The replay computed.',
    steps: [
      'Take the log as the crash left it — flags first, numbers second: tx1 committed, tx2 committed, tx3 unsigned. The flags, not the operation count, decide everything.',
      'So, tx1 carries its commit record: re-apply both operations — inode.size ← 4100 and block 25 ← data A. Record A is now durable truth, and the size honestly covers it.',
      'Now, tx2 carries its commit record too: re-apply both operations — free_map.clear(26) and block 26 ← data B. The block is claimed and filled, and the free map agrees.',
      'Now, tx3 has no commit record: ignore it entirely — block 30 is never written by the replay and the size is never taken to 4600. C’s 500 bytes (4600 − 4100) simply never happened.',
      'Check the final state: size 4100; A durable in block 25; block 26 claimed and holding B; block 30 untouched — and if a racing byte of C did land there before the crash, the size 4100 leaves it unreachable: no path leads to it, no reader is served from it.',
      'Hence the verdict: everything committed survives, nothing uncommitted half-shows. The application that still wants record C simply re-issues the append — the file system never promised it, so the file system owes nothing.',
    ],
    answer:
      'tx1 and tx2 re-applied — size 4100, block 25 = A, bit 26 cleared, block 26 = B; tx3 ignored — block 30 never written, size stays 4100; the file ends at its last durable truth, and C is the caller’s business, not the volume’s.',
  },
  {
    kind: 'algorithm',
    title: 'The boot replay (the redo walk)',
    lines: [
      {
        code: 'on boot: scan the journal from its start, in order',
        note: 'the log is small and sequential — the scan is the cheap part',
      },
      {
        code: 'for each transaction T in the log:',
        note: 'one transaction = one logical operation’s set of writes',
      },
      {
        code: '    if T has a commit record:',
        note: 'the commit record is the promise — signed means durable',
      },
      {
        code: '        for each operation op in T, in order:',
        note: 'redo — absolute writes only, never deltas',
      },
      {
        code: '            write op.value to op.target',
        note: 're-application is indistinguishable from application',
      },
      {
        code: '    else: skip T — its operations were never promised',
        note: 'no record, no promise; racing bytes sit beyond visibility, not undone',
      },
      {
        code: 'after the scan: finish any interrupted checkpoints',
        note: 'committed work is re-applied even if its checkpoint had begun',
      },
      {
        code: 'free the log space of fully checkpointed transactions',
        note: 'space is reclaimed only when the real structures no longer need the record',
      },
    ],
    note: 'The walk reads only the log — never the whole volume — which is the entire performance point of the design.',
  },
  {
    kind: 'para',
    text: 'One honesty about the ignore rule, because it looks too easy. Under the discipline, the real structures are touched only after the commit record is durable, so an uncommitted transaction’s writes were at most racing the crash — and the replay still refuses them. Nor does the replay need to un-write anything: the gate is visibility. tx3’s size update never happened, so the file ends at 4100. Block 30’s racing bytes — if any — sit beyond the size, reachable by no pointer, servable to no reader: harmless, invisible, waiting to be overwritten by whatever append claims that block next. Nothing committed points at un-promised bytes, so skipping beats undoing. A fuller transactional journal can also actively undo a racing transaction’s partial writes; the visibility gate makes the undo unnecessary in a size-gated ledger like ours, and it is the simpler machine to build.',
  },
  {
    kind: 'para',
    text: 'And now the property that makes the whole design lawful under repeated crashes: the replay is idempotent — run it twice, land the same state. A little scene shows why. Say the instruction is “put the teddy on the top shelf”. Do it twice: the teddy is still on the top shelf. Say it is “move the teddy up one shelf”: do it twice and he is two shelves away from home. Pass one re-applies the four operations and ends at size 4100, A in block 25, bit 26 cleared, B in block 26, C ignored. Suppose the machine crashes during recovery itself, and after the second reboot the replay runs again: it re-applies the same four operations over their own results. inode.size ← 4100 written over a field already reading 4100 writes 4100. block 25 ← A written over a block already holding A writes A. The bit at 26 is cleared though it is already clear. Absolute assignment repeated is assignment — the second pass is indistinguishable from the first, and so would be the third and the tenth. This is not an implementation trick. It is a requirement imposed on the journal’s contents, and it dictates the log’s grammar.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The idempotence law',
    text: 'A redo replay is safe to repeat exactly when every journaled operation is an absolute write (target ← value). Therefore the journal records states, never deltas. In five-year-old words: “put the teddy on the top shelf” is safe to say twice — “move him up one shelf” is not, because twice means two shelves. Suppose record C’s append had been journaled as a delta — size += 500 — and committed: one replay lands honestly at 4600, and a second replay, after a crash during recovery itself, prints 5100 — a file claiming 500 bytes nobody stored. Re-application must be indistinguishable from application, or recovery becomes the corrupter.',
  },
  {
    kind: 'para',
    text: 'Two mechanical facts complete the machine. First, the log is a circular buffer: it fills sequentially, and when it reaches the end of its reserved area it wraps to the beginning and overwrites the oldest entries — never an entry that has not yet been checkpointed, which the discipline forbids and the checkpoint rate respects. Second, the checkpoint is lazy by design: the logged writes are applied to the real structures in the background, at the kernel’s leisure, because the log already guarantees them. Once a transaction is fully checkpointed, its log space is free. And the side benefit is the one the banked extract highlights for the HDD world: metadata changes become one sequential stream into the log instead of scattered random writes across the volume — and sequential I/O is the cheapest I/O there is. So the journal did not just buy crash consistency. Metadata-heavy work such as creating and deleting files got faster at the same time.',
  },
  {
    kind: 'heading',
    text: 'The journaling census: the three-step discipline',
  },
  {
    kind: 'para',
    text: 'Step back and state the whole discipline as a census — three steps, in order, every time. First, write the intent: the file system composes the transaction — every write the logical operation will make, as absolute values — and records it in the log area. Nothing has touched the real structures yet. Second, write the commit record: the signature that says this transaction is complete and promised. Once the commit record is durable, the operation is guaranteed to survive any crash — and only now may the system call return success to the waiting application. Third, later — much later, at leisure — checkpoint: apply the logged writes to the real structures, and free the log space. The redo in between is idempotent, so any of these steps may be interrupted by a crash and simply re-run. Write intent, commit, checkpoint: journal-then-apply, promise-then-move, in that order, always.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The journaling discipline (the three steps)',
    text: 'One — journal the transaction: every write of one logical operation, as absolute values, before any structure is touched. Two — write the commit record: the promise; only now may the caller be told success. Three — checkpoint: apply the logged writes to the real structures later, then free the log space. The redo is idempotent, so any step may crash and be re-run. In five-year-old words: first write your plan in the little notebook, then sign it — only now may you say “done!” — and tidy the real room afterwards, whenever you like.',
  },
  {
    kind: 'para',
    text: 'Run record A’s append through the three steps once, so the census lands on our own numbers. The append arrives; the file system composes tx1 — inode.size ← 4100, block 25 ← data A — and writes both operations to the log area. That is step one, and nothing real has been touched. The commit record is written and becomes durable. That is step two: tx1 is now a promise, and the write() that caused the append may return success. The morning goes on. Some seconds later, in the background, the checkpoint applies the two logged writes to the real inode and the real block 25, and tx1’s log space becomes free again. That is step three: tidy. Had the crash landed between steps one and two, tx1 would have been ignored like tx3 was. Between two and three, the replay would have finished the checkpoint for it. The promise is made at step two — never earlier, never later.',
  },
  {
    kind: 'para',
    text: 'The census’s second question: what rides the log? Two honest modes exist, and Linux has shipped both. The metadata journal — ext4’s default — journals only the bookkeeping. The sizes, pointers and free-map bits go through the log, while the data bytes stream to the platter under an ordering rule — the payload flushes before the metadata commit, so the crash can never leave the books ahead of the bytes. The full-data journal — the original ext3 mode — journals both camps: payload and bookkeeping alike are written to the log first and checkpointed to their true homes later. The first mode is the fast one: the data is written once. The second is the strong one: a committed append’s bytes themselves are guaranteed — not just its books. But every byte of payload is written twice, once into the log and once at checkpoint, and the throughput price is exactly that doubling.',
  },
  {
    kind: 'table',
    caption: 'The two journal modes — what rides the log, what is guaranteed, what it costs',
    head: ['mode', 'what rides the log', 'the crash guarantee', 'the price', 'named home'],
    rows: [
      [
        'the metadata journal',
        'only the bookkeeping — sizes, pointers, free-map bits; the data writes straight to the platter, ordered ahead of the commit',
        'the structures are always consistent; committed metadata survives; no half-append is ever visible — the payload may lag',
        'data written once — the fast default',
        'ext4 (the default)',
      ],
      [
        'the full-data journal',
        'both camps — the payload and the bookkeeping alike',
        'a committed append’s bytes themselves are guaranteed durable after the crash',
        'every payload byte written twice — into the log, then to its true home at checkpoint',
        'ext3 (the original mode)',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The trade deserves one honest paragraph, because the stronger mode is not simply the better mode. The full-data journal’s guarantee is genuinely stronger: after a crash, a committed record’s content is provably on the platter, not merely its bookkeeping. But the price is a tax on every write the system does — the payload crosses the disk twice. And that throughput price is the honest reason the default moved from the original ext3 mode to ordered metadata journaling in ext4. The consistency the census actually needs — books that never lie — is bought without doubling the data path, and the payload’s own durability is delegated one level down, to the flush. Engineering is the art of buying exactly the guarantee the workload needs — no more, no less.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Journaling is not backup',
    text: 'The journal answers one question — do the structures survive a crash consistently? In five-year-old words: the journal keeps your story straight when the lights go out; it is not a photocopy of the whole book. It says nothing about the disk itself dying, a file being deleted by mistake, or the building burning down. Crash consistency and backup are different products with different failure models; a journaled volume still needs the second one.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'write-ahead log (journal)',
        def: 'a small, sequential, circular log area on the volume where every change is recorded before the real structures are touched — the durability ledger.',
      },
      {
        term: 'transaction',
        def: 'the set of writes belonging to one logical operation, recorded in the journal as absolute values; the unit of promise.',
      },
      {
        term: 'commit record',
        def: 'the entry that signs a transaction; once it is durable, the operation is guaranteed to survive any crash, and only then may the caller be told success.',
      },
      {
        term: 'checkpoint',
        def: 'the lazy application of a committed transaction’s logged writes to the real structures, after which its log space is freed.',
      },
      {
        term: 'idempotent replay',
        def: 'the property that re-applying a committed transaction changes nothing — safe because every journaled operation is an absolute write, so a replay may run any number of times.',
      },
    ],
  },
]

// ==================== seat 74 — part-os74-c.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part C
// (builders for the three solution figures of the exercises + the LAST
// third of the blocks: the ordering cure and the flash honesty, the
// close, the quiz (key V-OS74: [4, 0, 1, 2, 3]) and the exercises.
// Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Solution figure — THE IDEMPOTENT-REPLAY WITNESS (pins-os7.txt §D: the
// replay is IDEMPOTENT — running it twice lands the same state; the
// applied list is (1, inode.size), (1, block 25), (2, free_map.clear),
// (2, block 26)).
function os74IdempotentReplaySvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const opRow = (x: number, y: number, txt: string): string =>
    `<text x="${x}" y="${y}" fill="#64748b" font-size="10.5" font-weight="600" ${halo}>${txt}</text>`
  const stateBox = (x: number): string =>
    `<rect x="${x}" y="160" width="256" height="68" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${x + 128}" y="180" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>size 4100 · block 25 = A</text>` +
    `<text x="${x + 128}" y="198" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>bit 26 cleared · block 26 = B</text>` +
    `<text x="${x + 128}" y="216" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="600" ${halo}>tx3 still ignored — C never promised</text>`
  return `<svg viewBox="0 0 660 380" role="img" aria-label="Idempotence: the journal replay run twice lands the same state. Pass one re-applies, in log order, (1) inode.size set to 4100, (1) block 25 set to data A, (2) free_map.clear of 26, (2) block 26 set to data B, leaving size 4100, block 25 equal to A, bit 26 cleared, block 26 equal to B, with tx3 still ignored. Pass two — after a second crash during recovery itself — re-applies the same four absolute writes over their own results: setting 4100 over a field already reading 4100 writes 4100; the state is indistinguishable. The law: a journal of absolute writes is safe to replay any number of times; a journal of deltas, size plus-equals 500, replayed twice on the 4100 file would print 5100 — 500 bytes of fiction." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">idempotence — the replay run twice lands the same state</text>
<rect x="24" y="44" width="288" height="246" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="168" y="64" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">pass 1 — after the first replay</text>
${opRow(40, 90, 're-apply (1) inode.size ← 4100')}
${opRow(40, 108, 're-apply (1) block 25 ← data A')}
${opRow(40, 126, 're-apply (2) free_map.clear(26)')}
${opRow(40, 144, 're-apply (2) block 26 ← data B')}
${stateBox(40)}
<text x="330" y="168" text-anchor="middle" fill="#059669" font-size="26" font-weight="700">=</text>
<text x="330" y="190" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">same state</text>
<rect x="348" y="44" width="288" height="246" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="492" y="64" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">pass 2 — crash again, replay again</text>
${opRow(364, 90, '(1) inode.size ← 4100 — already 4100')}
${opRow(364, 108, '(1) block 25 ← A — already A')}
${opRow(364, 126, '(2) clear bit 26 — already clear')}
${opRow(364, 144, '(2) block 26 ← B — already B')}
${stateBox(364)}
<rect x="24" y="310" width="612" height="54" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="330" y="332" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>the law: absolute writes — size ← 4100 twice is still 4100</text>
<text x="330" y="350" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>a delta journal (size += 500) replayed twice on the 4100 file prints 5100 — 500 bytes of fiction</text>
</svg>`
}

// Solution figure — THE METADATA JOURNAL VS THE FULL-DATA JOURNAL
// (pins-os7.txt §D: the metadata journal (ext4 default) journals only the
// metadata and orders the data writes; the full-data journal (the
// original ext3 mode) journals both at a throughput price).
function os74JournalModesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const box = (x: number, y: number, w: number, h: number, label: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const logBox = (x: number): string =>
    `<rect x="${x}" y="132" width="84" height="52" rx="6" fill="#7c3aed"/>` +
    `<text x="${x + 42}" y="154" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">the log</text>` +
    `<text x="${x + 42}" y="170" text-anchor="middle" fill="#ffffff" font-size="9.5">sequential</text>`
  return `<svg viewBox="0 0 660 396" role="img" aria-label="The two journal modes. The metadata journal, ext4’s default: the data bytes go straight to the platter, written once, ordered to flush before the metadata commit; only the bookkeeping rides the log, and is checkpointed to the real structures later — fast, at the price of a payload that may lag. The full-data journal, the original ext3 mode: both the data bytes and the metadata ride the log, and both are checkpointed to the real structures later — the strongest guarantee, a committed append’s bytes themselves durable, at the price of writing every payload byte twice: once into the log, once at checkpoint." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the two journal modes — what rides the log</text>
<rect x="24" y="44" width="300" height="300" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the metadata journal</text>
<text x="174" y="84" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">ext4’s default</text>
${box(40, 100, 120, 34, 'the data bytes', '#2563eb')}
${box(40, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(224)}
<polyline points="160,117 196,117 196,246" fill="none" stroke="#2563eb" stroke-width="1.6"/>${head(196, 252, 0, 1, '#2563eb')}
<text x="202" y="212" fill="#2563eb" font-size="9.5" font-weight="600" ${halo}>direct — written once</text>
<line x1="168" y1="206" x2="216" y2="190" stroke="#d97706" stroke-width="1.6"/>${head(224, 186, 1, -0.4, '#d97706')}
<text x="196" y="178" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="266" y1="188" x2="266" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(266, 250, 0, 1, '#d97706')}
<text x="272" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(64, 252, 216, 34, 'the real structures on the platter', '#059669')}
<text x="174" y="308" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>price: data written once — the fast default</text>
<text x="174" y="326" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>the payload flushes before the metadata commit</text>
<rect x="336" y="44" width="300" height="300" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the full-data journal</text>
<text x="486" y="84" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">the original ext3 mode</text>
${box(352, 100, 120, 34, 'the data bytes', '#2563eb')}
${box(352, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(536)}
<line x1="472" y1="117" x2="528" y2="146" stroke="#d97706" stroke-width="1.6"/>${head(536, 150, 1, -0.35, '#d97706')}
<text x="496" y="126" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="472" y1="197" x2="528" y2="180" stroke="#d97706" stroke-width="1.6"/>${head(536, 177, 1, 0.3, '#d97706')}
<text x="496" y="214" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="578" y1="188" x2="578" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(578, 250, 0, 1, '#d97706')}
<text x="584" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(376, 252, 216, 34, 'the real structures on the platter', '#059669')}
<text x="486" y="308" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>price: every payload byte written twice</text>
<text x="486" y="326" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>into the log first, then the true home at checkpoint</text>
<text x="330" y="380" text-anchor="middle" fill="#334155" font-size="11" ${halo}>both keep the books crash-consistent; they differ in whether the payload rides the log too</text>
</svg>`
}

// Solution figure — THE FSCK WALK VS THE JOURNAL REPLAY (pins-os7.txt §D:
// fsck walks the whole disk on boot — SLOW, minutes on big disks, run on
// EVERY crash; the journal cures the cure).
function os74TimeLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const cells: string[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      cells.push(`<rect x="${60 + c * 30}" y="${82 + r * 24}" width="24" height="18" fill="none" stroke="#94a3b8" stroke-width="1"/>`)
    }
  }
  return `<svg viewBox="0 0 660 360" role="img" aria-label="The recovery time ledger. The fsck cure: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — a sweeping pass across the entire volume grid that takes minutes on big disks and hours on terabyte-scale volumes, and it pays on every crash, whatever the damage; its cost scales with the volume, and it audits the books, not the payloads, so content lies pass it. The journal cure: read the small reserved log, check the commit flags, re-apply at most the un-checkpointed committed operations — seconds of work; its cost scales with the crash’s unfinished work, not with the disk. The walk bills the volume; the replay bills only the crash." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the recovery ledger — the whole-volume walk vs the log replay</text>
<rect x="24" y="44" width="300" height="270" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the fsck cure — walk everything</text>
${cells.join('')}
<path d="M 62 91 H 258 V 109 H 62 V 127 H 258 V 145 H 62 V 163 H 250" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6,4"/>${head(258, 163, 1, 0, '#d97706')}
<text x="174" y="192" text-anchor="middle" fill="#64748b" font-size="10" font-weight="600" ${halo}>read every inode, every block, every map bit</text>
<text x="174" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>minutes on big disks — hours on terabytes</text>
<text x="174" y="236" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>charged on EVERY crash, however small the damage</text>
<text x="174" y="260" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>cost scales with the VOLUME</text>
<text x="174" y="284" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>and it audits the books — content lies pass it</text>
<rect x="336" y="44" width="300" height="270" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the journal cure — read the ledger</text>
<rect x="356" y="88" width="240" height="26" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="476" y="105" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700" ${halo}>the log — a small reserved area</text>
<line x1="406" y1="118" x2="406" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(406, 148, 0, 1, '#7c3aed')}
<line x1="476" y1="118" x2="476" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(476, 148, 0, 1, '#7c3aed')}
<line x1="546" y1="118" x2="546" y2="140" stroke="#7c3aed" stroke-width="1.6"/>${head(546, 148, 0, 1, '#7c3aed')}
<rect x="356" y="152" width="240" height="30" rx="4" fill="none" stroke="#059669" stroke-width="1.4"/>
<text x="476" y="171" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>the real structures — the committed few</text>
<text x="486" y="212" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="600" ${halo}>scan the small log, re-apply the committed</text>
<text x="486" y="236" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>seconds, not minutes — sized by the crash</text>
<text x="486" y="260" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>cost scales with the UNFINISHED WORK</text>
<text x="486" y="284" text-anchor="middle" fill="#64748b" font-size="10" ${halo}>the log is the only thing it must read</text>
<text x="330" y="340" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" ${halo}>the walk bills the volume; the replay bills only the crash — the asymmetry is why the journal won</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — last third: the ordering cure, the flash honesty, the close,
// the quiz and the exercises.
// =====================================================================

export const blocks74c: Block[] = [
  {
    kind: 'heading',
    text: 'The ordering cure and the flash honesty',
  },
  {
    kind: 'para',
    text: 'Before the journal takes its bow, two honest footnotes — what still helps when there is no journal, and the thing that quietly undermines every clever order. First, the ordering cure. Even without a journal, the order of the two writes is not neutral. Recall the two lies. The orphan — payload first, size stale — is paid for, invisible: it wastes space quietly. The garbage claim — size first, payload stale — serves falsehood to every reader, and no bookkeeping audit can even see it. So write the recorder last. The size field is the structure that makes new bytes visible. If the visibility update is the final write of the pair, then every crash leaves either a fully visible truth or a fully invisible orphan — never a visible lie. For the common append, the rule reads metadata-after-data: payload first, size last, and the crash’s damage is the recoverable kind.',
  },
  {
    kind: 'para',
    text: 'Notice exactly what ordering does not do: it does not make the pair atomic, and it does not shrink the window — it only chooses the failure mode. The chance of a crash between the two writes is unchanged; what changes is the damage. Ordering converts the intolerable lie into the tolerable waste — a real cure, and a weak one, which is precisely why the journal, which actually removes the visible break, had to be invented. And the banked extract records the counter-case honestly: some systems write space-allocating metadata synchronously, before the data. Why? In an indexed file the data blocks have no knowledge of one another, and losing the only map that binds them orphans the file beyond reconstruction. So order is an operation-by-operation judgement about which loss hurts less. The journal is a single rule that survives every ordering’s crash. That is the difference between a precaution and a protocol.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The flush barrier priced.',
    steps: [
      'Take the append one level down: the kernel issues the payload write and the metadata write to the device — and a modern device holds completed writes in its own volatile cache and reports success immediately. Written has not meant on the medium for a long time.',
      'So, on a hard disk the kernel could at least reason about the order of platter arrivals. On flash there is no such comfort: the SSD’s controller runs a flash translation layer, because NAND pages cannot be overwritten in place — logical blocks are remapped to fresh physical pages constantly, and wear levelling moves data around to spread the erase wear.',
      'Now, the consequence: the FTL reorders writes internally as a matter of course, so the kernel’s careful payload-before-size order is not the medium’s order at all. Two writes issued in sequence may reach the medium in either order, or only one of them may arrive, and nothing in the device’s normal operation tells the kernel which.',
      'Now, the one lever that still works: the flush command — the ATA/SCSI barrier, demanded from user code by the fsync system call — tells the device that everything before this point must reach the medium before anything after it. It is the only true barrier in the stack.',
      'Check the price honestly: the flush waits for the medium — the volatile cache must drain, the FTL must commit its mapping — so durability is paid in one round trip of latency at every barrier. That is the fsync honesty: the price is not negotiable; only how often you pay it is.',
      'Hence the finished recipe: the journal makes the multi-write append atomic in the face of crashes; the flush makes the device’s internal reordering irrelevant at the boundaries that matter. Journal for atomicity, barrier for honesty — together they close 7.3’s window.',
    ],
    answer:
      'The device’s volatile cache and the FTL’s wear-levelling remapping break kernel-level ordering; the flush command — fsync at the system-call level — is the only true barrier, draining everything before it to the medium. Durability is priced at one round trip per barrier, and only the frequency of paying is negotiable.',
  },
  {
    kind: 'para',
    text: 'One device-level footnote, banked from the extract: some NVM devices carry a battery or a supercapacitor precisely so that a power loss still leaves the device time to drain its internal buffers to the medium — hardware admitting that the volatile cache is the weak link. Even that precaution, the extract is honest enough to add, does not protect against corruption from a crash. The barrier and the journal remain the software’s answers, because the device that buffers your writes can still be interrupted mid-buffer.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Ordering is probability, the journal is promise, the flush is the barrier',
    text: 'Three tools, routinely confused. Ordering the writes lowers the damage of a crash without lowering its chance. The journal makes the outcome lawful regardless of chance. The flush is the only instruction the device must obey about its own internal reordering. In five-year-old words: ordering picks which accident is less bad, the journal makes the accident not matter, and the flush is the one command the toy box must obey. A durable file system needs all three, for three different reasons.',
  },
  {
    kind: 'heading',
    text: 'The close: durability, priced and paid',
  },
  {
    kind: 'para',
    text: 'Run the lesson’s ledger once more, end to end. The crash window: one append is two writes — payload and bookkeeping — and the disk sells no all-or-nothing pair, so the two orders crash into the orphan and the garbage claim respectively. The old cure: the boot-time whole-disk walk — honest, blind to content, minutes on big disks, and paid on every crash. The journal: write the intent, write the commit record, checkpoint later. On reboot, re-apply the committed and ignore the unsigned — our three-transaction ledger replaying to size 4100, A and B durable, C never promised, and the replay idempotent because the log stores absolute writes. The census: the metadata journal by default, the full-data journal for the strongest guarantee at twice the data writes. The footnotes: write the recorder last when there is no journal — and trust no device ordering, because the wear-levelling FTL reorders everything internally and the flush command is the only true barrier.',
  },
  {
    kind: 'para',
    text: 'Notice what has happened to 7.3’s window. Write-back may stay lazy, because laziness is no longer dangerous. The journal guarantees that whatever the crash interrupts, the visible state after the reboot is exactly the state of the last commit — no half-append ever shows, no orphan is ever visible, no garbage claim is ever served. The speed of write-back and the honesty of write-through, bought for the price of one sequential log write per transaction and one barrier at the boundary. That trade — what to journal, when to flush, how to order the payload against the books — is not an academic exercise. It is the daily craft of the Linux file system, and Chapter 8, The Linux Practice Pole, walks the real ext4 implementation across exactly this ground: the real journal area, the real commit blocks, the ordering a production kernel actually ships.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, this seat is a repeat mark with numerical answers. Given a journal and its commit flags, the walk is mechanical: re-apply the committed in log order, ignore the rest, and read the final state off the applied list — our ledger ends at size 4100 with A in block 25, the bit at 26 cleared, and B in block 26. The idempotence question — why the replay may run twice, and why the log stores absolute writes and never deltas — and the mode census, ext4’s ordered metadata default against ext3’s original full-data mode and its throughput price, round out the trio the examiners return to, term after term.',
  },
  {
    kind: 'formula',
    name: 'The recovery-cost asymmetry',
    latex: 'T_{\\text{fsck}} \\;\\propto\\; \\text{volume size} \\qquad\\qquad T_{\\text{journal replay}} \\;\\propto\\; \\text{the crash’s unfinished work}',
    note: 'The whole-volume walk bills the disk; the replay bills only the interruption — which is why the journal displaced fsck as the default cure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'Four questions return on GATE CSE and UGC NET lines: which of the two lies does each write-order leave; what survives a replay given the commit flags; why the log stores absolute writes (the idempotence law); and which journal mode journals what, at which price, under which name. The replay especially, with a small log and a numerical final size, is the repeat mark of the seat.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Lesson 7.1 taught that appending a record is not one write. Which census is the honest one — the structures an append touches, and what a crash between their writes can leave?',
        options: [
          'An append touches one structure only — the data block; the size and the free map are read, never written.',
          'An append touches the data block and the directory entry holding the file’s name; a crash between the writes leaves a name pointing at garbage.',
          'An append touches the inode’s size and the journal’s commit record; the data write itself is optional, because the log already holds the bytes.',
          'An append touches the free map and the directory entry; the data block is written much later, at checkpoint time.',
          'An append touches two camps — the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed); a crash between the writes leaves either an orphaned block, paid for and invisible, or a size claiming bytes that were never stored.',
        ],
        answer: 4,
        explain:
          'Option 4 is the crash-consistency witness. The payload write puts the bytes in the data block. The bookkeeping write updates the inode’s size (and clears the free-map bit for a freshly claimed block). A crash between the two leaves one of two lies — the orphan (data written, size stale) or the garbage claim (size updated, data stale). Option 0 forgets the bookkeeping: the size must grow and a claimed block must leave the free map, or the books stop matching the platter. Option 1 misplaces the metadata: appending never touches the directory — 7.1’s name-inode split means the directory holds only names, and it is the inode’s size field a crash can strand. Option 2 inverts the design: the journal is the cure for the window, not one of the structures inside it. And the data write is exactly what the bookkeeping must agree with — the log records writes; it does not replace them. Option 3 repeats the directory mistake and drops the payload entirely: the data block is the point of the operation, and nothing defers it to checkpoint except the journal’s own lazy copy of it — a second write, not a delayed first one.',
      },
      {
        q: 'A file system without a journal writes an append’s payload first and its metadata second. The crash lands squarely between the two writes. What does the volume hold when the machine reboots?',
        options: [
          'The payload is on the platter but the size was never updated — the block is orphaned: paid for, invisible, and if the free-map bit cleared, leaked space until someone walks the whole disk.',
          'The size is updated but the payload was never written — the file claims garbage, serving stale bytes at the new offsets.',
          'Neither write survives — the disk detects the interrupted pair and rolls both back to the pre-append state.',
          'Both writes complete — the device holds the pair in its write buffer and finishes them from battery power after the loss.',
          'The journal replays the pair — the log’s copy of the metadata makes the append whole again on boot.',
        ],
        answer: 0,
        explain:
          'Option 0 is the data-first order’s honest crash. The payload landed in the data block, but the size never moved, so no reader can be directed to the new bytes — the orphaned block, paid for and invisible. With the free-map bit cleared the space is outright leaked, and only a full-disk audit finds it. Option 1 describes the other order’s failure: metadata-before-data crashes into the garbage claim, while the question’s order writes the payload first, so the orphan is what remains. Option 2 invents a transactional disk: no device detects or rolls back interrupted pairs — bytes already received persist, which is precisely why the window is dangerous. Option 3 confuses the rare battery-backed device, which may drain its buffers on power loss, with a guarantee of paired completion — and even those devices, the banked extract notes, do not protect against crash corruption; a write buffer is not a promise about pairs. Option 4 summons a journal the scenario does not have — without a log there is nothing to replay, which is the whole reason this crash leaves a lie at all.',
      },
      {
        q: 'Our journal after the crash holds: tx1 (inode.size ← 4100; block 25 ← data A) with a commit record; tx2 (free_map.clear(26); block 26 ← data B) with a commit record; tx3 (inode.size ← 4600; block 30 ← data C) with no commit record. What does the reboot replay leave on the volume?',
        options: [
          'All three transactions re-applied — a replay applies everything found in the log, committed or not.',
          'tx1 and tx2 re-applied — size 4100, block 25 = A, bit 26 cleared, block 26 = B — and tx3 ignored: its two operations were never promised.',
          'Only tx1 re-applied — the replay stops at the last fully checkpointed transaction and treats everything after it as untrusted.',
          'tx3 actively undone — the replay deletes block 30’s contents and restores the old size before returning the volume to service.',
          'Nothing re-applied — the replay distrusts the log after a crash and defers instead to a full fsck walk.',
        ],
        answer: 1,
        explain:
          'Option 1 is the walk. The commit record is the promise, so the replay re-applies tx1’s two operations and tx2’s two operations, in log order — the applied list reads (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B — and tx3, unsigned, is skipped: block 30 is never written and the size stays 4100. Option 0 would publish half-appends: applying uncommitted work is exactly the lie journaling exists to prevent — an unsigned transaction was never promised to any caller. Option 2 misunderstands what the replay trusts: it is the log, not the checkpoint state, that carries the truth, and a committed transaction is re-applied whether or not its checkpoint had even begun — that is the redo in redo log. Option 3 overworks the ignore: the replay does not un-write tx3’s racing bytes — the visibility gate makes that unnecessary, because the size 4100 leaves any such bytes beyond the file’s reach, unreachable and harmless until overwritten. Option 4 inverts the history: the journal was built precisely so that recovery would stop being a whole-volume audit — the log is the one trusted record, and reading it is the recovery.',
      },
      {
        q: 'A machine crashes during the recovery replay itself, and after the second reboot the replay runs a second time. Why does the volume still land in the same state?',
        options: [
          'The replay remembers what it already applied in an on-disk bitmap, so the second run skips the finished operations.',
          'The second run finds the log empty — the first replay erases each transaction as it applies it, before any crash can interrupt.',
          'Every journaled operation is an absolute write (inode.size ← 4100), so re-applying it over its own result changes nothing — the redo is idempotent by construction.',
          'The replay compares each block’s current content with the intended value and skips the writes that already match, using a per-transaction checksum.',
          'Metadata writes are atomic at the device level on all modern disks, so repeated application of them cannot corrupt anything.',
        ],
        answer: 2,
        explain:
          'Option 2 is the idempotence law. Assignment repeated is assignment — writing 4100 over a field already reading 4100, or data A over a block already holding A, lands exactly where it was. So the second pass re-applies the same four operations to the same results, and so would the third. Note this is a requirement on the journal’s grammar, not a cleverness in the replayer. Option 0 invents persistent memory the design refuses to depend on — no bitmap is assumed to survive crashes; the power of the scheme is that it needs none. Option 1 is a half-truth told wrong: the log is truncated only after a transaction is fully checkpointed, and a crash mid-replay absolutely can leave committed entries to walk again — which is safe because of idempotence, not because the log was emptied first. Option 3 describes a content-diffing replayer no real implementation needs — the guarantee comes from the absolute form of the operations, not from comparisons made at replay time. Option 4 is false twice over: metadata writes are ordinary block writes with no special atomicity, and even single-block atomicity would not make repeated logical operations safe — only the absolute-value form does.',
      },
      {
        q: 'Which pairing of journal mode to its named home — and to the price it pays — is the honest one?',
        options: [
          'ext4’s default journals data and metadata together — the full-data mode — buying the strongest guarantee at half the throughput.',
          'The original ext3 mode journaled metadata only; ext4’s default extended the log to carry both camps.',
          'NTFS abandoned journaling and relies on an enhanced boot-time consistency walk instead.',
          'ext4’s default journals only the metadata and orders the data writes; the full-data mode was the original ext3 mode, and its price is that every payload byte is written twice — once into the log, once at checkpoint.',
          'The full-data journal is the faster of the two, because writing the sequential log is cheaper than writing the platter randomly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census. ext4’s default is the metadata journal — the bookkeeping rides the log while the payload writes to the platter under the ordering rule that it flushes before the metadata commit. The original ext3 mode was the full-data journal, and its honest price is the doubling: every payload byte is written once into the log and once at checkpoint. Option 0 swaps the homes — it is ext3 that began with full-data and ext4 that made ordered metadata the default. Option 1 inverts the lineage the same way: the original ext3 mode was the stronger one, and ext4’s default narrowed what rides the log to the bookkeeping. Option 2 misnames NTFS: it is a card-carrying journaling file system, part of the log-based lineage the census counts alongside ext3, ext4, Veritas and Solaris’s UFS. Option 4 tells a half-truth and then misreads it: sequential log writes are indeed cheap — that is the journal’s side benefit for metadata — but the full-data mode pays the payload twice regardless, once into that log and once to its true home, so its throughput is lower, not higher.',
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
            q: 'State the journaling discipline’s three steps in order, and say exactly when the system call is allowed to return success to the application.',
            solution: [
              'Take the discipline as a numbered walk: journal first, promise second, tidy third.',
              'So, step one — write the intent: compose the transaction, every write of the logical operation as absolute values, and record it in the log area. No real structure is touched yet.',
              'Now, step two — write the commit record: the signature that makes the transaction a promise. The moment this record is durable, the operation is guaranteed to survive any crash.',
              'Now, step three — checkpoint, later: apply the logged writes to the real structures in the background, then free the log space.',
              'Check the return: the system call may report success only after step two. The commit record is the promise the caller is being told about. The checkpoint is the kernel’s private business, done at its leisure.',
              'Hence the order is the whole law — journal-then-apply, promise-then-move — and the redo in between is idempotent, so a crash at any step is simply re-run.',
            ],
            answer:
              'Write the intent to the log, write the commit record — only now may the call return success — then checkpoint the real structures later and free the log space.',
          },
          {
            q: 'Walk both orders of the crash window for one append. Name the lie each order leaves. Then say which lie is the lesser one, and why.',
            solution: [
              'Take ledger.dat at 4100 bytes and record C, a 500-byte append (4600 − 4100) bound for block 30: the pair is the payload write block 30 ← data C and the bookkeeping write inode.size ← 4600.',
              'So, order A — payload first: the block holds C, the crash lands before the size write, and the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible; if the free-map bit cleared, the space is leaked until a whole-disk walk finds it.',
              'Now, order B — bookkeeping first: the size reads 4600, the crash kills the payload write, and block 30 still holds its old bytes; every read of bytes 4100..4599 returns stale content. Outcome (ii), the file claims garbage.',
              'Check the comparison: the orphan wastes space quietly; the garbage claim serves lies to readers with the books in perfect internal agreement — and a bookkeeping audit cannot even see it, because the size, the pointers and the free map all match.',
              'Hence the ordering cure: write the recorder last — metadata-after-data for the common append — converting the intolerable visible lie into the tolerable invisible waste.',
            ],
            answer:
              'Payload-first crashes into the orphan (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes); the orphan is lesser because wasted space is recoverable, while served lies are invisible even to an audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A fresh volume reboots after a crash. Its journal holds three transactions: tx1 (inode.size ← 2400; block 12 ← data P) — commit record present; tx2 (free_map.clear(14); block 14 ← data Q) — no commit record; tx3 (inode.size ← 2900; block 22 ← data R) — commit record present. What does the replay apply, in what order, and what is the file’s final size?',
            solution: [
              'Take the flags first, not the numbers: the commit record is the promise, and only promised work is re-applied.',
              'So, tx1 is signed — re-apply both operations: inode.size ← 2400, then block 12 ← data P.',
              'Now, tx2 has no commit record — ignore it entirely: bit 14 is never cleared and block 14 is never written; any racing bytes of Q sit unreferenced and unreachable.',
              'Now, tx3 is signed — re-apply both operations: inode.size ← 2900, then block 22 ← data R.',
              'Check the applied list in log order: (1) inode.size ← 2400; (1) block 12 ← P; (3) inode.size ← 2900; (3) block 22 ← R — the hole where tx2 sat is skipped, and the walk continues past it.',
              'Hence the final state: size 2900, P durable in block 12, R durable in block 22, block 14 untouched — Q was never promised, so Q never happened; if the writer still wants Q, it simply re-issues the append.',
            ],
            answer:
              'Applied in log order: (1) inode.size ← 2400, (1) block 12 ← P, (3) inode.size ← 2900, (3) block 22 ← R; tx2 ignored — final size 2900, block 14 never claimed, Q never promised.',
          },
          {
            q: 'Run our journal’s replay a second time — the machine crashed during recovery itself — and prove the state does not move. Then say what a journal of deltas would have printed instead, and why the law forbids deltas.',
            solution: [
              'Take the applied list of pass one: (1) inode.size ← 4100; (1) block 25 ← data A; (2) free_map.clear(26); (2) block 26 ← data B — with tx3 ignored and the size at 4100.',
              'So, run pass two over the same log: the commit flags have not changed, so the same four operations are re-applied in the same order.',
              'Now, watch each operation land on its own result: inode.size ← 4100 over a field already reading 4100 writes 4100; block 25 ← A over a block already holding A writes A; the bit at 26 is cleared though already clear; block 26 ← B writes B again.',
              'Check the outcome: the state after pass two is indistinguishable from the state after pass one — size 4100, A in block 25, bit 26 clear, B in block 26, C still never promised. That is idempotence.',
              'Now, the delta counter-example: had record C’s append been committed and journaled as a delta — size += 500 — one replay would land honestly at 4600. A second replay would print 5100 — a file claiming 500 bytes nobody stored.',
              'Hence the law: the journal records states as absolute writes, never deltas — re-application must be indistinguishable from application, or recovery itself becomes the corrupter.',
            ],
            answer:
              'Pass two re-applies the same absolute writes over their own results — size 4100, block 25 = A, bit 26 cleared, block 26 = B, identical to pass one; a delta journal (size += 500) would print 5100 on the second pass — the lie the absolute-write law forbids.',
            figures: [
              {
                caption:
                  'Idempotence: pass one re-applies (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B; pass two re-applies the same absolute writes over their own results — same state, both times.',
                svg: os74IdempotentReplaySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The journaling census, priced: compare the metadata journal and the full-data journal — what rides the log in each, what each guarantees about a committed append after a crash, what each pays, and which named file systems home each mode.',
            solution: [
              'Take the census as a two-row ledger: what is journaled, what is guaranteed, what it costs.',
              'So, the metadata journal — ext4’s default: only the bookkeeping rides the log (sizes, pointers, free-map bits); the payload writes straight to the platter, ordered so that it flushes before the metadata commit.',
              'Now, its guarantee: the structures can never disagree after a crash — a committed append’s books survive and no half-append is ever visible; the payload itself may lag, which is the flush’s business.',
              'Now, the full-data journal — the original ext3 mode: both camps ride the log, payload and bookkeeping alike; a committed append’s bytes themselves are guaranteed durable after the crash.',
              'Check the price: the metadata mode writes the payload once. The full-data mode writes every payload byte twice — once into the sequential log, once at checkpoint to its true home — the throughput price that moved the default.',
              'Hence the trade: buy exactly the guarantee the workload needs — bookkeeping consistency by default; payload durability at double the data writes when the workload truly demands it.',
            ],
            answer:
              'Metadata journal (ext4’s default): bookkeeping rides the log, data ordered ahead of the commit and written once — the books never lie. Full-data journal (the original ext3 mode): the payload rides the log too, guaranteed durable after a crash — at the price of writing every payload byte twice.',
            figures: [
              {
                caption:
                  'The two journal modes: the metadata journal sends the data straight to the platter (written once, ordered before the commit) while only the bookkeeping rides the log; the full-data journal sends both camps through the log — every payload byte written twice.',
                svg: os74JournalModesSvg(),
              },
            ],
          },
          {
            q: 'Price the recovery: a crash interrupts one 500-byte append on a volume of millions of blocks. Compare what fsck must read with what the journal replay must read, state how each cost scales, and say why the industry moved.',
            solution: [
              'Take the two recoveries side by side: the audit versus the ledger.',
              'So, fsck’s program: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — comparing claims, fixing orphans and lies. It must read everything because it knows nothing: the damage could be anywhere.',
              'Now, the journal replay’s program: read the log — a small, reserved, sequential area — check the commit flags, re-apply the un-checkpointed committed operations, ignore the unsigned ones. On our ledger: four absolute writes and one ignored transaction.',
              'Check the scaling honestly: the fsck walk bills the volume — minutes on big disks, and on terabyte-scale volumes the banked extract is blunt: hours of clock time — charged on every crash, whatever the damage. The replay bills only the crash’s unfinished work — seconds, proportional to the live log, never to the disk.',
              'Hence the verdict: recovery cost proportional to the damage beats recovery cost proportional to the empire. That is why the journal displaced the boot-time walk as the default cure, and fsck survives as the deep audit of last resort.',
            ],
            answer:
              'fsck reads the whole volume — minutes to hours, charged on every crash; the journal replay reads only its small log and re-applies at most the un-checkpointed committed work — seconds. The asymmetry — cost proportional to damage versus cost proportional to volume size — is why the journal won.',
            figures: [
              {
                caption:
                  'The recovery time ledger: fsck sweeps every inode, block and map bit of the whole volume (minutes on big disks, hours on terabytes, every crash), while the journal replay reads only the small log and re-applies the committed few — seconds.',
                svg: os74TimeLedgerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 7R — part-os7R-a.ts ====================

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT MAP (the four seats as stations, the five
// bridges named — the unit’s engine-verified census, pins-os7.txt §A-D).
// Body Figure 2: THE THREE BLOODLINES (the METADATA / LAYOUT / DURABILITY
// lines walked across all four seats, full width).
// Every number quoted is the pinned census, exactly as the engine
// verified it.
// =====================================================================

// Figure 1 — the unit map: ch.6's unopened backing store enters at the
// left; the four seats stand as stations; ch.8's practice pole waits at
// the right; the five bridges carry the handoffs.
function os7RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const gapArrow = (x1: number, x2: number): string =>
    `<line x1="${x1 + 3}" y1="240" x2="${x2 - 9}" y2="240" stroke="#d97706" stroke-width="1.8"/>` +
    `<polygon points="${x2},240 ${x2 - 10},235.5 ${x2 - 10},244.5" fill="#d97706"/>`
  const bridge = (cx: number, lines: string[]): string =>
    lines
      .map(
        (ln, i) =>
          `<text x="${cx}" y="${196 + i * 14}" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700" ${halo}>${ln}</text>`,
      )
      .join('')
  const island = (
    x: number,
    w: number,
    fill: string,
    titles: string[],
    lines: string[],
    stamp: string,
  ): string => {
    const t2 = titles.length - 1
    let s = `<rect x="${x}" y="92" width="${w}" height="210" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
    titles.forEach((t, i) => {
      s += `<text x="${x + w / 2}" y="${112 + i * 14}" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>${t}</text>`
    })
    s += `<line x1="${x + 10}" y1="${126 + t2 * 8}" x2="${x + w - 10}" y2="${126 + t2 * 8}" stroke="#94a3b8" stroke-width="1"/>`
    lines.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + w / 2}" y="${152 + t2 * 8 + i * 17}" text-anchor="middle" fill="#1e293b" font-size="9.8" ${halo}>${ln}</text>`
    })
    s += `<line x1="${x + 10}" y1="${264 + t2 * 8}" x2="${x + w - 10}" y2="${264 + t2 * 8}" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + w / 2}" y="${284 + t2 * 8}" text-anchor="middle" fill="#7c3aed" font-size="10" font-weight="700" ${halo}>${stamp}</text>`
    return s
  }
  return `<svg viewBox="0 0 1460 368" role="img" aria-label="The unit map as one chain: chapter 6's backing-store promise enters at the left — the store 6.3 named and never opened; station 7.1 the inode census holds the name-inode split and the reach ladder 48 KB plus 4 MB plus 4 GB with the 5-MB file touching the double rung; station 7.2 the allocation census holds the three methods priced, the FAT echo, and the 16-block bitmap with 9 free blocks and the 5-block refusal; station 7.3 the write path holds the page cache, write-through versus write-back, and the queue at head 40 with requests 12, 78, 9, 90, 34, 58 priced FCFS 324, SSTF 112, SCAN 131, C-SCAN 84; station 7.4 the durability ledger holds the crash window, the replay with tx1 and tx2 applied and tx3 ignored, the three-step discipline and the flush barrier; chapter 8, the Linux Practice Pole, waits at the right. The bridges read: the store comes due, the pointers need targets, arranged now move it, write-back opens the window, the craft on real ground." ${font}>
  <text x="730" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the unit map — four stations, five bridges, one chain</text>
  <text x="730" y="44" text-anchor="middle" fill="#64748b" font-size="11">from chapter 6’s unopened backing store to chapter 8’s practice pole — every number is the engine-verified census</text>
  ${island(12, 138, '#e2e8f0', ['ch. 6 · the promise'], ['the backing store 6.3', 'named, never opened —', 'every page it fetched,', 'every page it wrote back', 'lives on THIS ground:', 'files, the durable unit', ''], 'the store comes due')}
  ${gapArrow(150, 214)}
  ${bridge(182, ['the store', 'comes due'])}
  ${island(214, 210, '#e2e8f0', ['7.1 · the inode census'], ['the name-inode split —', 'the NAME lives in the', 'directory, EVERYTHING', 'ELSE in the inode', 'the ladder: 48 KB + 4 MB', '+ 4 GB · the 5-MB file', 'touches the double rung'], 'the inode never knows its name')}
  ${gapArrow(424, 488)}
  ${bridge(456, ['the pointers', 'need targets'])}
  ${island(488, 210, '#e2e8f0', ['7.2 · the allocation census'], ['the three methods priced —', 'contiguous · linked · indexed', 'the FAT echo: the chain', 'pulled into one table', 'the bitmap: 16 blocks,', '9 free · runs 0-3, 7-8,', '11-13 · the refusal'], '9 free — and the 5-block refusal')}
  ${gapArrow(698, 762)}
  ${bridge(730, ['arranged —', 'now move it'])}
  ${island(762, 210, '#e2e8f0', ['7.3 · the write path'], ['the page cache — a write', 'lands dirty · write-through', 'pushes, write-back waits', 'the queue: head 40 ·', 'requests 12, 78, 9, 90,', '34, 58 → FCFS 324 · SSTF', '112 · SCAN 131 · C-SCAN 84'], 'SSD honesty: no arm, no seeks')}
  ${gapArrow(972, 1036)}
  ${bridge(1004, ['write-back', 'opens the', 'window'])}
  ${island(1036, 210, '#e2e8f0', ['7.4 · the durability ledger'], ['the crash window — data', 'and metadata disagree', 'the replay: tx1, tx2', 'applied · tx3 ignored', '· idempotent · the three-', 'step discipline · the', 'flush barrier'], 'the flush — the only barrier')}
  ${gapArrow(1246, 1310)}
  ${bridge(1278, ['the craft on', 'real ground'])}
  ${island(1310, 138, '#e2e8f0', ['ch. 8 · the Linux', 'Practice Pole'], ['the real ext4 craft', 'on this ground —', 'extents · the journal', 'in production · procfs,', 'sysctl — every choice', 'this unit priced, shipped', ''], 'walk it for real')}
  <text x="730" y="332" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">read left to right: the store comes due, the bytes are named and keyed, placed and priced, walked and scheduled, made durable — one unit, four flagships</text>
  <text x="730" y="352" text-anchor="middle" fill="#64748b" font-size="10.5">every number on every island is the engine-verified census — recite it cold, rebuild it from nothing</text>
</svg>`
}

// Figure 2 — the three bloodlines: four seat columns crossed by three
// rows (METADATA, LAYOUT, DURABILITY); every chip files a pinned fact
// on exactly one line.
function os7RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const colX = [150, 350, 550, 750]
  const colCx = colX.map((x) => x + 90)
  const heads = ['7.1 · the inode census', '7.2 · allocation', '7.3 · the write path', '7.4 · the durability ledger']
  const chip = (col: number, y: number, fill: string, stroke: string, ink: string, lines: string[]): string => {
    let s = `<rect x="${colX[col]}" y="${y}" width="180" height="108" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
    lines.forEach((ln, i) => {
      s += `<text x="${colCx[col]}" y="${y + 22 + i * 17}" text-anchor="middle" fill="${ink}" font-size="9.8"${i === 0 ? ' font-weight="700"' : ''} ${halo}>${ln}</text>`
    })
    return s
  }
  const link = (col: number, y: number, stroke: string): string =>
    `<line x1="${colX[col] + 180}" y1="${y + 54}" x2="${colX[col + 1]}" y2="${y + 54}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3 3"/>`
  const rows = [
    { y: 96, label: 'METADATA', sub: 'the facts, their keys', ink: '#1e293b', stroke: '#2563eb', fill: '#e2e8f0' },
    { y: 216, label: 'LAYOUT', sub: 'where the bytes live', ink: '#334155', stroke: '#059669', fill: '#e2e8f0' },
    { y: 336, label: 'DURABILITY', sub: 'what survives the crash', ink: '#1e293b', stroke: '#d97706', fill: '#e2e8f0' },
  ]
  let grid = ''
  rows.forEach((r) => {
    grid += `<text x="75" y="${r.y + 50}" text-anchor="middle" fill="${r.ink}" font-size="11" font-weight="700" ${halo}>${r.label}</text>`
    grid += `<text x="75" y="${r.y + 66}" text-anchor="middle" fill="#64748b" font-size="9.5" ${halo}>${r.sub}</text>`
    for (let c = 0; c < 3; c++) grid += link(c, r.y, r.stroke)
  })
  return `<svg viewBox="0 0 940 500" role="img" aria-label="The three bloodlines as a grid: four seat columns crossed by three rows. The METADATA row runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the metadata-as-pages fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. The LAYOUT row runs the pointer ladder 12 direct plus 3 indirect reaching 48 KB, 4 MB and 4 GB, the three methods priced plus the FAT echo and the bitmap with its 9-free refusal, the queue ordering the arm’s tour with totals 324, 112, 131 and 84, and the checkpoint landing the log’s order into the real structures. The DURABILITY row runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the journal’s replay with the flush as the only true barrier." ${font}>
  <text x="470" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the three bloodlines — three lines across four seats</text>
  <text x="470" y="44" text-anchor="middle" fill="#64748b" font-size="11">METADATA carries the facts and their keys · LAYOUT carries placement · DURABILITY carries survival</text>
  ${heads
    .map(
      (h, i) =>
        `<text x="${colCx[i]}" y="80" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>${h}</text>`,
    )
    .join('')}
  ${grid}
  ${chip(0, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the attribute census —', 'name · identifier · type ·', 'location · size · protection', 'owner · time/date; the inode', 'number is the metadata key'])}
  ${chip(1, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the directory: a table of', '(name, inode) pairs — the', 'linear list vs the hash', 'table, the dentry cache', 'above, hard links → the DAG'])}
  ${chip(2, 96, '#e2e8f0', '#2563eb', '#1e293b', ['metadata is pages too —', 'the size and the free map', 'ride the same cache and', 'queue (the crash pair,', 'named before 7.4)'])}
  ${chip(3, 96, '#e2e8f0', '#2563eb', '#1e293b', ['the journal keeps the', 'pair honest: tx1, tx2', 'applied, tx3 ignored —', 'metadata restored', 'idempotently across crashes'])}
  ${chip(0, 216, '#e2e8f0', '#059669', '#334155', ['the pointer ladder —', '12 direct + 3 indirect,', 'reaching 48 KB + 4 MB', '+ 4 GB: the inode’s own', 'map of the file’s blocks'])}
  ${chip(1, 216, '#e2e8f0', '#059669', '#334155', ['the methods priced:', 'contiguous · linked ·', 'indexed + the FAT echo', '+ the bitmap: 9 free in', 'three runs — the refusal'])}
  ${chip(2, 216, '#e2e8f0', '#059669', '#334155', ['the queue orders the', 'arm’s tour of the layout', '— 324 / 112 / 131 / 84', 'on the pinned queue; the', 'cache decides what crosses'])}
  ${chip(3, 216, '#e2e8f0', '#059669', '#334155', ['the checkpoint lands the', 'log’s order into the real', 'structures — the disk’s', 'final layout, made', 'honest by the replay'])}
  ${chip(0, 336, '#e2e8f0', '#d97706', '#1e293b', ['the file IS the durable', 'unit — data outlives the', 'process that wrote it;', 'the census records what', 'must outlive'])}
  ${chip(1, 336, '#e2e8f0', '#d97706', '#1e293b', ['the link count guards', 'deletion — the data dies', 'only at count zero, with', 'no process holding the', 'file open'])}
  ${chip(2, 336, '#e2e8f0', '#d97706', '#1e293b', ['write-through pays now,', 'write-back pays later —', 'between return and flush', 'yawns the crash window', '7.4 must answer'])}
  ${chip(3, 336, '#e2e8f0', '#d97706', '#1e293b', ['fsck’s whole-disk minutes', 'cured by the journal’s', 'one-pass replay; the FTL', 'reorders internally —', 'the flush, only the flush'])}
  <text x="470" y="472" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>trace any one line across the four columns — every fact files on exactly one bloodline</text>
  <text x="470" y="490" text-anchor="middle" fill="#64748b" font-size="10.5">the numbers on every chip are the census you must recite cold</text>
</svg>`
}

export const blocks7Ra: Block[] = [
  {
    kind: 'para',
    text: 'A unit review has one honest job: to make sure the four lessons you just read come back to you as one thing. Think of tidying your toy shelf after playtime. You lift every toy, say its name out loud, and put it back where it belongs. That is this lesson. Unit 7 opened the store that chapter 6 promised and never described. That store is the nonvolatile ground — the memory that stays put even when the power goes off — under every page the pager fetched and wrote back. It opened in four movements, and each one hands the baton to the next. Lesson 7.1 asked what a file is, and answered with a split: the name in the directory, everything else in the inode, and a ladder of pointers reaching 48 KB, 4 MB, 4 GB. Lesson 7.2 asked what the pointers point at, and priced the three classical answers — contiguous, linked, indexed — beside the free map that all of them must consult. Lesson 7.3 walked a single write down from the call to the platter, and let four schedulers fight over the order of its queue. Lesson 7.4 stood exactly where every fast policy had been quietly cheating — at the crash — and installed the journal that makes laziness honest. This lesson closes the ring. We recite the census. We walk the concept map. We trace the three bloodlines. We reckon the trades. We lay out the drill week. We climb the self-test ladder. And we stand at the door of chapter 8.',
  },
  {
    kind: 'para',
    text: 'Start with the warning every review in this book carries, because it is the difference between recognising and owning. Picture a flashcard. You look, you nod — you recognise it. But could you rebuild it from nothing on a blank page? That is owning. Every number below is engine-verified — the same pin table that graded the four seats’ own witnesses grades the recitations here — and the numbers are quoted exactly. The reach ladder: 48 KB + 4 MB + 4 GB, with the 5-MB file touching the double rung. The 16-block bitmap: 9 free blocks in runs 0-3, 7-8 and 11-13, the 3-block first fit at 0, 1, 2, the 4-block fit at 0-3, and the 5-block refusal. The disk queue: head 40 with requests 12, 78, 9, 90, 34, 58, walked to FCFS 324, SSTF 112, SCAN 131 and C-SCAN 84. The journal replay: tx1 and tx2 applied, tx3 ignored, idempotent. Treat each of these as a fact you can rebuild from nothing — a fact you can price on a blank page — not a string you would recognise on a flashcard.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Say the four seats’ engine-verified flagships out loud — the witnesses, quoted exactly, rebuilt cold.',
      'Walk the concept map: one chain, from chapter 6’s backing-store promise to chapter 8’s real ext4. Name every bridge as you cross it.',
      'Trace the three bloodlines — METADATA, LAYOUT, DURABILITY — across all four seats. File every fact on its own line.',
      'Reckon the unit’s honest trades: random access against fragmentation, the small-file index tax, write-back speed against the crash window, journal throughput against full-data safety. Every trade has a deal and a bill.',
      'Lay out the one-week drill — keepers re-derived, forgettables only re-named. Then climb the ten-question self-test ladder against honest keys.',
      'Stand at the doorstep of chapter 8, the Linux Practice Pole. Hold the GATE register in your hand.',
    ],
  },
  { kind: 'heading', text: 'The Unit Census: Four Seats, Four Flagships' },
  {
    kind: 'para',
    text: 'Why do we count numbers first? Because in this unit, even more than in the chapter before it, the ideas live inside their witnesses. A witness is a worked example with real numbers in it — the way you remember your birthday party by counting the candles. The name-inode split is not a ghost idea. It is the rename that edits one directory entry while the inode, unbothered, keeps every other fact of the file. Fragmentation is not a mood. It is 9 free blocks out of 16 refusing a 5-block file, because the longest run is 4. Scheduling is not a metaphor. It is 324 cylinders of honest thrashing cut to 112 by greed and to 84 by a one-way sweep. Durability is not a slogan. It is a replay that re-applies two transactions, ignores a third, and lands the same state whether it runs once or twice. Recite the census and you hold the unit’s skeleton. Then the prose of four lessons has somewhere to hang.',
  },
  {
    kind: 'table',
    caption: 'The unit census — the four flagships, exactly as the engine verified them. Say each one back, like naming your toys after playtime.',
    head: ['Seat', 'The flagship, exactly as the engine verified it'],
    rows: [
      [
        '7.1 · the inode census',
        'The name-inode split: the NAME lives in the directory — a mapping of name to inode number — and EVERYTHING ELSE lives in the inode: the type, size, timestamps, protection and the block pointers. Renaming edits only the directory entry. The inode never knows its own name. The reach ladder, on 4-KB blocks with 4-byte pointers, holds 1,024 pointers per block: the 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double-indirect adds 4 GB — and a 5-MB file touches the double rung. Hard links: a second directory entry pointing at the same inode. The link count goes 1 → 2. The data dies only at count zero, with no process holding the file open.',
      ],
      [
        '7.2 · the allocation census',
        'The three methods, priced. CONTIGUOUS: one run — random access is arithmetic, but the extent must be found, and files cannot grow gracefully. LINKED: a block pointer per block — no external fragmentation, but random access walks the chain. INDEXED: one pointer array in a single block — but small files pay a whole index block, and large files chain. The FAT echo: the pointers pulled out of the data blocks into one in-memory table. The bitmap walk: 16 blocks, 9 free in runs 0-3 (4), 7-8 (2) and 11-13 (3). A 3-block file first-fits at 0, 1, 2 — the engine’s alternative: 11, 12, 13. A 4-block file fits at 0-3. A 5-block file is refused: the longest run is 4. And with hard links the directory tree becomes a DAG.',
      ],
      [
        '7.3 · the write path',
        'A write lands in the PAGE CACHE first, marked dirty. Write-through pushes through to disk at each write — safe, slow. Write-back flushes lazily — fast, and the durability question 7.4 inherits. Reads are served from the cache on hits, and read-ahead is named. The queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS 324 — the arrival order walked. SSTF 112 — 34 first, then 12, 9, 58, 78, 90: the closest-first greed. SCAN 131 — 40 up to 58, 78, 90, then down 34, 12, 9. C-SCAN 84 — 40 up to 90, wrap, 0 up to 34. The honesty: SSTF can starve far requests. On an SSD there is no seek arm, and the scheduler degenerates.',
      ],
      [
        '7.4 · the durability ledger',
        'Appending a block touches TWO structures — the data block, and the inode’s size plus the free-map update. A crash between the writes orphans the block — paid for, invisible — or leaves the file claiming garbage. The journal replay: the write-ahead log records each transaction before the structures are touched. The crash lands after tx2’s commit. On reboot, tx1 (the size 4100 + block 25 = data A) and tx2 (the free-map clear + block 26 = data B) are re-applied. tx3 (the size 4600 + block 30 = data C) is ignored — no commit record, its two operations never promised. And the replay is idempotent. The three-step discipline: write the intent, write the COMMIT record, later CHECKPOINT and free the log. The metadata journal is ext4’s default. The full-data journal is ext3’s original mode. And the flush is the only true barrier on flash.',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four flagships as one story, and the unit stops being a pile of mechanisms. A file needs an identity that outlives its names, and the split gives it one (7.1). The identity’s pointers need something to point at, and the allocation methods price the choices against the free map (7.2). The chosen layout is a static truth — until a write must travel it. Then the write descends through the page cache, onto a device queue, under an arm that hates disorder (7.3). And every speed the path buys is a loan against the platter, repayable on a schedule a crash may interrupt. The journal is the honest repayment plan (7.4). Four seats, one escalation: name it, place it, move it, keep it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite seat 7.1 — the split, the ladder, the two links.',
    steps: [
      'Take the split first, because everything else in the seat hangs off it. The NAME lives in the directory — one row of a table mapping names to inode numbers. And EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers. The identifier, the inode number, is the metadata key. The name is just a directory entry pointing at it.',
      'So the rename is the cheapest possible metadata operation. Delete the old entry. Add the new one. Same inode number, same link count, same timestamps. The inode never knows its own name.',
      'Now the ladder, with 4-KB blocks and 4-byte pointers. One block holds 4,096 ÷ 4 = 1,024 pointers. The 12 direct pointers reach 12 × 4,096 = 49,152 bytes — 48 KB — with ONE metadata read. The single-indirect block adds 1,024 more pointers, reaching 4 MB. The double-indirect adds 1,024 × 1,024, reaching 4 GB. So the ladder reads 48 KB + 4 MB + 4 GB, with the triple-indirect squared once more.',
      'Check the census witness. A 5-MB file is 5 × 1,048,576 = 5,242,880 bytes. The direct and single rungs together reach only 49,152 + 4,194,304 = 4,243,456 bytes. So the 5-MB file touches the double rung, and the triple never stirs.',
      'Hence the two links. A hard link is a second directory entry pointing at the SAME inode. The link count goes 1 → 2. Deleting one entry decrements it. And the data dies only when the count reaches zero AND no process holds the file open. The symbolic link is a separate small file whose CONTENT is a path. Delete the target, and the symlink dangles.',
    ],
    answer:
      'Name in the directory, everything else in the inode; the rename edits one entry and stops. The ladder: 48 KB + 4 MB + 4 GB; the 5-MB file touches the double rung. Hard links share the inode with a count; symlinks dangle.',
  },
  {
    kind: 'para',
    text: 'The census’s honest note deserves its echo: the design prices the common case. Twelve direct pointers sound stingy at first. Then ask what most files weigh. Small. So the twelve pointers sound like exactly the right bet: one metadata read covers the typical file entire, and the rungs that cost extra reads are the rungs atypical files must pay for. Think of a school bus with twelve front seats. Almost every ride fills only the front seats. The roof rack is there for the rare big trip. That is the first appearance of a pattern this unit plays four times: pay for what you actually use, and make the common case cheap — even — especially — when the general case is expensive.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Recite seat 7.2 — one file, three bills, one refusal.',
    steps: [
      'Take the three methods as one ledger on the same five-block file. CONTIGUOUS: the file occupies one run. Random access is arithmetic — file block i at start + i — and nothing on the disk is consulted. The bill: the run must EXIST (external fragmentation, 6.1’s disease back for files), and the size must be guessed at creation.',
      'So LINKED: a block pointer per block. Any free block serves. Growth is one link on the tail. But random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
      'Now INDEXED: one pointer array in a single index block. Random access is arithmetic on the index. The bill: the small-file tax — a whole index block per file — and the chaining or laddering that large files need. That is the multi-level echo of 6.2’s page tables, one level up.',
      'Check the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table. Random access still walks the chain, but through the cached table rather than the disk. That is the MS-DOS and USB-stick heritage, named.',
      'Now the free map every method must consult, walked. The 16-block bitmap has 9 free blocks, in runs 0-3 (4), 7-8 (2) and 11-13 (3). A 3-block file first-fits at 0, 1, 2 — the engine’s alternative is 11, 12, 13. A 4-block file fits at 0-3. A 5-block file cannot fit ANYWHERE contiguously, because the longest run is 4.',
      'Hence the refusal’s lesson: 9 free blocks, and no run of five. Fragmentation again, at the free-map level — 6.1’s witness one storey down. The total suffices; no single hole does. And once hard links let one inode appear under two paths, the directory tree becomes a DAG. The shared subtree cannot be deleted along both paths at once, and the link count stands guard.',
    ],
    answer:
      'Contiguous: arithmetic, but find the run and guess the size. Linked: any block serves, but the walk and the pointer tax. Indexed: arithmetic on the index, but the small-file tax and the chaining. FAT: the chain in one cached table. The bitmap: 3-block at 0-2, 4-block at 0-3, 5-block refused — longest run 4.',
  },
  {
    kind: 'para',
    text: 'Notice the rhyme the census keeps insisting on. Chapter 6’s opening lesson watched free memory totalling 190 KB refuse a 100-KB request. No single hole was large enough. 7.2’s bitmap watches nine free blocks refuse a 5-block file — for exactly the same reason. The disease is one disease: contiguity demanded of a shattered store. And the cures rhyme too. Scatter the pieces and keep a map — the linked and indexed methods, the page tables’ echo. Or keep the arithmetic and manage the runs — the bitmap’s first-fit walk. When an examiner dresses the old witness in fresh numbers, that is the rhyme to hear.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recite seat 7.3 — the path down, and the four bills of one queue.',
    steps: [
      'Take the write path first. A write lands in the PAGE CACHE first — the page is marked dirty: changed in memory, owed to the disk. Write-through pushes through to the disk at each write: safe, slow. Write-back flushes lazily in batches: fast — and the durability question that 7.4 inherits. Reads are served from the cache on hits, and the read-ahead prefetch is named.',
      'So the queue: the head rests at cylinder 40 when the requests arrive — 12, 78, 9, 90, 34, 58. FCFS walks the arrival order: 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders of honest thrashing.',
      'Now SSTF, the closest-first greed. From 40 the nearest is 34 (6). Then 12 (22). Then 9 (3). Then 58 (49). Then 78 (20). Then 90 (12). That is 112 cylinders, service order 34, 12, 9, 58, 78, 90.',
      'Check SCAN, the elevator. Up from 40 through 58 and 78 to 90 — 50 cylinders. Then down through 34, 12 and 9 — 81 more. Total 131. And C-SCAN, one way only: up to 90 (50), the wrap to 0 uncharged, then up through 9, 12 and 34 (34). Total 84 — the uniform wait bought with an empty return.',
      'Hence the spread prices the policies — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the two admissions that keep it honest. SSTF’s greed can starve far requests: our own 90 arrived fourth and was served last. And on an SSD there is no seek arm at all — every block equally far — so the scheduler degenerates toward simple FCFS with merging.',
    ],
    answer:
      'Cache first, dirty; write-through pays per write, write-back batches. FCFS 324, SSTF 112 (34, 12, 9, 58, 78, 90), SCAN 131 (50 up, 81 down), C-SCAN 84 (wrap uncharged); SSTF starves, and the SSD has no arm.',
  },
  {
    kind: 'para',
    text: 'Hold the spread up to the light, because it is the unit’s cheapest lesson and its most quotable. Order alone cut the arm’s travel from 324 to 112 — nearly two-thirds. Nothing was touched: not the hardware, not the queue, not a single request. Nothing else in the chapter buys that much for that little. But hold the honesty up beside it. 112 is the greedy number, and greed has a victim — the request at 90. Its distance grew to 81 cylinders before the queue drained. Under a sustained middle-band stream it would never have been reached at all. The elevator and the one-way sweep exist precisely to cap that wait. And their totals, 131 and 84, are what the cap costs.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recite seat 7.4 — the window, the replay, the barrier.',
    steps: [
      'Take the crash-consistency witness. Appending a block to a file touches TWO structures — the data block itself, and the inode’s size plus the free-map update. A crash between the two writes leaves one of two messes. Either an orphaned block — written, paid for, invisible: the size never grew. Or a file claiming garbage — the size grew, the data never landed. The reorder is the whole problem: data-before-metadata and metadata-before-data crash differently, and neither order is safe alone.',
      'So the journal, walked on our three transactions. The write-ahead log records each transaction BEFORE the disk structures are touched. tx1 — inode size 4100, block 25 = data A — committed. tx2 — free-map clear, block 26 = data B — committed. tx3 — inode size 4600, block 30 = data C — no commit record. And the crash lands after tx2’s commit.',
      'Now the replay. On reboot, re-apply tx1 and tx2 — the applied list is (1, inode size), (1, block 25), (2, free-map clear), (2, block 26). And IGNORE tx3 entirely. Without a commit record, its two operations were never promised.',
      'Check the idempotence — the property that makes automatic replay safe. The operations are assignments, not increments. Setting the size to 4100 twice lands the same state as setting it once. So running the replay twice lands exactly where running it once did.',
      'Hence the discipline and the modes. The three steps: write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log space. The metadata journal (ext4’s default) journals only the metadata and orders the data writes. The full-data journal (ext3’s original mode) journals both, at a throughput price. And the flash honesty closes the seat. The wear-levelling translation layer reorders everything internally. So the flush command — the fsync barrier — is the only true barrier.',
    ],
    answer:
      'Two structures, one crash, two corruptions; the journal records intent first; the replay re-applies tx1 and tx2, ignores tx3, idempotently; intent → commit → checkpoint; metadata against full-data; the flush is the only barrier flash honours.',
  },
  {
    kind: 'para',
    text: 'The seat’s arc deserves its one-line history, because it explains why the machinery looks the way it does. The old cure was fsck. On boot, walk the whole disk. Check every inode and block against the free map. Fix orphans and lies. It was slow — minutes on big disks — and paid on EVERY crash. The journal cures the cure. Instead of auditing everything after the fact, promise the small thing in advance. Write down what you are about to do. Mark it committed. Do it at leisure. Recovery shrinks from a whole-disk interrogation to a single pass over a short log. That trade — a little written-down intent in exchange for a lot of recovery time — is the unit’s last and best bargain.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the inode',
        def: 'the file’s own record — type, size, timestamps, protection and the block pointers — everything except the name. The name lives in the directory. The inode never knows its own name.',
      },
      {
        term: 'the reach ladder',
        def: 'the inode’s pointer rungs on 4-KB blocks with 4-byte pointers: 12 direct pointers reach 48 KB, the single-indirect rung adds 4 MB, the double adds 4 GB. The 5-MB file touches the double rung. The design prices the common small file.',
      },
      {
        term: 'the hard link',
        def: 'a second directory entry pointing at the SAME inode. The link count goes 1 → 2. The data dies only when the count reaches zero, with no process holding the file open.',
      },
      {
        term: 'the File Allocation Table (FAT)',
        def: 'the linked allocation method with the pointers pulled out of the data blocks into one in-memory table. The chain still walks, but through cache rather than disk. The MS-DOS and USB-stick heritage.',
      },
      {
        term: 'the free-space bitmap',
        def: 'the bit-vector map of free blocks — on our census, 16 blocks with 9 free in runs 0-3, 7-8 and 11-13. First fit walks it from the bottom. The 5-block file is refused, because the longest run is 4.',
      },
      {
        term: 'the page cache',
        def: 'the kernel-memory intercept where a write lands first, marked dirty. Reads are served from it on hits. And write-back defers the crossing.',
      },
      {
        term: 'the disk schedulers',
        def: 'the orderers of the device queue — on the pinned queue (head 40; requests 12, 78, 9, 90, 34, 58): FCFS 324, SSTF 112, SCAN 131, C-SCAN 84. SSTF can starve far requests. And the SSD has no arm.',
      },
      {
        term: 'the crash window',
        def: 'the gap write-back opens between the return of a write and its flush. The only copy lives in memory. A crash there leaves data and metadata disagreeing.',
      },
      {
        term: 'the journal',
        def: 'the write-ahead log: intent written first, commit record second, checkpoint later. The replay re-applies committed transactions and ignores the uncommitted — idempotently.',
      },
      {
        term: 'the flush barrier',
        def: 'the command that crosses the flash translation layer’s internal reordering — on wear-levelled flash, the only true barrier. The fsync honesty.',
      },
    ],
  },
  { kind: 'heading', text: 'The Concept Map: One Honest Chain' },
  {
    kind: 'para',
    text: 'A map before a ladder, because testing is pointless if the unit is still four separate drawers. Say you keep four boxes of toys. If you cannot say how the boxes connect, you do not really own the playroom. The unit is one chain with named bridges, drawn end to end below: chapter 6’s promise on the left, the four seats as stations, chapter 8’s practice on the right. What the map adds that a table cannot is the direction of travel. Each bridge is a demand inherited or a question handed on. So when memory of a seat blurs, you can recover it from its neighbours rather than rereading it. Can you already guess what bridge 7.1 lays down? Read on and check yourself.',
  },
  {
    kind: 'figure',
    caption:
      'The unit map: chapter 6’s unopened backing store enters at the left. The four seats stand as stations — 7.1 the name-inode split with the ladder 48 KB + 4 MB + 4 GB; 7.2 the three methods with the FAT echo and the 16-block bitmap; 7.3 the page cache with the queue at head 40 priced 324 / 112 / 131 / 84; 7.4 the crash window with the journal replay and the flush barrier. Chapter 8’s practice pole waits at the right. The bridges read: the store comes due, the pointers need targets, arranged — now move it, write-back opens the window, the craft on real ground.',
    svg: os7RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the bridges one by one, because each carries a real handoff. The entry bridge — the store comes due — is chapter 6’s unpaid bill. Demand paging fetched and wrote back pages on a backing store it never opened. This unit owns that store, with the file as the durable unit: the thing that outlives the process. The bridge from 7.1 to 7.2 — the pointers need targets — is the question the ladder begs. A pointer’s number is decided by an allocation policy, and every policy has a price list. The bridge from 7.2 to 7.3 — arranged, now move it — is the difference between a map and a journey. Layout is a static truth. A write is an event that must descend the cache, the queue and the arm. The bridge from 7.3 to 7.4 — write-back opens the window — is the bill for speed. Between the return and the flush, the machine’s honesty depends on a schedule a crash may interrupt. And the exit bridge — the craft on real ground — hands everything to chapter 8, where the real ext4 walks this exact territory in production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chain is the unit, not the four titles',
    text: 'If you can narrate the five bridges from memory, you own the unit’s causal spine: a store comes due (ch. 6), a file is named and keyed (7.1), its blocks are placed and priced (7.2), its writes are walked and scheduled (7.3), its crashes are answered (7.4), and the craft ships (ch. 8). The seats’ individual mechanisms — fit policies, index blocks, elevators, commit records — are local furniture along that spine. When an exam question arrives, place it on the chain first. Its scope is already half-decided. In five-year-old words: the unit is one long story, and each lesson is one room in the house — if you can walk through every room and say what each door is for, you know the whole house.',
  },
  { kind: 'heading', text: 'The Three Bloodlines: Metadata, Layout, Durability' },
  {
    kind: 'para',
    text: 'The map runs left to right; the bloodlines run across it. Every fact in the unit files on exactly one of three lines. Picture three colored threads running through one storybook — knowing which thread a fact hangs on is the fastest retrieval cue this review can give you. The METADATA line carries the facts and their keys — what is recorded, and where the record lives. The LAYOUT line carries placement — where the bytes sit, and what it costs to reach them. The DURABILITY line carries survival — which promises outlive a crash, and what enforces them.',
  },
  {
    kind: 'figure',
    caption:
      'The three bloodlines as a grid: four seat columns crossed by three rows. METADATA runs the attribute census and the name-inode split, the directory with its linear list and hash table plus the dentry cache and the DAG, the fact that size and free map ride the same cache and queue, and the journal guarding that pair idempotently. LAYOUT runs the pointer ladder 48 KB + 4 MB + 4 GB, the three methods with the FAT echo and the 9-free bitmap, the queue as the arm’s tour at 324 / 112 / 131 / 84, and the checkpoint landing the log’s order. DURABILITY runs the file as the durable unit, the link count guarding deletion, write-through against write-back opening the crash window, and fsck’s minutes cured by the replay with the flush as the only true barrier.',
    svg: os7RBloodlinesSvg(),
  },
  {
    kind: 'para',
    text: 'The METADATA line: attributes → the inode → directories → the DAG. It begins with the attribute census — name, identifier, type, location, size, protection, owner, time and date. And it immediately splits the facts from the key: the name lives in the directory, everything else in the inode. Directories are themselves priced structures — the linear list against the hash table, with the dentry cache riding above. And the moment hard links exist, the tidy tree becomes a directed acyclic graph, guarded by the link count. At the unit’s far end the line turns urgent. Metadata is pages too. The size and the free map ride the same cache and queue as the data. And the journal exists to keep that pair honest across a crash.',
  },
  {
    kind: 'para',
    text: 'The LAYOUT line: contiguous → linked → indexed → the FAT → the bitmap. It begins in the inode’s pointer ladder — the file’s own map of its blocks, 12 direct and three indirect rungs. It passes through the three priced methods and the FAT’s cached consolidation of the chain. It ends at the free map every placement must consult, with the bitmap’s nine-free refusal as its witness. Even the schedulers serve this line. The queue is the arm’s tour of the layout. And ordering it well is placement in time — the same blocks, visited in the order that costs least.',
  },
  {
    kind: 'para',
    text: 'The DURABILITY line: write-through against write-back → the crash window → fsck → the journal → the flush. It begins at the write path’s fork: pay the chasm now, or batch and pay later. Then it opens the window between return and flush. Then it tries the old whole-disk cure and finds it minutes long. Then it replaces that cure with the journal’s one-pass replay. And it ends at the only barrier wear-levelled flash respects. The line’s census question, asked at every station: what exactly survives the crash, and who promised it?',
  },
]

// ==================== seat 7R — part-os7R-b.ts ====================

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part B (middle third).
// Body Figure 3: THE TRADES QUADRANT (the four honest trades, deal panel
// beside bill panel — priced on the pinned witnesses).
// Body Figure 4: THE DRILL WEEK (the spaced-repetition calendar:
// keepers re-derived, forgettables only re-named).
// =====================================================================

// Figure 3 — the honest trades recap: four cards, each a deal panel
// ('you get') beside a bill panel ('you pay'), every number pinned.
function os7RTradesQuadrantSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const card = (x: number, y: number, title: string, tag: string, deal: string[], bill: string[]): string => {
    let s = `<rect x="${x}" y="${y}" width="408" height="252" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${x + 16}" y="${y + 26}" fill="#1e293b" font-size="12.5" font-weight="700" ${halo}>${title}</text>`
    s += `<text x="${x + 392}" y="${y + 26}" text-anchor="end" fill="#334155" font-size="10.5" ${halo}>${tag}</text>`
    s += `<rect x="${x + 12}" y="${y + 40}" width="188" height="198" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
    s += `<text x="${x + 106}" y="${y + 60}" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>you get</text>`
    s += `<rect x="${x + 208}" y="${y + 40}" width="188" height="198" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="${x + 302}" y="${y + 60}" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700" ${halo}>you pay</text>`
    const put = (cx: number, arr: string[]): void => {
      arr.forEach((ln, i) => {
        if (ln !== '')
          s += `<text x="${cx}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#1e293b" font-size="9.8" ${halo}>${ln}</text>`
      })
    }
    put(x + 106, deal)
    put(x + 302, bill)
    return s
  }
  return `<svg viewBox="0 0 880 636" role="img" aria-label="The honest trades recap as four cards, each with a deal panel and a bill panel. The random-access trade, seat 7.2: you get file block i at start plus i, one addition with nothing on the disk consulted, and neighbours that are neighbours; you pay because the run must exist — external fragmentation, 6.1's disease back for files — and the size must be guessed, the 5-block refusal the witness. The small-file index tax, seats 7.1 and 7.2: you get any free block serving and arithmetic on the index block; you pay a whole index block per file, chaining for large files — 6.2's echo — hedged by the 12 direct pointers covering 48 KB in one read. The laziness trade, seats 7.3 and 7.4: you get a write that returns in microseconds with the flusher batching one sweep; you pay the crash window between return and flush. The journal trade, seat 7.4: you get the replay restoring honesty in one pass, tx1 and tx2 applied, tx3 ignored; you pay because the metadata journal narrows but does not close, the full-data journal pays in throughput, and the flush taxes every commit." ${font}>
  <text x="440" y="26" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the honest trades recap — what each seat paid, and what it bought</text>
  <text x="440" y="46" text-anchor="middle" fill="#64748b" font-size="11">four trades, none of them free — recite the deal beside the bill, on the pinned witnesses</text>
  ${card(20, 70, 'THE RANDOM-ACCESS TRADE', 'seat 7.2 · 6.1’s echo', [
    'file block i at start + i —',
    'one addition, nothing',
    'on the disk consulted',
    '',
    'neighbours are neighbours:',
    'the arm barely moves',
    '',
    'sequential = store order',
  ], [
    'the run must EXIST —',
    'external fragmentation,',
    '6.1’s disease back for files',
    '',
    'the size must be guessed',
    'at creation; the 5-block',
    'refusal is the free-map',
    'witness',
  ])}
  ${card(452, 70, 'THE SMALL-FILE INDEX TAX', 'seats 7.1 + 7.2', [
    'any free block serves —',
    'no run to find, no size',
    'to guess; growth is one',
    'more pointer',
    '',
    'random access: arithmetic',
    'on the index block',
    '',
  ], [
    'a whole index block per',
    'file — the small-file tax',
    'large files chain or ladder',
    'the index — 6.2’s echo,',
    'one level up',
    '',
    'hedge: 12 direct pointers',
    'cover 48 KB in ONE read',
  ])}
  ${card(20, 342, 'THE LAZINESS TRADE', 'seat 7.3 → 7.4', [
    'write() returns in',
    'microseconds — the page',
    'turns dirty; the promise',
    'is made, the call is done',
    '',
    'the flusher batches many',
    'dirty pages into one',
    'sweep of the arm',
  ], [
    'the crash window: between',
    'return and flush, the',
    'only copy lives in memory',
    '',
    'a crash there and data',
    'and metadata disagree —',
    '7.4’s entire brief',
    'inherits this bill',
  ])}
  ${card(452, 342, 'THE JOURNAL TRADE', 'seat 7.4', [
    'the replay restores',
    'honesty in one pass:',
    'tx1, tx2 applied, tx3',
    'ignored — idempotent',
    '',
    'fsck’s whole-disk minutes',
    'become one walk of',
    'a short log',
  ], [
    'the metadata journal',
    '(ext4’s default) orders',
    'data — narrowed, not closed',
    '',
    'the full-data journal',
    '(ext3’s mode) pays in',
    'throughput; and the flush',
    'taxes every commit',
  ])}
  <text x="440" y="618" text-anchor="middle" fill="#334155" font-size="10.5">recite the deal and the bill in one breath — a trade remembered half-wise is a distractor’s habitat</text>
</svg>`
}

// Figure 4 — the drill week: seven days, each with its drill and its
// type; keepers re-derived cold, forgettables only re-named.
function os7RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days: { n: string; a: string; b: string; keeper: boolean }[] = [
    {
      n: 'Day 1',
      a: 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk',
      b: 'the hard-link count 1 → 2 → 1 — the data dies only at count zero, with no process holding it open',
      keeper: true,
    },
    {
      n: 'Day 2',
      a: 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13',
      b: 'alternative), the 4-block fit at 0-3, and the 5-block refusal: the longest run is 4',
      keeper: true,
    },
    {
      n: 'Day 3',
      a: 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry',
      b: 'cache · NTFS as the journaling lineage · the LOOK refinement’s name — then look them up freely, forever',
      keeper: false,
    },
    {
      n: 'Day 4',
      a: 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — walk FCFS 324 · SSTF 112 · SCAN 131 ·',
      b: 'C-SCAN 84, re-derive the service orders (never memorise them), and say the two honest admissions',
      keeper: true,
    },
    {
      n: 'Day 5',
      a: 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers ·',
      b: 'the I/O stack’s six levels — vocabulary, not derivation: safe to look up forever',
      keeper: false,
    },
    {
      n: 'Day 6',
      a: 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the',
      b: 'three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier',
      keeper: true,
    },
    {
      n: 'Day 7',
      a: 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim,',
      b: 'cold walk, defended — and every miss becomes tomorrow’s first drill',
      keeper: true,
    },
  ]
  let rows = ''
  days.forEach((d, i) => {
    const y = 82 + i * 46
    rows += `<rect x="16" y="${y}" width="64" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    rows += `<text x="48" y="${y + 22}" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">${d.n}</text>`
    rows += `<text x="96" y="${y + 14}" fill="#1e293b" font-size="10.5">${d.a}</text>`
    rows += `<text x="96" y="${y + 30}" fill="#1e293b" font-size="10.5">${d.b}</text>`
    if (d.keeper) {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">KEEPER</text>`
    } else {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#d97706" font-size="9" font-weight="700">FORGETTABLE</text>`
    }
  })
  return `<svg viewBox="0 0 860 434" role="img" aria-label="The drill week as seven day rows. Day 1, a keeper: re-derive the reach ladder 48 KB plus 4 MB plus 4 GB, place the 5-MB file on the double rung, walk the hard-link count. Day 2, a keeper: the bitmap walk — 16 blocks, 9 free, runs 0-3, 7-8 and 11-13, the 3-block first fit, the 4-block fit, the 5-block refusal. Day 3, a forgettable: the eight attribute names, the FAT heritage, the dentry cache, NTFS, the LOOK refinement. Day 4, a keeper: the queue priced cold at head 40 — FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 — with the service orders re-derived, never memorised. Day 5, a forgettable: read-ahead, the DMA bypass, the four controller registers, the six stack levels. Day 6, a keeper: the journal replay — tx1 and tx2 applied, tx3 ignored, the idempotence proof, the three-step discipline, the modes, the flush. Day 7, a keeper: the whole ten-question ladder again, cold." ${font}>
  <text x="430" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the drill week — keepers re-derived, forgettables only re-named</text>
  <text x="430" y="44" text-anchor="middle" fill="#64748b" font-size="11">the scheduler step orders are forgettable — the totals are keepers; the walk is re-derived, never memorised</text>
  <text x="48" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">day</text>
  <text x="96" y="72" fill="#334155" font-size="10.5" font-weight="700">the drill</text>
  <text x="790" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">the type</text>
  ${rows}
  <text x="430" y="420" text-anchor="middle" fill="#64748b" font-size="10.5">keepers are re-derived from nothing; forgettables are re-named once, then looked up freely — every keeper returns at least twice</text>
</svg>`
}

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The Honest Trades Recap' },
  {
    kind: 'para',
    text: 'A unit about price lists should close its recap with the price list. Four trades carry the chapter, and none of them is free. Think of trading cards: every swap has a side you get and a side you give. The discipline of this section is to recite each deal BESIDE its bill, on the pinned witnesses, so that neither half of the bargain can quietly escape. The quadrant below draws them. The paragraphs after price them. The illustration works all four cold.',
  },
  {
    kind: 'figure',
    caption:
      'The honest trades recap as four cards, each with a deal panel and a bill panel. The random-access trade: arithmetic against the run’s existence — the 5-block refusal is the witness. The small-file index tax: any block serves, against a whole index block — hedged by the 12 direct pointers’ 48 KB. The laziness trade: microsecond returns against the crash window. And the journal trade: one-pass recovery against throughput and the flush.',
    svg: os7RTradesQuadrantSvg(),
  },
  {
    kind: 'para',
    text: 'The random-access trade is seat 7.2’s headline and 6.1’s ghost. Contiguous allocation buys arithmetic: file block i at start + i — one addition, nothing on the disk consulted. And it pays with the run’s existence. Want one long shelf for your toy train? This disk has only short shelves. The engine’s witness prices the bill exactly: 9 free blocks in 16, in three runs of 4, 2 and 3, and the 5-block file is refused because the longest run is 4. The scattered alternatives refuse nothing. They pay instead in walked chains and index blocks — the same bargain memory struck when it traded contiguity for translation, one level up.',
  },
  {
    kind: 'para',
    text: 'The small-file index tax: an index block per file is a heavy toll for a file that fits in a block or two. The census answers it with the hedge — the 12 direct pointers inside the inode itself, covering 48 KB with ONE metadata read. The design prices the common case. Most files are small. And the rungs that cost extra reads are reached exactly when a file grows past them. The tax returns only for the giants. Then it is paid in the multi-level coin that 6.2’s page tables taught us to count.',
  },
  {
    kind: 'para',
    text: 'The laziness trade is the unit’s sharpest. Write-back buys microseconds: the write lands dirty, the call returns, and the flusher later batches many pages into one sweep. It is like writing an IOU instead of paying right away — quick, and owing. And the bill is the crash window: between return and flush, the only copy of the new bytes lives in memory, and a crash there leaves the data and its metadata disagreeing about what the file even is. Every mechanism of 7.4 exists because this trade was taken. The journal does not refund the window. It makes the repayment plan survive interruption.',
  },
  {
    kind: 'para',
    text: 'The journal trade is the unit’s last bargain. The metadata journal (ext4’s default) journals only the metadata and orders the data writes: the window narrows, the throughput holds. The full-data journal (ext3’s original mode) journals both: the window all but closes, and the throughput pays. And under both stands the flush barrier. On wear-levelled flash, the translation layer reorders everything internally. So no ordering the kernel believes it has imposed is real until the flush command crosses. Durability on modern storage is exactly as durable as your last flush.',
  },
  {
    kind: 'para',
    text: 'Notice that the four trades are really two pairs, and the pairing is the best memory hook the recap offers. The first pair trades STRUCTURE: random access against fragmentation, and the index tax against small-file economy. Both are 7.2’s ledger — the price of where bytes sit. The second pair trades TIME: write-back’s speed against the window, and the journal’s throughput against full-data safety. Both are the 7.3-and-7.4 ledger — the price of when bytes land. Structure trades are settled at creation. Time trades are re-settled on every write and every crash. That is why the unit’s second half exists at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Price the four trades cold, on the witnesses.',
    steps: [
      'Take the first trade to the bitmap. 9 free blocks out of 16, in runs of 4, 2 and 3. The 5-block arrival is refused — and the refusal IS the bill for arithmetic random access. The scattered methods would serve that file. Their price is the walk and the index.',
      'So take the second to the ladder. A 2-KB file costs one metadata read under the 12 direct pointers. A whole index block for the same file would be pure tax. The hedge is not a nicety. It is the difference between the common case costing one read and costing one read PLUS an index block.',
      'Now the third to the write path. Write-through pays the chasm per write — safe, and priced in milliseconds. Write-back returns in microseconds and posts the crash window as collateral. The loan is called only if the crash lands inside the window. That is precisely why the window cannot be ignored.',
      'Check the fourth at the journal. The replay costs one pass over a short log — against fsck’s minutes of whole-disk walking. And the modes split the bill: metadata-only keeps throughput, full-data buys safety, and both must end on the flush.',
      'Hence the unit’s ledger in one line: every speed in this chapter is borrowed from somewhere — the arm, the index, the window, the log. And the review’s job is to know each lender’s name.',
    ],
    answer:
      'Arithmetic against the run (the refusal); the direct-pointer hedge against the index tax (48 KB, one read); microseconds against the window; one-pass recovery against throughput, both ending on the flush.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Half a trade is a distractor',
    text: 'The trades are where examination wrong answers live. The classic slips quote the deal and drop the bill — contiguous is fast, and the fragmentation clause vanishes. Or they quote the bill and drop the deal — write-back is dangerous, with the microseconds it buys silently gone. Recite each trade as one sentence with BOTH halves, joined by an and. Then the distractors lose their habitat. In five-year-old words: say the whole trade every time — you get this, and you pay that — never just half of it.',
  },
  { kind: 'heading', text: 'The Spaced-Repetition Week Plan' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers are the things you must be able to rebuild from nothing: the name-inode split, the crash window, the journaling three-step — and behind them the four flagship recitations, with every number. The forgettables are real knowledge that is cheap to look up: the scheduler step orders (derivable from the totals in a minute — never memorise a sequence you can walk), the eight attribute names, the FAT’s MS-DOS and USB-stick heritage, the dentry cache, NTFS as the journaling lineage, the LOOK refinement’s name. They are safe to look up, precisely because the keepers give the names something to attach to.',
  },
  {
    kind: 'para',
    text: 'The spaced part is not decoration. Every memory decays on a curve, and the honest cure is not intensity but spacing. It works like watering a little plant: a sip every day beats one drowning at the end of the week. A fact re-derived at increasing intervals — a day, then three, then a week — costs a few minutes each time and holds for months, while a fact crammed once is gone by Friday. The week below alternates the load so no day is heavy and every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive one flagship each. Days 3 and 5 drill the names once apiece. And day 7 spends the whole ladder again. The plan comes before the ladder in this lesson on purpose. A test you have not scheduled is a test you will not retake. And day 7’s drill IS the ladder printed after it.',
  },
  {
    kind: 'figure',
    caption:
      'The drill week: seven day rows, each with its drill and its type. Keepers are re-derived cold on days 1, 2, 4, 6 and 7 — the reach ladder with the 5-MB witness, the bitmap walk with the refusal, the queue priced 324 / 112 / 131 / 84 with the orders re-derived, the journal replay with the three-step discipline, and the full ladder again. Forgettables are only re-named on days 3 and 5 — the vocabulary of attributes, heritages, registers and refinements.',
    svg: os7RWeekPlanSvg(),
  },
  {
    kind: 'table',
    caption: 'The one-week drill, in words: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk the hard-link count 1 → 2 → 1, data dying only at zero with nobody holding the file open', 'Keeper'],
      ['Day 2', 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13 alternative), the 4-block fit at 0-3, the 5-block refusal (longest run 4)', 'Keeper'],
      ['Day 3', 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry cache · NTFS as the journaling lineage · the LOOK refinement’s name', 'Forgettable'],
      ['Day 4', 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84; re-derive the service orders (never memorise them); say the two honest admissions', 'Keeper'],
      ['Day 5', 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers · the I/O stack’s six levels — vocabulary, not derivation', 'Forgettable'],
      ['Day 6', 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier on flash', 'Keeper'],
      ['Day 7', 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim, cold walk, defended — and every miss becomes tomorrow’s first drill', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: 'Two notes on using the week honestly. First: the drill’s bar is the ladder’s bar. Verbatim for recall. Cold walk for combine. Defended for synthesize. So a day is done when the derivation lands on a blank page, not when it looks familiar. Second: the forgettables are not excuses. When a stem asks for a scheduler’s service order, you will re-derive it from the totals in ninety seconds — that is the design working. But it only works if days 4 and 7 actually happened.',
  },
]

// ==================== seat 7R — part-os7R-c.ts ====================

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part C (last third).
// Body Figure 5: THE SELF-TEST LEDGER (ten questions on three rungs,
// the bar on the right, the answers' census priced along the bottom).
// Solution figures (3): THE 5-MB REACH WITNESS, THE FRESH BITMAP WALK,
// THE FOUR SCHEDULER WALKS — attached to the exercises that price them.
// =====================================================================

// Figure 5 — the self-test ledger: ten rows on three rungs, each tagged
// to its seat, with the bar (verbatim / cold walk / defended) on the right.
function os7RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const band = (y: number, h: number, label: string, sub: string): string =>
    `<rect x="8" y="${y}" width="934" height="${h}" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="22" y="${y + 24}" fill="#334155" font-size="11" font-weight="700" ${halo}>${label}</text>` +
    `<text x="22" y="${y + 40}" fill="#64748b" font-size="9.5" ${halo}>${sub}</text>`
  const row = (y: number, seat: string, q: string, bar: string): string =>
    `<rect x="140" y="${y}" width="794" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="152" y="${y + 21}" fill="#7c3aed" font-size="10" font-weight="700">${seat}</text>` +
    `<text x="212" y="${y + 21}" fill="#1e293b" font-size="10.3">${q}</text>` +
    `<text x="924" y="${y + 21}" text-anchor="end" fill="#d97706" font-size="10" font-weight="700">${bar}</text>`
  return `<svg viewBox="0 0 950 582" role="img" aria-label="The self-test ledger: ten questions on three rungs, each tagged to its seat, with the bar on the right. The L1 recall rung: the attribute census and the name-inode split; the three methods priced; the write-path census; the journaling three-step. The L2 combine rung: compute the reach of a 5-MB file; walk the bitmap; price the queue at head 40 cold; walk the journal replay. The L3 synthesize rung: design for a workload census of small files and streaming giants; the durability pipeline with the trade defended. Along the bottom, the answers' census priced: 48 KB plus 4 MB plus 4 GB; 16 blocks, 9 free, the 5-block refusal; 324, 112, 131, 84; tx1 and tx2 applied, tx3 ignored." ${font}>
  <text x="475" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the self-test ledger — ten questions, three rungs, one bar</text>
  <text x="475" y="44" text-anchor="middle" fill="#64748b" font-size="11">write your answers before you read a single key — a failure is an address, not a grade</text>
  ${band(64, 160, 'L1 · RECALL', 'verbatim, or not at all')}
  ${row(72, '[7.1]', 'The attribute census and the name-inode split — which single fact lives in the directory, and what does a rename edit?', 'verbatim')}
  ${row(110, '[7.2]', 'The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo.', 'verbatim')}
  ${row(148, '[7.3]', 'The write-path census — where a write lands first, what marks it, the two policies, and the read on a hit.', 'verbatim')}
  ${row(186, '[7.4]', 'The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade.', 'verbatim')}
  ${band(240, 160, 'L2 · COMBINE', 'every number named')}
  ${row(248, '[7.1]', 'Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes.', 'cold walk')}
  ${row(286, '[7.2]', 'Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, the engine’s alternative.', 'cold walk')}
  ${row(324, '[7.3]', 'Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the slips named.', 'cold walk')}
  ${row(362, '[7.4]', 'The replay — the applied list, tx3’s fate, and the idempotence proof on the second run.', 'cold walk')}
  ${band(416, 118, 'L3 · SYNTHESIZE', 'defended in sentences')}
  ${row(424, '[7.1+7.2]', 'Design for a census — ten thousand small files and the streaming giants: pointers, method, directory.', 'defended')}
  ${row(462, '[7.3+7.4]', 'The durability pipeline — write policy, journal mode, flush placement — priced, and the trade defended.', 'defended')}
  <rect x="8" y="546" width="934" height="26" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="475" y="563" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">the answers’ census, priced: 48 KB + 4 MB + 4 GB · 16 blocks, 9 free, the 5-block refusal · 324 / 112 / 131 / 84 · tx1, tx2 applied — tx3 ignored</text>
</svg>`
}

// Solution figure — the 5-MB reach witness: the four rungs priced in
// bytes, then the linear comparison that places the file on the ladder.
function os7RReachWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rung = (y: number, name: string, adds: string, cum: string, cumHot: boolean): string =>
    `<text x="24" y="${y}" fill="#1e293b" font-size="11" font-weight="700">${name}</text>` +
    `<text x="200" y="${y}" fill="#64748b" font-size="10">${adds}</text>` +
    `<text x="745" y="${y}" text-anchor="end" fill="${cumHot ? '#7c3aed' : '#334155'}" font-size="10"${cumHot ? ' font-weight="700"' : ''}>${cum}</text>` +
    `<line x1="24" y1="${y + 10}" x2="736" y2="${y + 10}" stroke="#94a3b8" stroke-width="1"/>`
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The 5-MB reach witness priced in bytes. The ladder: the 12 direct pointers add 12 times 4,096 bytes, which is 49,152 bytes or 48 KB, cumulative 49,152; the single-indirect rung adds 1,024 times 4,096, which is 4,194,304 bytes or 4 MB, cumulative 4,243,456 bytes; the double-indirect rung adds 1,024 times 1,024 times 4,096 bytes, which is 4 GB, cumulative 4,299,210,752 bytes; the triple-indirect adds squared once more. Below, both bars on one linear scale: the direct plus single rungs reach 4,243,456 bytes; the file is 5 MB, which is 5,242,880 bytes — 999,424 bytes beyond the single rung, served by the double rung; the triple never stirs." ${font}>
  <text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the 5-MB witness — pricing the ladder’s rungs in bytes</text>
  <text x="380" y="42" text-anchor="middle" fill="#64748b" font-size="11">4-KB blocks · 4-byte pointers · 4,096 ÷ 4 = 1,024 pointers per block</text>
  ${rung(70, 'the 12 direct', 'adds 12 × 4,096 = 49,152 B (48 KB)', 'cumulative 49,152 B', false)}
  ${rung(96, 'the single-indirect', 'adds 1,024 × 4,096 = 4,194,304 B (4 MB)', 'cumulative 4,243,456 B', true)}
  ${rung(122, 'the double-indirect', 'adds 1,024 × 1,024 × 4,096 B (4 GB)', 'cumulative 4,299,210,752 B', false)}
  ${rung(148, 'the triple-indirect', 'adds squared once more (4 TB)', '— beyond this file’s needs', false)}
  <rect x="12" y="172" width="736" height="218" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="380" y="194" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">the 5-MB file against the ladder — linear bars, one byte scale</text>
  <rect x="175" y="206" width="446" height="26" rx="3" fill="#7c3aed"/>
  <text x="398" y="223" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">direct + single rungs: 4,243,456 B</text>
  <rect x="175" y="252" width="551" height="26" rx="3" fill="#2563eb"/>
  <text x="450" y="269" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">the file: 5 MB = 5,242,880 B</text>
  <line x1="621" y1="282" x2="621" y2="292" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="621" y1="290" x2="726" y2="290" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="726" y1="282" x2="726" y2="292" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="673" y="310" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">999,424 B beyond</text>
  <text x="673" y="324" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">the single rung</text>
  <rect x="24" y="344" width="712" height="32" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="380" y="364" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">the 5-MB file touches direct + single + DOUBLE — the triple never stirs</text>
  <text x="380" y="412" text-anchor="middle" fill="#334155" font-size="10.5">the ladder reads 48 KB + 4 MB + 4 GB — most files never leave the direct rung: the design prices the common case</text>
</svg>`
}

// Solution figure — the fresh bitmap walk: the 16-block map against
// three arrivals (the 3-block fit, the 4-block fit, the 5-block refusal).
function os7RFreshBitmapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const free = (k: number): boolean => k <= 3 || (k >= 7 && k <= 8) || (k >= 11 && k <= 13)
  const panel = (py: number, header: string, stamp: string, stampColor: string, placed: number[], note: string): string => {
    let s = `<rect x="12" y="${py}" width="776" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="24" y="${py + 22}" fill="#1e293b" font-size="11.5" font-weight="700">${header}</text>`
    s += `<text x="764" y="${py + 22}" text-anchor="end" fill="${stampColor}" font-size="11" font-weight="700">${stamp}</text>`
    for (let k = 0; k < 16; k++) {
      const x = 24 + 36 * k
      const isPlaced = placed.includes(k)
      if (isPlaced) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.5"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${k}</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#1e293b" font-size="11">${k}</text>`
      } else {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="none" stroke="#059669" stroke-width="1"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#059669" font-size="11">${k}</text>`
      }
    }
    s += `<text x="24" y="${py + 104}" fill="#64748b" font-size="10">${note}</text>`
    return s
  }
  const bracket = (py: number, x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="${py + 74}" x2="${x1}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x1}" y1="${py + 80}" x2="${x2}" y2="${py + 80}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x2}" y1="${py + 74}" x2="${x2}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="${cx}" y="${py + 94}" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="700">${label}</text>`
  return `<svg viewBox="0 0 800 470" role="img" aria-label="The free-map walk: the 16-block bitmap with 9 free blocks in runs 0-3, 7-8 and 11-13, against three arrivals. Arrival 1, a 3-block file: first fit scans from block 0 and lands at 0, 1 and 2, with 11, 12, 13 the engine’s alternative. Arrival 2, a 4-block file: the run 0-3 is the only run of four, so the file fits at 0, 1, 2 and 3. Arrival 3, a 5-block file: refused — the brackets mark the runs of 4, 2 and 3, the longest is 4, and 9 free blocks cannot host a run of five: fragmentation at the free-map level." ${font}>
  <text x="400" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the free-map walk — three arrivals against the 16-block bitmap</text>
  <text x="400" y="42" text-anchor="middle" fill="#64748b" font-size="11">16 blocks · 9 free · the runs 0-3 (4), 7-8 (2), 11-13 (3) — free cells amber-panelled, used cells teal-outlined, placements orange</text>
  ${panel(64, 'arrival 1 — a 3-block file, first fit', 'fits at 0, 1, 2', '#7c3aed', [0, 1, 2], 'first fit scans from block 0 and lands at 0, 1, 2 — the engine’s alternative: 11, 12, 13, the only other 3-run')}
  ${panel(192, 'arrival 2 — a 4-block file', 'fits at 0, 1, 2, 3', '#7c3aed', [0, 1, 2, 3], 'the run 0-3 is the only run of four free — the 4-block file lands there and nowhere else')}
  ${panel(320, 'arrival 3 — a 5-block file', 'REFUSED', '#dc2626', [], '9 free blocks — and no run of five: the longest run is 4 · fragmentation at the free-map level, 6.1’s disease one level down')}
  ${bracket(320, 24, 166, 'run of 4', 95)}
  ${bracket(320, 276, 346, '2', 311)}
  ${bracket(320, 420, 526, 'run of 3', 473)}
  <text x="400" y="462" text-anchor="middle" fill="#334155" font-size="10.5">the three arrivals against the same fresh bitmap — the third meets 6.1’s disease at the free-map level</text>
</svg>`
}

// Solution figure — the four scheduler walks on one queue: the service
// order as chips, the leg under every hop, the totals at the right.
function os7RSchedulerSpreadSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const lane = (
    y: number,
    name: string,
    sub: string,
    stops: string[],
    legs: string[],
    total: string,
    wrap: boolean,
  ): string => {
    let s = `<text x="20" y="${y + 30}" fill="#1e293b" font-size="12" font-weight="700">${name}</text>`
    s += `<text x="20" y="${y + 46}" fill="#64748b" font-size="9.5">${sub}</text>`
    s += `<rect x="132" y="${y + 18}" width="46" height="28" rx="6" fill="#059669"/>`
    s += `<text x="155" y="${y + 37}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">40</text>`
    s += `<text x="203" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
    s += `<text x="203" y="${y + 58}" text-anchor="middle" fill="#334155" font-size="9.5">${legs[0]}</text>`
    for (let i = 0; i < stops.length; i++) {
      const x = 228 + 76 * i
      s += wrap && stops[i] === '0 · wrap'
        ? `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4,3"/>`
        : `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
      s += `<text x="${x + 26}" y="${y + 37}" text-anchor="middle" fill="#1e293b" font-size="${wrap && stops[i] === '0 · wrap' ? 9.5 : 11}" font-weight="700">${stops[i]}</text>`
      if (i < stops.length - 1) {
        const gx = 292 + 76 * i
        s += `<text x="${gx}" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
        s += `<text x="${gx}" y="${y + 58}" text-anchor="middle" fill="#334155" font-size="9.5">${legs[i + 1]}</text>`
      }
    }
    s += `<text x="834" y="${y + 37}" text-anchor="end" fill="#7c3aed" font-size="17" font-weight="700">${total}</text>`
    s += `<text x="834" y="${y + 53}" text-anchor="end" fill="#64748b" font-size="9">cylinders</text>`
    return s
  }
  return `<svg viewBox="0 0 850 522" role="img" aria-label="The four scheduler walks on one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS services the arrival order 12, 78, 9, 90, 34, 58 with legs 28, 66, 69, 81, 56 and 24, total 324 cylinders. SSTF services the greedy order 34, 12, 9, 58, 78, 90 with legs 6, 22, 3, 49, 20 and 12, total 112. SCAN sweeps up through 58, 78 to 90 with legs 18, 20 and 12, then down through 34, 12, 9 with legs 56, 22 and 3, total 131. C-SCAN serves one way only — 58, 78, 90, then the uncharged wrap to 0, then 9, 12, 34 — with charged legs 18, 20, 12, 9, 3 and 22, total 84." ${font}>
  <text x="425" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">one queue, four policies — the walks and the totals</text>
  <text x="425" y="42" text-anchor="middle" fill="#64748b" font-size="11">head at 40 · requests 12, 78, 9, 90, 34, 58 · the leg under every hop, the totals at the right</text>
  ${lane(76, 'FCFS', 'the arrival order', ['12', '78', '9', '90', '34', '58'], ['28', '66', '69', '81', '56', '24'], '324', false)}
  ${lane(186, 'SSTF', 'closest-first greed', ['34', '12', '9', '58', '78', '90'], ['6', '22', '3', '49', '20', '12'], '112', false)}
  ${lane(296, 'SCAN', 'the elevator', ['58', '78', '90', '34', '12', '9'], ['18', '20', '12', '56', '22', '3'], '131', false)}
  ${lane(406, 'C-SCAN', 'one way, wrap free', ['58', '78', '90', '0 · wrap', '9', '12', '34'], ['18', '20', '12', 'free', '9', '3', '22'], '84', true)}
  <text x="425" y="506" text-anchor="middle" fill="#334155" font-size="10.5">the spread prices the policies — SSTF 112, SCAN 131, FCFS 324; C-SCAN 84 with the wrap uncharged</text>
</svg>`
}

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder and the Doorstep to Chapter 8' },
  {
    kind: 'para',
    text: 'Take the ladder cold, and take it seriously: this is the unit’s only honest instrument. Picture a little ladder leaning on the wall, with one question painted on each rung. The bar is set by rung. The four recall questions are owned verbatim, or not at all. The four combine questions are walked with every number named — no waving at the middle of a computation. And at least one synthesize question is defended in full sentences, with the refused alternative priced. Each question below carries its rung and its seat. So a failure is not a grade — it is an address, naming exactly the lesson to return to. Write your answers down before you read a single key. The worked example and the honest-keys table come only after the ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The self-test ledger: ten questions on three rungs — four L1 recall, four L2 cold walks, two L3 defenses — each tagged to its seat, with the bar on the right (verbatim, cold walk, defended) and the answers’ census priced along the bottom: 48 KB + 4 MB + 4 GB, the 9-free bitmap with its 5-block refusal, the four totals 324 / 112 / 131 / 84, and the replay with tx1 and tx2 applied and tx3 ignored.',
    svg: os7RSelfTestLedgerSvg(),
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 7.1] The attribute census and the name-inode split — which single fact lives in the directory, what is the metadata key, and what exactly does a rename edit?',
      '[L1 · seat 7.2] The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo and what it changes.',
      '[L1 · seat 7.3] The write-path census — where a write lands first, what marks the page, the two policies with their prices, and the read’s behaviour on a hit.',
      '[L1 · seat 7.4] The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade, with the flush honesty.',
      '[L2 · seat 7.1] Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes, and say which rung the file never stirs.',
      '[L2 · seat 7.2] Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, and the engine’s alternative for the first.',
      '[L2 · seat 7.3] Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the SSTF order named and the classic slips dodged.',
      '[L2 · seat 7.4] The replay — the applied list operation by operation, tx3’s fate, and the idempotence proof on the second run.',
      '[L3 · seats 7.1 + 7.2] Design for a measured census — ten thousand files of about 2 KB and nightly 500-MB giants: pointer design, allocation method, directory structure — each choice defended on the numbers.',
      '[L3 · seats 7.3 + 7.4] The durability pipeline — write policy, journal mode, flush placement — priced, and the unit’s most load-bearing trade defended with the flip condition.',
    ],
  },
  {
    kind: 'para',
    text: 'Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like. Question 7 shows a cold walk with the classic slips named and dodged. Question 10 shows a defense that prices the refused alternative. And the remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.',
  },
  {
    kind: 'example',
    title: 'Illustration 6. The self-test worked — one question per rung.',
    steps: [
      'Take question 1 at the recall rung. The attribute census reads: name, identifier, type, location, size, protection, owner, time and date. And the honest note files the identifier — the inode number — as the metadata key, with the name as just a directory entry pointing at it. The split follows in one line: the NAME lives in the directory, EVERYTHING ELSE lives in the inode. So a rename deletes one entry and adds another, and the inode keeps its number, its link count and its timestamps. That is verbatim: every fact named, not paraphrased and not merely recognised.',
      'So check what the recall bar sounds like. It is the difference between reciting the eight attributes in order and nodding at a list that looks right. Only the first survives a blank page.',
      'Now question 7 at the combine rung. FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324. SSTF serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112. SCAN sweeps up 50 cylinders to 90 and down 81 more for 131. And C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84.',
      'Check the classic slips on this rung, because the distractors are built from them. Dropping FCFS’s final leg gives 300. Charging C-SCAN’s wrap gives 174. And swapping SSTF’s 112 with SCAN’s 131 mistakes the greed for the elevator. A cold walk names every leg — that is the bar.',
      'Now question 10 at the synthesize rung: the durability pipeline defended. Write-back for speed. The write-ahead journal for honesty. And the flush placed after the commit record and before the reported success — because the flash translation layer reorders internally, and the flush is the only barrier it honours. The crash window is not refunded; it is made repayable. The flip condition: a workload that cannot lose even an unflushed page takes full-data journaling and pays the throughput price.',
      'Hence the three rungs share one standard — recited, walked, defended — and the seven keys below are graded the same way.',
    ],
    answer:
      'The rungs in miniature — the census recited, the four totals walked, the pipeline defended with the flip priced — and the same bar applies to the seven keys below.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the seven questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      [
        '2 · the methods and the FAT',
        'Contiguous: arithmetic random access, but the run must exist and the size is guessed. Linked: any free block serves, but random access walks the chain and the pointer eats payload. Indexed: arithmetic on the index, but the small-file tax and the chaining for giants. The FAT: the chain pulled into one in-memory table — the walk goes through cache. The MS-DOS and USB-stick heritage.',
      ],
      [
        '3 · the write-path census',
        'The write lands in the page cache, marked dirty. Write-through pushes each write through to disk — safe, slow. Write-back flushes lazily in batches — fast, and the window opens. Reads are served from the cache on hits. And read-ahead prefetches the anticipated pages.',
      ],
      [
        '4 · the three-step and the modes',
        'Write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log. The metadata journal (ext4’s default) orders the data writes. The full-data journal (ext3’s original mode) journals both at a throughput price. And the redo is idempotent because it re-applies assignments, not increments.',
      ],
      [
        '5 · the reach computed',
        '4,096 ÷ 4 = 1,024 pointers per block. The direct rung reaches 49,152 B. The single adds 4,194,304 B, for 4,243,456 B cumulative. The 5-MB file is 5,242,880 B — 999,424 B past the single rung. So the rungs touched are direct, single and DOUBLE, and the triple never stirs.',
      ],
      [
        '6 · the bitmap walked',
        'Runs of 4, 2 and 3 (0-3, 7-8, 11-13). The 3-block file first-fits at 0, 1, 2 — the engine’s alternative 11, 12, 13. The 4-block fits at 0-3. And the 5-block is refused: the longest run is 4, though 9 blocks are free — fragmentation at the free-map level.',
      ],
      [
        '8 · the replay walked',
        'Applied: (1, inode size 4100), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B). tx3 ignored — no commit record, its two operations never promised. And the second run re-assigns the same values, so twice lands exactly as once: idempotent.',
      ],
      [
        '9 · the design census',
        'The 12 direct pointers serve the 2-KB files in one metadata read (the 48-KB cover). Indexed placement with clustered runs serves the giants — the double rung is the deepest a 500-MB file climbs. A hash directory with the dentry cache answers 10,000 names at O(1). The bitmap manages the free map. And the FAT is rejected, because random access walks the chain.',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys, not against familiarity',
    text: 'The temptation after a review is to grade yourself on recognition. The keys look familiar, so the unit feels owned. But recognition is not recall. Close the lesson. Write the ladder from nothing. Walk all four policies on a blank page. And only then compare. The keys are honest only if the comparison happens after the writing, never before. In five-year-old words: peeking at the answer page first is like giving yourself a gold star for nothing.',
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a contract coming due. This unit priced the file system on a teaching machine — our own inode ladder, our own bitmap, our own queue and journal. Chapter 8, the Linux Practice Pole, walks the same ground in production dress. There, the metadata journal we met as a mode is the shipping default in the real ext4. The contiguous idea returns as extents. The directories, the caches and the free map arrive with names, source files and consequences. And procfs and sysctl expose the very knobs this unit explained from first principles. When you open chapter 8, its first moves should feel like recognising furniture you already own. You know why the journal is there. You know what the flush is promising. And you know what each of these numbers is for.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The file-system register — GATE CSE and the UGC NET',
    text: 'This unit’s arithmetic is repeat marks on both lines, and the questions return with fresh numbers each year. The reach ladder: compute the rung a given file size touches — our witness, 5 MB on the double rung, priced 4,243,456 against 5,242,880. The allocation trades: pick the method for a described workload and name its bill — the contiguous fragmentation clause, the small-file index tax. The disk-scheduling arithmetic: walk a queue under a named policy and total the movement — our census, 324 / 112 / 131 / 84 on head 40. The journaling walk: which transactions replay, which are ignored, and why the redo is safe to repeat. All numerical, all one line each, all wrong in specific predictable ways. The register in one sentence: the numbers, produced cold. In five-year-old words: these are the counting games the exam loves — and you already know every one of them.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The store chapter 6 promised has been opened: its contents were named and keyed (7.1), placed and priced (7.2), walked and scheduled (7.3), and made to survive the crash (7.4). Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 8 is waiting at the door with the practice pole in its hands. Can you say all of that back without looking? Then you are ready.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Blocks are 4 KB and pointers are 4 bytes, so one indirect block holds 1,024 pointers. Which rungs of the inode ladder must a 5-MB file touch?',
        options: [
          'The 12 direct pointers cover 48 KB and the single-indirect rung lifts the cumulative reach to 4,243,456 bytes — short of the 5,242,880-byte file — so the double-indirect rung is touched: direct, single and double, and the triple is not.',
          'The 12 direct pointers alone — 48 KB is the design’s answer, and 5 MB of payload is an abuse of it.',
          'The direct and single-indirect rungs only — 48 KB + 4 MB rounds up past 5 MB, so the double rung is never reached.',
          'All four rungs — a file measured in megabytes necessarily climbs the whole ladder to the triple-indirect rung.',
          'The single- and double-indirect rungs only — the direct pointers are bypassed once a file outgrows 48 KB.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census, priced. 12 × 4,096 = 49,152 bytes, and the single rung adds 1,024 × 4,096 = 4,194,304 more. So direct plus single reach 4,243,456 — while 5 MB is 5 × 1,048,576 = 5,242,880, overrunning that by 999,424 bytes. The double rung serves the overshoot, and the triple never stirs. Option 1 forgets the arithmetic: 48 KB is 49,152 bytes against a 5,242,880-byte file — more than a hundred times short. Option 2 is the rounding lie: 48 KB + 4 MB is 4,243,456 bytes, not 5 MB and more. The sum falls about a megabyte short, and rounding may not close it. Option 3 over-climbs: the double rung alone reaches 4 GB, hundreds of times the file. The triple rung is for terabytes. Option 4 invents a bypass: the direct pointers always serve the first 48 KB of every file, because the rungs are cumulative, never skipped.',
      },
      {
        q: 'The free-space bitmap holds 16 blocks with 9 free, in runs 0-3, 7-8 and 11-13. Which line is the engine-verified walk?',
        options: [
          'A 3-block file first-fits at 0-2; a 4-block file must then take 7-8 and spill into a neighbour; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 7-8 and grows into 9; a 4-block file fits at 11-13; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 0, 1, 2 (the engine’s alternative: 11, 12, 13); a 4-block file fits at 0-3; a 5-block file is refused — the longest run is 4.',
          'A 3-block file first-fits at 11-13, the only run exactly three long; a 4-block file is refused because the bitmap requires exact fits.',
          'A 5-block file borrows block 4 from a neighbour to extend the run 0-3; the 3-block and 4-block files fit at 0-2 and 0-3 respectively.',
        ],
        answer: 2,
        explain:
          'Option 2 is the walk. First fit scans from block 0, and the first run of three or more is 0-3. So the 3-block file lands at 0, 1, 2, with 11, 12, 13 the engine’s named alternative. The 4-block file fits at 0-3 — the only run of four. And the 5-block file is refused everywhere, because the longest free run is 4. Option 0 lets the 4-block file spill into a neighbour — but the bitmap records free blocks, and used blocks cannot be annexed; the refusal is the honest answer, not the spill. Option 1 grows the run 7-8 into block 9, which is used, and then hands the 5-block file a run that does not exist. Option 3 invents an exactness rule — but first fit takes the FIRST run that fits, never the exact-length run, and the 4-block fit at 0-3 proves no exactness is required. Option 4 is the fragmentation fantasy: borrowing used blocks is precisely what the free map forbids. 9 free blocks and no run of five is the whole lesson.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Which line gives the engine’s four totals?',
        options: [
          'FCFS 324 · SSTF 131 · SCAN 112 · C-SCAN 84.',
          'FCFS 300 · SSTF 112 · SCAN 131 · C-SCAN 84.',
          'FCFS 324 · SSTF 112 · SCAN 174 · C-SCAN 131.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84 — the spread runs SSTF, then SCAN, then FCFS, with C-SCAN’s one-way sweep cheapest here.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 174 — the wrap must be charged.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census. FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324. SSTF’s greed serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112. SCAN sweeps up 50 cylinders to 90 and down 81 more for 131. And C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84. Option 0 swaps the middle pair: the elevator’s 131 belongs to SCAN, and the greed’s 112 to SSTF. Option 1 is the dropped-leg slip on FCFS: 28 + 66 + 69 + 81 + 56 is 300, and the final 34-to-58 hop of 24 cylinders is a leg like any other. Option 2 charges SCAN with a wrap it never makes — SCAN reverses at 90 and serves downward, both sweeps charged, total 131 — and hands C-SCAN SCAN’s number. Option 4 is the wrap-charging slip: C-SCAN’s empty return from 90 to 0 is deliberately uncharged travel. Charge it, and 50 + 90 + 34 = 174 is a number the convention refuses to book.',
      },
      {
        q: 'The write-ahead log holds tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B), both committed; tx3 (inode size 4600, block 30 = data C) has no commit record. The crash lands after tx2’s commit. What does the reboot replay do?',
        options: [
          'It re-applies all three transactions — an uncommitted transaction is applied provisionally and rolled back later if a pass objects.',
          'It re-applies tx1 and tx2 — the size 4100 and block 25, then the free-map clear and block 26 — and ignores tx3’s two operations entirely: no commit record means never promised. Running the replay twice lands the same state.',
          'It re-applies tx1 only and defers tx2 to fsck — the replay stops at the newest structure-consistent transaction.',
          'It ignores all three and defers everything to fsck’s whole-disk walk — the journal only records, it never replays.',
          'It re-applies tx1, tx2 and tx3’s metadata but not tx3’s data block — half a transaction is better than none.',
        ],
        answer: 1,
        explain:
          'Option 1 is the replay. The commit record is the promise, so tx1 and tx2 are re-applied as assignments — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B. tx3, lacking a commit record, is ignored outright. And because the operations are assignments rather than increments, the second run lands exactly where the first did: idempotent. Option 0 breaks the all-or-nothing discipline: applying an uncommitted transaction is precisely the corruption the commit record exists to prevent — the log never promises what the flag has not marked. Option 2 invents a stop the design does not make: tx2 is committed, and committed transactions replay unconditionally — that is the point of writing the intent down. Option 3 reverses the history: the journal was built to replace fsck’s whole-disk minutes with one pass over a short log — a journal that never replays is a diary, not a recovery mechanism. Option 4 splits a transaction the discipline keeps whole: either the commit record promises both of tx3’s operations or neither. Half-applying metadata without data is exactly the crash-window corruption 7.4 was built to prevent.',
      },
      {
        q: 'The unit’s three bloodlines. Which filing of the facts is honest?',
        options: [
          'METADATA owns the bitmap; LAYOUT owns the inode’s pointers; DURABILITY owns the directory hash.',
          'METADATA owns the page cache; LAYOUT owns the journal; DURABILITY owns the FAT.',
          'METADATA ends at the DAG and LAYOUT ends at the bitmap, but DURABILITY begins only at 7.4’s journal — the write path is layout work.',
          'METADATA owns the pointer ladder; LAYOUT owns the three methods; DURABILITY owns only the flush barrier.',
          'METADATA runs attributes → the inode → directories → the DAG; LAYOUT runs contiguous → linked → indexed → the FAT → the bitmap; DURABILITY runs write-through against write-back → the crash window → fsck → the journal → the flush.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map. METADATA carries the facts and their keys — the census, the split, the directory and its DAG. LAYOUT carries placement — the methods, the FAT’s consolidated chain, the bitmap — reached from the inode’s own pointer ladder. And DURABILITY carries survival, and it begins before the journal: at 7.3’s write-through-against-write-back fork, through the crash window, past fsck, into the journal and the flush. Option 0 scrambles the lines: the bitmap is the layout line’s free map, the inode’s pointers are the layout line’s map of the file’s blocks, and the directory hash is metadata’s structure. Option 1 misfiles three of the unit’s central structures: the page cache is the write path’s intercept, the journal is durability’s cure, and the FAT is the layout line’s cached chain. Option 2 gets two line-endings right, and then amputates durability’s first two stations — write-through and write-back ARE durability’s fork, and the crash window they open is why 7.4 exists. Option 3 files the pointer ladder under metadata — but the ladder is the file’s own map of its blocks, placement by definition. It then shrinks durability to the flush alone, forgetting the window, fsck and the journal.',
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
            q: 'Recite the name-inode split cold: which single fact lives in the directory, where does everything else live, and what exactly does a rename edit? Then walk the hard-link census to the data’s death.',
            solution: [
              'Take the split as a pair of residences. The NAME lives in the directory — one row of a table mapping names to inode numbers. And EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers.',
              'So read the identifier honestly. The inode number is the metadata key. And the name is just a directory entry pointing at it — the inode never knows its own name.',
              'Now price the rename. It deletes the old directory entry and adds the new one — same inode number, same link count, same timestamps. The cheapest possible metadata operation.',
              'Check the hard link. A second directory entry pointing at the SAME inode sends the link count from 1 to 2. Deleting one entry decrements the count.',
              'Hence the data’s death has two conditions, both required: the count reaches zero AND no process holds the file open. The symbolic link is a separate small file whose CONTENT is a path — when its target dies, it simply dangles.',
            ],
            answer:
              'The name lives in the directory, everything else in the inode; a rename edits one directory entry; a hard link raises the link count 1 → 2, and the data dies only at count zero with no process holding the file open — a symlink dangles instead.',
          },
          {
            q: 'Price the three allocation methods from nothing — contiguous, linked, indexed — each deal beside its bill. Then name the FAT echo and say exactly what it changes about the linked method.',
            solution: [
              'Take contiguous first. The file occupies one run. Random access is arithmetic — file block i at start + i — nothing on the disk consulted. And sequential order equals store order, so the arm barely moves.',
              'So its bill: the run must EXIST — external fragmentation, 6.1’s disease back for files — and the size must be guessed at creation, because files cannot grow gracefully into their neighbours.',
              'Now linked: a block pointer rides in every block. Any free block serves. Growth is one link on the tail. But random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
              'Check indexed: one pointer array in a single index block makes random access arithmetic again. But small files pay a whole index block. And large files must chain or ladder the index — the multi-level echo of 6.2’s page tables.',
              'Hence the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table. The chain still walks, but through the cached table rather than the disk. The MS-DOS and USB-stick heritage, named.',
            ],
            answer:
              'Contiguous: arithmetic access, but the run must exist and the size is guessed. Linked: any block serves, but access walks and the pointer taxes. Indexed: arithmetic on the index, but the small-file tax and the chaining. The FAT pulls the chain into one cached table.',
          },
          {
            q: 'Recite the write-path census: where a write lands first, what marks the page, the two pushing policies with their prices, and what a read does on a hit. Close with the scheduling census’s two honest admissions.',
            solution: [
              'Take the landing: a write lands in the PAGE CACHE first, and the page is marked dirty — changed in memory, owed to the disk.',
              'So the two policies. Write-through pushes through to the disk at each write — safe, slow; every write pays the chasm. Write-back flushes lazily in batches — fast, and the durability question that 7.4’s journal answers.',
              'Now the read side. Reads are served from the cache on hits — a hit never crosses. And the read-ahead prefetch is the anticipatory crossing.',
              'Check the admissions. SSTF’s closest-first greed can starve far requests, because a sustained stream of near arrivals keeps beating them. And on an SSD there is no seek arm at all — the scheduling discipline degenerates toward simple FCFS with merging.',
              'Hence the census in one line: cache first, dirty marks, push or wait, hits never cross — and order matters only where an arm exists.',
            ],
            answer:
              'The page cache first, the page dirty; write-through pays the chasm per write, write-back batches and opens the crash window; hits never cross; SSTF can starve, and the SSD has no arm.',
          },
          {
            q: 'Recite the journaling three-step discipline, prove in one sentence why the replay is idempotent, and name the two journal modes with their trade.',
            solution: [
              'Take the discipline in order. Write the intent — the transaction — to the log BEFORE the disk structures are touched. Write the COMMIT record: the moment the transaction becomes a promise. Later CHECKPOINT the real structures and free the log space.',
              'So the replay on our census. tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B) are both committed and re-applied. tx3 (inode size 4600, block 30 = data C) has no commit record and is ignored — its two operations were never promised.',
              'Now the idempotence in one sentence. The redo re-applies assignments, not increments — setting the size to 4100 twice lands the same state as setting it once. So running the replay twice lands exactly where running it once did.',
              'Check the modes. The metadata journal (ext4’s default) journals only the metadata and orders the data writes — throughput holds, the window narrows. The full-data journal (ext3’s original mode) journals both — safer, and the throughput pays.',
              'Hence the discipline’s point: the log is short, the promise is small, and recovery is one pass instead of fsck’s whole-disk minutes.',
            ],
            answer:
              'Intent, commit record, checkpoint; the replay re-applies committed assignments and ignores the uncommitted — twice lands as once; metadata-only keeps throughput, full-data buys safety.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Blocks are 4 KB and pointers are 4 bytes. Compute the pointers per block, then the cumulative reach in bytes after the direct rung and after the single-indirect rung — and place a 5-MB file on the ladder: which rungs are touched?',
            solution: [
              'Take the pointer census: a 4-KB block holds 4,096 ÷ 4 = 1,024 pointers.',
              'So the direct rung: 12 × 4,096 = 49,152 bytes — the census’s 48 KB — with ONE metadata read.',
              'Now the single-indirect rung. It adds 1,024 × 4,096 = 4,194,304 bytes. So the cumulative reach is 49,152 + 4,194,304 = 4,243,456 bytes.',
              'Now the file: 5 MB = 5 × 1,048,576 = 5,242,880 bytes.',
              'Check the comparison. 5,242,880 is greater than 4,243,456 — the direct and single rungs together fall 999,424 bytes short. So the file touches the double-indirect rung, whose 1,024 × 1,024 pointers reach 4 GB more.',
              'Hence the rungs touched are direct, single and DOUBLE — the census’s 5-MB witness — and the triple-indirect rung never stirs.',
            ],
            answer:
              '1,024 pointers per block; 49,152 B direct; 4,243,456 B after the single rung; the 5-MB file (5,242,880 B) overruns it by 999,424 B — direct, single and double rungs, the triple untouched.',
            figures: [
              {
                caption:
                  'The 5-MB reach witness: the four rungs priced in bytes — 49,152; 4,243,456 cumulative after the single rung; 4,299,210,752 after the double. Then the linear comparison: the file’s 5,242,880 bytes overrun the single rung’s reach by 999,424 bytes, and the double rung serves the overshoot.',
                svg: os7RReachWitnessSvg(),
              },
            ],
          },
          {
            q: 'The 16-block free-space bitmap holds 9 free blocks in runs 0-3, 7-8 and 11-13. Walk three arrivals against the fresh bitmap: a 3-block file under first fit, a 4-block file, and a 5-block file. Give the engine’s alternative for the first, and the refusal’s lesson.',
            solution: [
              'Take the census first. The free runs are 0-3 (four free), 7-8 (two) and 11-13 (three) — 9 free of 16, the rest held by neighbours.',
              'So the 3-block arrival under first fit. The scan starts at block 0, and the first run long enough is 0-3. The file lands at 0, 1, 2, leaving block 3 free. And the engine’s alternative is 11, 12, 13 — the only other run of three.',
              'Now the 4-block arrival. Only the run 0-3 has four free, so the file fits at 0, 1, 2, 3 exactly.',
              'Now the 5-block arrival. The longest free run on the map is four. So the file cannot fit anywhere contiguously, and is refused.',
              'Check the arithmetic of the refusal: 9 free blocks, and not one run of five. The free total suffices; the contiguity does not.',
              'Hence the lesson: fragmentation at the free-map level — 6.1’s disease one level down. The scattered methods would serve this file, and their walk-and-index prices are the cost of never being refused.',
            ],
            answer:
              '3-block: first fit 0-2 (alternative 11-13); 4-block: 0-3; 5-block: refused — the longest run is 4, though 9 blocks are free.',
            figures: [
              {
                caption:
                  'The free-map walk: the 16-block bitmap with runs 0-3, 7-8 and 11-13 against three arrivals — the 3-block file first-fitting at 0-2, the 4-block file fitting at 0-3, and the 5-block file refused because the longest run is 4.',
                svg: os7RFreshBitmapSvg(),
              },
            ],
          },
          {
            q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Walk all four policies and compute each total, naming the SSTF service order and the two classic slips.',
            solution: [
              'Take FCFS first — the arrival order, honestly served. 40 to 12 is 28. 12 to 78 is 66. 78 to 9 is 69. 9 to 90 is 81. 90 to 34 is 56. 34 to 58 is 24. Total: 324 cylinders.',
              'So SSTF, the closest-first greed. From 40 the nearest is 34 (6). Then 12 (22). Then 9 (3). Then 58 (49). Then 78 (20). Then 90 (12). Total: 112 — service order 34, 12, 9, 58, 78, 90.',
              'Now SCAN, the elevator going up. 40 through 58 and 78 to 90 is 50 cylinders. Then down through 34, 12 and 9 is 81 more. Total: 131.',
              'Now C-SCAN, one way only. Up from 40 through 58 and 78 to 90 is 50. The wrap from 90 to 0 is uncharged. Then up through 9, 12 and 34 is 34. Total: 84 — the uniform wait bought with an empty return.',
              'Check the two classic slips. Dropping FCFS’s final leg gives 300 instead of 324. And charging C-SCAN’s wrap gives 174 instead of 84.',
              'Hence the spread — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the honesty that greed’s 112 starved 90, which arrived fourth and was served last.',
            ],
            answer:
              'FCFS 324 · SSTF 112 (order 34, 12, 9, 58, 78, 90) · SCAN 131 (50 up, 81 down) · C-SCAN 84 (50 up, wrap free, 34 up); the slips are 300 and 174.',
            figures: [
              {
                caption:
                  'The four walks on one queue: FCFS services the arrival order for 324 cylinders, SSTF the greedy order 34, 12, 9, 58, 78, 90 for 112, SCAN sweeps up to 90 then down for 131, and C-SCAN serves upward with the wrap uncharged for 84 — every leg priced under its hop.',
                svg: os7RSchedulerSpreadSvg(),
              },
            ],
          },
          {
            q: 'Walk the journal replay on our census: the crash lands after tx2’s commit, and tx3 has no commit record. List the applied operations, tx3’s fate, and the proof that a second replay run is safe.',
            solution: [
              'Take the log as written. tx1 — inode size 4100, block 25 = data A — committed. tx2 — free-map clear, block 26 = data B — committed. tx3 — inode size 4600, block 30 = data C — no commit record. And the crash lands after tx2’s commit.',
              'So the replay re-applies the committed pair. The applied list is (1, inode size), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B).',
              'Now tx3’s fate: ignored, entirely. Without a commit record its two operations were never promised, and the replay neither applies nor undoes them.',
              'Check the second run. Every applied operation is an assignment — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B. And assigning the same values again lands the same state.',
              'Hence the replay is idempotent — twice lands exactly as once. That is what makes automatic recovery on every boot affordable.',
            ],
            answer:
              'Applied: (1, size 4100), (1, block 25 = A), (2, free-map clear), (2, block 26 = B); tx3 ignored — never promised; the second run re-assigns the same values: idempotent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the file store for a measured census: ten thousand files of about 2 KB each, plus nightly giants streaming 500 MB apiece. Choose the pointer design, the allocation method and the directory structure — and defend each choice with the unit’s numbers.',
            solution: [
              'Take the census seriously: 10,000 files at 2 KB each, and a handful of 500-MB giants. Two populations, with opposite economics.',
              'So the pointer design. The 12 direct pointers reach 48 KB with ONE metadata read, and every 2-KB file sits inside that cover. The small-file honesty prices the common case. And the indirect ladder stands by behind them.',
              'Check the giants on the ladder. 500 MB overruns the direct-plus-single reach of 4,243,456 bytes. So the double rung — 4 GB more — is the deepest a 500-MB file climbs, and the triple never stirs.',
              'Now the allocation method. Pure contiguous dies twice: the size guess across 10,000 creations, and the free map shattering into runs too short for the giants (the census’s 5-block refusal, scaled up). Pure linked walks. So take indexed placement with clustered allocation: aim each file’s blocks at runs where the bitmap offers them, keep the index as the truth, and accept the index tax only where the file’s size amortises it.',
              'Check the giants honestly. 500 MB streamed nightly wants the arm still. Clustered, run-seeking placement is contiguous in spirit without the creation-time size guess, and the indexed map absorbs whatever the free map can actually grant.',
              'Now the directory. 10,000 names make the linear list’s O(n) lookup the bottleneck of every open. The hash table answers with O(1) and the collision honesty. And the dentry cache rides above it for the hot names.',
              'Hence the defence in one line: the direct pointers buy the common case, the clustered index buys the giants’ throughput, the hash directory buys the names. Every choice a pinned trade, taken on the side the workload census pays for.',
            ],
            answer:
              '12 direct pointers plus the ladder (2-KB files: one read; giants to the double rung); indexed placement with clustered runs (never refused, arm-friendly streams); hash directory plus the dentry cache (O(1) opens); the FAT rejected — random access walks the chain.',
          },
          {
            q: 'A transaction writer must survive crashes with every reported commit intact. Choose the write policy, the journal mode, and the placement of the flush — and price each choice against the unit’s numbers.',
            solution: [
              'Take the requirement: a commit, once reported, must survive the crash — the inverse of tx3, which was never reported and was rightly ignored.',
              'So the write policy: write-back. Write-through would pay the chasm on every write. And the journal exists precisely to make waiting honest. The crash window is now the journal’s problem, not the caller’s.',
              'Now the journal: write-ahead. The intent first, the commit record second, the checkpoint later. And the replay restores committed state in one pass, where fsck walked the whole disk for minutes.',
              'Check the mode. The metadata journal (ext4’s default) orders the data writes but journals only the metadata — throughput holds, and the ordering covers the common append. The full-data journal (ext3’s original mode) journals both. Take it when the workload cannot lose even an unflushed data page, and pay the throughput price.',
              'Now the flush placement: after the commit record is durable and BEFORE success is reported. The wear-levelling translation layer reorders internally, so the flush command is the only true barrier — and a commit the caller was told about must be past it.',
              'Check the failure honestly. A crash before the flush loses an unreported commit — retryable, honest. A crash after it loses nothing the caller was promised.',
              'Hence the pipeline: write-back for speed, the journal for honesty, the flush for the promise. The unit’s last three trades, taken in the order the requirement ranks them.',
            ],
            answer:
              'Write-back + the write-ahead journal + the flush between the commit record and the reported success; metadata mode by default, full-data when every byte must land together; the flush is the only barrier flash honours.',
          },
          {
            q: 'Defend the unit’s most load-bearing trade in full sentences — the deal, the bill, and the flip condition under which you would take the other side. Then name the pole the trade refuses, honestly.',
            solution: [
              'Take the laziness trade as the unit’s most load-bearing. Write-back buys microseconds on every write — the page turns dirty and the call returns. And it batches the flusher’s crossings, so the arm sweeps once for many pages.',
              'So the bill. Between the return and the flush, the only copy of the new bytes lives in memory — the crash window. And a crash inside it leaves the data and its metadata disagreeing about what the file even is.',
              'Now the defence’s spine. The window is not a flaw; it is a priced loan. The journal does not close it — it makes the repayment plan survive interruption. The discipline is intent, commit, checkpoint, and the flush is the barrier the promise stands on.',
              'Check the flip condition. When every reported write must be durable at return — a transaction ledger, say — take write-through or pay the flush per commit, and let the throughput bill arrive on schedule. When writes are cheap and re-derivable — scratch files, rebuildable caches — take the window and never look back.',
              'Hence the refused pole, named honestly. Write-through is not wrong; it is a different purchase — safety bought at chasm prices, one crossing per write. And the trade is real because both sides have buyers.',
            ],
            answer:
              'Write-back: microseconds and batched sweeps against the crash window; flip to write-through (or flush-per-commit) when reported writes must be durable at return; the refused pole is safety at chasm prices — a real purchase, differently priced.',
          },
        ],
      },
    ],
  },
]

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

// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'os-allocation-methods-directories',
  number: '7.2',
  title: 'Allocation Methods and Directories',
  concepts: ['the three methods priced: contiguous, linked, indexed', 'the FAT echo: the chain pulled into one table', 'the free-space bit vector: the 16-block walk, the 9 free runs', 'the first-fit refusal: a 5-block file against the longest run of 4', 'the directory census: the linear list and the hash table', 'the dentry cache and the DAG honesty'],
  objectives: ['price each allocation method on random access, growth and fragmentation', 'explain what the FAT improves over the linked method', 'walk a bitmap placement, step by step, for a given file size', 'show the first-fit refusal on a map broken into pieces', 'compare the linear-list and hash-table directory implementations', 'explain why hard links bend the directory tree into a DAG'],
  prerequisites: ['os-files-metadata-inode-census', 'os-contiguous-allocation-disease'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'os-write-path-disk-scheduling',
  number: '7.3',
  title: 'The Write Path and Disk Scheduling',
  concepts: ['the I/O stack: system call to page cache to driver to controller to device', 'the DMA honesty: the controller moves the block, the CPU waits once', 'the write path: write-through safe and slow, write-back fast and lazy', 'the four schedulers: FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 on our queue', 'the starvation honesty: SSTF and the far request', 'the SSD honesty: no seek arm, the scheduler degenerates'],
  objectives: ['walk a read or a write down the I/O stack, naming each layer', 'explain what DMA saves and what the one interrupt still does', 'price write-through against write-back honestly', 'compute the total head movement for each scheduler on a fresh queue', 'explain the LOOK refinement and the C-SCAN uniformity', 'say which schedulers can starve a request, and why'],
  prerequisites: ['os-allocation-methods-directories', 'os-paging-translation-walked'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}

// ---------------------------------------------------------------------------
// Lesson 7.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'os-durability-journaling-recovery',
  number: '7.4',
  title: 'The Durability Ledger: Journaling and Recovery',
  concepts: ['the crash-consistency witness: the two-structure write and the window between', 'the two corruptions: the orphaned block, the garbage claim', 'the fsck honesty: walk the disk on every boot, slow', 'the write-ahead journal: the intent, the commit, the checkpoint', 'the replay: tx1 and tx2 re-applied, tx3 ignored, idempotent', 'the journal modes: metadata-only against full-data', 'the flush honesty: the FTL reorders, fsync is the barrier'],
  objectives: ['walk the crash window on an append naming both structures', 'explain both corruption outcomes from the two write orders', 'replay a journal with commit flags and say what survives', 'explain why the replay is idempotent', 'price the metadata journal against the full-data journal', 'explain why fsync is the only true barrier on flash'],
  prerequisites: ['os-write-path-disk-scheduling', 'os-virtual-memory-replacement-census'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c],
}

// ---------------------------------------------------------------------------
// Lesson 7.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson7R: Lesson = {
  id: 'os-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the file to the inode to the layout to the write path to the journal', 'the three bloodlines: metadata, layout, durability', 'the honest trades recap: random access versus fragmentation, speed versus durability', 'the self-test ladder with worked answers', 'the drill week and the doorstep to the Linux practice pole'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a filesystem design', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-files-metadata-inode-census', 'os-allocation-methods-directories', 'os-write-path-disk-scheduling', 'os-durability-journaling-recovery'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks7Ra, ...blocks7Rb, ...blocks7Rc],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'file-systems-and-io',
  title: 'File Systems and I/O',
  summary:
    'What a file is, told small: a named bunch of bytes with a card that remembers everything (the inode \u2014 the school registration card of the file world), the three ways to lay bytes on the disk (contiguous, linked, indexed \u2014 one shelf, a treasure hunt, clues on one card), the directories as the name-tag machinery of a DAG, the write path walked from your write() call down to the platter (the DMA honesty), the disk-scheduling fairways (FCFS, SSTF, SCAN and friends \u2014 the water-tap line), and the durability ledger \u2014 journaling and recovery, the promise note that survives the power cut.',
  status: 'complete',
  lessons: [
    lesson71,
  lesson72,
  lesson73,
  lesson74,
  lesson7R,
  ],
  plannedLessons: [],
}
