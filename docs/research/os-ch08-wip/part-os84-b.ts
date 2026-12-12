import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.4, part b — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builders: THE MFT ROW + THE TWO-POLE LEDGER (both used in this part, self-contained).

function os84MftRowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    'record 0 — the MFT itself',
    'record 1 — the MFT mirror',
    'record 2 — the log file',
    'volume · bitmap · boot · root dir…',
    '— more metadata files —',
    '· · ·',
    'record n — bigvid.mkv',
    'record n+1 — note.txt',
  ]
  const tableRows = rows
    .map((t, i) => {
      const topY = 90 + i * 30
      const textY = topY + 19
      const isNote = i === 7
      const fill = isNote ? `<rect x="24" y="${topY}" width="240" height="30" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>` : ''
      const sep = i === 0 || isNote ? '' : `<line x1="24" y1="${topY}" x2="264" y2="${topY}" stroke="#fcd34d" stroke-width="1"/>`
      const color = i === 4 || i === 5 ? '#65a30d' : '#166534'
      return `${sep}
  ${fill}
  <text x="36" y="${textY}" font-size="10.5" fill="${color}" ${F}>${t}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The master file table: an array of records, one row per file. The left table shows record 0 the MFT itself, record 1 the MFT mirror, record 2 the log file, the volume, bitmap, boot and root-directory metadata files, then record n for a large video and record n+1 for a small note. Zoomed right: the large file’s record holds header, standard info, file name, and a DATA pointer cell — the bytes live in extents on the volume; the small file’s record holds header, standard info, file name, and the DATA itself, resident, the small-file win. The margin chip states the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84mA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE MASTER FILE TABLE — ONE ROW PER FILE</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#0f766e" ${F}>the inode census’s cousin — even the metadata lives in files</text>

  <rect x="24" y="60" width="240" height="276" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <rect x="24" y="60" width="240" height="30" rx="8" fill="#16a34a"/>
  <text x="144" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the master file table</text>
  ${tableRows}

  <rect x="24" y="352" width="240" height="64" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="144" y="370" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>the file reference:</text>
  <text x="144" y="386" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>64-bit = 48-bit record number</text>
  <text x="144" y="402" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>+ 16-bit sequence number</text>

  <path d="M 264 289 L 288 289 L 288 122 L 294 122" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>
  <path d="M 264 319 L 278 319 L 278 292 L 294 292" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os84mA)"/>

  <rect x="300" y="60" width="436" height="124" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="518" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>bigvid.mkv — the data does NOT fit: a pointer row</text>
  <rect x="312" y="92" width="90" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="113" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>header</text>
  <rect x="410" y="92" width="104" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="113" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>standard info</text>
  <rect x="522" y="92" width="90" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="113" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>file name</text>
  <rect x="620" y="92" width="104" height="34" rx="5" fill="#16a34a"/>
  <text x="672" y="113" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — pointer</text>
  <text x="518" y="144" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>the record holds pointers to the extents (LCN runs) on the volume</text>
  <text x="518" y="162" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>fragmented files grow overflow records the base row points to</text>

  <rect x="300" y="228" width="436" height="124" rx="8" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
  <text x="518" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>note.txt — small file: the data RESIDES in the record</text>
  <rect x="312" y="260" width="90" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="357" y="281" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>header</text>
  <rect x="410" y="260" width="104" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="462" y="281" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>standard info</text>
  <rect x="522" y="260" width="90" height="34" rx="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="567" y="281" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>file name</text>
  <rect x="620" y="260" width="104" height="34" rx="5" fill="#ea580c"/>
  <text x="672" y="281" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>DATA — resident</text>
  <text x="518" y="312" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>the bytes themselves fit inside the record — one row, one read</text>
  <text x="518" y="330" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>no extents to follow, no second seek to pay</text>

  <rect x="300" y="368" width="436" height="48" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="518" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${F}>THE SMALL-FILE WIN — when the data fits, the record holds it directly</text>
  <text x="518" y="404" text-anchor="middle" font-size="11" fill="#166534" ${F}>the MFT row is the file’s storage — one read, no extents</text>
</svg>`
}

function os84TwoPoleLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const ledger: [string, string, string[], string, string[]][] = [
    [
      'naming',
      'what things are',
      ['everything is a file', 'devices, processes, the pipe — one verb', 'set: open · read · write · close'],
      'the object namespace',
      ['typed objects reached by handles; the', 'namespace is in memory — drive letters', 'are symbolic links into it'],
    ],
    [
      'configuration',
      'where state lives',
      ['text configuration', 'scattered through /etc — one service,', 'one file; greppable, diffable, no schema'],
      'the registry',
      ['one tree, five roots, typed values in hives —', 'centralised, transactional, notifiable, but', 'opaque on disk'],
    ],
    [
      'the user seat',
      'how users are served',
      ['the terminal and the pipe', 'small tools wired by |; graphics lives in', 'userland — the shell is a program'],
      'the graphical subsystem',
      ['the window manager and GDI in the kernel', 'since NT 4.0; the API surface is Win32,', 'the sessions are the users’ seats'],
    ],
    [
      'composition',
      'how it ships',
      ['the monolithic kernel', 'one image, one fault domain — the', 'personality (glibc, the shell) in userland'],
      'the hybrid, honestly',
      ['HAL · kernel · executive · user-mode', 'subsystems — layered like a microkernel,', 'shipped as one kernel-mode image'],
    ],
  ]
  const rowBlocks = ledger
    .map(([label, sub, unixL, winT, winL], i) => {
      const y = 78 + i * 82
      const mid = y + 37
      return `<rect x="24" y="${y}" width="110" height="74" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="79" y="${y + 30}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${F}>${label}</text>
  <text x="79" y="${y + 48}" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>${sub}</text>
  <rect x="138" y="${y}" width="290" height="74" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="283" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${F}>${unixL[0]}</text>
  <text x="283" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${unixL[1]}</text>
  <text x="283" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${unixL[2]}</text>
  <rect x="436" y="${y}" width="300" height="74" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="586" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${F}>${winT}</text>
  <text x="586" y="${y + 42}" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${winL[0]}</text>
  <text x="586" y="${y + 58}" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>${winL[1]}</text>
  <line x1="428" y1="${mid}" x2="436" y2="${mid}" stroke="#d97706" stroke-width="1.4"/>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The two-pole ledger as a table with four rows. Naming: everything is a file, one verb set, against the object namespace — typed objects reached by handles, drive letters as symbolic links. Configuration: text configuration scattered through /etc against the registry — one tree, five roots, typed values in hives. The user seat: the terminal and the pipe, graphics in userland, against the graphical subsystem — the window manager and GDI in the kernel since NT 4.0, the Win32 API surface. Composition: the monolithic kernel against the hybrid — HAL, kernel, executive, user-mode subsystems, layered like a microkernel shipped as one kernel-mode image. The bottom band: neither column is a rebuttal — the same manager problems, two disciplined answers." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE TWO-POLE LEDGER — TWO DISCIPLINED ANSWERS</text>
  <rect x="24" y="44" width="712" height="26" rx="6" fill="#0f766e"/>
  <text x="79" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>the problem</text>
  <text x="283" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE UNIX POLE — lessons 8.1 to 8.3</text>
  <text x="586" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>THE WINDOWS POLE — this lesson</text>
  ${rowBlocks}
  <rect x="24" y="414" width="712" height="44" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="432" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>NEITHER COLUMN IS A REBUTTAL — the same manager problems, two disciplined answers</text>
  <text x="380" y="448" text-anchor="middle" font-size="11" fill="#166534" ${F}>price both: what each centralises, what each leaves to tools, where each puts the fault domain</text>
</svg>`
}

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'NTFS: the inode’s cousin, journalled' },
  {
    kind: 'para',
    text: 'The native file system for local Windows volumes is NTFS, and the first honest sentence about it is that it is a journaling file system — the durability design chapter 7 built returns wearing different clothes. The feature census before the depth: NTFS controls access with ACLs on individual files, where the older FAT file system — still common on removable media precisely because cameras and every other device can read it — cannot restrict access at all; NTFS adds multiple data streams, UNICODE names, sparse files, compression, volume shadow copies, and very large files and file systems. The two features that carry the marks, though, are the master file table and the log, and this section walks them in that order.',
  },
  {
    kind: 'para',
    text: 'Ground terms first. The fundamental NTFS entity is the volume — created by the logical disk management utility on a partition, occupying a device, a portion of one, or several. NTFS does not see sectors; it allocates in clusters, with a power-of-two cluster size fixed at format time (the default is 4 KB on volumes larger than 2 GB), addressed by logical cluster numbers running from the beginning of the device. Then the sentence every Unix hand should read twice: a file in NTFS is not a simple byte stream — it is a structured object consisting of typed attributes, each attribute an independent byte stream that can be created, read, written, and deleted. Standard attributes include the file name (or names, if the file has aliases such as an MS-DOS short name), the creation time, and the security descriptor; user data lives in data attributes — most files carry one unnamed data attribute, and additional named data streams can hold things like image thumbnails. Unix’s inode-plus-data model is right there underneath; the difference is that the attributes are named streams rather than fixed slots.',
  },
  {
    kind: 'para',
    text: 'The master file table — the MFT — is the inode census’s cousin, and the family resemblance is the exam’s favourite fact. Every file on the volume is described by one or more records in an array: the MFT, one row per file, with the record size chosen when the file system is created (records range from 1 to 4 KB). Small attributes are resident — they live inside the MFT record itself. Large attributes are nonresident — they occupy extents on the device, and the record holds pointers to the extents. And the small-file win, stated exactly as the census pins it: for a small file, even the data attribute fits inside the record — the record holds the data directly, so reading the row returns the file, with no extents to follow and no second seek to pay. A file with many attributes, or one fragmented enough to need many pointers, outgrows a single record; it is then described by a base file record that points to overflow records holding the rest.',
  },
  {
    kind: 'figure',
    caption: 'One MFT row, zoomed twice. The left table is the array — one row per file, and the first rows are the metadata itself: record 0 the MFT, record 1 the mirror, record 2 the log file. Top right: bigvid.mkv’s record holds a DATA pointer — the bytes live in extents on the volume. Bottom right: note.txt’s record holds the DATA itself, resident — the small-file win. The margin chip gives the file reference: 64 bits, a 48-bit record number plus a 16-bit sequence number.',
    svg: os84MftRowSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure’s margin with the examiner’s eye. Each file on the volume has a unique file reference: a 64-bit quantity made of a 48-bit file number — which is the record number, the array slot in the MFT — and a 16-bit sequence number, incremented every time an MFT entry is reused. The sequence number is the honesty mechanism: it lets NTFS catch a stale reference to a deleted file after the slot has been recycled for a new one. It is an internal consistency check, and the cousin is exact — the same job the inode table’s generation counters do on the Unix side.',
  },
  {
    kind: 'para',
    text: 'Now the fact that delights every census-taker: NTFS’s own metadata are stored in files. The first file is the MFT itself. The second file is a copy of the first 16 entries of the MFT, the recovery spare used if the MFT is damaged. The log file — the third metadata file — records all metadata updates, and it is the bridge back to chapter 7. The next few files are special in purpose too, and the table below keeps the census. The elegance is quiet but real: because all the metadata live in actual files, the cache manager caches them with the same machinery it uses for ordinary data — one caching path, no special cases. And the directories? Each directory keeps a B+ tree index of the file names in it — every root-to-leaf path the same length — with each entry holding the name, the file reference, and a cached copy of the update timestamp and file size, so a directory listing can be generated without visiting each file’s MFT record.',
  },
  {
    kind: 'table',
    caption: 'The NTFS metadata census — the files that describe the file system.',
    head: ['the metadata file', 'its job'],
    rows: [
      ['the MFT (record 0)', 'the table itself — one row per file on the volume'],
      ['the MFT mirror (record 1)', 'a copy of the first 16 entries — the recovery spare'],
      ['the log file (record 2)', 'records all metadata updates — the journal, the bridge to chapter 7'],
      ['the volume file', 'the volume’s name, the NTFS version, the dirty bit that summons a consistency check'],
      ['the attribute-definition table', 'which attribute types the volume uses, and what may be done to each'],
      ['the root directory', 'the top of the namespace’s B+ tree'],
      ['the bitmap file', 'which clusters are allocated and which are free'],
      ['the boot file', 'the startup code, at a fixed address, holding the physical address of the MFT'],
      ['the bad-cluster file', 'the ledger of bad areas, used in error recovery'],
    ],
  },
  {
    kind: 'para',
    text: 'The recovery design, and the bridge. In NTFS, all file-system data-structure updates are performed inside transactions. Before a metadata structure is altered, the transaction writes a log record carrying redo and undo information; after the change, it writes a commit record. Periodically — usually every five seconds — a checkpoint record is written, and records before the checkpoint can be discarded, so the log does not grow without bounds. After a crash, the first time the volume is accessed, NTFS recovers by processing the log: redo the operations of committed transactions, undo the operations of transactions that never committed. The log itself is a metadata file of fixed maximum size with two sections — the logging area, a circular queue of records, and the restart area, holding two copies of the recovery context so that even the instructions for recovery survive a crash that damages one of them.',
  },
  {
    kind: 'algorithm',
    title: 'NTFS metadata recovery — the log walk',
    lines: [
      { code: 'before altering a metadata structure: write the log record (redo + undo)', note: 'the write-ahead promise — the record precedes the change' },
      { code: 'alter the structure — the MFT row, the bitmap, the directory index', note: 'the files NTFS keeps about files' },
      { code: 'write the commit record', note: 'the transaction succeeded; its changes must survive' },
      { code: 'checkpoint — usually every five seconds', note: 'records before the checkpoint are discardable; the log stays bounded' },
      { code: 'after a crash, at first access: scan from the restart area', note: 'recovery happens the first time the volume is touched' },
      { code: 'redo committed transactions; undo uncommitted ones', note: 'the metadata returns to a consistent state' },
    ],
    note: 'Compare fsck’s approach — check every structure on the volume, slowly, deleting what does not parse — against replaying a bounded log in seconds. Chapter 7 priced this exact trade; NTFS is the other pole’s answer on the same card.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 7 returns, wearing different clothes',
    text: 'The durability ledger of lesson 7.4 — journal the metadata changes, replay after a crash, and never promise the user data — is NTFS’s log file almost clause for clause: write-ahead records, commit markers, checkpoints, redo-then-undo. Two ecosystems that disagree about nearly everything else agreed about durability. That convergence is the strongest evidence in this chapter that the manager problems are real: given the same problem, two very different design houses wrote nearly the same answer.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the journal does NOT promise',
    text: 'The guarantee is honest and narrow: after recovery, the file-system metadata is consistent — the structures NTFS keeps about files. User-file contents are not guaranteed; a document mid-write at the moment of the crash may be stale or partial, with its metadata perfectly intact. The other disambiguation the exam likes: the change journal is a different mechanism — it notifies services such as the search indexer and the file-replication service of file changes; the log file is the one that survives crashes. Two journals, two jobs.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'master file table (MFT)',
        def: 'The array of records, one row per file, that describes every file on an NTFS volume — the inode census’s cousin; the first files in the table are the file system’s own metadata.',
      },
      {
        term: 'resident attribute',
        def: 'An attribute small enough to live inside the MFT record — including, for a small file, the data itself: the small-file win, the whole file returned in one read of its row.',
      },
      {
        term: 'log file',
        def: 'The metadata file that records all metadata updates with redo and undo information, commit records, and checkpoints — the write-ahead journal that makes NTFS recoverable.',
      },
      {
        term: 'change journal',
        def: 'The other journal — a record of file changes for user-mode services such as indexing and replication; it is not the crash-recovery mechanism.',
      },
    ],
  },
  { kind: 'heading', text: 'Terminal services: the session architecture' },
  {
    kind: 'para',
    text: 'The last census is the multiuser one, and it begins with a confession: the PC was envisioned as a personal computer — an inherently single-user machine — yet Windows 10 is a multiuser operating system, supporting simultaneous access through distributed services or through multiple instances of the GUI via Windows Terminal Services. The unit is the session: each user logged on with the GUI has a session created to represent the environment they will use and to contain all the processes needed to run their applications. Multiple sessions exist at once on one machine. On client editions, though, there is a single console — all the monitors, keyboards, and mice attached to the PC — and only one session can be connected to that console at a time.',
  },
  {
    kind: 'para',
    text: 'From the logon screen displayed on that console, users create new sessions or attach to an existing one — and this is fast user switching: users preempt each other at the console of a PC without having to log off and log on. The machine multiplexes the keyboard, mouse, and monitor between the live sessions; the first user’s processes keep running, their session intact, while the second user works. Price it against the Unix pole, where multiuser is the cradle heritage: a Unix login is a session with a controlling terminal — the timesharing design chapter 2 sketched — and sharing a Unix box traditionally meant logging out, opening another virtual terminal, or carrying the session over the network. Windows made the same capability a GUI-first object: the session, with its own subsystem instance, its own input state, its own desktop.',
  },
  {
    kind: 'para',
    text: 'The remote-desktop line extends the session across the network. A user on one PC can create a new session or connect to an existing session on another computer — the remote desktop — through the Remote Desktop Protocol, RDP. Users employ it to reach a session on a work PC from a home PC; support employs its mirroring feature, where a remote helper shares the same session as the console user — watching the actions, or taking control to resolve a problem. And the corporate form: machines dedicated as terminal servers, each handling hundreds of remote-desktop sessions — thin-client computing, where the desktop lives in the data centre and the client is a viewport. The Unix cousin is ssh — the network returns a shell — and before it the serial line; both poles answer the same manager problem, many users on one machine, with a session abstraction and a protocol to carry it.',
  },
  {
    kind: 'para',
    text: 'Session 0 is the honesty footnote that makes the architecture precise. The first session is not a user’s at all: it runs the system-wide background processes — the security subsystem, the service control manager and its services. Each session gets its own instance of the subsystem machinery, and the Win32 environment subsystem process runs in every session precisely because mouse and keyboard input must be handled per user. The session manager — the init cousin, created by the kernel at boot — establishes the sessions. So when the examination asks what is per-session, the census answers: the GUI environment, the processes, the input state, one subsystem instance; and what is shared: session 0’s services, the kernel, the executive, the one machine.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Sessions, priced against ttys',
    text: 'The examination line on this census is usually a two-mark statement: fast user switching keeps multiple sessions alive while only one attaches to the console, and a remote desktop is a session on another machine carried by RDP. For a longer answer, volunteer the Unix contrast: every Unix login is a session too — the controlling terminal, the process group — and ssh carries it over the network; Windows simply made the GUI the first-class citizen of the session rather than a program running inside it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'session',
        def: 'The per-user GUI environment on a Windows machine — the environment plus all the processes needed to run the user’s applications; multiple sessions live at once, and one console attaches to one at a time.',
      },
      {
        term: 'fast user switching',
        def: 'The console’s multiplexing of keyboard, mouse, and monitor between live sessions — users preempt each other at the console without logging off.',
      },
      {
        term: 'Remote Desktop Protocol (RDP)',
        def: 'The protocol that carries a session to another machine — the remote-desktop line of terminal services.',
      },
      {
        term: 'terminal server',
        def: 'A machine dedicated to hosting many remote-desktop sessions — hundreds per server, the thin-client corporate form.',
      },
    ],
  },
  { kind: 'heading', text: 'The two-pole ledger, closed' },
  {
    kind: 'para',
    text: 'Now draw the ledger this lesson has been keeping all along. The Unix pole, as lessons 8.1 through 8.3 walked it: everything is a file — devices, processes, the pipe — one tree rooted at /, grafted by mount, resolved from the root down; configuration is text, scattered through /etc and the dotfiles; the tools are small and piped, the vertical bar wiring one command’s stdout into the next command’s stdin; and the composition is one monolithic kernel with its personality in userland. The Windows pole, as this lesson walked it: the object namespace — kernel entities as typed objects reached by handles, the namespace in memory, drive letters as symbolic links into it; the registry — one centralised, typed, transactional tree; the graphical subsystem — the window manager and GDI in the kernel, the Win32 API surface above; and the hybrid composition — layered like a microkernel, delivered as one kernel-mode image.',
  },
  {
    kind: 'figure',
    caption: 'The two-pole ledger drawn: four rows — naming (everything is a file against the object namespace), configuration (text in /etc against the registry), the user seat (terminal and pipe against the graphical subsystem), composition (monolithic kernel against the hybrid). The bottom band states the lesson’s thesis: neither column is a rebuttal — two disciplined answers to the same manager problems.',
    svg: os84TwoPoleLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Price the rows. Naming: Unix’s one verb set — open, read, write, close — against Windows’s typed objects and handles; the Unix namespace is the file system itself, the Windows namespace is the object manager’s in-memory tree, and the two meet exactly at the parse procedure, where a device object hands a path to the file system that owns it — Unix’s mount point, the same graft in a different dress. Configuration: scattered text against the centralised registry, each paying the other’s price — transparency against typing. The user seat: Unix’s terminal and pipe against Windows’s session and GUI, with the striking asymmetry that Unix keeps graphics in userland while Windows carried its GUI into the kernel for speed. Composition: the monolith against the hybrid, each honest about the fault domain it chose. Two disciplined answers to the same manager problems — that sentence is the lesson, and the ledger is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The two-pole ledger drawn: open a file, both ways',
    steps: [
      'Take the Unix walk first, from lesson 8.1: open /var/log/syslog, and the path resolves from the single root down — root, var, its log child, the file — each component a directory lookup, the mount grafts invisible because the tree is one.',
      'So, the Windows walk: an application asks to open C:\\foo\\bar.doc — and the first step is a link, not a directory: \\Global??\\C: is a symbolic link to the device object \\Device\\HarddiskVolume2.',
      'Now the object manager resolves that link, finds the volume’s device object, and looks up the object type’s parse procedure — the graft point where the file system takes over the rest of the name.',
      'So, the file system parses \\foo\\bar.doc on that volume — its directory B+ tree, its MFT records — allocates a file object, and returns it; the object manager allocates an entry in the process’s handle table, and the application receives the handle.',
      'Check the census of differences on one walk: link-then-parse against mount-then-descend; handles against file descriptors; typed objects against byte-stream files; the namespace in memory against the namespace on disk.',
      'Hence the ledger’s naming row, proven: the same operation — open a file by name — prices the two poles more sharply than any feature list could.',
    ],
    answer: 'Unix: the path resolves from the single root down through directories, ending in a file descriptor. Windows: the drive letter resolves as a symbolic link to a device object, the parse procedure hands the remaining path to the file system, and the open returns a handle — mount-and-descend against link-and-parse.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ledger, not the trophy',
    text: 'The examination lines sometimes frame the two poles as a contest — which design is “better”. Resist the frame. Every row of the ledger is a priced choice: centralisation buys typing, notifications, and transactions at the cost of opacity; scattering buys transparency at the cost of parsing; the kernel GUI buys speed at the cost of a bigger fault domain. The disciplined answer names both prices — and that answer is the one the examiner cannot mark wrong.',
  },
]
