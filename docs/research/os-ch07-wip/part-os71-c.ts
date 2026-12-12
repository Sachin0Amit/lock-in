import type { Block } from '../../../src/data/library/types'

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
    `<rect x="24" y="${y}" width="612" height="32" rx="4" fill="${touched ? '#ffedd5' : '#fef3c7'}" stroke="${touched ? '#ea580c' : '#5eead4'}" stroke-width="1.5"/>` +
    `<text x="36" y="${y + 20}" fill="#166534" font-size="11.5" font-weight="700">${left}</text>` +
    `<text x="624" y="${y + 20}" text-anchor="end" fill="${touched ? '#ea580c' : '#65a30d'}" font-size="11.5" font-weight="700">${right}</text>`
  return `<svg viewBox="0 0 660 332" role="img" aria-label="The 5-MB audit: a file of 5 MB is 5,242,880 bytes, or 1,280 blocks of 4,096 bytes. The 12 direct pointers take the first 12 blocks; the single-indirect rung takes the next 1,024; the cumulative 1,036 blocks equal 48 KB plus 4 MB, which is less than 5 MB, so the file must descend into the double-indirect rung, where its last 244 blocks sit. The triple rung is untouched. Reading a tail byte costs the double-indirect block plus one pointer block plus the data block — two extra reads past the inode." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the 5-MB audit — which rungs of the ladder a 5-MB file touches</text>
<rect x="24" y="42" width="612" height="32" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="330" y="63" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">the file: 5 MB = 5,242,880 bytes = 1,280 blocks of 4,096 bytes</text>
${band(88, 'the 12 direct pointers · 48 KB', 'first 12 blocks — touched', true)}
${band(128, 'the single-indirect rung · adds 4 MB', 'next 1,024 blocks — touched', true)}
<text x="330" y="176" text-anchor="middle" fill="#ea580c" font-size="11.5" font-weight="700" ${halo}>12 + 1,024 = 1,036 blocks = 48 KB + 4 MB &lt; 5 MB — the file must descend</text>
${band(186, 'the double-indirect rung · adds 4 GB', 'the last 244 blocks — touched', true)}
${band(226, 'the triple-indirect rung · adds 4 TB', 'untouched — 5 MB is far below', false)}
<rect x="24" y="274" width="612" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="330" y="292" text-anchor="middle" fill="#166534" font-size="11">the tail byte: the double-indirect block + one pointer block + the data block — two extra reads past the inode</text>
<text x="330" y="310" text-anchor="middle" fill="#65a30d" font-size="11">a 48-KB file never pays them — ONE metadata read, the small-file honesty</text>
</svg>`
}

export const blocks71c: Block[] = [
  { kind: 'heading', text: 'Hard Links and Symbolic Links' },
  {
    kind: 'para',
    text: 'The split left a loose thread: the directory held two rows — (daybook.txt, 41) and (todo.txt, 41) — naming one inode. That second row is a hard link: a second directory entry pointing at the SAME inode. Creating one copies nothing; it writes one new row in some directory’s table and adjusts a counter. Every inode carries a link count — a tally of the directory entries that name it — and the census of that counter is this section’s engine. Create the second name and the count goes 1 → 2. Delete one of the names and the count decrements. The data dies only when the count reaches zero AND no process still holds the file open — both conditions, jointly. Until the last name goes, the file is alive; after the last name goes but with a handle still open, the file is alive still, unnamed, waiting for the final close.',
  },
  {
    kind: 'para',
    text: 'The zero-count-but-open case deserves its own paragraph, because it is the one that surprises. A process opens a file, someone else deletes its last name, and the reading continues undisturbed — the open handle holds the inode alive exactly as a name would. The name was only ever a label; the process holds the number directly. The data is reclaimed only when the last close arrives, at which point count and handles are both gone. This is not an oddity of the design but its point: files outlive their names, so an open file cannot be sabotaged by a rival who happens to have write permission on the directory. Programs that want a scratch file that vanishes when it closes — a temporary file no other process can hijack by guessing its name — rely on exactly this guarantee.',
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
      'Now, the contrast: had report.txt been a symbolic link instead, it would be a separate small file whose CONTENT is a path — and deleting share.txt would leave it holding a path to nothing.',
      'Hence the audit: hard links share the inode and live by the count; symbolic links point by name and live — or dangle — by the target’s existence.',
    ],
    answer: 'The counts walk 1 → 2 on the link, 2 → 1 on the first deletion, 0 on the second; the data dies only at zero AND no open handle; a symlink never moves the count and dangles when its target dies.',
  },
  {
    kind: 'para',
    text: 'The symbolic link answers a different question — sharing by name rather than by number. The system creates a separate small file with its own inode, whose content is a path: the name of another file. Resolving the link means resolving that path, so the target’s link count never moves — the symlink is not a second name for the target’s inode but a name for a file that stores a name. The consequence is the dangle: delete the target, and the link still exists, still holding its path, pointing at nothing. The next open fails, treated exactly as any other illegal file name. The UNIX family leaves such links in place — it is the user’s job to notice the original is gone, and Windows takes the same line — rather than pay for a file-system-wide hunt for links to a deleted file.',
  },
  {
    kind: 'para',
    text: 'Set the two side by side and every difference is a priced trade. A hard link cannot cross a file-system boundary, because an inode number is only meaningful inside its own volume — the row and the inode it names must live in the same numbering world. A symbolic link crosses freely, because a path can lead anywhere, across mounts and machines. A hard link cannot name a directory: letting directories gain second names would let the directory tree grow cycles, and the acyclic guarantee is what keeps traversal and deletion sane — the link count guards shared files, and the no-links-to-directories rule guards the tree itself. A symbolic link may name a directory, and pays for the reach by dangling. Even the aliasing honesty differs: with hard links, two names are one file — change it through one name and the other name sees the change, the aliasing problem in a new key — while a symlink can be replaced without its target ever noticing. Neither is better; they are different contracts.',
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
    text: 'Delete a target and its symbolic link survives, holding a path to nothing. The failure is honest and lazy by design: the next open fails as an illegal name, and the system does not hunt links on deletion. The examination trap inverts the trade: hard links cannot cross file systems or name directories, while symbolic links can do both — and dangle. Learn the trade as a pair: the symlink’s reach is exactly as wide as the hard link’s is narrow.',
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
    text: 'Carry the five witnesses out of this seat, and check each one against the engine’s table:',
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
        explain: 'The split is this seat’s spine: a directory is a table of (name, inode number) pairs and holds nothing else, while the inode carries the type, size, timestamps, protection, owner, link count and the block pointers — everything except the name. Option 0 is the classic inversion: the inode is the file’s complete record except for its name, and that one exception is what makes the rename cheap. Option 1 swaps the two sides — the directory holds no size, and the inode holds no name. Option 3 would force a rename to touch two structures, and it cannot explain two directory rows sharing one inode, which the split explains effortlessly. Option 4 invents a superblock name table — the superblock describes the volume as a whole, not per-file names.',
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
        explain: 'The pointer census is one division — 4,096 ÷ 4 = 1,024 pointers per block — and the direct reach is one multiplication — 12 × 4,096 bytes = 49,152 bytes = 48 KB, the engine-pinned pair. Option 1 gets the division right but prices a pointer at one kilobyte: each pointer names a whole 4-KB block, so twelve of them reach twelve blocks, not twelve kilobytes. Option 2 halves the pointer census, as if pointers were 8 bytes. Option 3 confuses the block’s byte count with the pointer count. Option 4 quarters the census and misreads the reach besides — 24 KB would price a pointer at two kilobytes, which is 512-byte quarters, not the census at all.',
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
        explain: 'The rename witness: the old name goes out of one directory row, the new name comes in, and the work stops — same inode number, same link count, same timestamps, same pointers, and not one data block read, written or moved. Option 0 names a field that does not exist: the inode never knows its own name, which is precisely why the rename is the cheapest metadata operation in the book. Option 2 invents a timestamp update the engine-pinned witness explicitly denies — the inode is untouched. Option 3 has the pointers doing work a label change never asks of them; the blocks do not care what the file is called. Option 4 describes a copy-and-delete, which would move every block and cost time proportional to the file’s size — the exact cost the rename is famous for not having.',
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
        explain: 'The hard-link census: the second entry makes the count 1 → 2, deleting one name takes it 2 → 1, and the data dies only at count zero AND no open handle — the two conditions jointly, so a file whose last name is deleted still lives until the last close. Option 0 denies the shared count, which is the entire mechanism: both rows point at one inode, and the inode keeps one tally. Option 1 is the everyday fear — deleting a name deletes the file — which is true only when the count is 1, not 2. Option 2 gets the count right but forgets the open handle: at zero with a process still reading, the inode survives unnamed until the final close. Option 4 is arithmetic without a mechanism; nothing in the design doubles a count on deletion.',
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
            q: 'Open the file /team/daybook.txt. Name the one fact the directory contributes, the structure that holds every other durable fact of the file, and the table where the current-offset pointer lives after open() returns.',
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
            q: 'Our census fixes 4-KB blocks and 4-byte pointers. Compute the number of pointers in one block and the reach of the direct rung, and say what a 48-KB file pays for indirection.',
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
            q: 'A file is exactly 5 MB. On the census ladder (4-KB blocks, 4-byte pointers, 12 direct), which rungs hold its blocks, how many blocks sit in each rung it touches, and what does a byte in the file’s tail cost in extra reads past the inode?',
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
            q: 'mv todo.txt daybook.txt inside one directory. Audit the edit: what is written, what is not, and why is this the cheapest metadata operation in the book? Prove the inode untouched field by field.',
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
