import type { Block, Lesson } from '../../src/data/library/types'
export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'Strange Leaves on the One Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 left us one tree and a promise at its edge. Picture the tree: one root, and eight honest directories hanging from it, each with its one-liner — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices. A path resolves from the root down, one entry at a time: /var/log/syslog is the root, then var, then its log child, then the syslog file. Climbing works the same way. From /home/ash/bin, two hops of .. land on /home and then on /, and .. at the root politely stays the root. The tree looked finished. But one directory got a single census line — and it is the strangest one of the eight. This lesson walks into it.',
  },
  {
    kind: 'para',
    text: '/dev deserves the full walk, because its entries break the tree’s one big rule — that an entry is storage. The entries of /dev look like files. ls lists them with modes, owners and timestamps. The chmod arithmetic of 8.1 — r=4, w=2, x=1 per class, read user, group, other left to right — parses their permission strings exactly as it parses any real file’s. Redirection can target them, cat can read them, a shell script can open them by path. And yet nothing you write to **/dev/null** is stored anywhere, and nothing you read from **/dev/zero** ever sat on a disk. These are the strange leaves of the single tree: entries that keep the file interface while the kernel quietly rewires where the verbs actually go.',
  },
  {
    kind: 'para',
    text: 'The Unix wager, stated once and honored everywhere: same verbs, different nouns. open, read, write, close — the verbs never change. Behind them, the noun may be a disk partition, a terminal, an endless stream of zeros, or a bottomless sink. Theory called this a uniform interface; the practice pole prices it: the whole userland toolkit — cat, redirection, the permission gates, the fork-and-exec machinery of ch.2 — works on hardware because the interface never flinches. One handle, many doors. This lesson walks the strange leaves in order: what a device file is, the two numbers that route its traffic, the one tool honest enough to be dangerous, the graft that wires storage into the tree, and the machinery that keeps /dev itself alive.',
  },
  {
    kind: 'figure',
    caption: 'The graft of 8.1, redrawn, because the strange leaves and the graft are two views of one disk. Left: the ext4 filesystem lives on the partition /dev/sdb1, standing alone with its own root — no path from / reaches it. The command mount /dev/sdb1 /backup splices it into the single tree at /backup, an ordinary directory that becomes the grafted filesystem’s door. One tree, many filesystems. The /dev node names the storage; the graft wires it in.',
    svg: os82MountGraftSvg(),
  },
  {
    kind: 'para',
    text: 'Look closely at the figure before descending, because it holds this lesson’s spine. The partition /dev/sdb1 appears twice in one system, in two completely different roles. In /dev it is a leaf — a device node, a name you can point tools at, served raw. At /backup it is a graft — a mounted filesystem, serving files and directories by path. Same disk, two doors: the device node for whole-disk work (images, benchmarks, partitioning) and the mounted tree for file work. Nothing about the disk changed between the two views. Only the face it showed changed. The Mount and fstab section prices the graft side; the next two sections price the leaf side.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Same verbs, different nouns — with one honest limit',
    text: 'The file interface is a handle, and uniform handles buy the whole toolkit: cat, pipes, redirection, the permission arithmetic. But not every device capability fits read and write — setting a serial line’s transfer parameters is not reading bytes. And some devices get no file at all: network interfaces do not have device files, because the block and character interfaces fit them poorly, and the kernel offers them other interfaces instead. So the claim was never that everything is a file. The claim is this: most things you do with files, you can do with devices — and that is enough to build a practice pole on.',
  },
  {
    kind: 'heading',
    text: 'The Device-File Census',
  },
  {
    kind: 'para',
    text: 'Begin with the definition, because everything later leans on it. A **device file** — also called a **device node** — is an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver, not to disk storage. In five-year-old words: a device file is a door dressed up as a file. You open it the usual way — and behind the door stands a worker, not a box of stored papers. The worker is the **device driver**, the kernel code that actually serves the input and output. The file is a rendezvous: it is the name you open, and the driver is the code that answers. Nothing is stored behind the name. When a process writes to a device node, the kernel bypasses its usual file operations and hands the bytes to the driver the node names — the same bypass, in miniature, that this whole lesson walks.',
  },
  {
    kind: 'para',
    text: 'ls /dev on a running system prints a long list — sda, sda1, null, zero, tty, tty1, and dozens more — and ls -l reads each entry’s kind from the first character of its mode. Four letters do the census: b, c, p, s. A b marks a block device. A c marks a character device. A p marks a pipe. An s marks a socket. This section prices b and c, the two device kinds. The other two letters are road signs for 8.3: the pipe is a stream with another process at the far end instead of a driver — the kernel mechanism behind the shell’s | — and the socket is the unix domain socket of the local IPC census. Even the mode-letter table points forward.',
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
    text: 'A **block device** serves data in fixed chunks, and its virtues follow from that one fact. In five-year-old words: a big box of building blocks, all the same size. Because every block is the same size, you can count them — and you can grab block number ten without touching blocks one through nine. That is random access. The device’s total size is fixed and easy to index, so processes get quick random access to any block in it, with the kernel’s help — and the kernel buffers the traffic, so work you repeat comes back fast. Disks are the canonical family: /dev/sda is the whole first disk, and its partitions are nodes of their own — /dev/sda1, /dev/sda2 — same family, separate entries. When you ask a disk node for a block, you get that block and only that block, in any order you like, as often as you like. The block census in one line: indexed, random-access, buffered.',
  },
  {
    kind: 'para',
    text: 'A **character device** serves a stream. In five-year-old words: hold a garden hose. The water comes one gulp at a time — and once a gulp has gone past, it is gone; you cannot ask the hose to hand it back. You read characters from it or write characters to it, and that is the entire contract. There is no size — a stream is not a container — and once the kernel has passed data along, it cannot back up and re-examine what went by: a stream has no yesterday. Terminals are the canonical family: /dev/tty is the controlling terminal of the current process, a synonym for whichever terminal that process is attached to. Printers directly attached to the machine speak this interface too. And the two most famous character devices in this book are a matched pair of plumbing fixtures: /dev/null, the sink, and /dev/zero, the source that never runs dry — dd will drink from the second one a few sections ahead.',
  },
  {
    kind: 'para',
    text: 'The comma is the tell. Run ls -l in the right directory and a regular file shows its size in bytes where a device file shows two numbers, comma-separated — brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1 sits beside crw-rw-rw- 1 root root 1, 3 Sep 6 08:37 null. Read sda1’s line with machinery you already own. The leading b: a block device. The mode proper, rw-rw----: user reads and writes (4+2=6), group disk reads and writes (6), others nothing (0) — the 8.1 arithmetic, unchanged, on a leaf that stores nothing. Owner root, group disk — the group names who may talk to the disk. And where a size would be, the pair 8, 1: a **major** and a **minor**, the two-number routing that the next section prices in full.',
  },
  {
    kind: 'figure',
    caption: 'The device ledger, drawn as three census columns. /dev/sda is a block device — leading b, fixed chunks, random access to any block, kernel-buffered, the whole first disk at 8, 0. /dev/tty is a character device — a stream with no size and no going back, the current process’s terminal. /dev/null is the sink — 1, 3, accepts everything, keeps nothing. The bottom band anatomizes the full ls -l line for sda1: the letter b names the kind, 8 names the driver family, 1 names the instance — and the comma sits where a regular file’s size would be.',
    svg: os82DeviceLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Try the sink once, with the classic warm-up: echo blah blah > /dev/null. The shell — 8.1’s REPL — forks a child, the child execs echo, and the redirected output is aimed at a file that is not a file. The kernel bypasses its usual file operations, hands the bytes to the driver behind the null node, and that driver accepts them and throws them away. The command succeeds. The data is gone by design. Why would anyone want that? Because a redirection that discards is a first-class need — scripts and daemons constantly have output they cannot use — and the tree answers with a leaf of pure refusal. /dev/null is among the most-used entries in /dev precisely because it promises so little.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read a device census line.',
    steps: [
      'Take the line: brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1. The first character of the mode is b, so the node is a block device — the fixed-chunk, random-access, kernel-buffered kind: a disk, not a stream.',
      'Now the mode proper, rw-rw----, with 8.1’s arithmetic: user rw- (4+2=6), group rw- (6), others --- (0) — permission 660, with the disk group holding the second rw-.',
      'So owner root and the disk group may talk to this node. Everyone else is refused at the same permission gate every file uses — the gate does not care that no storage sits behind the name.',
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
        def: 'an entry in /dev that looks like a file but whose reads and writes the kernel routes to a device driver instead of to disk storage — a door, not a storage box',
      },
      {
        term: 'device driver',
        def: 'the kernel code that serves input and output for a class of devices — the worker behind the door; the major number of a node names it',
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
    text: 'Two numbers where a size would be — that pair deserves its own census, because it is the entire routing mechanism of the leaf side. What exactly does the 8 name? What does the 1 name? Who reads which number, and in what order? The next section answers with the sd family’s ledger — one small table the kernel consults on every device read and write you will ever make, and one the exam lines ask about year after year.',
  },
]

// ==================== seat 82 — part-os82-b.ts ====================

// ==================== seat 8.2, part b — Devices as Files: major/minor · dd · mount and fstab · udev ====================
// Figure builders: THE MAJOR/MINOR TABLE (the sd family, body figure) + THE UDEV FLOW (hotplug to /dev entry, Illustration 3’s solution figure) — both used in this part.

function os82MajorMinorSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const row = (y: number, node: string, minor: string, names: string): string =>
    `<text x="93" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>${node}</text>
  <text x="205" y="${y}" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>block</text>
  <text x="300" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>8</text>
  <text x="380" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>${minor}</text>
  <text x="552" y="${y}" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>${names}</text>`
  const hop = (x: number, l1: string, l2: string, stroke: string): string =>
    `<rect x="${x}" y="244" width="156" height="40" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.3"/>
  <text x="${x + 78}" y="261" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${l1}</text>
  <text x="${x + 78}" y="277" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${l2}</text>`
  return `<svg viewBox="0 0 720 340" role="img" aria-label="The sd family’s number table: sda block 8 0 the whole first disk; sda1 block 8 1 partition one of the first disk; sda2 block 8 2 partition two of the first disk. The major never moves — 8 is the one sd driver serving every node; the minor counts the instances. Below, the routing of a write to /dev/sda2: the node, then the kernel reads the major 8, then the sd driver takes the request, then the driver reads the minor 2 and serves partition two. Two numbers, two questions: who serves, which one." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="360" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The sd family — one major, many minors</text>
  <rect x="36" y="48" width="648" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="93" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>node in /dev</text>
  <text x="205" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>kind</text>
  <text x="300" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>major</text>
  <text x="380" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>minor</text>
  <text x="552" y="67" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>what the minor names</text>
  ${row(95, 'sda', '0', 'the whole first disk')}
  ${row(125, 'sda1', '1', 'partition one of the first disk')}
  ${row(155, 'sda2', '2', 'partition two of the first disk')}
  <rect x="36" y="48" width="648" height="118" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="150" y1="76" x2="150" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="260" y1="76" x2="260" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="340" y1="76" x2="340" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="420" y1="76" x2="420" y2="166" stroke="#94a3b8" stroke-width="1"/>
  <line x1="36" y1="106" x2="684" y2="106" stroke="#94a3b8" stroke-width="1"/>
  <line x1="36" y1="136" x2="684" y2="136" stroke="#94a3b8" stroke-width="1"/>
  <line x1="260" y1="174" x2="340" y2="174" stroke="#7c3aed" stroke-width="2"/>
  <line x1="340" y1="174" x2="420" y2="174" stroke="#d97706" stroke-width="2"/>
  <text x="360" y="196" text-anchor="middle" font-size="12.5" fill="#7c3aed" ${halo}>the major never moves — 8 is the one driver (the sd family) serving every node</text>
  <text x="360" y="214" text-anchor="middle" font-size="12.5" fill="#d97706" ${halo}>the minor counts the family’s instances — 0, 1, 2: the disk, then its partitions</text>
  ${hop(16, 'a write lands on', 'the node /dev/sda2', '#2563eb')}
  ${hop(196, 'the kernel reads', 'the major: 8', '#d97706')}
  ${hop(376, 'the sd driver', 'takes the request', '#d97706')}
  ${hop(556, 'the driver reads', 'minor 2 — partition two', '#7c3aed')}
  <line x1="172" y1="264" x2="188" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="196,264 188,260.5 188,267.5" fill="#7c3aed"/>
  <line x1="352" y1="264" x2="368" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="376,264 368,260.5 368,267.5" fill="#7c3aed"/>
  <line x1="532" y1="264" x2="548" y2="264" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="556,264 548,260.5 548,267.5" fill="#7c3aed"/>
  <text x="360" y="314" text-anchor="middle" font-size="12.5" fill="#334155">two numbers, two questions — who serves (the major), which one (the minor)</text>
  </g>
</svg>`
}

function os82UdevFlowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 320" role="img" aria-label="A hotplug arrival, from event to /dev entry: a USB flash drive is plugged in; the kernel emits a uevent (a captured one for the flash disk sde reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add with the same field shapes); devtmpfs, kernel-side, makes the node at once in memory; udevd, user-side, loads the attributes, parses rules, sets permissions, links. /dev now shows the live entry sde (8, 64) plus the stable by-id symlink — a census of what the kernel actually sees, like /proc." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">A hotplug arrival — from event to /dev entry</text>
  <rect x="16" y="52" width="150" height="88" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/>
  <text x="91" y="74" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>a USB flash drive</text>
  <text x="91" y="90" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>is plugged in —</text>
  <text x="91" y="106" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>hotplug: the kernel</text>
  <text x="91" y="122" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>sees new hardware</text>
  <line x1="166" y1="96" x2="190" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="196,96 188,92.5 188,99.5" fill="#7c3aed"/>
  <rect x="196" y="52" width="180" height="88" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="286" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>the kernel emits a uevent</text>
  <text x="286" y="92" text-anchor="middle" font-size="12" fill="#334155" ${halo}>ACTION=change</text>
  <text x="286" y="106" text-anchor="middle" font-size="12" fill="#334155" ${halo}>DEVNAME=sde</text>
  <text x="286" y="120" text-anchor="middle" font-size="12" fill="#334155" ${halo}>MAJOR=8 MINOR=64</text>
  <text x="286" y="134" text-anchor="middle" font-size="12" fill="#334155" ${halo}>SUBSYSTEM=block</text>
  <line x1="376" y1="96" x2="400" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="406,96 398,92.5 398,99.5" fill="#7c3aed"/>
  <rect x="406" y="52" width="164" height="88" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="488" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>devtmpfs, kernel-side</text>
  <text x="488" y="92" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>makes the node at once</text>
  <text x="488" y="108" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>in memory — no waiting</text>
  <text x="488" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>for user space</text>
  <line x1="570" y1="96" x2="594" y2="96" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="600,96 592,92.5 592,99.5" fill="#7c3aed"/>
  <rect x="600" y="52" width="144" height="88" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="672" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>udevd, user-side</text>
  <text x="672" y="90" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>loads the attributes,</text>
  <text x="672" y="106" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>parses rules, sets</text>
  <text x="672" y="122" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>permissions, links</text>
  <rect x="16" y="170" width="728" height="66" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="380" y="194" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>/dev now shows the live entry: sde (8, 64), plus the stable symlink /dev/disk/by-id/… → sde</text>
  <text x="380" y="216" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>nothing pre-created this node — /dev is a census of what the kernel actually sees, like /proc</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#d97706">the /dev of old was a static pile — every device that might ever exist, pre-created by MAKEDEV</text>
  <text x="380" y="274" text-anchor="middle" font-size="12.5" fill="#334155">the live tree tracks arrivals with hotplug events — and updates again when devices leave</text>
  </g>
</svg>`
}

export const blocks82b: Block[] = [
  {
    kind: 'heading',
    text: 'The Major-Minor Census',
  },
  {
    kind: 'para',
    text: 'Every device node carries two numbers where the size would be, and they divide the routing labor exactly. The major number names the driver — which kernel code will serve the I/O. The minor number names the instance — which particular device, or which partition, of that driver’s family. In five-year-old words: the major is the family name, the minor is the child’s own name. One number picks the street; the other picks the door. For the sd family — the SCSI disks, a family that swallows SATA disks (they reach the kernel through a translation layer and end up speaking SCSI commands) and USB storage (which speaks the protocol directly) — the major is 8. So /dev/sda is 8, 0: the sd driver, instance zero, the whole first disk. Its partitions follow: /dev/sda1 is 8, 1 and /dev/sda2 is 8, 2 — one driver, three doors, three minors. Similar devices share the major: two hard-disk partitions like sda3 and sdb1 are both served by the same family driver through the same number.',
  },
  {
    kind: 'figure',
    caption: 'The sd family’s number ledger. The major column never moves — 8 names the one sd driver that serves every node in the family — while the minor column counts: 0 the whole first disk (sda), 1 its first partition (sda1), 2 its second (sda2). Below, a write to /dev/sda2 is routed in two hops: the kernel reads the major and dispatches to the sd driver; the driver reads the minor and serves partition two. Two numbers, two questions: who serves, and which one.',
    svg: os82MajorMinorSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the routing once, slowly, because it is a repeat mark on the exam lines. A process writes to /dev/sda2. The kernel reads the node’s major — 8 — and dispatches the request to the sd driver, the code registered against major 8. The driver reads the minor — 2 — and serves the second partition of the first disk. The kernel never asks which disk. That is the driver’s question, answered by the minor. The split of labor is the design: register drivers by number, enumerate instances by number, and a two-number name routes any request in the system to exactly one driver serving exactly one device.',
  },
  {
    kind: 'para',
    text: 'The numbers are visible from more windows than ls. /proc/devices lists every driver family the system currently has drivers for — character devices in one census, block devices in another, each line a number and a name, and the number is the major. In sysfs — the kernel’s information view under /sys — each device’s directory holds a dev file whose contents are the pair: read it for the first disk and it prints 8:0. And the numbers are the one thing you must know to make a node by hand: mknod /dev/sda1 b 8 1 creates a block node named sda1 with major 8 and minor 1. That is the command our ancestors ran after every kernel upgrade that grew new device kinds. On any modern system you never make nodes by hand; the udev section explains who does. But the census is unchanged: two numbers per node, and they are the routing.',
  },
  {
    kind: 'para',
    text: 'The names themselves follow family patterns, and the practice pole keeps the census. sd* is the SCSI-disk family — major 8. sr* are the optical drives, read-only nodes; their write path goes through the generic sg devices. nvme* names solid-state storage on the NVMe interface. The tty family serves terminals. /dev/tty is the controlling terminal of the current process. tty1 is the first virtual console. pts/0 is the first pseudoterminal — a terminal emulated in software, which is what your shell window actually is. And the serial world: ttyS0 is the first serial port, the one Windows calls COM1.',
  },
  {
    kind: 'table',
    caption: 'The device-name census — the families you meet on a running system.',
    head: ['Pattern', 'Kind', 'What it names'],
    rows: [
      ['/dev/sd*', 'block', 'the SCSI-disk family, major 8 — SATA disks arrive through a kernel translator, and USB storage speaks the protocol too'],
      ['/dev/sr*', 'block', 'the optical drives — read-only nodes; writing a disc goes through the generic sg devices instead'],
      ['/dev/nvme*', 'block', 'solid-state storage on the NVMe interface'],
      ['/dev/tty', 'character', 'the controlling terminal of the current process — a synonym for whichever terminal it is attached to'],
      ['/dev/tty1, /dev/pts/0', 'character', 'the first virtual console; the first pseudoterminal — a terminal emulated in software, the shell window'],
      ['/dev/ttyS0', 'character', 'the first serial port — the one Windows names COM1'],
      ['/dev/null', 'character', 'the sink (1, 3) — accepts everything, keeps nothing'],
      ['/dev/zero', 'character', 'the endless zero stream — the source dd drinks from'],
    ],
  },
  {
    kind: 'para',
    text: 'How do you find the name of a device in the first place? The practice pole keeps a census of finders, ranked by honesty. Only the first is reliable. The rest are fallbacks for a system where udev is not available — and even then, the kernel might simply not have a device file for your hardware.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'udevadm — ask udevd itself (udevadm info --name=…): the reliable finder, whenever udev is running',
      '/sys — walk the sysfs information view; the device’s dev file prints its major:minor pair (8:0 for the first disk)',
      'journalctl -k — read the kernel’s own messages about the devices it found at boot',
      'mount — for a disk already visible: the mounted census shows it',
      '/proc/devices — the driver families with their majors; guess the family from the name, then look in /dev for nodes carrying that major',
    ],
  },
  {
    kind: 'heading',
    text: 'The dd Honesty',
  },
  {
    kind: 'para',
    text: 'Here is **dd**, the purest demonstration of the leaf-side census — and the most dangerous thing in this lesson. Its sole function: read from an input file, write to an output file, possibly convert on the way — and never ask what the bytes mean. In five-year-old words: dd is a dump truck. It loads from one pile and dumps onto another. It never looks at the cargo, never asks what it carries, and never knocks on the door first. Its option syntax is a fossil: name=value with an equals sign, no dashes, inherited from an old IBM job-control style. if= names the input, of= the output, bs= the block size, count= the number of blocks, skip= the blocks to jump past in the input. One genuinely useful property for block devices: dd can lift a chunk from the middle of a file or device, ignoring what comes before and after — skip past, then count off.',
  },
  {
    kind: 'para',
    text: 'Our own benign run: dd if=/dev/zero of=pad.dat bs=1k count=4. The input is the zero character device — a stream of zero bytes with no end. The block size: the k abbreviation buys 1,024 bytes — 2¹⁰ — per block (b would buy 512). The count: four blocks, then stop. The arithmetic is honest and small: 4 × 1,024 = 4,096 bytes of zeros in a new file called pad.dat. The count is not decoration. /dev/zero never ends — and without a brake, dd would pour zeros into the target until the disk space or the CPU time gave out. Keep that number in mind, too: 4,096 bytes is the same order of size that 8.3 will push through a pipe.',
  },
  {
    kind: 'para',
    text: 'Now the joke, named so that it can be disarmed. Change one word: dd if=/dev/zero of=/dev/sdz. The tool is unchanged and does exactly what it did before — read the endless zero stream, write it raw to whatever of= names. But of= now names a disk node — the fictional sdz stands for any real disk you were warned about — and the zeros land on the disk raw. No filesystem consulted. No interpretation. No confirmation. No rescue. Every block on the target is overwritten in order until something stops it. That is the entire joke, and it is funny exactly once, on a machine you do not care about. The disarmament is procedural: before you run dd with a device target, run ls -l on the target — the comma tells you it is a device — and say out loud what you are about to erase.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The standing warning',
    text: 'dd is very powerful, and it is very easy to corrupt files and data on a device with one careless target. When you are not sure what a command will do, write the output to a new regular file first — of=pad.dat, never of=a disk node. The brake is count=. The target is whatever of= names. And the tool will not ask you twice, because it does not ask at all.',
  },
  {
    kind: 'para',
    text: 'The honest uses are the joke’s rehabilitations. Padding a file to an exact size — our pad.dat. Making a zeroed image to hand to a virtual machine. Copying a disk whole: if= names the disk node, of= names a regular file, and the image is a byte-for-byte copy. Benchmarking raw device throughput: time a fixed count of blocks and read the honest number. And wiping a truly disposable disk before it leaves your hands — the one case where of= legitimately names a node. Every use is the same move as the joke; only the target’s identity changes. dd is not evil. It is perfectly honest — which is a different and more dangerous thing.',
  },
  {
    kind: 'heading',
    text: 'Mount, fstab, and the Live Ledger',
  },
  {
    kind: 'para',
    text: 'Return to the opening figure, now with commands. **mount** grafts a filesystem onto the single tree at a mount point. In five-year-old words: a rose bush grows in its own pot, and you tie its stem to the big garden tree, so its flowers hang on the tree — the pot is still the pot, but the tree owns the flowers now. The **mount point** is an ordinary directory — mkdir /backup makes the door — and mount /dev/sdb1 /backup walks the leaf-graft duality: the kernel opens the sd-family node (major 8, its own minor), reads the filesystem that lives on that partition — ext4, say, the journaling ground of ch.7 — and splices that filesystem’s root into the tree at /backup. From that moment, path resolution crosses the seam without changing step: /backup/docs/notes.txt resolves root, backup, docs, notes — the 8.1 walk, with the walker never learning that a filesystem boundary was crossed. That is the entire point of the graft: the tree stays one tree.',
  },
  {
    kind: 'para',
    text: '**umount** is the honest exit. umount /backup does two things in the right order: first the buffered writes flush to the device, then the graft comes out of the tree. After it returns, /backup shows its own contents again — the ordinary, presumably empty directory you started with — and the disk is safe to unplug. The flush order is the safety rule. A filesystem that has not been umounted may still hold writes in kernel buffers, and pulling the device out from under them is how data is lost. The practice-pole rule: umount returns, then the disk leaves.',
  },
  {
    kind: 'para',
    text: 'Every graft worth keeping gets a line in the boot ledger. /etc/fstab records what mounts where with what options, and its fields are an exam favorite. Think of it as the address book the machine reads each morning: who lives where, and how to reach them. Our line: /dev/sdb1 /backup ext4 defaults 0 2 — read left to right: the device (what to mount), the mount point (where), the type (what filesystem), the options (with what options), and two maintenance numbers that close the line (the dump frequency and the check order). At boot the system reads the ledger and performs the grafts before user space needs them. The root filesystem mounts first, because everything else hangs from it; the rest follow the ledger.',
  },
  {
    kind: 'para',
    text: 'Now the honesty that bites. Device names are artifacts of discovery order: the kernel assigns sda, sdb, sdc in the order its drivers meet the disks. Suppose the bench has three disks — sda, sdb, sdc — and sdb dies. You pull it so the machine will boot. The kernel re-enumerates, and the former sdc is now sdb, with no sdc at all. An fstab that names /dev/sdb1 directly now points at the wrong disk or at nothing, and the boot aborts into a maintenance shell. The world’s answer: stop naming the disk, start naming the filesystem. Mount by UUID — the filesystem’s own universally unique identifier — or through the Logical Volume Manager’s stable mappings.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Names are not identities',
    text: 'The kernel names disks by encounter order — useful, immediate, and unstable the moment hardware changes. The stable layers name them by content: the UUID that the filesystem itself carries, and the /dev/disk/by-id symlinks that udev builds from a device’s real-world identity — maker, model, serial. An fstab that mounts by UUID survives a dead disk; an fstab that mounts by sdb does not. It is the same lesson the major-minor split taught at smaller scale: numbers for routing, names for humans, identity for neither.',
  },
  {
    kind: 'para',
    text: 'The live view closes the census. /proc/mounts is the kernel’s own ledger of what is mounted right now — not what fstab promised, but what actually holds. Run mount with no arguments and you get the same census from the command side. The two views can disagree, in the honest direction: mount something by hand, not in fstab, and /proc/mounts shows it while fstab does not. And the census composes — /proc/mounts lists the device machinery itself, because /dev is a grafted filesystem too (devtmpfs, the udev section’s kernel half) and /dev/pts is its own dedicated filesystem. The philosophy is 8.1’s /proc lesson generalized: the kernel keeps a live view of the tree it is actually holding, and the configuration files say what we asked for. Trust the live view when they differ.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Graft a filesystem, read the ledger, detach cleanly.',
    steps: [
      'Take the mount point: mkdir /backup — an ordinary directory; the graft needs a door in the tree before anything can be spliced into it.',
      'Now mount: mount /dev/sdb1 /backup — the kernel opens the sd-family node, reads the ext4 filesystem that lives on that partition, and splices its root at /backup; the opening figure becomes real.',
      'Check with a path: /backup/docs/notes.txt resolves root → backup (the mount point) → docs → notes — the walk crosses from the root filesystem into the grafted one without changing step.',
      'Check the ledger: cat /proc/mounts shows the live line for sdb1 at /backup while it holds; mount run bare prints the same census from the command side.',
      'Now detach: umount /backup — the buffered writes flush to the device first, and only then does the graft come out.',
      'Hence the safety rule: the disk may leave the machine only after umount returns; before that, the flush has not happened.',
    ],
    answer:
      'mount grafts at an ordinary directory; /proc/mounts shows the live graft; umount flushes then detaches — the full walk is mkdir, mount, use, umount.',
  },
  {
    kind: 'heading',
    text: 'udev: /dev Becomes a Live View',
  },
  {
    kind: 'para',
    text: 'One question is still open: who makes the leaves? The old answer was a pile. /dev was a static directory of every device that might ever exist — thousands of nodes for hardware your machine would never see — pre-created and shipped. Each system kept a MAKEDEV program in /dev to create groups of devices by hand. A kernel upgrade that added device kinds meant new major and minor assignments, a hunt for an updated MAKEDEV, and running it before the new hardware could work. The pile grew ungainly. A kernel-space replacement, devfs, tried to build /dev from the devices the kernel supported, but its limitations cleared the ground for the pair that won: udev plus devtmpfs.',
  },
  {
    kind: 'para',
    text: 'The design argument is worth stating, because it is a thesis of this whole book. Device-file management is bookkeeping, and bookkeeping does not belong in the kernel: unnecessary kernel complexity is dangerous, because it is exactly where system instability breeds. But the kernel must keep what only the kernel can do — talking to the hardware. And device files are needed early in boot, before user space is running and before any user-space helper could exist to create those files. So here is the tug-of-war: keep it out of the kernel, yet the kernel needs it first. The rope is settled by splitting the job in two — the next paragraph’s business.',
  },
  {
    kind: 'para',
    text: 'The mechanism, walked as a census. When the kernel detects a device at runtime — **hotplug**, say a USB flash drive arriving — it sends a notification event, a **uevent**, to the user-space daemon **udevd** (on modern systems it runs as systemd-udevd, part of the startup machinery). In five-year-old words: the kernel is the shop worker who sees a new box arrive (hotplug) and calls the news out to the whole shop (the uevent). **devtmpfs**, the kernel-side half, is an in-memory filesystem that creates the device files as the kernel needs them, so the nodes exist early without waiting for user space; it notifies udevd of each arrival. udevd, the user-space half, does not create the node — it finishes it: it loads the uevent’s attributes, parses its rules (defaults in /lib/udev/rules.d, overrides in /etc/udev/rules.d), filters and updates the event, and takes actions — setting permissions, adding symbolic links, notifying other processes that a device is available.',
  },
  {
    kind: 'algorithm',
    title: 'The udevd operation, on every uevent',
    lines: [
      {
        code: 'receive the kernel’s uevent for the device',
        note: 'hotplug: the kernel emits it the moment it sees the hardware arrive',
      },
      {
        code: 'load the attributes: ACTION, DEVNAME, DEVPATH, MAJOR, MINOR',
        note: 'a captured one for the flash disk sde reads MAJOR=8, MINOR=64',
      },
      {
        code: 'parse the rules — /lib/udev/rules.d first, then /etc/udev/rules.d',
        note: 'defaults first; the local overrides come last, so they win',
      },
      {
        code: 'filter the event, update it, act on it',
        note: 'set permissions, add the stable by-id symlinks, notify other processes',
      },
    ],
    note: 'The node itself was already made, kernel-side, by devtmpfs — udevd finishes the job in user space.',
  },
  {
    kind: 'para',
    text: 'A real captured uevent shows the kernel’s own words for a flash-disk event: ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block. This particular one is a change to a device — an arrival reads ACTION=add, with the same field shapes. Every field is a census lesson. The action says what happened. DEVNAME says which node the event concerns. MAJOR=8 is the sd family from the last section’s table. MINOR=64 is this family instance. SUBSYSTEM=block names the block world. The rules then do the interesting part. A storage rule imports the device’s stable identity — maker, model, serial — and a later directive adds the stable symlink: SYMLINK+="disk/by-id/…", which is how entries like /dev/disk/by-id/scsi-SATA_WDC…-part1 → ../../sda1 come to exist. Conditionals (== and !=) test; directives (= and +=) act. The renumbering roulette of the fstab section has its healing layer here.',
  },
  {
    kind: 'para',
    text: '**udevadm** is the tool that makes the machinery inspectable. udevadm info --query=all --name=/dev/sda prints the full dossier: the sysfs device path (P:), the node name (N:), the symlinks udevd placed (S:), and the environment extracted by the rules (E:). udevadm monitor watches uevents arrive live — each message printed twice, once as the kernel emitted it (KERNEL) and once as udevd processed it (UDEV), with filters for kernel-only, udev-only, or the full property set, and subsystem filters such as --subsystem-match=scsi. Plug a flash drive in with the monitor running, and you watch this whole section happen in real time. It is also the reliable finder from the naming census: when you need a device’s name, ask udevd.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk a hotplug arrival to its /dev entry.',
    steps: [
      'Take the arrival: a USB flash drive is plugged in — the kernel’s USB subsystem sees new hardware and registers a disk through the storage layer that speaks the SCSI protocol.',
      'Now the kernel speaks: a uevent goes out with the device’s attributes — for the flash disk sde, a captured one reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block (an arrival reads ACTION=add; the fields keep their shapes).',
      'The node exists at once: devtmpfs, kernel-side and in memory, has /dev/sde up with its major and minor — device files are needed early, and the kernel does not wait for user space.',
      'udevd takes over in user space: it loads the attributes, parses its rules, imports the device’s stable identity, sets permissions, and adds the by-id symlink — the node was made kernel-side, and now it is finished.',
      'Hence the live tree: /dev contains sde, and /dev/disk/by-id/… points at it — the entry exists because the device exists.',
      'Check the philosophy: nothing pre-created this node; /dev is a census of what the kernel actually sees — the same live view that /proc keeps, and 8.1’s census of /proc pays off here.',
    ],
    answer:
      'hotplug → uevent → devtmpfs node (kernel-side, at once) → udevd finishes it (rules, permissions, by-id symlink) → /dev/sde exists because the device does; /dev is built at runtime, not pre-piled.',
    figures: [
      {
        caption: 'The hotplug walk of Illustration 3. A USB arrival becomes a uevent (the captured sde event: ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add with the same fields); devtmpfs makes the node kernel-side at once; udevd finishes it in user space. /dev ends up a live view — the philosophy of /proc.',
        svg: os82UdevFlowSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Step back and read what /dev has become. The static pile listed every device that might ever exist. The live tree lists the devices the kernel actually sees, and it changes as hardware comes and goes — entries arrive with hotplug events and leave when devices do. It is the same philosophy as /proc, 8.1’s live kernel view: the kernel does not keep a description of a make-believe machine. It shows you the real one, now. The strange leaves turn out to be a census taken continuously. The final section closes the ledger and points at the processes waiting behind these doors.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'hotplug',
        def: 'the kernel’s detection of a device arriving (or leaving) at runtime — a USB flash drive plugged in is the canonical arrival',
      },
      {
        term: 'uevent',
        def: 'the kernel’s notification event about a device, carried to udevd with attributes such as ACTION, DEVNAME, MAJOR and MINOR',
      },
      {
        term: 'devtmpfs',
        def: 'the kernel-side, in-memory filesystem that creates device nodes as the kernel needs them — early in boot, without waiting for user space',
      },
      {
        term: 'udev (udevd)',
        def: 'the user-space daemon that receives uevents and finishes the nodes — rules, permissions, stable symlinks, notifications; on modern systems it runs as systemd-udevd',
      },
      {
        term: '/dev/disk/by-id',
        def: 'the stable-name layer udev adds — symlinks named from a device’s real identity (maker, model, serial), which survive the kernel’s renumbering by discovery order',
      },
    ],
  },
]

// ==================== seat 82 — part-os82-c.ts ====================

// ==================== seat 8.2, part c — Devices as Files: the close · the quiz · the exercises ====================
// Figure builder: THE DD PIPELINE (zero device → dd → target; the destructive joke crossed out) — used on the dd exercise’s solution figure in this part.

function os82DdPipelineSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const blocks = [260, 284, 308, 332]
    .map(
      (x) => `<rect x="${x}" y="112" width="16" height="16" fill="#e2e8f0" stroke="#d97706" stroke-width="1"/>
  <text x="${x + 8}" y="124" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>0</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The dd pipeline: /dev/zero, a character device supplying an endless stream of zero bytes, feeds dd through if=; dd moves bs-sized blocks — bs=1k, 1,024 bytes each — and stops after count=4, so 4 times 1,024 is 4,096 bytes; the output goes through of= to the target. The benign target pad.dat, a new regular file, receives exactly 4,096 zero bytes. The crossed-out target is the destructive joke: of=/dev/sdz, the endless zero stream written raw onto a real disk — named and disarmed, never on a real disk." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">dd — the byte mover that never asks</text>
  <rect x="16" y="56" width="160" height="96" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="96" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>/dev/zero</text>
  <text x="96" y="98" text-anchor="middle" font-size="12" fill="#334155" ${halo}>character device —</text>
  <text x="96" y="114" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>an endless stream</text>
  <text x="96" y="130" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>of zero bytes</text>
  <line x1="176" y1="104" x2="200" y2="104" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="206,104 198,100.5 198,107.5" fill="#7c3aed"/>
  <text x="191" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>if=</text>
  <rect x="206" y="44" width="200" height="120" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="306" y="66" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>dd</text>
  <text x="306" y="84" text-anchor="middle" font-size="12" fill="#334155" ${halo}>bs=1k — 1,024 bytes a block</text>
  <text x="306" y="100" text-anchor="middle" font-size="12" fill="#334155" ${halo}>count=4 — stop after four</text>
  ${blocks}
  <text x="306" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>4 × 1,024 = 4,096 bytes</text>
  <line x1="406" y1="104" x2="430" y2="104" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="436,104 428,100.5 428,107.5" fill="#7c3aed"/>
  <text x="421" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>of=</text>
  <rect x="436" y="52" width="308" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="590" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>of=pad.dat — a new regular file</text>
  <text x="590" y="92" text-anchor="middle" font-size="12" fill="#334155" ${halo}>exactly 4,096 zero bytes land — the honest use</text>
  <rect x="436" y="124" width="308" height="64" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="590" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626" ${halo}>of=/dev/sdz — the destructive joke</text>
  <text x="590" y="162" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>the endless zero stream, raw onto a real disk</text>
  <text x="590" y="180" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>named and disarmed — never on a real disk</text>
  <line x1="444" y1="130" x2="736" y2="182" stroke="#dc2626" stroke-width="2" opacity="0.45"/>
  <rect x="16" y="208" width="728" height="76" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="380" y="232" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>dd reads from if= and writes to of=, block after block, with no interpretation at all —</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#7c3aed" ${halo}>the brake is count=, the target is whatever of= names — and the tool asks nothing</text>
  <text x="380" y="276" text-anchor="middle" font-size="12.5" fill="#334155" ${halo}>skip= jumps blocks in the input — dd can lift a chunk from the middle of a device</text>
  </g>
</svg>`
}

export const blocks82c: Block[] = [
  {
    kind: 'heading',
    text: 'Close: Honest Machinery and Repeat Marks',
  },
  {
    kind: 'para',
    text: 'Walk the ledger once more, end to end. A device file is an entry in /dev that looks like a file but routes every read and write to a driver. Block devices serve fixed chunks with random access and buffering (/dev/sda); character devices serve streams with no size and no yesterday (/dev/tty, /dev/null). The node carries a major and a minor where a size would be — major 8 for the sd family, the minor counting instances and partitions, sda1 at 1 and sda2 at 2 — and the comma in ls -l is the tell. dd moves bytes between nodes without asking what they mean — the honest tool whose brake is count= and whose joke is of=/dev/sdz, named and disarmed. mount grafts a filesystem into the single tree at an ordinary directory; /etc/fstab records what mounts where with what options; umount flushes before it detaches; /proc/mounts keeps the live view. And /dev itself is built at runtime from the devices the kernel actually sees — devtmpfs makes the nodes kernel-side, udevd finishes them in user space, and the live tree keeps the same philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines are live for this seat, and two marks repeat year after year. First, block versus character: the leading letter of the mode, then the honest description — indexed random access into buffered chunks earns b; a stream you cannot step back in earns c. Second, the major-minor split: the major names the driver family, the minor names the instance or partition, and sda1 and sda2 differ in minor only. Close behind: the fstab field order (device, mount point, type, options, then the two maintenance numbers), the mount-umount-flush trio, /proc/mounts as the live ledger, and dd’s if-of-bs-count vocabulary. If an exam question shows you a comma where a size should be, it is asking one small question: which number is which?',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Repeat marks for the exam lines',
    text: 'The comma where the size would be, and the letter before the mode — those two marks carry most of this seat’s exam weight. The pair 8, 1 is not a size and not an inode: it is driver 8 (the sd family), instance 1 (partition one of the first disk). A block device is random-access and buffered; a character device is a stream with no size and no re-reading. umount flushes before detaching. /proc/mounts is live; /etc/fstab is a promise. udev builds /dev from what the kernel sees, not from what might exist — the same live-view philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The deeper reading is about honesty, and it is why this chapter opened with devices at all. Every piece of machinery here is exactly what it claims: /dev/null really discards, dd really does not ask, umount really flushes, /dev really is what the kernel sees. The single tree stays single because every participant keeps its promises. And the strange leaves turn out to be the most honest part of the tree — they never pretend to be warehouses. They are doors, and they say so. That is also why the joke works: dd if=/dev/zero of=/dev/sdz is not a trap. It is the truth about dd, told at your expense. Disarm it the way you disarm any truth: by knowing it cold.',
  },
  {
    kind: 'para',
    text: 'The practice pole continues. Lesson 8.3 turns from the doors to the processes holding them: signals — the kernel’s interrupt lines to user space, from the catchable Ctrl-C interrupt to the uncatchable kill — and the local IPC census, where the p of the mode-letter table returns as the pipe behind the shell’s |, alongside the FIFO that names a pipe and the unix domain socket. The 4,096 zero bytes of our pad file will flow again there, through a kernel buffer between two forked children. And 8.4 raises the other pole: Windows prices the same manager problems with drive letters against our single tree, and a central registry against our scattered text files in /etc. Two disciplined answers to the same questions — which is exactly what a comparison is for.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An ls -l line for a partition reads: brw-rw---- 1 root disk 8, 1 Sep 6 08:37 sda1. What is the 8, 1 doing in the place where a regular file shows its size?',
        options: [
          'It is the file’s size — 8 blocks of 1 KB each, printed with a comma for the block count',
          'It is the inode number followed by the link count — how the kernel bookkeeps the entry',
          'It is the device’s bus address — PCI slot 8, function 1 — where the disk physically sits',
          'It is the major and minor device numbers: 8 names the driver family (sd), 1 names the instance (partition one of the first disk)',
          'It is the permission pair — 8 for the owning user’s bits and 1 for the disk group’s bits',
        ],
        answer: 3,
        explain:
          'The correct choice is the one that reads 8, 1 as the major and minor device numbers. A regular file prints its byte size there. A device node prints the pair that routes I/O instead: major 8 names the driver family — sd, the SCSI disks — and minor 1 names the instance, partition one of the first disk. The size reading fails because no size is ever printed there: character devices have no size at all, and the comma — not a unit — is the giveaway. The inode-and-link-count reading fails because the link count is the lone 1 just left of root in the same line, and the inode number never appears in ls -l output. The bus-address reading fails because hardware addresses belong to the kernel’s sysfs paths (the /sys view), not to a directory listing. The permission-pair reading fails because permissions are the mode string itself — brw-rw----, which 8.1’s r=4, w=2, x=1 arithmetic reads as 660 — not the numbers after it.',
      },
      {
        q: '/dev/sda is classified as a block device. What earns it that classification?',
        options: [
          'It is served in fixed-size chunks, its size is fixed and easy to index, so processes get random access to any block — and the kernel buffers it',
          'It can only be read as a stream of characters, one after another, with no way back to what has already passed',
          'It lives under /dev rather than under /sys, so the kernel treats it as storage',
          'It carries a minor number but no major number, unlike a character device',
          'It was created by udev rather than by hand with mknod, which makes it a block node',
        ],
        answer: 0,
        explain:
          'The correct choice is the fixed-chunks one. A block device is addressed in blocks. Its total size is fixed and easy to index, so the kernel gives processes quick random access to any block, and the traffic is buffered. Disks are the canonical family — /dev/sda is the whole first disk. The stream reading is the character device’s story — that is /dev/tty or /dev/null, which have no size and cannot back up to re-read what has passed. The /dev-versus-/sys reading confuses two views of one device: /dev holds the nodes you use, /sys the information you read, and both block and character devices appear in /dev. The no-major reading fails because every device node carries both a major and a minor — the major names the driver, the minor the instance. The udev-versus-mknod reading fails because who created the node has nothing to do with its kind: udev and devtmpfs create block and character nodes alike, and mknod makes either with a b or a c.',
      },
      {
        q: 'The nodes /dev/sda1 and /dev/sda2 differ in exactly one of the two numbers the kernel uses to route I/O to them. Which statement is true?',
        options: [
          'They differ in the major: each partition is served by its own driver',
          'They differ in both: each partition gets a fresh major and a fresh minor',
          'They differ in the major: 8 serves partition one, and a new major serves partition two',
          'They differ in neither: the two partitions share one node and differ only in their names',
          'They differ in the minor: both share major 8 — one sd driver — and the minor tells it which partition, 1 or 2',
        ],
        answer: 4,
        explain:
          'The correct choice is the minor reading. The whole sd family shares major 8 — that number names the one driver that serves every SCSI-speaking disk on the system. The minor distinguishes the instances: sda1 is 8, 1 and sda2 is 8, 2, and the whole first disk sda is 8, 0. The own-driver-per-partition reading fails because the major names a driver family, not a partition: one sd driver serves them all, which is precisely the point of the split. The fresh-major-and-minor reading fails for the same reason — a new major would mean a different driver, and no per-partition driver exists. The 8-then-a-new-major reading fails because the major never moves within a family; the kernel does not hand out majors per partition. The shared-node reading fails because each partition has its own node with its own pair — ls -l lists sda1 and sda2 as separate entries with separate numbers.',
      },
      {
        q: 'What did udev actually change about /dev, compared with the old static pile?',
        options: [
          'It moved the device files from /dev into /sys, so the kernel could reach them faster',
          'It took device I/O out of the kernel: udevd now serves the reads and writes itself, in user space',
          'It made /dev a live view — entries are built at runtime from the devices the kernel actually sees, arriving with hotplug events',
          'It turned every device into a character device, because hotplug events arrive as streams',
          'It abolished the major and minor numbers, replacing them with device names alone',
        ],
        answer: 2,
        explain:
          'The correct choice is the live-view one. The /dev of old was a static pile, pre-created by MAKEDEV — every device that might ever exist, whether or not the machine had it. With udev, and devtmpfs on the kernel side, /dev is built dynamically at runtime from the devices the kernel actually sees. A hotplug arrival becomes a uevent, the entry appears, and /dev becomes the same kind of live census that /proc is for processes. The moved-to-/sys reading fails because the two views coexist: /dev holds the nodes you use, /sys the information you read. The user-space-I/O reading fails because udevd never serves device reads and writes — drivers stay in the kernel; udevd manages the entries, their permissions and their stable symlinks. The all-character reading fails because block-or-character is a property of the device, not of how its node was created — disks stay block devices. The abolished-numbers reading fails because the major/minor pair is exactly what udevd stamps into the nodes it handles; the numbers route I/O and remain.',
      },
      {
        q: 'Why is dd if=/dev/zero of=/dev/sdz called the classic destructive joke?',
        options: [
          'Because /dev/zero never ends, so the command hangs forever and eats CPU until someone intervenes',
          'Because dd moves bytes without ever asking what they mean — an endless stream of zeros lands raw on whatever of= names',
          'Because dd writes to the terminal by default, so the zeros flood the screen instead of a disk',
          'Because /dev/sdz is a character device and rejects raw writes from a block tool like dd',
          'Because dd asks for confirmation, and the joke is that users always mistype the target name',
        ],
        answer: 1,
        explain:
          'The correct choice is the no-questions one. dd’s whole design is honest byte-moving: read from if=, write to of=, block after block, with no interpretation and no confirmation. /dev/zero supplies an endless stream of zero bytes. Pointed at a real disk’s node, dd overwrites it raw — hence the joke’s target name, sdz, the disk you were warned about, and hence the standing rule: never on a real disk. The hangs-forever reading fails because the danger is not a hang — count= bounds the copy and the destruction still completes; without a count the waste is real but incidental. The floods-the-terminal reading fails because dd’s default output is the standard output, and here of= names the target explicitly, so nothing reaches the screen. The character-device rejection reading fails twice over: a disk node is a block device, and character devices accept writes fine — /dev/null accepts everything. The confirmation reading fails because dd never asks — that is exactly its honesty: no prompt, no rescue, no interpretation.',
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
            q: 'The census read. Take the line: crw-rw-rw- 1 root root 1, 3 Sep 6 08:37 null. Classify the entry, name the two numbers, and say what happens to bytes written to it.',
            solution: [
              'Take the first character of the mode: c — the node is a character device, the stream kind: no size, and no way back to re-read what has passed.',
              'Now read the mode with 8.1’s arithmetic: rw- for user (4+2=6), rw- for group (6), rw- for others (6) — permission 666, the wide-open sink, owner root and group root.',
              'Check the place where a size would be: 1, 3 — major 1, minor 3. The major routes to the driver family that serves this node; the minor picks out this instance, the null device.',
              'So write to it — a redirected line like echo cleanup done > /dev/null hands the bytes to that driver, with the kernel bypassing its usual file operations.',
              'Hence the result: the driver accepts every byte and throws it away; the write succeeds and the data is gone — the sink by design.',
            ],
            answer:
              'A character device (the leading c), permission 666, major 1 with minor 3 — the null sink: writes succeed and the bytes are discarded.',
          },
          {
            q: 'Classify each entry and defend the classification in one clause: /dev/sda, /dev/tty, /dev/zero.',
            solution: [
              'Take /dev/sda: a disk — the fixed-chunk, random-access, kernel-buffered kind — so a block device, and its partitions sda1 and sda2 are nodes of their own in the same family, major 8.',
              'Now /dev/tty: a terminal — the stream kind, characters in and out, no size, no re-reading — so a character device; specifically the controlling terminal of the current process.',
              'Check /dev/zero: an endless supply of zero bytes on demand — a stream with no size, so a character device, the source that dd drinks from.',
              'Hence the one-line rule: if the honest description is random access into indexed chunks, it is a block device; if it is a stream you cannot step back in, it is a character device.',
            ],
            answer:
              '/dev/sda is a block device (fixed chunks, random access, buffered); /dev/tty and /dev/zero are character devices (streams: the controlling terminal; the endless zeros).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The sd family on the lab bench: /dev/sda is 8, 0; /dev/sda1 is 8, 1; /dev/sda2 is 8, 2. A write is aimed at /dev/sda2. Walk the routing, and say which number sda1 and sda2 differ in — and what each number names.',
            solution: [
              'Take the target’s pair: sda2 carries major 8, minor 2 — the same family as its parent disk and its sibling partition.',
              'So the kernel reads the major first: 8 — the sd (SCSI-disk) family, the one driver that serves every node whose major is 8.',
              'Now the dispatch lands in that driver, which reads the minor: 2 — the second partition of the first disk.',
              'Check the sibling: sda1 carries 8, 1 — same major, minor 1 — so the two partitions differ in minor only: 1 versus 2.',
              'Hence the split of labor: the major answers who serves (the driver), the minor answers which one (the instance or partition) — two numbers, two questions.',
            ],
            answer:
              'The kernel dispatches on major 8 to the sd driver; the driver sorts on minor — sda1 is minor 1, sda2 is minor 2; the partitions differ in minor only, because the major names the driver and the minor names the instance.',
          },
          {
            q: 'Our padding run: dd if=/dev/zero of=pad.dat bs=1k count=4. How many bytes land in pad.dat, why does the copy stop at all, and what does the same command become if of= names a disk node?',
            solution: [
              'Take the block size: bs=1k — the k abbreviation buys 1,024 bytes per block (b would buy 512).',
              'So the arithmetic is fixed: four blocks of 1,024 bytes each — 4 × 1,024 = 4,096 bytes of zeros.',
              'Now the brake: /dev/zero is a character device whose stream never ends, so count=4 is what stops the copy — without it, dd would pour zeros into the target until the disk space or the CPU time gave out.',
              'Check the target: of=pad.dat names a regular file, so the 4,096 zero bytes land in a new file — the honest use (padding, zeroed images, raw benchmarks).',
              'Hence the danger: change of= to a disk node — the joke’s of=/dev/sdz — and the same honest byte-mover writes those zeros raw onto the disk, with no interpretation, no confirmation and no rescue.',
              'So the standing rule: name the joke to disarm it — check the node with ls -l (the comma tells you it is a device) before you let of= anywhere near one.',
            ],
            answer:
              '4,096 bytes (4 × 1,024); count= is the brake on an endless stream; aimed at a disk node, the same command is the destructive joke — never on a real disk.',
            figures: [
              {
                caption: 'The dd pipeline of this exercise: /dev/zero supplies an endless zero stream; dd moves bs-sized blocks, count of them, from if= to of= without interpretation. The benign target pad.dat receives exactly 4,096 bytes; the crossed-out target is the joke’s disk node — named, and refused.',
                svg: os82DdPipelineSvg(),
              },
            ],
          },
          {
            q: 'The boot ledger. An fstab line reads: /dev/sdb1 /backup ext4 defaults 0 2. Name the six fields in order, then walk what happens from boot to a clean detach.',
            solution: [
              'Take the line field by field: the device (/dev/sdb1 — what to mount), the mount point (/backup — where), the type (ext4 — what filesystem), the options (defaults — with what options), and two maintenance numbers closing the line (the dump frequency and the check order).',
              'So at boot the system reads the ledger and grafts the filesystem that lives on sdb1 into the single tree at /backup — an ordinary directory becomes the grafted filesystem’s door, and the root filesystem mounted first because everything hangs from it.',
              'Now check a path: /backup/docs/notes.txt resolves root → backup (the mount point) → docs → notes — the walk crosses the filesystem boundary without changing step.',
              'Then the live view: while it holds, cat /proc/mounts shows the sdb1 line — the kernel’s own census of the graft (mount run bare prints the same from the command side).',
              'Now the detach: umount /backup — the buffered writes flush to the device first, and only then does the graft come out.',
              'Hence the safety rule: the disk may leave the machine only after umount returns; before that, the flush has not happened.',
            ],
            answer:
              'Fields: device, mount point, type, options, then the two maintenance numbers; boot grafts sdb1’s filesystem at /backup; umount /backup flushes the buffers, then detaches — and only then may the disk leave.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design question. Why did /dev move from MAKEDEV’s static pile to the udev-plus-devtmpfs pair? Walk a USB flash drive’s arrival through the new machinery, and name the boot-time problem that forced the split.',
            solution: [
              'Take the old world: /dev was a static pile — every device that might ever exist, pre-created by MAKEDEV and refreshed by hand at every kernel upgrade that added device kinds.',
              'So two pressures built: the pile grew ungainly (nodes for hardware the machine never had), and keeping the work in the kernel would add dangerous complexity — unnecessary kernel code is where instability breeds.',
              'Now the natural answer — do it all in user space — stumbles on boot: device files are needed early, before user space is running, so a pure user-space daemon cannot create the very nodes the boot needs.',
              'Hence the split: devtmpfs (kernel-side, in memory) creates the nodes as the kernel finds the devices; udevd (user-side, running as systemd-udevd on modern systems) receives each uevent, applies its rules, sets permissions, adds the stable by-id symlinks, and notifies other processes.',
              'Check it on a live arrival: plug in the flash drive → the kernel sees it and emits a uevent (a captured one for the flash disk sde reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add) → devtmpfs has the node up at once → udevd finishes it.',
              'Hence the philosophy lands: /dev becomes a live view of what the kernel actually sees — the same census of the present that /proc keeps — and the stable by-id layer heals the renumbering roulette that discovery-order naming inflicts.',
            ],
            answer:
              'The static pile could not scale, and kernel-side management was dangerous — but pure user-space management could not boot. So devtmpfs makes the nodes kernel-side and udevd finishes them user-side; /dev ends up a live view built from hotplug events.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 83 — part-os83-a.ts ====================

// ==================== seat 8.3, part a — Signals and the Local IPC Census: the opening + the signal census ====================
// Figure builder: THE SIGNAL LEDGER (used in this part; self-contained, no cross-file imports).

function os83SignalLedgerSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cards: { n: string; name: string; l1: string; l2: string; def: string; tag: string; red: boolean }[] = [
    { n: '2', name: 'SIGINT', l1: 'the Ctrl-C interrupt', l2: 'the terminal’s ask', def: 'default: terminate', tag: 'catchable', red: false },
    { n: '9', name: 'SIGKILL', l1: 'the uncatchable kill', l2: 'the OS’s last word', def: 'no handler is consulted', tag: 'uncatchable', red: true },
    { n: '15', name: 'SIGTERM', l1: 'the polite default', l2: 'of kill(1)', def: 'default: terminate', tag: 'catchable', red: false },
    { n: '18', name: 'SIGCONT', l1: 'resume the stopped', l2: 'half of the pair', def: 'default: continue', tag: 'catchable', red: false },
    { n: '19', name: 'SIGSTOP', l1: 'stop the running', l2: 'the other half', def: 'default: stop', tag: 'uncatchable', red: true },
  ]
  const cardSvg = cards
    .map((c, i) => {
      const x = 24 + i * 146
      const cx = x + 68
      const edge = c.red ? '#dc2626' : '#2563eb'
      return `<rect x="${x}" y="44" width="136" height="200" rx="10" fill="#e2e8f0" stroke="${edge}" stroke-width="1.6"/>
  <rect x="${cx - 26}" y="58" width="52" height="34" rx="8" fill="${edge}"/>
  <text x="${cx}" y="81" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff" ${F}>${c.n}</text>
  <text x="${cx}" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${c.name}</text>
  <text x="${cx}" y="132" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${c.l1}</text>
  <text x="${cx}" y="147" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>${c.l2}</text>
  <line x1="${x + 16}" y1="158" x2="${x + 120}" y2="158" stroke="#94a3b8" stroke-width="1"/>
  <rect x="${cx - 52}" y="168" width="104" height="22" rx="11" fill="${edge}"/>
  <text x="${cx}" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${c.tag}</text>
  <text x="${cx}" y="206" text-anchor="middle" font-size="10" fill="#334155" ${halo} ${F}>${c.def}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 366" role="img" aria-label="The signal ledger: five cards. 2 SIGINT, the Ctrl-C interrupt, the terminal’s ask, catchable, default terminate. 9 SIGKILL, the uncatchable kill, the operating system’s last word, uncatchable, no handler is consulted. 15 SIGTERM, the polite default of kill(1), catchable, default terminate. 18 SIGCONT, resume the stopped, catchable, default continue. 19 SIGSTOP, stop the running, uncatchable, default stop. A bottom strip: the keyboard kin — Ctrl-C sends 2, Ctrl-Z sends SIGTSTP the catchable cousin of 19; the terminal asks through the catchable cousins while the kernel’s own 9 and 19 never ask, they act; kill(1) with no number sends 15, the polite ask a process may catch, answer, and then exit." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SIGNAL LEDGER — FIVE NUMBERS TO KNOW COLD</text>
  ${cardSvg}
  <rect x="24" y="262" width="712" height="88" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="380" y="284" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>the keyboard kin — Ctrl-C sends 2; Ctrl-Z sends SIGTSTP, the catchable cousin of 19</text>
  <text x="380" y="306" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the terminal ASKS through the catchable cousins; the kernel’s own 9 and 19 never ask — they act</text>
  <text x="380" y="328" text-anchor="middle" font-size="10.5" fill="#334155" ${F}>kill(1) with no number sends 15 — the polite ask a process may catch, answer, and then exit</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'os-devices-as-files',
  number: '8.2',
  title: 'Devices as Files',
  concepts: ['the device-file census: reads and writes routed to drivers', 'block devices against character devices', 'the major-minor census: major 8 the sd family, the minor the instance', 'the dd honesty: the byte mover that never asks', 'mount and fstab: the graft and the ledger', 'udev: the dynamic /dev built from hotplug events'],
  objectives: ['explain the everything-is-a-file answer to hardware access', 'distinguish block from character devices by their access shape', 'read an ls -l device line and name the driver and instance', 'explain dd power and disarm the destructive joke', 'read an fstab line and walk a mount', 'explain why udev builds /dev dynamically'],
  prerequisites: ['os-hierarchy-and-shell-lever', 'os-the-manager-layer-and-its-illusions'],
  sources: ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}

