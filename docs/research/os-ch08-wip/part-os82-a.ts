import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.2, part a — Devices as Files: the opening + the device-file census ====================
// Figure builders: THE MOUNT GRAFT (8.1’s single tree, redrawn) + THE DEVICE LEDGER (sda / tty / null and the comma) — both used in this part.

function os82MountGraftSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The mount graft: a standalone ext4 filesystem on the partition /dev/sdb1 is spliced into the single tree at the mount point /backup by the command mount /dev/sdb1 /backup. One tree, many filesystems — a path like /backup/docs/notes.txt then resolves root, backup, docs, notes, crossing filesystems without changing step." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="360" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#166534">One tree, many filesystems — the mount graft</text>

  <rect x="16" y="44" width="200" height="232" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
  <text x="116" y="68" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>the ext4 filesystem</text>
  <text x="116" y="84" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>on the partition /dev/sdb1</text>
  <text x="116" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>its own root</text>
  <line x1="116" y1="116" x2="66" y2="152" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="116" y1="116" x2="116" y2="152" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="116" y1="116" x2="166" y2="152" stroke="#16a34a" stroke-width="1.2"/>
  <text x="66" y="170" text-anchor="middle" font-size="12" fill="#166534" ${halo}>docs/</text>
  <text x="116" y="170" text-anchor="middle" font-size="12" fill="#166534" ${halo}>media/</text>
  <text x="166" y="170" text-anchor="middle" font-size="12" fill="#166534" ${halo}>notes.txt</text>
  <text x="116" y="252" text-anchor="middle" font-size="12" fill="#65a30d" ${halo}>no path from / reaches it yet</text>

  <text x="335" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c">the graft command</text>
  <rect x="240" y="124" width="190" height="52" rx="6" fill="#fef3c7" stroke="#ea580c" stroke-width="1.5"/>
  <text x="335" y="146" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>mount</text>
  <text x="335" y="164" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>/dev/sdb1 /backup</text>
  <line x1="216" y1="150" x2="231" y2="150" stroke="#ea580c" stroke-width="2"/>
  <polygon points="240,150 231,146 231,154" fill="#ea580c"/>
  <polyline points="335,176 335,204 584,204" fill="none" stroke="#ea580c" stroke-width="2"/>
  <polygon points="590,204 582,200 582,208" fill="#ea580c"/>

  <rect x="436" y="44" width="268" height="232" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="570" y="68" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>the single tree — one root</text>
  <text x="570" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="#166534" ${halo}>/</text>
  <line x1="570" y1="114" x2="462" y2="132" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="510" y2="132" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="558" y2="132" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="606" y2="132" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="570" y1="114" x2="654" y2="132" stroke="#ea580c" stroke-width="1.5"/>
  <text x="462" y="146" text-anchor="middle" font-size="12" fill="#166534" ${halo}>bin</text>
  <text x="510" y="146" text-anchor="middle" font-size="12" fill="#166534" ${halo}>etc</text>
  <text x="558" y="146" text-anchor="middle" font-size="12" fill="#166534" ${halo}>home</text>
  <text x="606" y="146" text-anchor="middle" font-size="12" fill="#166534" ${halo}>dev</text>
  <text x="654" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo}>backup</text>
  <line x1="654" y1="150" x2="654" y2="160" stroke="#ea580c" stroke-width="1.2"/>
  <rect x="590" y="160" width="104" height="76" rx="4" fill="none" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="642" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo}>grafted root</text>
  <text x="642" y="196" text-anchor="middle" font-size="12" fill="#166534" ${halo}>docs/</text>
  <text x="642" y="212" text-anchor="middle" font-size="12" fill="#166534" ${halo}>media/</text>
  <text x="642" y="228" text-anchor="middle" font-size="12" fill="#166534" ${halo}>notes.txt</text>
  <text x="570" y="254" text-anchor="middle" font-size="12" fill="#65a30d" ${halo}>backup was an ordinary directory —</text>
  <text x="570" y="270" text-anchor="middle" font-size="12" fill="#65a30d" ${halo}>the door the graft was spliced into</text>

  <text x="360" y="300" text-anchor="middle" font-size="12.5" fill="#0f766e">after the graft, a path like /backup/docs/notes.txt resolves from the root down —</text>
  <text x="360" y="316" text-anchor="middle" font-size="12.5" fill="#166534">root → backup (the mount point) → docs → notes — crossing filesystems without changing step</text>
  </g>
</svg>`
}

function os82DeviceLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const col = (x: number, name: string, sub: string, lsline: string, t1: string, t2: string, t3: string, t4: string): string =>
    `<rect x="${x}" y="44" width="228" height="192" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="${x + 114}" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>${name}</text>
  <text x="${x + 114}" y="86" text-anchor="middle" font-size="12" fill="#ea580c" ${halo}>${sub}</text>
  <text x="${x + 114}" y="108" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>${lsline}</text>
  <text x="${x + 114}" y="134" text-anchor="middle" font-size="12" fill="#166534" ${halo}>${t1}</text>
  <text x="${x + 114}" y="152" text-anchor="middle" font-size="12" fill="#166534" ${halo}>${t2}</text>
  <text x="${x + 114}" y="170" text-anchor="middle" font-size="12" fill="#166534" ${halo}>${t3}</text>
  <text x="${x + 114}" y="188" text-anchor="middle" font-size="12" fill="#65a30d" ${halo}>${t4}</text>`
  return `<svg viewBox="0 0 760 350" role="img" aria-label="The device ledger: three census columns — /dev/sda the block device (leading b, fixed chunks, random access, kernel-buffered, the whole first disk at 8, 0), /dev/tty the character stream (leading c, no size, no going back, the current process’s terminal), /dev/null the sink (1, 3, accepts everything, keeps nothing). The bottom band anatomizes the ls -l line brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1: the letter b names the kind, 8 names the driver family, 1 names the instance — the comma where a size would be is the tell." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#166534">The device ledger — three census columns, one tell</text>
  ${col(16, '/dev/sda', 'block device — the leading b', 'brw-rw---- 1 root disk 8, 0', 'fixed-size chunks', 'random access to any block', 'kernel-buffered', 'the whole first disk (8, 0)')}
  ${col(266, '/dev/tty', 'character device — the leading c', 'crw-rw-rw- — a stream, no size', 'a stream of characters', 'no size — reads just read', 'cannot back up and re-read', 'the current process’s terminal')}
  ${col(516, '/dev/null', 'character device — the sink', 'crw-rw-rw- 1 root root 1, 3', 'accepts every byte', 'keeps nothing at all', 'the classic redirect target', 'write succeeds; data gone')}
  <rect x="16" y="252" width="728" height="84" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="380" y="274" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo}>where a regular file shows its byte size, a device shows major, minor — the comma is the tell</text>
  <text x="380" y="302" text-anchor="middle" font-size="13.5" fill="#166534" ${halo}>brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1</text>
  <text x="230" y="326" text-anchor="middle" font-size="12" fill="#ea580c" ${halo}>the letter b names the kind</text>
  <text x="424" y="326" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>8 names the driver</text>
  <text x="580" y="326" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>1 names the instance</text>
  </g>
</svg>`
}

export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'Strange Leaves on the Single Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 left us one tree and a promise at its edge. A single root; eight honest directories, each with its one-liner — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. A path resolves from the root down, one entry at a time: /var/log/syslog is the root, then var, then its log child, then the syslog file. Climbing works the same way — from /home/ash/bin, two hops of .. land on /home and then on /, and .. at the root politely stays the root. The tree looked finished. But one directory got a single census line, and it is the strangest one of the eight.',
  },
  {
    kind: 'para',
    text: '/dev deserves the full walk, because its entries break the tree’s one big rule — that an entry is storage. The entries of /dev look like files. ls lists them with modes, owners and timestamps. The chmod arithmetic of 8.1 — r=4, w=2, x=1 per class, read user, group, other left to right — parses their permission strings exactly as it parses any real file’s. Redirection can target them, cat can read them, a shell script can open them by path. Yet nothing you write to /dev/null is stored anywhere, and nothing you read from /dev/zero ever sat on a disk. These are the strange leaves of the single tree: entries that keep the file interface while the kernel quietly rewires where the verbs actually go.',
  },
  {
    kind: 'para',
    text: 'The Unix wager, stated once and honored everywhere: same verbs, different nouns. open, read, write, close — the verbs never change, and behind them the noun may be a disk partition, a terminal, an endless stream of zeros, or a bottomless sink. Theory called this a uniform interface; the practice pole prices it: the whole userland toolkit — cat, redirection, the permission gates, the fork-and-exec machinery of ch.2 — works on hardware because the interface never flinches. This lesson walks the strange leaves in order: what a device file is, the two numbers that route its traffic, the one tool honest enough to be dangerous, the graft that wires storage into the tree, and the machinery that keeps /dev itself alive.',
  },
  {
    kind: 'figure',
    caption: 'The graft of 8.1, redrawn, because the strange leaves and the graft are two views of one disk. Left: the ext4 filesystem living on the partition /dev/sdb1, standing alone with its own root — no path from / reaches it. The command mount /dev/sdb1 /backup splices it into the single tree at /backup, an ordinary directory that becomes the grafted filesystem’s door. One tree, many filesystems; the /dev node names the storage, and the graft wires it in.',
    svg: os82MountGraftSvg(),
  },
  {
    kind: 'para',
    text: 'Look closely at the figure before descending, because it holds this lesson’s spine. The partition /dev/sdb1 appears twice in one system, in two completely different roles. In /dev it is a leaf — a device node, a name you can point tools at, served raw. At /backup it is a graft — a mounted filesystem, serving files and directories by path. Same disk, two doors: the device node for whole-disk work (images, benchmarks, partitioning) and the mounted tree for file work. Nothing about the disk changed between the two views; only the interface changed. The Mount and fstab section prices the graft side; the next two sections price the leaf side.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Same verbs, different nouns — with one honest limit',
    text: 'The file interface is a handle, and uniform handles buy the whole toolkit: cat, pipes, redirection, the permission arithmetic. But not every device capability fits read and write — setting a serial line’s transfer parameters is not reading bytes — and some devices get no file at all: network interfaces do not have device files, because the block and character interfaces fit them poorly, and the kernel offers them other interfaces instead. The claim was never that everything is a file. The claim is that most things you do with files, you can do with devices — and that is enough to build a practice pole on.',
  },
  {
    kind: 'heading',
    text: 'The Device-File Census',
  },
  {
    kind: 'para',
    text: 'Begin with the definition, because everything later leans on it. A device file — also called a device node — is an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver, not to disk storage. The file is a rendezvous: it is the name you open, and the driver is the kernel code that actually serves the input and output. Nothing is stored behind the name. When a process writes to a device node, the kernel bypasses its usual file operations and hands the bytes to the driver the node names — the same bypass, in miniature, that this whole lesson walks.',
  },
  {
    kind: 'para',
    text: 'ls /dev on a running system prints a long list — sda, sda1, null, zero, tty, tty1, and dozens more — and ls -l reads each entry’s kind from the first character of its mode. Four letters do the census: b, c, p, s. A b marks a block device; a c marks a character device; a p marks a pipe; an s marks a socket. This section prices b and c, the two device kinds — and the other two letters are road signs for 8.3: the pipe is a stream with another process at the far end instead of a driver, the kernel mechanism behind the shell’s |, and the socket is the unix domain socket of the local IPC census. Even the mode-letter table points forward.',
  },
  {
    kind: 'table',
    caption: 'The four kind letters of an ls -l mode, each with its one-line honesty.',
    head: ['Letter', 'Kind', 'The honest one-liner'],
    rows: [
      ['b', 'block device', 'served in fixed chunks; the size is fixed and easy to index, so processes get random access to any block, kernel-buffered — the disks (/dev/sda)'],
      ['c', 'character device', 'served as a stream of characters; no size, and no way back to re-read what has already passed — the terminals (/dev/tty), the sink (/dev/null)'],
      ['p', 'pipe', 'like a character device, but with another process at the far end of the stream instead of a driver — 8.3’s pipe, wired by the shell’s |'],
      ['s', 'socket', 'a named meeting point for local interprocess communication — the unix domain socket, 8.3’s IPC census'],
    ],
  },
  {
    kind: 'para',
    text: 'A block device serves data in fixed chunks, and its virtues follow from that one fact. The device’s total size is fixed and easy to index, so processes get quick random access to any block in it, with the kernel’s help — and the kernel buffers the traffic, so work you repeat comes back fast. Disks are the canonical family: /dev/sda is the whole first disk, and its partitions are nodes of their own — /dev/sda1, /dev/sda2 — same family, separate entries. When you ask a disk node for a block, you get that block and only that block, in any order you like, as often as you like. The block census in one line: indexed, random-access, buffered.',
  },
  {
    kind: 'para',
    text: 'A character device serves a stream. You read characters from it or write characters to it, and that is the entire contract. There is no size — a stream is not a container — and once the kernel has passed data along, it cannot back up and re-examine what went by: a stream has no yesterday. Terminals are the canonical family: /dev/tty is the controlling terminal of the current process, a synonym for whichever terminal that process is attached to. Printers directly attached to the machine speak this interface too. And the two most famous character devices in this book are a matched pair of plumbing fixtures: /dev/null, the sink, and /dev/zero, the source that never runs dry — dd drinks from the second two sections ahead.',
  },
  {
    kind: 'para',
    text: 'The comma is the tell. Run ls -l in the right directory and a regular file shows its size in bytes where a device file shows two numbers, comma-separated — brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1 sits beside crw-rw-rw- 1 root root 1, 3 Sep 6 08:37 null. Read sda1’s line with machinery you already own. The leading b: a block device. The mode proper, rw-rw----: user reads and writes (4+2=6), group disk reads and writes (6), others nothing (0) — the 8.1 arithmetic, unchanged, on a leaf that stores nothing. Owner root, group disk — the group names who may talk to the disk. And where a size would be, the pair 8, 1: a major and a minor, the two-number routing that the next section prices in full.',
  },
  {
    kind: 'figure',
    caption: 'The device ledger, drawn as three census columns. /dev/sda is a block device — leading b, fixed chunks, random access to any block, kernel-buffered, the whole first disk at 8, 0. /dev/tty is a character device — a stream with no size and no going back, the current process’s terminal. /dev/null is the sink — 1, 3, accepts everything, keeps nothing. The bottom band anatomizes the full ls -l line for sda1: the letter b names the kind, 8 names the driver family, 1 names the instance — and the comma sits where a regular file’s size would be.',
    svg: os82DeviceLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Try the sink once, with the classic warm-up: echo blah blah > /dev/null. The shell — 8.1’s REPL — forks a child, the child execs echo, and the redirected output is aimed at a file that is not a file. The kernel bypasses its usual file operations, hands the bytes to the driver behind the null node, and that driver accepts them and throws them away. The command succeeds; the data is gone by design. A redirection that discards is a first-class need — scripts and daemons constantly have output they cannot use — and the tree answers with a leaf of pure refusal. /dev/null is among the most-used entries in /dev precisely because it promises so little.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read a device census line.',
    steps: [
      'Take the line: brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1. The first character of the mode is b, so the node is a block device — the fixed-chunk, random-access, kernel-buffered kind: a disk, not a stream.',
      'Now the mode proper, rw-rw----, with 8.1’s arithmetic: user rw- (4+2=6), group rw- (6), others --- (0) — permission 660, with the disk group holding the second rw-.',
      'So owner root and the disk group may talk to this node, and everyone else is refused at the same permission gate every file uses — the gate does not care that no storage sits behind the name.',
      'Check the place where a size would be: 8, 1 — major 8, minor 1. The major names the driver family (sd, the SCSI disks); the minor names the instance (partition one of the first disk). The comma is the tell.',
      'Hence the honest summary: sda1 is a rendezvous — open it, and the kernel routes your reads and writes, by those two numbers, to a driver; never to a filesystem.',
    ],
    answer:
      'A block device node (the leading b), permission 660 to root and the disk group; major 8 routes to the sd family’s driver and minor 1 names partition one of the first disk — and the node stores nothing, it forwards.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'device file (device node)',
        def: 'an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver instead of to disk storage',
      },
      {
        term: 'device driver',
        def: 'the kernel code that serves input and output for a class of devices; the major number of a node names it',
      },
      {
        term: 'block device',
        def: 'a device served in fixed-size chunks — size fixed and easy to index, quick random access to any block, kernel-buffered; disks are the canonical family (/dev/sda)',
      },
      {
        term: 'character device',
        def: 'a device served as a stream of characters — no size, and no backing up to re-read what has passed; terminals are the canonical family (/dev/tty)',
      },
      {
        term: '/dev/null',
        def: 'the character-device sink — the driver accepts every byte written and throws it away; the classic redirect target for output you do not want',
      },
      {
        term: 'kind letter',
        def: 'the first character of an ls -l mode — b block, c character, p pipe, s socket — the one-glance device census',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two numbers where a size would be — that pair deserves its own census, because it is the entire routing mechanism of the leaf side. What exactly does the 8 name? What does the 1 name? Who reads which number, and in what order? The next section answers with the sd family’s ledger — one small table that the kernel consults on every device read and write you will ever make, and that the exam lines ask about year after year.',
  },
]
