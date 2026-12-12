import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.2, part b — Devices as Files: major/minor · dd · mount and fstab · udev ====================
// Figure builders: THE MAJOR/MINOR TABLE (the sd family, body figure) + THE UDEV FLOW (hotplug to /dev entry, Illustration 3’s solution figure) — both used in this part.

function os82MajorMinorSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const row = (y: number, node: string, minor: string, names: string): string =>
    `<text x="93" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>${node}</text>
  <text x="205" y="${y}" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>block</text>
  <text x="300" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo}>8</text>
  <text x="380" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>${minor}</text>
  <text x="552" y="${y}" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>${names}</text>`
  const hop = (x: number, l1: string, l2: string, stroke: string): string =>
    `<rect x="${x}" y="244" width="156" height="40" rx="6" fill="#fef3c7" stroke="${stroke}" stroke-width="1.3"/>
  <text x="${x + 78}" y="261" text-anchor="middle" font-size="12" fill="#166534" ${halo}>${l1}</text>
  <text x="${x + 78}" y="277" text-anchor="middle" font-size="12" fill="#166534" ${halo}>${l2}</text>`
  return `<svg viewBox="0 0 720 340" role="img" aria-label="The sd family’s number table: sda block 8 0 the whole first disk; sda1 block 8 1 partition one of the first disk; sda2 block 8 2 partition two of the first disk. The major never moves — 8 is the one sd driver serving every node; the minor counts the instances. Below, the routing of a write to /dev/sda2: the node, then the kernel reads the major 8, then the sd driver takes the request, then the driver reads the minor 2 and serves partition two. Two numbers, two questions: who serves, which one." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="360" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#166534">The sd family — one major, many minors</text>
  <rect x="36" y="48" width="648" height="28" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>
  <text x="93" y="67" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>node in /dev</text>
  <text x="205" y="67" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>kind</text>
  <text x="300" y="67" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>major</text>
  <text x="380" y="67" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>minor</text>
  <text x="552" y="67" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>what the minor names</text>
  ${row(95, 'sda', '0', 'the whole first disk')}
  ${row(125, 'sda1', '1', 'partition one of the first disk')}
  ${row(155, 'sda2', '2', 'partition two of the first disk')}
  <rect x="36" y="48" width="648" height="118" fill="none" stroke="#fcd34d" stroke-width="1.2"/>
  <line x1="150" y1="76" x2="150" y2="166" stroke="#fcd34d" stroke-width="1"/>
  <line x1="260" y1="76" x2="260" y2="166" stroke="#fcd34d" stroke-width="1"/>
  <line x1="340" y1="76" x2="340" y2="166" stroke="#fcd34d" stroke-width="1"/>
  <line x1="420" y1="76" x2="420" y2="166" stroke="#fcd34d" stroke-width="1"/>
  <line x1="36" y1="106" x2="684" y2="106" stroke="#fcd34d" stroke-width="1"/>
  <line x1="36" y1="136" x2="684" y2="136" stroke="#fcd34d" stroke-width="1"/>
  <line x1="260" y1="174" x2="340" y2="174" stroke="#ea580c" stroke-width="2"/>
  <line x1="340" y1="174" x2="420" y2="174" stroke="#d97706" stroke-width="2"/>
  <text x="360" y="196" text-anchor="middle" font-size="12.5" fill="#ea580c" ${halo}>the major never moves — 8 is the one driver (the sd family) serving every node</text>
  <text x="360" y="214" text-anchor="middle" font-size="12.5" fill="#d97706" ${halo}>the minor counts the family’s instances — 0, 1, 2: the disk, then its partitions</text>
  ${hop(16, 'a write lands on', 'the node /dev/sda2', '#16a34a')}
  ${hop(196, 'the kernel reads', 'the major: 8', '#d97706')}
  ${hop(376, 'the sd driver', 'takes the request', '#d97706')}
  ${hop(556, 'the driver reads', 'minor 2 — partition two', '#ea580c')}
  <line x1="172" y1="264" x2="188" y2="264" stroke="#ea580c" stroke-width="2"/>
  <polygon points="196,264 188,260.5 188,267.5" fill="#ea580c"/>
  <line x1="352" y1="264" x2="368" y2="264" stroke="#ea580c" stroke-width="2"/>
  <polygon points="376,264 368,260.5 368,267.5" fill="#ea580c"/>
  <line x1="532" y1="264" x2="548" y2="264" stroke="#ea580c" stroke-width="2"/>
  <polygon points="556,264 548,260.5 548,267.5" fill="#ea580c"/>
  <text x="360" y="314" text-anchor="middle" font-size="12.5" fill="#0f766e">two numbers, two questions — who serves (the major), which one (the minor)</text>
  </g>
</svg>`
}

function os82UdevFlowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 320" role="img" aria-label="A hotplug arrival, from event to /dev entry: a USB flash drive is plugged in; the kernel emits a uevent (a captured one for the flash disk sde reads ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block — an arrival reads ACTION=add with the same field shapes); devtmpfs, kernel-side, makes the node at once in memory; udevd, user-side, loads the attributes, parses rules, sets permissions, links. /dev now shows the live entry sde (8, 64) plus the stable by-id symlink — a census of what the kernel actually sees, like /proc." xmlns="http://www.w3.org/2000/svg">
  <g ${F}>
  <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#166534">A hotplug arrival — from event to /dev entry</text>
  <rect x="16" y="52" width="150" height="88" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.3"/>
  <text x="91" y="74" text-anchor="middle" font-size="12" fill="#166534" ${halo}>a USB flash drive</text>
  <text x="91" y="90" text-anchor="middle" font-size="12" fill="#166534" ${halo}>is plugged in —</text>
  <text x="91" y="106" text-anchor="middle" font-size="12" fill="#166534" ${halo}>hotplug: the kernel</text>
  <text x="91" y="122" text-anchor="middle" font-size="12" fill="#166534" ${halo}>sees new hardware</text>
  <line x1="166" y1="96" x2="190" y2="96" stroke="#ea580c" stroke-width="2"/>
  <polygon points="196,96 188,92.5 188,99.5" fill="#ea580c"/>
  <rect x="196" y="52" width="180" height="88" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="286" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>the kernel emits a uevent</text>
  <text x="286" y="92" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>ACTION=change</text>
  <text x="286" y="106" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>DEVNAME=sde</text>
  <text x="286" y="120" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>MAJOR=8 MINOR=64</text>
  <text x="286" y="134" text-anchor="middle" font-size="12" fill="#0f766e" ${halo}>SUBSYSTEM=block</text>
  <line x1="376" y1="96" x2="400" y2="96" stroke="#ea580c" stroke-width="2"/>
  <polygon points="406,96 398,92.5 398,99.5" fill="#ea580c"/>
  <rect x="406" y="52" width="164" height="88" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="488" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>devtmpfs, kernel-side</text>
  <text x="488" y="92" text-anchor="middle" font-size="12" fill="#166534" ${halo}>makes the node at once</text>
  <text x="488" y="108" text-anchor="middle" font-size="12" fill="#166534" ${halo}>in memory — no waiting</text>
  <text x="488" y="124" text-anchor="middle" font-size="12" fill="#65a30d" ${halo}>for user space</text>
  <line x1="570" y1="96" x2="594" y2="96" stroke="#ea580c" stroke-width="2"/>
  <polygon points="600,96 592,92.5 592,99.5" fill="#ea580c"/>
  <rect x="600" y="52" width="144" height="88" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/>
  <text x="672" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>udevd, user-side</text>
  <text x="672" y="90" text-anchor="middle" font-size="12" fill="#166534" ${halo}>loads the attributes,</text>
  <text x="672" y="106" text-anchor="middle" font-size="12" fill="#166534" ${halo}>parses rules, sets</text>
  <text x="672" y="122" text-anchor="middle" font-size="12" fill="#166534" ${halo}>permissions, links</text>
  <rect x="16" y="170" width="728" height="66" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="380" y="194" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>/dev now shows the live entry: sde (8, 64), plus the stable symlink /dev/disk/by-id/… → sde</text>
  <text x="380" y="216" text-anchor="middle" font-size="12.5" fill="#0f766e" ${halo}>nothing pre-created this node — /dev is a census of what the kernel actually sees, like /proc</text>
  <text x="380" y="254" text-anchor="middle" font-size="12.5" fill="#d97706">the /dev of old was a static pile — every device that might ever exist, pre-created by MAKEDEV</text>
  <text x="380" y="274" text-anchor="middle" font-size="12.5" fill="#0f766e">the live tree tracks arrivals with hotplug events — and updates again when devices leave</text>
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
    text: 'Every device node carries two numbers where the size would be, and they divide the routing labor exactly. The major number names the driver — which kernel code will serve the I/O. The minor number names the instance — which particular device, or which partition, of that driver’s family. For the sd family — the SCSI disks, a family that swallows SATA disks (they reach the kernel through a translation layer and end up speaking SCSI commands) and USB storage (which speaks the protocol directly) — the major is 8. So /dev/sda is 8, 0: the sd driver, instance zero, the whole first disk. Its partitions follow: /dev/sda1 is 8, 1 and /dev/sda2 is 8, 2 — one driver, three doors, three minors. Similar devices share the major: two hard-disk partitions like sda3 and sdb1 are both served by the same family driver through the same number.',
  },
  {
    kind: 'figure',
    caption: 'The sd family’s number ledger. The major column never moves — 8 names the one sd driver that serves every node in the family — while the minor column counts: 0 the whole first disk (sda), 1 its first partition (sda1), 2 its second (sda2). Below, a write to /dev/sda2 is routed in two hops: the kernel reads the major and dispatches to the sd driver; the driver reads the minor and serves partition two. Two numbers, two questions: who serves, and which one.',
    svg: os82MajorMinorSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the routing once, slowly, because it is a repeat mark on the exam lines. A process writes to /dev/sda2. The kernel reads the node’s major — 8 — and dispatches the request to the sd driver, the code registered against major 8. The driver reads the minor — 2 — and serves the second partition of the first disk. The kernel never asks which disk; that is the driver’s question, answered by the minor. The split of labor is the design: register drivers by number, enumerate instances by number, and a two-number name routes any request in the system to exactly one driver serving exactly one device.',
  },
  {
    kind: 'para',
    text: 'The numbers are visible from more windows than ls. /proc/devices lists every driver family the system currently has drivers for — character devices in one census, block devices in another, each line a number and a name, and the number is the major. In sysfs — the kernel’s information view under /sys — each device’s directory holds a dev file whose contents are the pair: read it for the first disk and it prints 8:0. And the numbers are the one thing you must know to make a node by hand: mknod /dev/sda1 b 8 1 creates a block node named sda1 with major 8 and minor 1 — the command our ancestors ran after every kernel upgrade that grew new device kinds. On any modern system you never make nodes by hand; the udev section explains who does. But the census is unchanged: two numbers per node, and they are the routing.',
  },
  {
    kind: 'para',
    text: 'The names themselves follow family patterns, and the practice pole keeps the census. sd* is the SCSI-disk family — major 8. sr* are the optical drives, read-only nodes; their write path goes through the generic sg devices. nvme* names solid-state storage on the NVMe interface. The tty family serves terminals: /dev/tty the controlling terminal of the current process, tty1 the first virtual console, pts/0 the first pseudoterminal — a terminal emulated in software, which is what your shell window actually is. And the serial world: ttyS0 is the first serial port, the one Windows calls COM1.',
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
    text: 'How do you find the name of a device in the first place? The practice pole keeps a census of finders, ranked by honesty. Only the first is reliable — the rest are fallbacks for a system where udev is not available, and even then the kernel might simply not have a device file for your hardware.',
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
    text: 'dd is the purest demonstration of the leaf-side census, and the most dangerous thing in this lesson. Its sole function: read from an input file, write to an output file, possibly convert on the way — and never ask what the bytes mean. Its option syntax is a fossil: name=value with an equals sign, no dashes, inherited from an old IBM job-control style. if= names the input, of= the output, bs= the block size, count= the number of blocks, skip= the blocks to jump past in the input. One genuinely useful property for block devices: dd can lift a chunk from the middle of a file or device, ignoring what comes before and after — skip past, then count off.',
  },
  {
    kind: 'para',
    text: 'Our own benign run: dd if=/dev/zero of=pad.dat bs=1k count=4. The input is the zero character device — a stream of zero bytes with no end. The block size: the k abbreviation buys 1,024 bytes — 2¹⁰ — per block (b would buy 512). The count: four blocks, then stop. The arithmetic is honest and small: 4 × 1,024 = 4,096 bytes of zeros in a new file called pad.dat. The count is not decoration — /dev/zero never ends, and without a brake, dd would pour zeros into the target until the disk space or the CPU time gave out. Keep that number in mind, too: 4,096 bytes is the same order of size that 8.3 will push through a pipe.',
  },
  {
    kind: 'para',
    text: 'Now the joke, named so that it can be disarmed. Change one word: dd if=/dev/zero of=/dev/sdz. The tool is unchanged and does exactly what it did before — read the endless zero stream, write it raw to whatever of= names. But of= now names a disk node — the fictional sdz stands for any real disk you were warned about — and the zeros land on the disk raw: no filesystem consulted, no interpretation, no confirmation, no rescue. Every block on the target is overwritten in order until something stops it. That is the entire joke, and it is funny exactly once, on a machine you do not care about. The disarmament is procedural: before you run dd with a device target, run ls -l on the target — the comma tells you it is a device — and say out loud what you are about to erase.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The standing warning',
    text: 'dd is very powerful, and it is very easy to corrupt files and data on a device with one careless target. When you are not sure what a command will do, write the output to a new regular file first — of=pad.dat, never of=a disk node. The brake is count=; the target is whatever of= names; and the tool will not ask you twice, because it does not ask at all.',
  },
  {
    kind: 'para',
    text: 'The honest uses are the joke’s rehabilitations. Padding a file to an exact size — our pad.dat. Making a zeroed image to hand to a virtual machine. Copying a disk whole: if= names the disk node, of= names a regular file, and the image is a byte-for-byte copy. Benchmarking raw device throughput: time a fixed count of blocks and read the honest number. And wiping a truly disposable disk before it leaves your hands — the one case where of= legitimately names a node. Every use is the same move as the joke; only the target’s identity changes. dd is not evil; it is perfectly honest, which is a different and more dangerous thing.',
  },
  {
    kind: 'heading',
    text: 'Mount, fstab, and the Live Ledger',
  },
  {
    kind: 'para',
    text: 'Return to the opening figure, now with commands. mount grafts a filesystem onto the single tree at a mount point. The mount point is an ordinary directory — mkdir /backup makes the door — and mount /dev/sdb1 /backup walks the leaf-graft duality: the kernel opens the sd-family node (major 8, its own minor), reads the filesystem that lives on that partition — ext4, say, the journaling ground of ch.7 — and splices that filesystem’s root into the tree at /backup. From that moment, path resolution crosses the seam without changing step: /backup/docs/notes.txt resolves root, backup, docs, notes — the 8.1 walk, with the walker never learning that a filesystem boundary was crossed. That is the entire point of the graft: the tree stays one tree.',
  },
  {
    kind: 'para',
    text: 'umount is the honest exit. umount /backup does two things in the right order: the buffered writes flush to the device, and then the graft comes out of the tree. After it returns, /backup shows its own contents again — the ordinary, presumably empty directory you started with — and the disk is safe to unplug. The flush order is the safety rule: a filesystem that has not been umounted may still hold writes in kernel buffers, and pulling the device out from under them is how data is lost. The practice-pole rule: umount returns, then the disk leaves.',
  },
  {
    kind: 'para',
    text: 'Every graft worth keeping gets a line in the boot ledger. /etc/fstab records what mounts where with what options, and its fields are an exam favorite. Our line: /dev/sdb1 /backup ext4 defaults 0 2 — read left to right: the device (what to mount), the mount point (where), the type (what filesystem), the options (with what options), and two maintenance numbers that close the line (the dump frequency and the check order). At boot the system reads the ledger and performs the grafts before user space needs them — the root filesystem mounts first because everything else hangs from it, and the rest follow the ledger.',
  },
  {
    kind: 'para',
    text: 'Now the honesty that bites. Device names are artifacts of discovery order: the kernel assigns sda, sdb, sdc in the order its drivers meet the disks. Suppose the bench has three disks — sda, sdb, sdc — and sdb dies. You pull it so the machine will boot; the kernel re-enumerates, and the former sdc is now sdb, with no sdc at all. An fstab that names /dev/sdb1 directly now points at the wrong disk or at nothing, and the boot aborts into a maintenance shell. The world’s answer is to stop naming the disk and start naming the filesystem: mount by UUID — the filesystem’s own universally unique identifier — or through the Logical Volume Manager’s stable mappings.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Names are not identities',
    text: 'The kernel names disks by encounter order — useful, immediate, and unstable the moment hardware changes. The stable layers name them by content: the UUID that the filesystem itself carries, and the /dev/disk/by-id symlinks that udev builds from a device’s real-world identity — maker, model, serial. An fstab that mounts by UUID survives a dead disk; an fstab that mounts by sdb does not. It is the same lesson the major-minor split taught at smaller scale: numbers for routing, names for humans, identity for neither.',
  },
  {
    kind: 'para',
    text: 'The live view closes the census. /proc/mounts is the kernel’s own ledger of what is mounted right now — not what fstab promised, but what actually holds. Run mount with no arguments and you get the same census from the command side. The two views can disagree in the honest direction: mount something by hand, not in fstab, and /proc/mounts shows it while fstab does not. And the census composes — /proc/mounts lists the device machinery itself, because /dev is a grafted filesystem too (devtmpfs, the udev section’s kernel half) and /dev/pts is its own dedicated filesystem. The philosophy is 8.1’s /proc lesson generalized: the kernel keeps a live view of the tree it is actually holding, and the configuration files say what we asked for. Trust the live view when they differ.',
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
    text: 'One question is still open: who makes the leaves? The old answer was a pile. /dev was a static directory of every device that might ever exist — thousands of nodes for hardware your machine would never see — pre-created and shipped. Each system kept a MAKEDEV program in /dev to create groups of devices by hand; a kernel upgrade that added device kinds meant new major and minor assignments, a hunt for an updated MAKEDEV, and running it before the new hardware could work. The pile grew ungainly. A kernel-space replacement, devfs, tried to build /dev from the devices the kernel supported, but its limitations cleared the ground for the pair that won: udev plus devtmpfs.',
  },
  {
    kind: 'para',
    text: 'The design argument is worth stating, because it is a thesis of this whole book. Device-file management is bookkeeping, and bookkeeping does not belong in the kernel: unnecessary kernel complexity is dangerous, because it is exactly where system instability breeds. But the kernel must keep what only the kernel can do — talking to the hardware — and device files are needed early in boot, before user space is running and before any user-space helper could exist to create those files. The tension — keep it out of the kernel, yet the kernel needs it first — is resolved by splitting the job in two, which is the next paragraph’s business.',
  },
  {
    kind: 'para',
    text: 'The mechanism, walked as a census. When the kernel detects a device at runtime — hotplug, say a USB flash drive arriving — it sends a notification event, a uevent, to the user-space daemon udevd (on modern systems it runs as systemd-udevd, part of the startup machinery). devtmpfs, the kernel-side half, is an in-memory filesystem that creates the device files as the kernel needs them, so the nodes exist early without waiting for user space; it notifies udevd of each arrival. udevd, the user-space half, does not create the node — it finishes it: it loads the uevent’s attributes, parses its rules (defaults in /lib/udev/rules.d, overrides in /etc/udev/rules.d), filters and updates the event, and takes actions — setting permissions, adding symbolic links, notifying other processes that a device is available.',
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
    text: 'A real captured uevent shows the kernel’s own words for a flash-disk event: ACTION=change, DEVNAME=sde, MAJOR=8, MINOR=64, SUBSYSTEM=block. This particular one is a change to a device — an arrival reads ACTION=add, with the same field shapes. Every field is a census lesson: the action says what happened; DEVNAME says which node the event concerns; MAJOR=8 is the sd family from the last section’s table; MINOR=64 is this family instance; SUBSYSTEM=block names the block world. The rules then do the interesting part. A storage rule imports the device’s stable identity — maker, model, serial — and a later directive adds the stable symlink: SYMLINK+="disk/by-id/…", which is how entries like /dev/disk/by-id/scsi-SATA_WDC…-part1 → ../../sda1 come to exist. Conditionals (== and !=) test; directives (= and +=) act. The renumbering roulette of the fstab section has its healing layer here.',
  },
  {
    kind: 'para',
    text: 'udevadm is the tool that makes the machinery inspectable. udevadm info --query=all --name=/dev/sda prints the full dossier: the sysfs device path (P:), the node name (N:), the symlinks udevd placed (S:), and the environment extracted by the rules (E:). udevadm monitor watches uevents arrive live — each message printed twice, once as the kernel emitted it (KERNEL) and once as udevd processed it (UDEV), with filters for kernel-only, udev-only, or the full property set, and subsystem filters such as --subsystem-match=scsi. Plug a flash drive in with the monitor running and you watch this section happen in real time. It is also the reliable finder from the naming census: when you need a device’s name, ask udevd.',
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
    text: 'Step back and read what /dev has become. The static pile listed every device that might ever exist; the live tree lists the devices the kernel actually sees, and it changes as hardware comes and goes — entries arrive with hotplug events and leave when devices do. It is the same philosophy as /proc, 8.1’s live kernel view: the kernel does not maintain a description of a hypothetical machine; it shows you the real one, now. The strange leaves turn out to be a census taken continuously. The final section closes the ledger and points at the processes waiting behind these doors.',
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
