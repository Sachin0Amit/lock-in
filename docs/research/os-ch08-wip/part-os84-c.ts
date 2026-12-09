import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.4, part c — The Windows Pole: Registry, NTFS, Terminal Services ====================
// Figure builder: THE JOURNAL BRIDGE (used as this part’s body figure and in three exercise solutions).

function os84JournalBridgeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cells = (xs: number, labels: string[]) =>
    labels
      .map((t, i) => {
        const x = xs + i * 70
        return `<rect x="${x}" y="118" width="64" height="34" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>
  <text x="${x + 32}" y="139" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>${t}</text>`
      })
      .join('\n  ')
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The journal bridge: chapter 7’s durability ledger and NTFS’s log file, side by side. Left panel, the ext4 journal — the Unix cousin: cells for tx begin, redo plus undo, commit, checkpoint; the write-ahead promise, the record hits the journal before the change; crash, replay the journal, then mount; the checkpoint trims what replay needs. Right panel, NTFS’s log file — the third metadata file, record 2 of the MFT: cells for log record, alter MFT, commit, checkpoint; before a metadata structure changes, the record with redo and undo is written first; checkpoint usually every five seconds; bounded by a circular logging area and two restart copies. A double arrow between the panels marks the SAME write-ahead pattern. The recovery band: after a crash, at first access to the volume, the log is replayed — redo the committed transactions, undo the uncommitted, the metadata returns to a consistent state. The honesty band: the file-system structures are the guarantee, the user-file contents are not — chapter 7 never promised your document, only its ledger of it, and NTFS signs the same clause." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os84jA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE JOURNAL BRIDGE — ch.7’s LEDGER AND NTFS’s LOG</text>
  <text x="380" y="42" text-anchor="middle" font-size="11.5" fill="#0f766e" ${F}>the durability design of lesson 7.4 returns in Windows clothes</text>

  <rect x="24" y="58" width="330" height="248" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="189" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${F}>ch.7’s durability ledger</text>
  <text x="189" y="94" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>the ext4 journal — the Unix cousin</text>
  <rect x="44" y="106" width="290" height="58" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  ${cells(56, ['tx begin', 'redo + undo', 'commit', 'checkpoint'])}
  <text x="189" y="186" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the write-ahead promise: the record</text>
  <text x="189" y="202" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>hits the journal BEFORE the change</text>
  <text x="189" y="220" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>crash → replay the journal, then mount</text>
  <text x="189" y="240" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the checkpoint trims what replay needs</text>

  <rect x="406" y="58" width="330" height="248" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
  <text x="571" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${F}>NTFS’s log file</text>
  <text x="571" y="94" text-anchor="middle" font-size="11" fill="#65a30d" ${F}>the third metadata file — record 2 of the MFT</text>
  <rect x="426" y="106" width="290" height="58" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  ${cells(438, ['log record', 'alter MFT', 'commit', 'checkpoint'])}
  <text x="571" y="186" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>before a metadata structure changes,</text>
  <text x="571" y="202" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the record (redo + undo) is written first</text>
  <text x="571" y="220" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>checkpoint usually every five seconds</text>
  <text x="571" y="240" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>bounded: a circular logging area, two restart copies</text>

  <line x1="356" y1="182" x2="404" y2="182" stroke="#d97706" stroke-width="2" marker-start="url(#os84jA)" marker-end="url(#os84jA)"/>
  <text x="380" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo} ${F}>the SAME</text>
  <text x="380" y="206" text-anchor="middle" font-size="10" fill="#d97706" ${halo} ${F}>pattern</text>

  <rect x="24" y="322" width="712" height="50" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="342" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${F}>AFTER A CRASH — at first access to the volume, the log is replayed:</text>
  <text x="380" y="360" text-anchor="middle" font-size="11" fill="#166534" ${F}>redo the committed transactions, undo the uncommitted — the metadata returns to a consistent state</text>

  <rect x="24" y="384" width="712" height="44" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="402" text-anchor="middle" font-size="11" fill="#0f766e" ${F}>THE HONESTY, KEPT BY BOTH — the file-system structures are the guarantee; the user-file contents are not</text>
  <text x="380" y="418" text-anchor="middle" font-size="11" fill="#166534" ${F}>ch.7 never promised your document, only its ledger of it — and NTFS signs the same clause</text>
</svg>`
}

export const blocks84c: Block[] = [
  {
    kind: 'para',
    text: 'One bridge deserves its own figure before the ledger closes, because it is the chapter’s thesis in miniature. Lesson 7.4 built the durability ledger — journal the metadata, replay after a crash — and priced ext4’s journal as the Unix answer. NTFS’s log file is the other pole’s answer to the same problem, and the figure below sets the two walks side by side: the same records, in the same order, making the same promise, and keeping the same honest limit.',
  },
  {
    kind: 'figure',
    caption: 'The journal bridge. Left: chapter 7’s durability ledger — the ext4 journal’s cells (tx begin, redo + undo, commit, checkpoint) and the write-ahead promise. Right: NTFS’s log file — the third metadata file — with its cells (log record, alter MFT, commit, checkpoint) and the five-second checkpoint. The double arrow marks the shared write-ahead pattern; the red band gives the recovery rule — redo the committed, undo the uncommitted — and the teal band the honest limit of the guarantee.',
    svg: os84JournalBridgeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as the examiner will. The write-ahead promise — the record precedes the change — is the clause both poles kept. The checkpoint — usually every five seconds on the NTFS side — is the clause that keeps both journals bounded. And the honesty clause — the metadata is consistent after recovery, the user data is not guaranteed — is the line the examination turns into a true/false item almost every year it visits the topic. Chapter 7 gave you the pattern; this lesson has now given you the pattern twice, in two vendors’ clothes — which is the strongest kind of owning an idea: you can no longer be surprised by a third file system that journals, because you know exactly which clauses any journaling design must contain.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the five registry roots — name them cold, and place a setting under the right one',
      'the MFT facts — one row per file; resident attributes; the small-file win; the 48-bit record number plus 16-bit sequence number reference',
      'the journal clauses — write-ahead log record, commit, checkpoint, redo the committed and undo the uncommitted at first access; metadata consistent, user data not guaranteed',
      'the layers census — HAL, kernel, executive (object, process, VM, I/O, security reference monitor), environment subsystems; the hybrid honesty',
      'the session census — one console, one attached session; fast user switching keeps the others alive; RDP carries a session to another machine',
      'the two-pole contrasts — the single tree against the object namespace; /etc text against the registry; graphics in userland against graphics in the kernel',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'The registry roots and the NTFS/MFT facts are this seat’s repeat marks — the questions that return with small costume changes. The five roots appear as “which hive holds a per-user setting”; the MFT appears as “where does a small file’s data live”; the journal appears as “what is guaranteed after recovery”. Every one of those is a one-line answer once this lesson’s census is yours, and every one has walked through this lesson in exactly the form the examination uses.',
  },
  {
    kind: 'para',
    text: 'Both poles walked, the practice ground is complete. Chapter 8 opened with a promise — the theory of chapters 1 through 7 returned as craft you can run — and it kept the promise twice: first on the Unix side, where the tree, the device files, the signals, and the pipe all turned out to be machinery you already owned; and now on the Windows side, where the same manager problems were priced in a different dress — objects for files, the registry for /etc, the MFT for the inode table, the log for the journal, sessions for ttys. The book’s arc continues into protection and security next: chapter 9 asks who may open what, and the ground is already laid — you have met the security reference monitor’s access check at every handle, the security token, the ACL on an NTFS file, and the registry key as a securable object.',
  },
  {
    kind: 'para',
    text: 'Close the census the way this book closes every census. Windows is a hybrid in layers — HAL, kernel, executive, subsystems — microkernel-inspired, monolithically delivered. Its configuration is one tree with five roots: typed values in hives, transactional and notifiable, against scattered text. Its file system is journalled: one row per file in the master file table, the small-file win, and the durability ledger of chapter 7 built in as the log. Its users are sessions — switched at the console, carried over RDP. And the two-pole ledger is the lesson’s real deliverable: not a winner, but the priced comparison — two disciplined answers to the same manager problems, and a reader who can defend either pole’s design choices on demand.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement about the Windows layering is the honest one?',
        options: [
          'Windows is a pure microkernel: the file system, the I/O manager, and the graphics stack all run as user-mode servers, so a driver crash can never take the system down.',
          'The HAL is the graphical subsystem — the window manager and GDI — which is why the display survives driver failures.',
          'The environment subsystems sit below the executive in kernel mode, translating Win32 calls into hardware instructions directly.',
          'The executive sits below the kernel: the object, process, VM, I/O, and security managers run in user mode underneath the kernel layer.',
          'The layers are the HAL, the kernel, the executive, and user-mode environment subsystems — microkernel-inspired layering, monolithic delivery: the executive loads in kernel mode, and since NT 4.0 so does the GUI.',
        ],
        answer: 4,
        explain:
          'Option 4 is the census as pinned — four layers, hybrid composition, with the honest note that the executive (and since NT 4.0 the window manager and GDI) loads in kernel mode as one image. Option 0 is the classic false friend: the layering is microkernel-inspired, but the delivery is monolithic — drivers, file systems, and the graphics stack do run in kernel mode, so a driver crash very much can take the system down. Option 1 misnames the HAL: the hardware abstraction layer hides chipset differences — interrupt delivery, DMA, device memory mapping — and has nothing to do with graphics. Option 2 inverts the design: the environment subsystems are user-mode personalities above the executive, not kernel-mode code below it. Option 3 inverts the stack: the executive sits above the kernel, and its managers run in kernel mode, not user mode.',
      },
      {
        q: 'An installer must record a machine-wide driver setting — one that must apply to every user of the PC and to the boot itself. Under which registry root does it belong?',
        options: [
          'HKEY_CURRENT_USER — every setting an installer writes goes under the logged-on user’s root.',
          'HKEY_LOCAL_MACHINE — the machine-wide root: settings that apply to every user and to the boot live there.',
          'HKEY_CLASSES_ROOT — driver settings are class registrations, and classes are what that root holds.',
          'HKEY_CURRENT_CONFIG — the current hardware profile is where every driver setting belongs.',
          'HKEY_USERS — machine-wide settings are stored once for all users under the profiles root.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census line: HKEY_LOCAL_MACHINE holds machine-wide settings, and a driver’s start configuration is the canonical example. Option 0 is the classic trap — HKEY_CURRENT_USER is the logged-on user’s preferences (a wallpaper, a theme), and a setting written there vanishes for every other user. Option 2 confuses the roots: HKEY_CLASSES_ROOT holds file associations and COM class registrations — which program owns which file type — not driver settings. Option 3 over-reads the name: HKEY_CURRENT_CONFIG holds the current hardware profile, the dress the machine is wearing today, not the driver store. Option 4 misses the census: HKEY_USERS holds the loaded per-user profile hives — the current user’s branch is a window into it — so it is still per-user state, not machine-wide state.',
      },
      {
        q: 'A 610-byte note.txt is saved on an NTFS volume. What does its master file table record hold?',
        options: [
          'Only a pointer — the MFT never stores data; it stores file names and nothing else.',
          'Nothing — NTFS cannot store a file smaller than one cluster, so the file is padded to a full cluster first.',
          'The 610 bytes themselves: the data attribute is resident, and when the data fits, the record holds it directly — the small-file win.',
          'A B+ tree of extents, because every file’s data is indexed as a tree of name entries.',
          'A log record only — the bytes wait in the log file until the next checkpoint moves them into a cluster.',
        ],
        answer: 2,
        explain:
          'Option 2 is the small-file win exactly as pinned: small attributes are resident inside the MFT record, and for a small file that includes the data attribute itself — one row, one read, no extents to follow. Option 0 denies residency: names, timestamps, and security descriptors are small attributes too, and they live in the record. Option 1 invents a minimum: NTFS happily stores files far smaller than a cluster — that is precisely the case the resident design serves; a cluster is the allocation unit for nonresident data, not a floor on file size. Option 3 confuses the machinery: the B+ tree is the directory’s index of names and file references, not a storage map for a file’s own bytes. Option 4 misplaces the log: the log file journals metadata updates for crash recovery; it never queues file data for checkpoints.',
      },
      {
        q: 'The power fails mid-transaction on an NTFS volume. After the crash, at first access, what does the log’s replay guarantee?',
        options: [
          'The file-system metadata returns to a consistent state — committed transactions redone, uncommitted ones undone; user-file contents are not guaranteed.',
          'Every user file’s last completed write is recovered intact, because the journal covers user data as well as metadata.',
          'The whole volume is rolled back to the most recent shadow copy, which is why snapshots are taken at every checkpoint.',
          'The registry hives are rebuilt from the log, restoring the configuration store alongside the file system.',
          'Nothing — the volume must be scanned structure by structure, fsck-style, before it can be mounted at all.',
        ],
        answer: 0,
        explain:
          'Option 0 is the honest clause as pinned: redo the committed, undo the uncommitted, and the metadata — the structures NTFS keeps about files — is consistent; the user data was never the promise. Option 1 over-guarantees: journaling the metadata is what makes recovery fast, and the census line is metadata only — extending transactions to user data was left as a later possibility, not the design. Option 2 confuses mechanisms: shadow copies are copy-on-write snapshots for backup and previous versions, not the crash-recovery path, and they are not taken at checkpoints. Option 3 crosses subsystems: the registry keeps its own transactional protections and restore points; the NTFS log says nothing about hives. Option 4 describes the fsck world — the slow whole-volume scan that redundant-metadata file systems used — which is precisely the design NTFS’s log replaced.',
      },
      {
        q: 'Two users share one home PC running a client edition of Windows. The second user arrives and takes the console while the first user’s programs keep running. What has the system done?',
        options: [
          'Logged the first user off entirely — their processes are terminated, because only one session may exist at a time.',
          'Split the console — both desktops are displayed side by side, each attached to the console simultaneously.',
          'Migrated the first user’s session to a remote desktop on the network, freeing the console for the new user.',
          'Fast user switching — both sessions stay alive, and the console (the monitors, keyboard, mouse) is multiplexed between them; only one session is attached at a time.',
          'Hibernated the first user’s session to secondary storage, restoring it from the log file when they return.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census as pinned: fast user switching keeps every logged-on user’s session alive and multiplexes the keyboard, mouse, and monitor between them, with only one session attached to the console at a time — no logoff required. Option 0 contradicts the design’s whole point: sessions persist precisely so the returning user resumes where they left off. Option 1 violates the one-console rule: a client edition has a single console and only one session may be connected to it; side-by-side desktops are not what the mechanism does. Option 2 describes the remote-desktop line — creating or attaching to a session on another machine over RDP — which is a different feature from console switching. Option 4 mixes recovery machinery into session state: hibernation saves memory for power, and the log file is NTFS’s journal — neither is the session store.',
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
            q: 'Walk the design census cold: name the Windows layers from the hardware up, with each layer’s honest one-liner, and state the hybrid honesty in one sentence.',
            solution: [
              'Take the bottom: the hardware abstraction layer — hides chipset differences (interrupt delivery, DMA, device memory mapping) behind one virtual hardware interface.',
              'So, the kernel: thread scheduling and context switching, low-level processor synchronisation, interrupt and exception dispatch, and the user/kernel switch.',
              'Now the executive: the shared kernel-mode services — object manager, process manager, VM manager, I/O manager, security reference monitor, among more than two dozen in total.',
              'Take the top: the environment subsystems — user-mode personalities; Win32 is the survivor, OS/2 and POSIX were the charter, Pico Providers carry the idea today.',
              'Check the composition: microkernel-inspired layering (a user-mode personality, client-server message passing) with monolithic delivery (executive, kernel, drivers — and since NT 4.0 the GUI — in kernel mode, one image).',
              'Hence the one-sentence honesty: Windows is a hybrid — layered like a microkernel, shipped as a monolith.',
            ],
            answer:
              'HAL, kernel, executive, environment subsystems — with the hybrid composition: microkernel-inspired layering, monolithic delivery.',
          },
          {
            q: 'Walk the registry census cold: name the five roots with their honest one-liners, place (a) a machine-wide driver setting and (b) the logged-on user’s wallpaper, and give the Unix answers for the same two facts.',
            solution: [
              'Take the machine-wide root: HKEY_LOCAL_MACHINE — settings that apply to every user and to the boot itself; the driver setting lives there.',
              'So, the per-user root: HKEY_CURRENT_USER — the logged-on user’s preferences; the wallpaper lives there.',
              'Now the remaining three: HKEY_CLASSES_ROOT (file associations and COM registrations), HKEY_USERS (the loaded profiles, with HKEY_CURRENT_USER as its window), HKEY_CURRENT_CONFIG (the current hardware profile).',
              'Check the shape underneath: keys are the directories, values the typed leaves — UNICODE string, 32-bit integer, binary — in hive files the configuration manager owns.',
              'Hence the Unix prices for the same facts: the driver is a line in a text file under /etc, the wallpaper a dotfile in the home directory — scattered, readable, no schema, no notification.',
            ],
            answer:
              'HKEY_LOCAL_MACHINE: machine-wide; HKEY_CURRENT_USER: the logged-on user’s preferences; HKEY_CLASSES_ROOT: file associations; HKEY_USERS: the loaded profiles; HKEY_CURRENT_CONFIG: the current hardware profile — against /etc text files and home-directory dotfiles.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the MFT row: what lives in record n for (a) a 610-byte note.txt and (b) a multi-gigabyte recording? Name the small-file win, and say what happens when a file outgrows a single record.',
            solution: [
              'Take note.txt: every file is described by one or more MFT records, one row per file — and its 610-byte data attribute is small enough to be resident, living inside the record itself.',
              'So, the win, named: the small-file win — when the data fits, the record holds it directly; reading the row returns the file, with no extents and no second seek.',
              'Now the recording: its data attribute cannot fit, so it is nonresident — the bytes live in extents on the volume, and the record holds the pointers (the LCN runs).',
              'Check the growth case: a file with many attributes, or one fragmented enough to need many pointers, outgrows one record; it is described by a base file record pointing to overflow records that hold the rest.',
              'Hence the cousin, named: the MFT is the inode census’s cousin — one row per file, with residency exactly where an inode table would point outward; and the file reference (a 48-bit record number plus a 16-bit sequence number) is the row’s durable address.',
            ],
            answer:
              '(a) the 610 bytes reside in the record — a resident data attribute; (b) the record holds pointers to nonresident extents; outgrowing one record means a base file record plus overflow records.',
          },
          {
            q: 'The crash walk: an NTFS metadata transaction has written its log record but not its commit record when the power fails. Trace the recovery, and state exactly what is and is not guaranteed.',
            solution: [
              'Take the state at the crash: the log record (redo + undo information) is on disk, the metadata structure may be half-altered, and no commit record was written.',
              'So, at first access after the restart, NTFS scans from the restart area of the log file — which keeps two copies of the recovery context — and replays.',
              'Now the uncommitted transaction: its operations are undone — the metadata returns to the pre-transaction state, as if the change never began.',
              'Check a committed neighbour: a transaction whose commit record did reach the log is redone — its changes are driven home into the structures.',
              'So, the checkpoint clause: records before the last checkpoint (written usually every five seconds) are discardable, and the log stays bounded.',
              'Hence the guarantee, exactly: the metadata is consistent after recovery; the user-file contents are not guaranteed — the promise is the ledger of files, not the files.',
            ],
            answer:
              'Uncommitted: undone, as if it never began; committed: redone; the metadata ends consistent, with the log bounded by the checkpoint; user data was never the promise.',
            figures: [
              {
                caption:
                  'The journal bridge for this walk: NTFS’s log cells — record (redo + undo), alter MFT, commit, checkpoint — with the recovery band’s rule (redo the committed, undo the uncommitted) and the honesty band marking the limit of the guarantee.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Draw the two-pole ledger from memory: the four rows — naming, configuration, the user seat, composition — with each pole’s answer and one honest price per row.',
            solution: [
              'Take naming: Unix — everything is a file, one tree rooted at /, grafted by mount; Windows — the object namespace, typed objects reached by handles, drive letters as symbolic links. Price: one verb set against one type system.',
              'So, configuration: Unix — text files scattered through /etc and the dotfiles, greppable and diffable, no schema; Windows — the registry, one tree, five roots, typed values, transactions, notifications. Price: transparency against centralisation.',
              'Now the user seat: Unix — the terminal and the pipe, small tools wired by |, graphics in userland; Windows — the session and the graphical subsystem, the window manager and GDI in the kernel since NT 4.0. Price: the shell’s composability against the GUI’s integration.',
              'Take composition: Unix — the monolithic kernel, personality (glibc, the shell) in userland; Windows — the hybrid, microkernel-inspired layering delivered as one kernel-mode image. Price: simplicity against fault-domain honesty.',
              'Check the spine: every row is the same manager problem priced twice — two disciplined answers, neither a rebuttal.',
              'Hence the deliverable: not a winner, but the priced comparison you can defend from either side.',
            ],
            answer:
              'Naming: the single tree against the object namespace; configuration: /etc text against the registry; user seat: terminal and pipe against session and kernel GUI; composition: monolith against hybrid — each row priced both ways.',
            figures: [
              {
                caption:
                  'The durability row’s evidence on the journal-bridge figure: both poles kept the same write-ahead clauses — record before change, commit, checkpoint — the converged answer that the ledger prices as a tie.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
          {
            q: 'Trace the sessions: user A is logged on at the console; user B takes the console by fast user switching; user C then connects from another PC by remote desktop. At the end, how many sessions exist, who holds the console, and what carries C’s session?',
            solution: [
              'Take the start: user A logs on with the GUI and receives a session — the environment plus all the processes needed to run their applications — attached to the single console.',
              'So, user B’s arrival at the console: fast user switching — B’s session is created or attached, and the console (the monitors, keyboard, mouse) is multiplexed to it; A’s session stays alive with its processes intact, detached but not logged off.',
              'Now, user C: the remote-desktop line — C creates or attaches to a session on this machine from another PC, carried by the Remote Desktop Protocol.',
              'Check the console rule: a client edition has one console and only one session attached at a time — B holds it; A and C are attached to no console.',
              'Check the shared ground: session 0 runs the system-wide background processes, and each session carries its own subsystem instance because input is per-user.',
              'Hence the census: three user sessions — A alive and detached, B on the console, C over RDP — plus session 0: one machine, many users, solved by the session abstraction.',
            ],
            answer:
              'Three user sessions — A alive but detached, B attached to the console, C carried by RDP — plus session 0 for the system; only B holds the console.',
          },
          {
            q: 'The durability cousin, clause by clause: set lesson 7.4’s journal ledger beside NTFS’s log file, name each shared clause, and give the one-line honesty both designs keep.',
            solution: [
              'Take clause one, the write-ahead promise: the log record (redo + undo) is written before the metadata structure changes — the ext4 journal and the NTFS log file both keep it.',
              'So, clause two, the commit: a transaction’s success is marked — the commit record — so recovery can tell finished work from abandoned work.',
              'Now, clause three, the checkpoint: a marker that makes older records discardable, bounding the journal — NTFS writes one usually every five seconds.',
              'Take clause four, the replay: after a crash, redo the committed, undo the uncommitted — the metadata returns to a consistent state at first access.',
              'Check the honesty both keep: the guarantee covers the metadata — the structures about files — never the user-file contents.',
              'Hence the cousin, named: write-ahead logging, arrived at independently by both poles — the same answer to the same durability problem, which is chapter 7’s thesis proven twice.',
            ],
            answer:
              'Shared clauses: the write-ahead record, the commit marker, the checkpoint bound, and the redo-then-undo replay; shared honesty: metadata consistent, user data not guaranteed.',
            figures: [
              {
                caption:
                  'The bridge as the figure draws it: ch.7’s ext4 journal walk and NTFS’s log walk side by side — the same write-ahead cells, the same recovery rule, the same honest limit — the durability ledger in two vendors’ clothes.',
                svg: os84JournalBridgeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
