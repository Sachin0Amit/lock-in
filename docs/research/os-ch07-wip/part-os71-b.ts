import type { Block } from '../../../src/data/library/types'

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
    `<rect x="24" y="${y}" width="178" height="58" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>` +
    `<text x="113" y="${y + 18}" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">${header}</text>` +
    `<text x="38" y="${y + 42}" fill="#166534" font-size="11.5">${name}</text>` +
    `<text x="188" y="${y + 42}" text-anchor="end" fill="#ea580c" font-size="11.5" font-weight="700">41</text>`
  const ledgerRow = (y: number, text: string, fill: string): string =>
    `<text x="460" y="${y}" fill="${fill}" font-size="11">${text}</text>`
  return `<svg viewBox="0 0 660 278" role="img" aria-label="The hard-link census: two directories each hold a row — share.txt pointing at inode 41 and report.txt also pointing at inode 41 — and the inode panel shows link count 2. The count ledger reads: create share.txt, count 1; link report.txt to it, count 1 to 2; rm share.txt, count 2 to 1, the file lives; rm report.txt, count 0, but an editor still holds it open, so the data lives until the last close. The data dies only when the count reaches zero AND no process holds the file open." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the hard-link census — one inode, two names, one count</text>
${dirPanel(48, 'directory /team', 'share.txt')}
${dirPanel(124, 'directory /final', 'report.txt')}
<path d="M 206 84 C 226 84 234 96 246 100" fill="none" stroke="#d97706" stroke-width="1.6"/>
<polygon points="250,101 239,97 241,106" fill="#d97706"/>
<path d="M 206 160 C 226 160 234 148 246 142" fill="none" stroke="#d97706" stroke-width="1.6"/>
<polygon points="250,141 239,137 241,146" fill="#d97706"/>
<rect x="250" y="48" width="178" height="134" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="339" y="68" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">inode 41</text>
<text x="262" y="90" fill="#0f766e" font-size="11">type: regular file</text>
<text x="262" y="108" fill="#0f766e" font-size="11">size · timestamps · pointers</text>
<text x="262" y="126" fill="#0f766e" font-size="11">protection · owner</text>
<text x="339" y="152" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700" ${halo}>link count: 2</text>
<text x="262" y="172" fill="#166534" font-size="10.5">one file — named twice</text>
<rect x="448" y="48" width="188" height="134" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="542" y="68" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the count ledger</text>
${ledgerRow(90, 'create share.txt → count 1', '#166534')}
${ledgerRow(108, 'link report.txt → count 1 → 2', '#166534')}
${ledgerRow(126, 'rm share.txt → 2 → 1 — lives', '#166534')}
${ledgerRow(144, 'rm report.txt → 0', '#166534')}
${ledgerRow(162, 'still open → lives to last close', '#ea580c')}
<rect x="24" y="200" width="612" height="64" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="330" y="222" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">the data dies only when the count reaches zero AND no process holds the file open</text>
<text x="330" y="240" text-anchor="middle" fill="#166534" font-size="11.5">a hard link is a second directory entry to the SAME inode — no copy is made</text>
<text x="330" y="256" text-anchor="middle" fill="#65a30d" font-size="11">the symbolic link is a separate small file whose CONTENT is a path — delete the target and it dangles</text>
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
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the rename walk — one directory edit, the inode untouched</text>
<rect x="24" y="46" width="180" height="62" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="114" y="64" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">directory · before</text>
<text x="38" y="88" fill="#166534" font-size="11.5">todo.txt</text>
<text x="190" y="88" text-anchor="end" fill="#ea580c" font-size="11.5" font-weight="700">41</text>
<text x="330" y="62" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700" ${halo}>the rename:</text>
<text x="330" y="80" text-anchor="middle" fill="#65a30d" font-size="11.5">one entry rewritten —</text>
<text x="330" y="96" text-anchor="middle" fill="#65a30d" font-size="11.5">the old name out, the new name in</text>
${arrow(208, 250, 77)}
${arrow(410, 452, 77)}
<rect x="456" y="46" width="180" height="62" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="546" y="64" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">directory · after</text>
<text x="470" y="88" fill="#166534" font-size="11.5">daybook.txt</text>
<text x="622" y="88" text-anchor="end" fill="#ea580c" font-size="11.5" font-weight="700">41</text>
<line x1="330" y1="110" x2="330" y2="142" stroke="#ea580c" stroke-width="1.8"/>
<polygon points="330,150 325,139 335,139" fill="#ea580c"/>
<rect x="24" y="150" width="192" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="170" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">what was edited:</text>
<text x="120" y="188" text-anchor="middle" fill="#65a30d" font-size="11.5">one directory entry —</text>
<text x="120" y="204" text-anchor="middle" fill="#65a30d" font-size="11.5">nothing else</text>
<rect x="232" y="150" width="196" height="124" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="330" y="170" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">inode 41 — untouched</text>
<text x="330" y="192" text-anchor="middle" fill="#0f766e" font-size="11.5">same inode number: 41</text>
<text x="330" y="210" text-anchor="middle" fill="#0f766e" font-size="11.5">same link count</text>
<text x="330" y="228" text-anchor="middle" fill="#0f766e" font-size="11.5">same timestamps</text>
<text x="330" y="246" text-anchor="middle" fill="#0f766e" font-size="11.5">same pointers · no data moves</text>
<rect x="444" y="150" width="192" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="540" y="170" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">the bill:</text>
<text x="540" y="188" text-anchor="middle" fill="#65a30d" font-size="11.5">one directory block written</text>
<text x="540" y="204" text-anchor="middle" fill="#65a30d" font-size="11.5">zero data blocks touched</text>
<text x="330" y="296" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">the cheapest metadata operation in the book — the file’s size never enters the price</text>
</svg>`
}

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'The Name-Inode Split' },
  {
    kind: 'para',
    text: 'The census is closed; the storage question opens it again. Which on-disk structure holds which fact? The UNIX family’s answer is a division of labor so clean that it organizes everything else in this chapter. A directory is a file whose content is a table of entries, and each entry maps exactly one name to exactly one identifier — the inode number. The name lives in the directory, and nowhere else. Everything else — the type, the size, the timestamps, the protection, the owner, the link count, and the pointers that say where the file’s blocks are — lives in the inode: a per-file record, fixed in size, identified by its number. The split is total. The inode never knows its own name; a file can carry one name, two names, or — for a while, as the link census will show — none at all, and its inode sits unchanged through all of it.',
  },
  {
    kind: 'para',
    text: 'The split pays immediately, twice. First, it makes the name cheap: a directory row is a short pair — (todo.txt, 41) — so looking up a name hands back a small, fixed-width number that the kernel can carry, copy into tables, and use as an index into the file system’s array of inodes. Second, it makes the name disposable: once open() has resolved the name to a number and fetched the inode, the name has no further role — many systems do not even keep it in the open-file table, since nothing downstream needs it. The identifier, not the name, is the file’s system-wide identity; the name is a label a directory happens to store. And because a directory is just a file with a table inside it, everything this chapter says about reading and writing files applies to directories too — with one extra caution: the kernel updates a directory’s table itself, since two structures claiming to be the same table is a consistency problem that lesson 7.4’s journal exists to solve.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The split walked.',
    steps: [
      'Take a user opening /team/daybook.txt. Path resolution walks component by component, but the decisive step is the last one: search the directory of /team for the name daybook.txt.',
      'So, the directory contributes exactly one fact — the entry (daybook.txt, 41): a name and an inode number, and nothing else.',
      'Now, the kernel reads inode 41, and the durable census arrives: type regular file, size, protection rw-r--r--, owner, the three timestamps, the link count, and the block-pointer array.',
      'Check what is absent: inode 41 contains no name. The string daybook.txt appears nowhere inside the inode — it lives only in the directory row that pointed here.',
      'Now, notice the second row of the same directory table: (todo.txt, 41) — a different name, the same number, the same inode. Two names, one file: that is a hard link, and the link census audits it at the end of this lesson.',
      'Hence the split: the NAME lives in the directory; EVERYTHING ELSE lives in the inode.',
    ],
    answer: 'The directory row (daybook.txt, 41) hands over one fact — the number; inode 41 supplies every durable fact except the name; the second row (todo.txt, 41) is a hard link to the same file.',
  },
  {
    kind: 'figure',
    caption: 'The name-inode split. A directory is a table of (name, inode number) rows — todo.txt and daybook.txt both carry the number 41, and both arrows land on one inode. That inode holds the type, location, size, protection, owner, time and date, link count 2, and the block pointers: everything except the name. The inode never knows its own name; the second row naming inode 41 is a hard link, which the link census audits later in this lesson.',
    svg: os71NameInodeSplitSvg(),
  },
  {
    kind: 'para',
    text: 'The cheapest operation in the book follows at once. Rename daybook.txt to journal.txt: the system edits one directory entry — the old name goes out, the new name comes in — and the work stops there. The inode is untouched: same number, same link count, same timestamps, same pointers; not one data block is read, written or moved. On a file system where a directory is just a table of rows, a rename is a one-row edit — which is why renaming a file of any size takes the same instant, because the file’s size is nowhere in the price. Compare what a copy costs — every block read and written, twice the space afterwards — and the split’s economy becomes visible: the copy moves the body, the rename moves only the label.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The rename witness',
    text: 'The rename edits exactly one structure: the directory entry. The inode keeps its number, its link count, its timestamps and its pointers — nothing else is read or written, and the data blocks do not move. It is the cheapest metadata operation in the book, and it is cheap for a structural reason: the name is the only fact kept outside the inode, and it is the only fact a rename needs to touch. The exam-ready formulation: the rename edits only the directory entry; the inode does not know a rename happened.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'inode', def: 'The per-file metadata record — type, size, timestamps, protection, owner, link count and the block-pointer array. It holds no name.' },
      { term: 'directory entry', def: 'One row of a directory: a (name, inode number) pair — the only place a file’s name lives.' },
      { term: 'name resolution', def: 'The walk from a name to the inode number: search the directory, take the number, fetch the inode. After open(), the name is not needed again.' },
    ],
  },
  { kind: 'heading', text: 'The Inode Reach Ladder' },
  {
    kind: 'para',
    text: 'The inode’s hardest job is its pointer array. Files range from a few bytes to gigabytes, but the inode is one fixed-size record — it cannot hold a pointer for every block of every file, and it must not grow with the file. The combined scheme solves the problem with a ladder of indirection. Fix the census first, because every number in this section is built from it: blocks of 4,096 bytes, pointers of 4 bytes. One block filled with nothing but pointers therefore holds 4,096 ÷ 4 = 1,024 pointers. Now the rungs. The first 12 pointer slots in the inode are direct: each names one data block outright. The thirteenth names a single-indirect block — a block of 1,024 pointers, each naming a data block. The fourteenth names a double-indirect block — a block of 1,024 pointers, each naming another block of 1,024 pointers. The fifteenth squares the trick once more into the triple-indirect rung. Fifteen slots in a fixed record, and the reach is enormous.',
  },
  {
    kind: 'derivation',
    title: 'The reach ladder, computed',
    statement: 'With 4,096-byte blocks and 4-byte pointers, how far does each rung of the inode ladder reach?',
    steps: [
      { label: 'Pointers per block', formula: '4096 \div 4 = 1024', explanation: 'A block holds 1,024 four-byte pointers — the multiplier at every rung of the ladder.' },
      { label: 'The direct rung', formula: '12 \times 4096\ \text{B} = 49{,}152\ \text{B} = 48\ \text{KB}', explanation: 'The 12 direct pointers name 12 data blocks outright — no indirection at all.' },
      { label: 'The single-indirect rung', formula: '1024 \times 4096\ \text{B} = 4{,}194{,}304\ \text{B} = 4\ \text{MB}', explanation: 'One indirect block adds 1,024 more data blocks beyond the direct twelve.' },
      { label: 'The double-indirect rung', formula: '1024 \times 1024 \times 4096\ \text{B} = 4\ \text{GB}', explanation: 'The double block names 1,024 indirect blocks, each naming 1,024 data blocks.' },
      { label: 'The triple-indirect rung', formula: '1024^3 \times 4096\ \text{B} = 4\ \text{TB}', explanation: 'The ladder squared once more — the last rung, kept for the rare giant.' },
    ],
    result: 'The ladder reads $48\ \text{KB} + 4\ \text{MB} + 4\ \text{GB} + 4\ \text{TB}$ — each rung the reach of the rung below it multiplied by 1,024.',
  },
  {
    kind: 'formula',
    name: 'The reach ladder (4-KB blocks, 4-byte pointers)',
    latex: '12 \times 4096 = 48\ \text{KB};\quad 1024 \times 4096 = 4\ \text{MB};\quad 1024^2 \times 4096 = 4\ \text{GB};\quad 1024^3 \times 4096 = 4\ \text{TB}',
    note: 'Pointers per block: 4,096 ÷ 4 = 1,024 — the multiplier at every rung. The direct rung is the small file’s one-metadata-read zone; every later rung is the rung below it multiplied by 1,024.',
  },
  {
    kind: 'para',
    text: 'Read the ladder as a design, not just an arithmetic, and a familiar shape appears. A small fixed root — the inode’s fifteen slots — addresses 48 KB immediately and then buys three more orders of magnitude, one indirection at a time, reaching 4 GB through the double rung and 4 TB through the triple. The reader has seen this idea before: 6.2’s multi-level page tables let one small resident table address a huge space by deferring the lower levels, and the inode ladder is the same trick worn at the file level. The price is equally familiar — each level of indirection is an extra block read on the way to the data. Reading a byte inside the first 48 KB costs the inode read and nothing else; a byte out in the single-indirect region adds the indirect block’s read; the double region adds two more; the triple, three. The ladder does not decide where the blocks physically sit — that is the allocation question 7.2 takes up — it only decides how they are found.',
  },
  {
    kind: 'para',
    text: 'Watch the same ladder from the writer’s side, because growth is where the rungs are actually crossed. A file is born needing nothing but its 12 direct slots; the first writes land in data blocks the inode names outright. As the file passes 48 KB, the kernel must allocate a first indirect block and record its number in the inode’s thirteenth slot; until that moment the slot was null and the indirect rung was pure potential. Past 48 KB + 4 MB a double-indirect block must be built, then a block of pointers under it; past 48 KB + 4 MB + 4 GB the triple machinery begins. Each crossing charges its extra reads exactly then — never before — and each new block the file needs comes from the free-space manager, which is 7.2’s first exhibit. The ladder is therefore not a static table but a growth history: the rungs a file touches are a census of how far it has grown.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One fixed record, any size',
    text: 'Hold the whole mechanism at arm’s length and admire the shape of the trade. The inode stays one fixed-size record no matter what it names — a note that fits in a single block and a 4-GB video both get the same fifteen slots — and the reach scales by indirection, each new rung multiplying the last by 1,024. The price is paid only on demand: the indirect blocks are read only when the file has grown past the rung below, and allocated only when a pointer must be stored. It is the same bargain 6.2 struck between the page table and the address space: a small resident root, an enormous deferred tail, and the common case kept cheap on purpose.',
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
    caption: 'The inode reach ladder. With 4-KB blocks and 4-byte pointers, one block holds 1,024 pointers. The 12 direct slots reach 48 KB with one metadata read; the single-indirect block adds 4 MB; the double-indirect rung adds 4 GB; the triple, squared once more, adds 4 TB. The ladder reads 48 KB + 4 MB + 4 GB + 4 TB, and the indirect rungs cost their extra reads exactly when a file grows past them.',
    svg: os71ReachLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Now the honesty that justifies the whole shape. Measurements of real systems keep finding the same thing: most files are small. The ladder’s answer is to make the common case nearly free — the 12 direct pointers cover every file up to 48 KB with a single metadata read and zero indirection, so the typical file is fully addressed by the inode alone. A file must grow past 48 KB before the first indirect block is ever read, past 48 KB + 4 MB before the double rung is touched, past 48 KB + 4 MB + 4 GB before the triple; the extra reads are charged exactly then, and almost nothing ever grows that far. The design prices the common case and lets the rare giant pay for its own rarity — a design instinct you will meet again in every cache, every scheduler and every allocator in this book.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'A repeat mark: the ladder arithmetic',
    text: 'The GATE CSE and UGC NET lines ask exactly this computation: given the block size and the pointer size, compute the reach of each rung. Fix the census — 4-KB blocks, 4-byte pointers, 1,024 pointers per block — and the answers are one multiplication each: 12 × 4,096 B = 48 KB; 1,024 × 4,096 B = 4 MB; 1,024 × 1,024 × 4,096 B = 4 GB; and the triple rung, squared once more, 4 TB. The favorite trap is the cumulative boundary: through the single rung a file holds 12 + 1,024 = 1,036 blocks — 48 KB + 4 MB — not 4 MB flat. Add the small-file read cost — one metadata read to 48 KB — and every numerical answer this structure can ask is already in your hand.',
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
