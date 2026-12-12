import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.2, part c — Devices as Files: the close · the quiz · the exercises ====================
// Figure builder: THE DD PIPELINE (zero device → dd → target; the destructive joke crossed out) — used on the dd exercise’s solution figure in this part.

function os82DdPipelineSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const blocks = [260, 284, 308, 332]
    .map(
      (x) => `<rect x="${x}" y="112" width="16" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="${x + 8}" y="124" text-anchor="middle" font-size="12" fill="#166534" ${halo}>0</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The dd pipeline: /dev/zero, a character device supplying an endless stream of zero bytes, feeds dd through if=; dd moves bs-sized blocks — bs=1k, 1,024 bytes each — and stops after count=4, so 4 times 1,024 is 4,096 bytes; the output goes through of= to the target. The benign target pad.dat, a new regular file, receives exactly 4,096 zero bytes. The crossed-out target is the destructive joke: of=/dev/sdz, the endless zero stream written raw onto a real disk — named and disarmed, never on a real disk." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#166534">dd — the byte mover that never asks</text>
  <rect x="16" y="56" width="160" height="96" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="96" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>/dev/zero</text>
  <text x="96" y="98" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>character device —</text>
  <text x="96" y="114" text-anchor="middle" font-size="12" fill="#166534" ${halo}>an endless stream</text>
  <text x="96" y="130" text-anchor="middle" font-size="12" fill="#166534" ${halo}>of zero bytes</text>
  <line x1="176" y1="104" x2="200" y2="104" stroke="#ea580c" stroke-width="2"/>
  <polygon points="206,104 198,100.5 198,107.5" fill="#ea580c"/>
  <text x="191" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>if=</text>
  <rect x="206" y="44" width="200" height="120" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="306" y="66" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>dd</text>
  <text x="306" y="84" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>bs=1k — 1,024 bytes a block</text>
  <text x="306" y="100" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>count=4 — stop after four</text>
  ${blocks}
  <text x="306" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo}>4 × 1,024 = 4,096 bytes</text>
  <line x1="406" y1="104" x2="430" y2="104" stroke="#ea580c" stroke-width="2"/>
  <polygon points="436,104 428,100.5 428,107.5" fill="#ea580c"/>
  <text x="421" y="92" text-anchor="middle" font-size="12" fill="#d97706" ${halo}>of=</text>
  <rect x="436" y="52" width="308" height="52" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="590" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>of=pad.dat — a new regular file</text>
  <text x="590" y="92" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>exactly 4,096 zero bytes land — the honest use</text>
  <rect x="436" y="124" width="308" height="64" rx="6" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>
  <text x="590" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626" ${halo}>of=/dev/sdz — the destructive joke</text>
  <text x="590" y="162" text-anchor="middle" font-size="12" fill="#166534" ${halo}>the endless zero stream, raw onto a real disk</text>
  <text x="590" y="180" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>named and disarmed — never on a real disk</text>
  <line x1="444" y1="130" x2="736" y2="182" stroke="#dc2626" stroke-width="2" opacity="0.45"/>
  <rect x="16" y="208" width="728" height="76" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="380" y="232" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>dd reads from if= and writes to of=, block after block, with no interpretation at all —</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#ea580c" ${halo}>the brake is count=, the target is whatever of= names — and the tool asks nothing</text>
  <text x="380" y="276" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>skip= jumps blocks in the input — dd can lift a chunk from the middle of a device</text>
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
    text: 'Walk the ledger once more, end to end. A device file is an entry in /dev that looks like a file but routes every read and write to a driver: block devices serve fixed chunks with random access and buffering (/dev/sda), character devices serve streams with no size and no yesterday (/dev/tty, /dev/null). The node carries a major and a minor where a size would be — major 8 for the sd family, the minor counting instances and partitions, sda1 at 1 and sda2 at 2, and the comma in ls -l is the tell. dd moves bytes between nodes without asking what they mean — the honest tool whose brake is count= and whose joke is of=/dev/sdz, named and disarmed. mount grafts a filesystem into the single tree at an ordinary directory; /etc/fstab records what mounts where with what options; umount flushes before it detaches; /proc/mounts keeps the live view. And /dev itself is built at runtime from the devices the kernel actually sees — devtmpfs makes the nodes kernel-side, udevd finishes them in user space, and the live tree keeps the same philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines are live for this seat, and two marks repeat year after year. First, block versus character: the leading letter of the mode, then the honest description — indexed random access into buffered chunks earns b, a stream you cannot step back in earns c. Second, the major-minor split: the major names the driver family, the minor names the instance or partition, and sda1 and sda2 differ in minor only. Close behind: the fstab field order (device, mount point, type, options, then the two maintenance numbers), the mount-umount-flush trio, /proc/mounts as the live ledger, and dd’s if-of-bs-count vocabulary. If an exam question shows you a comma where a size should be, it is asking you which number is which.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Repeat marks for the exam lines',
    text: 'The comma where the size would be, and the letter before the mode — those two marks carry most of this seat’s exam weight. The pair 8, 1 is not a size and not an inode: it is driver 8 (the sd family), instance 1 (partition one of the first disk). A block device is random-access and buffered; a character device is a stream with no size and no re-reading. umount flushes before detaching. /proc/mounts is live; /etc/fstab is a promise. udev builds /dev from what the kernel sees, not from what might exist — the same live-view philosophy as /proc.',
  },
  {
    kind: 'para',
    text: 'The deeper reading is about honesty, and it is why this chapter opened with devices at all. Every piece of machinery here is exactly what it claims: /dev/null really discards, dd really does not ask, umount really flushes, /dev really is what the kernel sees. The single tree stays single because every participant keeps its promises, and the strange leaves turn out to be the most honest part of the tree — they never pretend to be warehouses; they are doors, and they say so. That is also why the joke works: dd if=/dev/zero of=/dev/sdz is not a trap, it is the truth about dd, told at your expense. Disarm it the way you disarm any truth: by knowing it cold.',
  },
  {
    kind: 'para',
    text: 'The practice pole continues. Lesson 8.3 turns from the doors to the processes holding them: signals — the kernel’s interrupt lines to user space, from the catchable Ctrl-C interrupt to the uncatchable kill — and the local IPC census, where the p of the mode-letter table returns as the pipe behind the shell’s |, alongside the FIFO that names a pipe and the unix domain socket. The 4,096 zero bytes of our pad file will flow again there, through a kernel buffer between two forked children. And 8.4 raises the other pole: Windows prices the same manager problems with drive letters against our single tree, and a central registry against our scattered text files in /etc — two disciplined answers to the same questions, which is exactly what a comparison is for.',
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
          'The correct choice is the one that reads 8, 1 as the major and minor device numbers. Where a regular file prints its byte size, a device node prints the pair that routes I/O: major 8 names the driver family — sd, the SCSI disks — and minor 1 names the instance, partition one of the first disk. The size interpretation fails because no size is ever printed there: character devices have no size at all, and the comma — not a unit — is the giveaway. The inode-and-link-count reading fails because the link count is the lone 1 just left of root in the same line, and the inode number never appears in ls -l output. The bus-address reading fails because hardware addresses belong to the kernel’s sysfs paths (the /sys view), not to a directory listing. The permission-pair reading fails because permissions are the mode string itself — brw-rw----, which 8.1’s r=4, w=2, x=1 arithmetic reads as 660 — not the numbers after it.',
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
          'The correct choice is the fixed-chunks one: a block device is addressed in blocks, its total size is fixed and easy to index, so the kernel gives processes quick random access to any block, and the traffic is buffered. Disks are the canonical family — /dev/sda is the whole first disk. The stream reading is the character device’s story — that is /dev/tty or /dev/null, which have no size and cannot back up to re-read what has passed. The /dev-versus-/sys reading confuses two views of one device: /dev holds the nodes you use, /sys the information you read, and both block and character devices appear in /dev. The no-major reading fails because every device node carries both a major and a minor — the major names the driver, the minor the instance. The udev-versus-mknod reading fails because who created the node has nothing to do with its kind: udev and devtmpfs create block and character nodes alike, and mknod makes either with a b or a c.',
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
          'The correct choice is the minor reading. The whole sd family shares major 8 — that number names the one driver that serves every SCSI-speaking disk on the system — while the minor distinguishes the instances: sda1 is 8, 1 and sda2 is 8, 2, and the whole first disk sda is 8, 0. The own-driver-per-partition reading fails because the major names a driver family, not a partition: one sd driver serves them all, which is precisely the point of the split. The fresh-major-and-minor reading fails for the same reason — a new major would mean a different driver, and no per-partition driver exists. The 8-then-a-new-major reading fails because the major never moves within a family; the kernel does not hand out majors per partition. The shared-node reading fails because each partition has its own node with its own pair — ls -l lists sda1 and sda2 as separate entries with separate numbers.',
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
          'The correct choice is the live-view one. The /dev of old was a static pile, pre-created by MAKEDEV — every device that might ever exist, whether or not the machine had it. With udev, and devtmpfs on the kernel side, /dev is built dynamically at runtime from the devices the kernel actually sees: a hotplug arrival becomes a uevent, the entry appears, and /dev becomes the same kind of live census that /proc is for processes. The moved-to-/sys reading fails because the two views coexist: /dev holds the nodes you use, /sys the information you read. The user-space-I/O reading fails because udevd never serves device reads and writes — drivers stay in the kernel; udevd manages the entries, their permissions and their stable symlinks. The all-character reading fails because block-or-character is a property of the device, not of how its node was created — disks stay block devices. The abolished-numbers reading fails because the major/minor pair is exactly what udevd stamps into the nodes it handles; the numbers route I/O and remain.',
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
          'The correct choice is the no-questions one. dd’s whole design is honest byte-moving: read from if=, write to of=, block after block, with no interpretation and no confirmation. /dev/zero supplies an endless stream of zero bytes; pointed at a real disk’s node, dd overwrites it raw — hence the joke’s target name, sdz, the disk you were warned about, and hence the standing rule: never on a real disk. The hangs-forever reading fails because the danger is not a hang — count= bounds the copy and the destruction still completes; without a count the waste is real but incidental. The floods-the-terminal reading fails because dd’s default output is the standard output, and here of= names the target explicitly, so nothing reaches the screen. The character-device rejection reading fails twice over: a disk node is a block device, and character devices accept writes fine — /dev/null accepts everything. The confirmation reading fails because dd never asks — that is exactly its honesty: no prompt, no rescue, no interpretation.',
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
