import type { Block, Lesson } from '../../src/data/library/types'
export const blocks14a: Block[] = [
  { kind: 'heading', text: 'The Boot Problem and the Ladder of Six Helpers' },

  { kind: 'para', text: 'Try a tiny game. Press the power button on a laptop. In less time than it takes you to lift your finger off the key, a small miracle has happened. But the start is the coldest moment in computing. Why? The CPU is a very obedient machine. It does one thing only: it fetches an instruction from memory and executes it, then fetches the next. Now look inside at power-on. The RAM holds nothing. RAM — **random-access memory** — is the fast working store, like the desk you keep your crayons on; its contents evaporate the instant power is removed. No kernel, no shell, no program of any kind. The disk is full of programs. But a disk is a passive slab of metal and flash: something must already be running in order to read it. So here is the question this entire lesson answers: where does the first instruction come from?' },

  { kind: 'para', text: 'Try to see the trap. To run an operating system, some program must load it from disk into memory. But reading a disk is itself the work of a program — one that understands the disk controller, the partition table and the filesystem layout. So a program must be loaded before it can run. And something must run before anything can be loaded. Round and round! This is the **boot problem**. It is like a key locked inside its own box. The problem cannot be solved by loading at all. It is solved by construction: a small body of code must exist that never needed loading in the first place. That code is the **firmware** — instructions permanently burned into a flash chip on the motherboard, wired so that the CPU\'s very first fetch lands inside them. Firmware is not the operating system. It is the hardware\'s own starter code, and everything else in this chapter grows out of it.' },

  { kind: 'para', text: 'But firmware is tiny. It knows almost nothing. It cannot read filesystems, it has no driver framework worth the name, and it was never meant to have them. So what can it do? Here is one of the oldest patterns in systems design: a relay of ever-larger loaders. Each runner is just smart enough to bring in the next, bigger runner — like friends passing a heavy bucket up a ladder, one pair of hands at a time. The firmware loads a **boot loader**; the boot loader understands just enough of one filesystem to find the kernel; the kernel understands everything else and never looks back. No single program solves the boot problem. A chain of six increasingly capable stages does. Each stage hands the machine to a slightly cleverer successor, and then steps out of the story.' },

  { kind: 'para', text: 'This lesson walks a real Linux machine through that chain, stage by stage, and the census we keep is pinned to six stages. Memorize them as a ladder. The order is not decoration: each rung exists only because the rung below it loaded the way. Can you guess what the ladder gives us? A map. When a machine refuses to start, the map tells us exactly which rung fell.' },

  { kind: 'list', marker: 'decimal', items: [
    'Stage 1 — firmware (BIOS or UEFI): the first code the CPU runs.',
    'Stage 2 — the bootloader (GRUB2): finds and loads the kernel.',
    'Stage 3 — kernel startup: decompress, initialize, probe devices.',
    'Stage 4 — early user space (initramfs): drivers for the real root.',
    'Stage 5 — init, running as PID 1 (systemd): the dependency-graph bring-up.',
    'Stage 6 — login (getty or a display manager): the user session.',
  ] },

  { kind: 'para', text: 'Figure 1 draws the ladder, and the way to read it is bottom-up, the way power itself enters. Look at the left column first. It is the honest part: what each stage does not yet know. The firmware has no filesystem. The bootloader has no drivers. The kernel may not even be able to reach its own root directory yet. Now the right column. It names each hand-off — the one service each stage performs before it disappears forever. Every operating system solves this problem in its own dialect. Windows and macOS each have their own firmware expectations, their own loaders, their own first user process. But Linux is the tour we can take apart with free tools and open logs. And it is the tour the examination syllabus means when it says *system boot*.' },

  { kind: 'figure', caption: 'The six-stage boot ladder. Power enters at the bottom, where firmware is the only code that exists without being loaded. Each left-hand note names what that stage cannot yet do. Each right-hand arrow names the single hand-off that lifts the machine one rung up: firmware to bootloader to kernel to initramfs to PID 1 to login.', svg: os14LadderSvg() },

  { kind: 'callout', tone: 'historical', title: 'Why we say boot', text: 'The word *boot* is short for *bootstrap* — the tall tale of lifting yourself off the ground by pulling your own bootstraps. Can a person really do that? No! But a computer really does it at power-on: a little fixed code loads bigger code, which loads bigger code still. The 446 bytes of sector 0 on an MBR disk are called the **bootstrap** to this day — a small monument to the impossible feat they begin.' },

  { kind: 'callout', tone: 'exam', title: 'The exam line this seat serves', text: 'Here is the exam line this seat serves. The GATE CSE section-8 and UGC NET unit-5 syllabi both name the same basics line: "Basics of operating systems: structure, operations and services, system calls, system boot." Seats 1.1 through 1.3 covered the services, the system calls and the structure. The phrase *system boot* is this lesson, and nothing else in the unit substitutes for it. So when an examiner asks where the first instruction after power-on comes from, what PID 1 does, or why an initramfs exists, the answers are the six-stage census of this tour. Learn the ladder, and you own the line.' },

  { kind: 'para', text: 'A word on where this sits in the book. Lesson 1.1 defined the operating system as the manager layer and priced its three great illusions. Lesson 1.2 drew the trust boundary — kernel mode versus user mode — and the system-call gate between them. Lesson 1.3 counted the five ways to build a kernel and found Linux monolithic but modular. Here the manager wakes up. Notice, though, what the ladder implies about the four-layer sandwich from lesson 1.1: firmware sits below the operating system entirely, inside the hardware layer. The computer-fundamentals course called the layer above hardware *system software: operating system + utility programs + device drivers*. Firmware is none of those three. It is the machine\'s own first breath, present before the manager is alive. COA owns the circuits beneath it and DLD built their gates; the boot tour begins where their story ends.' },

  { kind: 'heading', text: 'Stage 1 · Firmware: Two Generations, Two Disk Roads' },

  { kind: 'para', text: 'The firmware\'s home is the motherboard. It lives in **flash memory** — the same kind of non-volatile chip that holds a USB stick\'s contents — so it survives every power-off. Non-volatile just means: it keeps its things even with the power off, like a sticker book that never empties. And the hardware is arranged so that the CPU\'s first instruction fetch lands inside it. On personal computers this firmware comes in two generations, and telling them apart explains most of the vocabulary of booting. The older generation is the **BIOS**, the Basic Input/Output System of the 1980s PC: a genuine survivor that still ships for compatibility. After power-on it runs its Power-On Self-Test — the **POST**, the beep-and-check pass over memory and basic devices, like a quick doctor\'s check-up before play. Then it does one disk-related thing well: through its legacy software-interrupt services it can read raw sectors from the first disks. That is all it needs. It reads the first sector of the first boot disk and jumps to it.' },

  { kind: 'para', text: 'The modern generation is **UEFI**, the Unified Extensible Firmware Interface — and the honest description is that it is a small firmware operating system of its own. Where the BIOS could only fetch raw sectors, UEFI can read partition tables and navigate filesystems. It boots programs — files with the .efi extension — from the **EFI System Partition**, or **ESP**: a dedicated FAT32 filesystem, usually mounted at /boot/efi once Linux is up, holding a subdirectory per operating system. GRUB installs on a UEFI machine as a .efi application (grubx64.efi) rather than by squeezing into a boot sector. Two further names belong here. **Secure Boot** is the UEFI mechanism that checks a boot loader\'s digital signature before running it — an unsigned loader is simply rejected. That is why the major distributions ship signed loaders (usually a small signed shim that runs GRUB). And **efibootmgr** is the Linux command that lists the firmware\'s boot entries. Run it, and a printed list means your machine is on the UEFI road. An "EFI variables are not supported" complaint means it is on the BIOS road.' },

  { kind: 'para', text: 'Each firmware generation pairs with a disk-partitioning format, and the pairing is worth memorizing as two roads: BIOS → MBR and UEFI → GPT. The **MBR**, or Master Boot Record, is the first 512-byte sector of the disk, and its arithmetic is pinned by the tour. Count it like cookies: 446 bytes of bootstrap code, plus 64 bytes of partition table — four entries of 16 bytes each, which is why an MBR disk stops at four primary partitions — plus a 2-byte signature, 0x55AA, by which the firmware recognizes the sector as bootable. The **GPT**, or GUID Partition Table, is UEFI\'s format: it keeps 128 partition entries of 128 bytes, stored in the sectors at LBA 2 through 33, and it begins with a protective MBR at LBA 0 — a modest old-style record whose only job is to make MBR-era tools see one big unknown partition and decline to destroy the disk. And **LBA**? Logical block addressing — simply the scheme by which both firmwares name disk sectors by number. It is slow and universal, which is exactly the right trade for code that reads a few hundred kilobytes precisely once.' },

  { kind: 'example', title: 'Illustration 1. Split the 512-byte sector', steps: [
    'Take the sector as a budget: one MBR sector is exactly 512 bytes, and three claimants want space inside it — like three friends sharing one small lunchbox.',
    'Subtract the table first: four primary partitions at 16 bytes each cost 4 × 16 = 64 bytes.',
    'Now, subtract the signature: the final 2 bytes hold 0x55AA, the mark a firmware looks for before it trusts the sector as bootable.',
    'Check what remains: 512 − 64 − 2 = 446 bytes — the bootstrap range, where the first leg of a boot loader must live.',
    'Hence the pinned identity: 446 + 64 + 2 = 512 — code, table, signature, with nothing left over.',
  ], answer: 'The bootstrap owns bytes 0…445 — 446 bytes. The partition table owns bytes 446…509 — 64 bytes, four 16-byte entries. And the signature owns bytes 510…511 — the 2 bytes 0x55AA.' },

  { kind: 'para', text: 'Sit with the number 446 for a moment, because it explains the entire architecture of the next stage. Four hundred and forty-six bytes is less text than this paragraph. Really! A kernel image is tens of megabytes; even a menu with a background image overflows it. Nothing useful fits in the MBR\'s code space — except the one thing that must: the first few instructions of a loader whose only talent is loading the next, larger piece. The whole GRUB design you will meet in stage 2 is a consequence of this byte budget. It is also worth asking why two roads exist at all. The BIOS is a creature of the 1980s, and its sector arithmetic runs out of describable disk near the 2-terabyte mark, while disks kept growing. GPT\'s 128-entry table was built for the disks the MBR could not describe. Large modern disks therefore arrive GPT-formatted, which in practice means UEFI booting — the two roads are really two eras.' },

  { kind: 'para', text: 'Figure 2 draws the two roads side by side, and the destination is the same door. On the left, the BIOS road: sector 0 split into its 446 + 64 + 2 bytes, the tiny bootstrap range doing the only work it can. On the right, the UEFI road: the FAT32 ESP with its .efi loaders, Secure Boot standing guard, the GPT with its 128 entries underneath. Either way, the road ends with GRUB in memory, the kernel image located, and the machine one hand-off from stage 3. When you troubleshoot a real machine, which road it is on is the first fact worth establishing. That is why the efibootmgr test is written under the door in the figure.' },

  { kind: 'figure', caption: 'Two roads to the same door. The BIOS road runs through the MBR, whose 512-byte sector splits into 446 bytes of bootstrap code, 64 bytes of partition table (4 × 16-byte entries) and a 2-byte signature 0x55AA. The segment widths in the strip are schematic; the numbers are exact. The UEFI road runs through the GPT (128 entries of 128 bytes in LBA 2…33) and the FAT32 ESP holding .efi loaders, with Secure Boot checking signatures. Both roads deliver GRUB to the kernel.', svg: os14TwoRoadsSvg() },

  { kind: 'terms', items: [
    { term: 'firmware', def: 'code burned into the motherboard\'s flash memory — the first instructions the CPU executes at power-on, present without ever being loaded. Like a name tag sewn into your coat: it is there before you ever go out.' },
    { term: 'BIOS', def: 'Basic Input/Output System — the 1980s PC firmware generation; reaches disks through legacy services and boots by reading sector 0 and jumping to it.' },
    { term: 'POST', def: 'Power-On Self-Test — the BIOS\'s check-up of memory and basic devices before it goes looking for boot code.' },
    { term: 'UEFI', def: 'Unified Extensible Firmware Interface — the modern firmware: a small OS of its own that reads partition tables and filesystems and runs .efi programs.' },
    { term: 'EFI System Partition (ESP)', def: 'the FAT32 filesystem from which UEFI boots its .efi loaders; mounted at /boot/efi once Linux is running.' },
    { term: 'Secure Boot', def: 'the UEFI feature that checks a boot loader\'s digital signature before running it; unsigned loaders are rejected outright — no name tag, no entry.' },
    { term: 'MBR', def: 'Master Boot Record — sector 0 of a BIOS-booted disk: 446 bytes of bootstrap + 64 bytes of partition table (4 × 16) + the 2-byte signature 0x55AA. All together: 512 bytes.' },
    { term: 'GPT', def: 'GUID Partition Table — UEFI\'s format: 128 partition entries of 128 bytes in LBA 2…33, guarded by a protective MBR at LBA 0.' },
    { term: 'boot loader', def: 'the program that finds the kernel image on disk, loads it into memory, and starts it with a set of parameters.' },
    { term: 'efibootmgr', def: 'the Linux command that lists UEFI boot entries; a printed list means UEFI, an "EFI variables are not supported" error means BIOS.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section B (part-os14-b.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part B: the bootloader relay, kernel startup, the        */
/* initramfs detour and the pivot                                      */
/* ------------------------------------------------------------------ */

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'Stage 2 · The Bootloader: GRUB2\'s Relay Race' },

  { kind: 'para', text: 'Stage 2 begins the instant the firmware jumps, and its job description sounds deceptively simple: find the kernel image on disk, load it into memory, and start it with a set of parameters. But two questions hide inside that job. *Where is the kernel?* Usually somewhere on a filesystem — often on the very root filesystem the kernel will later mount. *What parameters should it get?* A line of text that also lives on that filesystem. Now the trouble: traversing a filesystem is kernel work, and the kernel is not running yet. The disk drivers the finished system will use are kernel things too. It is the boot problem one level up, and the loader answers it the same way the firmware did — by being a little smarter than looks possible. Modern boot loaders carry their own minimal disk access and read-only filesystem support: they can read partition tables and enough of the ext-family filesystems to find and read files. For the raw sector reads they lean on the firmware\'s LBA interface, which is slow but perfectly adequate for a few megabytes read exactly once.' },

  { kind: 'para', text: 'On Linux the loader you will almost certainly meet is GRUB2. GRUB stands for Grand Unified Boot Loader, and the 2 matters — an older GRUB Legacy is no longer in active use. GRUB2 cannot fit anywhere in one piece (remember the 446-byte budget from Illustration 1), so it runs as a relay whose legs are worth naming. Each leg is exactly as smart as it needs to be, and no smarter. The first leg, **boot.img**, occupies the 446 bootstrap bytes of the MBR on the BIOS road — on the UEFI road the firmware simply runs grubx64.efi from the ESP instead. boot.img is too small for anything but loading the next piece: **core.img**, which typically hides in the space between the MBR and the first partition. core.img carries enough of a filesystem driver to reach /boot, and from /boot it loads **normal.mod** — the menu, with its entries, its timeout, and the editor that opens when you press e. When you choose an entry, two GRUB commands do the real work. The *linux* command loads /boot/vmlinuz-<version> into memory together with the kernel command line. The *initrd* command loads /boot/initrd.img-<version> — the initramfs archive — alongside it. Then GRUB jumps, and stage 3 begins.' },

  { kind: 'algorithm', title: 'The GRUB2 relay (BIOS/MBR road)', lines: [
    { code: 'boot.img — occupy the 446 bootstrap bytes of sector 0', note: 'its only talent: load the next piece' },
    { code: 'boot.img — load core.img from the gap after the MBR', note: 'the spare space between the MBR and the first partition' },
    { code: 'core.img — mount enough of the filesystem to read /boot', note: 'it carries its own read-only filesystem driver' },
    { code: 'core.img — load normal.mod: the menu appears', note: 'entries, timeout, the e-key editor' },
    { code: 'menu — linux /boot/vmlinuz-<version> …', note: 'the kernel image into memory, command line attached' },
    { code: 'menu — initrd /boot/initrd.img-<version>', note: 'the initramfs archive into memory alongside it' },
    { code: 'menu — boot', note: 'jump into vmlinuz: stage 3 begins' },
  ], note: 'On the UEFI road the first leg is carried by grubx64.efi on the ESP — the firmware runs it directly, and the rest of the relay is the same.' },

  { kind: 'para', text: 'The kernel command line deserves an honest reading, because it is the actual contract between stage 2 and everything that follows. Here is a real one, from a machine booting an Ubuntu 4.15 kernel: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash. Read it field by field, like a note passed from runner to runner. BOOT_IMAGE names the file GRUB loaded — the kernel image path. The root= parameter names the real root filesystem, the one stage 4 will eventually pivot to; without it the kernel cannot perform the user-space start at all. It can be written root=/dev/sda1, but device names depend on the order in which the kernel happens to enumerate devices. So two more robust spellings dominate modern systems: a logical volume such as root=/dev/mapper/my-system-root, or a UUID such as root=UUID=17f12d53-… — identifiers that never shuffle when disks are re-plugged. The ro parameter is deliberate policy, not an accident. It tells the kernel to mount the real root read-only at first, so that fsck can check the filesystem safely before anything writes to it. Only after the check does the boot process remount the root read-write. The trailing quiet and splash are cosmetics — they hush the very messages stage 6 will teach you to read. And any parameter the kernel does not recognize is saved and handed to init at the user-space start: add -s, for instance, and init comes up in single-user mode — rescue.target on a systemd machine. After boot you can read the line your own machine used, verbatim, in /proc/cmdline.' },

  { kind: 'para', text: 'Where do you meet GRUB yourself? The menu is hidden by default on most distributions — hold SHIFT during the firmware\'s self-test on a BIOS machine, or press ESC at the firmware splash on UEFI, and it appears. Press e and the entry opens in an editor showing the linux and initrd lines exactly as the relay issued them. A fix typed there lasts for exactly one boot, which makes it the safest place to experiment. A permanent fix is different business. The file grub.cfg in /boot/grub is generated — never edit it by hand. It is produced by grub-mkconfig (grub2-mkconfig on Fedora), which runs the scripts in /etc/grub.d in order. Your customizations belong there, and the regenerated configuration is written out with grub-mkconfig -o /boot/grub/grub.cfg.' },

  { kind: 'callout', tone: 'warn', title: 'Two ways to lose an afternoon', text: 'Never hand-edit grub.cfg — it is generated, and the next kernel upgrade or grub-mkconfig run will overwrite your changes. Put custom entries in /etc/grub.d (or a custom.cfg) and regenerate. And when you experiment, prefer the one-boot menu editor (press e) to permanent edits — a typo in the linux line is a machine that will not start. The same caution applies to grub-install: writing a boot loader to the wrong disk breaks that disk\'s boot sequence. So back up the MBR and keep a rescue USB handy before you touch it.' },

  { kind: 'heading', text: 'Stages 3 and 4 · The Kernel Wakes, and Takes a Detour' },

  { kind: 'para', text: 'Stage 3 begins at the jump. The file GRUB loaded, **vmlinuz**, is a compressed kernel image — it ships squeezed, like a sleeping bag rolled tight, and its first act is to decompress itself in memory and expand into the full kernel. Then it initializes, and the order it works in is worth knowing because it explains the shapes you will see in the boot log: CPU inspection first, then memory inspection, then device-bus discovery, then device discovery. A disk driver, for instance, may depend on the bus support and the SCSI subsystem beneath it. Then come the auxiliary subsystems such as networking, then the root filesystem mount, and finally the user-space start. Every probe prints a line to the kernel log, so by the end of stage 3 the log already names your disks, their sizes and their partitions. Linux distributions do their best to hide this chatter behind splash screens, but the record is kept, and stage 6 will open it.' },

  { kind: 'para', text: 'The user-space start is a moment worth a census. The kernel brings up the first processes, and their identity numbers are pinned. **PID 0** is the kernel\'s own idle thread — the swapper, the code that executes when no process may (chapter 3\'s CPU scheduler will have much more to say about it). **PID 1** is init, the first user-space program, and on all current releases of the major distributions that program is systemd. PID 1 is an ordinary user-space program — you will find it in /sbin alongside the other system binaries. But it holds two constitutional duties nothing else may hold. First, adoption: every process whose parent dies is re-parented to PID 1, so orphans always have someone to wait for them; chapter 2 tells the full parent–child story. Second, gravity: if PID 1 itself dies, the kernel panics. The machine cannot outlive its adoptive parent, and it knows it.' },

  { kind: 'callout', tone: 'definition', title: 'PID 1 — the constitutional process', text: 'PID 1 is init: an ordinary user-space program (systemd on mainstream distributions) whose death the kernel treats as fatal — the panic message reads "not syncing: attempted to kill init". In five-year-old words: PID 1 is the head babysitter of the whole computer. Every child whose parent goes away becomes its child. And if the babysitter leaves, the whole house ends — the kernel panics. It owns every orphan: any process whose parent exits is re-parented to it. PID 0, by contrast, is the kernel\'s idle/swapper thread — what executes when no process may. The pair is the whole census: 0 and 1, swapper and init.' },

  { kind: 'para', text: 'But before the real init can run, the kernel must mount a root filesystem for it to live on — and here lesson 1.3\'s design choice comes home to roost. Linux is monolithic but modular: many drivers ship as loadable kernel modules — files, linked into the kernel at run time with the insmod and modprobe you met in the structures census — precisely because a distribution cannot compile every storage controller on earth into one kernel image. Now ask: what happens when the root filesystem lives on, say, a RAID array behind a third-party controller, or an LVM volume on an NVMe disk? The drivers needed to read that root are modules. Modules are files. And the files live on the root! To mount the root you need the drivers, and to load the drivers you need the root mounted. It is the boot problem a third time — a chicken-and-egg the kernel, on its own, cannot break. Illustration 2 traces the loop for one concrete machine whose root hides behind NVMe and LVM.' },

  { kind: 'para', text: 'The egg-breaker is the **initramfs**, and it is stage 4\'s entire reason to exist. GRUB\'s initrd command has already loaded /boot/initrd.img-<version> into memory: a compressed cpio archive holding exactly the drivers this machine\'s root needs, plus a tiny early user space to wield them — a small backpack, packed just for this one machine. The kernel unpacks the archive into a RAM filesystem, mounts it as its **first root**, and hands the machine to the archive\'s own /init — the first PID 1, deliberately temporary. This early init loads the required modules, finds the real root by the UUID from the kernel command line, mounts it read-only, and then performs the pivot. **pivot_root** slides the real root into position at /, moves the initramfs out of the way, frees its contents to save memory, and execs the real init as PID 1 — systemd, from this instant until shutdown. Implementations vary (some early inits are small shell scripts that start a udevd to load drivers; on systemd distributions you will typically find a whole stripped-down systemd living in the archive), but the pivot at the end is the invariant — the part that never changes.' },

  { kind: 'para', text: 'Figure 3 draws the pivot in two panels. Read the left panel first: the initramfs is /, its /init is PID 1 "for now", and the real root — present, named by UUID, and still unreachable — waits at the bottom. The arrow in the middle is the whole of stage 4: pivot_root. The right panel is the machine you actually log into: the real root at / (read-only until fsck passes), systemd as the true PID 1, and the emptied initramfs fading out of the picture with its contents freed.' },

  { kind: 'figure', caption: 'The pivot moment of stage 4. Before: the initramfs is the root, its /init is PID 1 for now, and it loads RAID, LVM, NVMe and filesystem modules to reach the real root named by root=UUID — which sits on disk, unreachable. Then pivot_root fires. After: the real root is mounted at / (read-only first, so fsck can check it), systemd execs as the true PID 1, and the initramfs is emptied to save memory.', svg: os14PivotSvg() },

  { kind: 'example', title: 'Illustration 2. Why an NVMe + LVM root forces the detour', steps: [
    'Take the machine: its real root is an ext4 filesystem sitting on an LVM logical volume, which itself sits on an NVMe disk. Three floors, one on top of another.',
    'So, reaching that root needs at least three pieces of kernel code: the NVMe driver, the LVM driver, and the ext4 filesystem module.',
    'Now, where do those pieces live on a modular kernel? As loadable modules — files stored under the real root itself. Inside the very thing you need them to open!',
    'Check the loop: mounting the root requires the modules, and loading the modules requires the root. No ordering of the two operations breaks it.',
    'Hence the detour: GRUB loads the initramfs alongside vmlinuz; the kernel mounts it as the first root; its init loads the NVMe, LVM and ext4 modules, finds the real root by its UUID, mounts it read-only, and fires pivot_root — the real root slides into place, and only then does the true init exec as PID 1.',
  ], answer: 'The loop is unbreakable from inside the kernel. The initramfs breaks it from outside, and pivot_root fires at the very end of stage 4 — after the drivers load, before the real init becomes PID 1.' },

  { kind: 'callout', tone: 'insight', title: 'The pattern: ignorance all the way up', text: 'Every stage of the boot exists because the previous stage could not know enough. Firmware cannot read filesystems, so there is a boot loader. The boot loader cannot run drivers, so there is a kernel. The kernel cannot reach the drivers its own root needs — the price of the modular design from lesson 1.3 — so there is an initramfs. The chain is not an accident of history. It is the boot problem being solved three times, at three levels, each time with a bigger helper. And when you can name what each stage does not know, you can diagnose any boot failure — the last message on screen names the stage whose ignorance finally mattered.' },

  { kind: 'terms', items: [
    { term: 'GRUB2', def: 'the Grand Unified Boot Loader, version 2 — the standard Linux boot loader; a relay of pieces that begins in the MBR (or as grubx64.efi on the ESP) and ends by loading vmlinuz and the initramfs into memory.' },
    { term: 'boot.img', def: 'GRUB2\'s first leg — the 446 bytes of MBR bootstrap code. Too small for anything but loading the next piece.' },
    { term: 'core.img', def: 'GRUB2\'s second leg — carries enough filesystem driver to reach /boot and load the menu and its modules.' },
    { term: 'vmlinuz', def: 'the compressed Linux kernel image; its first act after being loaded is to decompress itself in memory — the sleeping bag unrolls.' },
    { term: 'kernel command line', def: 'the text parameters GRUB attaches to the kernel — BOOT_IMAGE, root=, ro, quiet, splash and friends; readable after boot in /proc/cmdline.' },
    { term: 'initramfs', def: 'the initial RAM filesystem — a compressed cpio archive of root-disk drivers plus a tiny early user space, mounted by the kernel as its first root.' },
    { term: 'pivot_root', def: 'the early init\'s closing move — slide the real root into /, move the initramfs aside, free its contents, and exec the real init.' },
    { term: 'PID', def: 'process identifier — the number the kernel assigns to each process; the boot census cares about exactly two of them, 0 and 1.' },
    { term: 'PID 0', def: 'the kernel\'s idle (swapper) thread — the code that executes when no process may run.' },
    { term: 'PID 1', def: 'init — the first user-space process (systemd on mainstream distros); it adopts every orphan, and its death panics the kernel.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section C (part-os14-c.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part C: systemd, login, the boot log, the close,         */
/* the quiz (key V-OS14) and the exercises                             */
/* ------------------------------------------------------------------ */

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Stage 5 · PID 1 and the systemd Dependency Machine' },

  { kind: 'para', text: 'Stage 5 begins when the pivot has finished and the real init execs as PID 1. **init** is a user-space program like any other — it lives in /sbin alongside the other system binaries — and its main purpose is to start and stop the essential service processes of the machine. Two older varieties are worth naming because you will meet them on older systems and in exam papers. One is System V init, the traditional sequenced init, with its origins in Unix System V — standard before RHEL 7.0 and Debian 8. The other is Upstart, the init on Ubuntu before 15.04. Others exist, especially on embedded platforms — Android runs its own init, and runit is popular on lightweight systems. But on all current releases of the major distributions, the standard implementation is **systemd**, and the rest of this section is about how it thinks.' },

  { kind: 'para', text: 'First, the world systemd replaced, because systemd\'s design only makes sense against it. System V init ran a series of scripts, one at a time, in sequence — each script starting one service or configuring one piece of the machine, moving through numbered runlevels 0 through 6 on the way. The scheme was simple and flexible, and it had four honest costs. Performance suffered, because two parts of the boot sequence could not normally run at once. Managing the running system was hard: to find a service daemon\'s PID you needed ps, some service-specific trick, or a semi-standardized PID file such as /var/run/myservice.pid — supervision by sticky note. The scripts carried heavy boilerplate. And there was little notion of on-demand startup: nearly everything fired at boot, whether or not anyone ever used it.' },

  { kind: 'para', text: 'systemd\'s answer is the **unit**: a named goal for a system task, with instructions for carrying it out and dependencies on other units. When you activate a unit, systemd first activates its dependencies, then the unit itself — and crucially, it does not follow a rigid sequence. Units activate whenever they are ready, in parallel. After boot, systemd can keep activating units in response to system events. Units come in eleven types, and the census is pinned: service, socket, target, device, mount, automount, timer, path, slice, scope and swap. Four of those do the boot-time work on a typical machine — service units controlling the daemons, target units grouping other units, socket units representing incoming connection points, and mount units representing filesystem attachments. Table 1 lays out all eleven for revision.' },

  { kind: 'table', caption: 'Table 1. systemd\'s eleven unit types — the full census — with the four that carry a typical boot flagged.', head: ['unit type', 'what it names', 'boot-significant?'], rows: [
    ['service', 'a daemon: how to start, stop and reload it', 'yes — the boot\'s workhorse'],
    ['socket', 'an incoming network connection request point', 'yes'],
    ['target', 'a group of other units, activated together', 'yes'],
    ['mount', 'a filesystem attachment', 'yes'],
    ['device', 'a kernel device, exposed as a unit', 'no'],
    ['automount', 'a mount that fires on first access', 'no'],
    ['timer', 'a clock trigger — cron\'s systemd successor', 'no'],
    ['path', 'a watch on a filesystem path', 'no'],
    ['slice', 'a resource-allocation grouping of processes', 'no'],
    ['scope', 'externally created processes, grouped for supervision', 'no'],
    ['swap', 'a swap device or file', 'no'],
  ] },

  { kind: 'para', text: 'The boot itself is triggered by activating one special unit: **default.target**, normally a target unit that groups a crowd of service, socket and mount units as dependencies (on most systems it is a link to some higher-level target — the one that brings up your graphical desktop, for instance). You might expect the dependencies to form a tree, one unit branching into the next stage of the boot. They actually form a graph, because a unit that comes late in the boot can depend on several earlier units, joining branches back together. So the honest mental model is the one worth taking into the exam: the boot is a dependency-graph walk, not a line. Nothing steps through a numbered sequence. Units become ready, and systemd activates whatever their readiness unlocks — which is exactly where the parallel speed-up over System V init comes from.' },

  { kind: 'para', text: 'The second half of systemd\'s victory is supervision, and it rests on **cgroups** — control groups, a kernel feature for grouping processes. Every unit systemd starts lands in its own control group, and membership is inherited. A daemon may fork a dozen workers and detach itself from its original process, but none of the children can escape the service\'s cgroup — the group is a family home with no back door. That is the end of the PID-file era. A service can never lose its children; status commands show the real processes; and stop actually stops everything in the group, not just the one process a script happened to launch. Chapter 2 will give you the process machinery to read this precisely — for now, hold the one sentence: systemd tracks what it starts, because the kernel groups it, and so stopping is total.' },

  { kind: 'callout', tone: 'insight', title: 'Why systemd won', text: 'Not one feature but a pair. The dependency graph replaced the sequential script line: units activate in parallel as they become ready, and with Wants-style dependencies a single failed service does not cascade into a dead boot. And cgroups replaced the sticky note: every started unit\'s processes stay in a control group, so supervision is real and stopping is total. Speed and control, together, are why every major distribution adopted it — and why "the boot is a graph walk, not a line" is the sentence to carry into the exam hall.' },

  { kind: 'heading', text: 'Stage 6 · Login, the Boot Log, and the End of the Tour' },

  { kind: 'para', text: 'The last hand-off belongs to the user — to you. As the dependency graph fills in, activation reaches the login units. On a text console, **getty** is the program that prints the login prompt — one per virtual console, /dev/tty1 under your fingers at ALT-F1, /dev/tty2 one keystroke away — and it is respawned: log out, and the prompt comes back, because the unit system restarts it. On a graphical desktop, a **display manager** plays the same role with pictures: the login screen is stage 6. Either way, remember the rough order in which user space fills in. Init first. Then essential low-level services such as udevd and the logging daemon. Then network configuration. Then the mid- and high-level services such as cron and printing. And only at the end, the login prompts, GUIs and high-level applications. Your session starts on top of everything the five stages built — the top of the graph, not its center.' },

  { kind: 'para', text: 'Now the black box, opened. Splash screens hide the boot, but the machine keeps a complete record, and two commands read it. **dmesg** prints the kernel ring buffer — the kernel\'s own rolling in-memory log, written from the first instruction of stage 3. **journalctl -b** replays the current boot from the journal — kernel messages plus every service\'s messages, in order; on a systemd machine the boot-time kernel messages live in the journal, and older systems keep theirs in /var/log files such as kern.log. Read a real boot and the tour unrolls in front of you, stage by stage. A microcode line and a Linux version line. The Command line echo of stage 2\'s contract. The device probes of stage 3, where a disk announces itself — sd 2:0:0:0: [sda] 468862128 512-byte logical blocks, a 240 GB disk introducing its sectors. The freeing of unused kernel memory as the kernel tidies up. Run /init as init process — stage 3 handing the machine to stage 4. EXT4-fs (sda1): mounted filesystem — the real root arriving. And then the systemd[1] lines, whose [1] is the PID census made visible: systemd running in system mode, detecting the architecture, setting the hostname, and Reached target after Reached target as the graph of stage 5 fills in toward the door.' },

  { kind: 'para', text: 'That last observation is the practical payoff of the whole lesson: the last log line names the stage that died. A boot failure is never a mystery once you can read backward from the final message through the ladder. Can you guess which rung fell? That is exactly what Illustration 3 practises.' },

  { kind: 'example', title: 'Illustration 3. Three failures, three stages', steps: [
    'Take failure A: a blinking cursor right after the firmware logo — no menu, no messages, nothing. The logo proves the firmware ran, so stage 1 completed; but nothing it loaded ever answered, so stage 2 never came up. On the BIOS road, suspect a wiped MBR bootstrap. On the UEFI road, suspect Secure Boot rejecting an unsigned loader.',
    'Take failure B: a burst of kernel messages, then a halt on a panic reading "not syncing: attempted to kill init". The kernel itself ran, so stages 1 through 3 worked. The message names the crime — init, PID 1, died — and by the constitutional rule the kernel panicked in response. The death belongs to stage 5.',
    'Take failure C: services flash by, then the boot stalls after Reached target Local File Systems, and no login prompt ever appears. Targets are being reached, so stage 5\'s graph walk is running; what is stuck is a unit that the login target waits on — the failure lives at the tail of stage 5, before stage 6 can open the door.',
    'Hence the diagnostic rule: read the last line, name its stage, and work backward through the ladder from there.',
  ], answer: 'A = stage 2 (no boot loader answered the firmware); B = stage 5 (PID 1 died and the kernel panicked); C = the tail of stage 5 into stage 6 (a waited-on unit never finished).' },

  { kind: 'para', text: 'The tour compresses into one sentence, and it is worth memorizing exactly: firmware finds a loader, the loader finds a kernel, the kernel finds its drivers, the drivers find the root, systemd builds the machine, login opens the door. Six stages, six hand-offs, one machine awake. Now notice what the sentence does not contain. No stage trusts the next. No stage could do the next one\'s job. And no stage survives its own success — the firmware is jumped away from, GRUB is abandoned mid-air, the initramfs is deleted. Booting is not a program. It is a relay of expendables, each runner built to hand the baton on and vanish.' },

  { kind: 'para', text: 'And with the door open, this book changes gear. Every illusion lesson 1.1 priced — the exclusive machine, endless memory, durable named files — is about to be sold to real customers. Why? Because the manager is finally running and the machine is finally idle: PID 0 is looping, PID 1 is supervising, and no workload exists yet. The process is chapter 2\'s subject, and it is the very next thing that happens on your machine. The moment you log in, the manager meets its first workload. The next time you watch a machine boot, count the stages — and when the prompt appears, you will know exactly which six miracles just ran to put it there.' },

  { kind: 'terms', items: [
    { term: 'init', def: 'the kernel\'s first user-space process, PID 1 — starts and stops the essential service processes; systemd on all current major distributions.' },
    { term: 'systemd', def: 'the modern init: a goal-oriented service manager that activates units along a dependency graph and supervises them through cgroups.' },
    { term: 'unit', def: 'a named system task in systemd — configuration plus instructions plus dependencies; activating a unit first activates its dependencies.' },
    { term: 'target', def: 'the unit type that groups other units and activates them together — the successor of the System V runlevel idea.' },
    { term: 'default.target', def: 'the unit the boot activates first — usually a link to a high-level target such as the graphical one — grouping the boot\'s dependencies.' },
    { term: 'cgroup', def: 'control group — a kernel feature that groups processes; systemd lands every unit in one, so a service can never lose its children.' },
    { term: 'getty', def: 'the program that prints a login prompt on a text console; respawned, so the prompt returns after every logout.' },
    { term: 'display manager', def: 'the graphical counterpart of getty — the login screen on desktop systems.' },
    { term: 'dmesg', def: 'prints the kernel ring buffer — the kernel\'s live in-memory log, written from the first moments of stage 3.' },
    { term: 'journalctl -b', def: 'replays this boot\'s full record — kernel and service messages in order — from systemd\'s journal.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'At power-on the RAM is empty — like an empty lunchbox. Even so, the CPU runs its first instruction. Where does that instruction come from?',
      options: [
        'The boot loader copies it from /boot into RAM a moment before the CPU starts.',
        'Firmware burned into the motherboard\'s flash — the CPU\'s first fetch is wired to land there.',
        'The kernel\'s self-decompressor, present in the first sector of every disk.',
        'The EFI System Partition, which the CPU can read without any code running.',
        'An interrupt raised by the disk controller, as in interrupt-driven I/O.',
      ],
      answer: 1,
      explain: 'Correct is option 1: stage 1 is firmware — the only code that exists without being loaded. It lives in flash on the motherboard. It survives power-off. And the hardware is arranged so the first fetch lands inside it. Option 0 reverses the chain: nothing has loaded the boot loader yet, because loading it is precisely the firmware\'s job. Option 2 confuses the legs of the relay: the kernel arrives only at stage 3, carried by GRUB. Option 3 forgets that reading a FAT32 filesystem is itself work done by code — the UEFI firmware reads the ESP; a bare CPU cannot. Option 4 misapplies the device-interrupt idea from lesson 1.2: an interrupt needs a handler, and no handler exists until firmware runs.',
    },
    {
      q: 'An MBR disk\'s sector 0 is 512 bytes. Who owns them?',
      options: [
        '446 bytes of bootstrap code, 64 bytes of partition table (4 × 16-byte entries), and a 2-byte signature 0x55AA.',
        '512 bytes of pure bootstrap code — the partition table lives elsewhere, on GPT disks.',
        '64 bytes of bootstrap code, 446 bytes of partition table, and a 2-byte signature.',
        '446 bytes of bootstrap code, 2 bytes of partition table, and 64 bytes of signature.',
        'A single 512-byte GRUB2 core image, with no table or signature at all.',
      ],
      answer: 0,
      explain: 'Option 0 is the pinned arithmetic: 446 + 64 + 2 = 512. The 64 table bytes hold exactly four 16-byte primary-partition entries, and the final two bytes hold 0x55AA. Option 1 abandons the table — an MBR disk could not then describe its own four primary partitions. Options 2 and 3 are the classic swapped-number traps. Keep the three sizes ordered small to large — 2, 64, 446 — and the pairs cannot swap. Option 4 misses the point of the relay: 512 bytes cannot hold GRUB2. That is exactly why boot.img\'s only talent is loading the next, larger piece.',
    },
    {
      q: 'Why does the Linux boot take the initramfs detour? Why not mount the real root immediately during kernel startup?',
      options: [
        'To run fsck on the root before the kernel initializes its memory structures.',
        'Because the real root must always be mounted read-only, and the kernel cannot do that alone.',
        'Because GRUB cannot load a full kernel image without an archive beside it.',
        'To give Secure Boot a second chance to verify the kernel\'s signature.',
        'The driver needed to reach the real root (RAID, LVM, NVMe, a filesystem module) may be a loadable module stored on that very root — the initramfs breaks the loop.',
      ],
      answer: 4,
      explain: 'Option 4 states the chicken-and-egg: on a modular kernel the root-disk drivers are files, and the files live on the root. So the kernel mounts the initramfs — a compressed cpio archive carrying those drivers plus a tiny early user space — as its first root. It pivots to the real root only after the drivers load. Option 0 gets the timing wrong: fsck runs later, on the real root, and the ro flag exists to make that check safe, not to cause the detour. Option 1 confuses effect with cause — read-only mounting is policy applied once the root is reachable. Option 2 is backwards: GRUB loads vmlinuz perfectly well on its own; the initrd command loads the archive as cargo. Option 3 misplaces Secure Boot entirely: signature checking happens in firmware, before any loader runs.',
    },
    {
      q: 'How many unit types does systemd define, and which four does a typical boot actually lean on?',
      options: [
        'Four unit types — service, socket, target and device — and the boot uses all four equally.',
        'Six unit types, of which service and mount are the only boot-significant pair.',
        'Eleven unit types — service, socket, target, device, mount, automount, timer, path, slice, scope and swap — with service, socket, target and mount doing the boot-time work.',
        'Eleven unit types, and all eleven must reach the active state before a login prompt can appear.',
        'Seven unit types, one per runlevel numbered 0 through 6.',
      ],
      answer: 2,
      explain: 'Option 2 is the census: eleven types — service, socket, target, device, mount, automount, timer, path, slice, scope, swap. The boot-significant four are service, socket, target and mount: the daemons, the connection points, the groupings and the filesystem attachments. Option 0 swaps device into the big four and drops mount; device units exist, but they are not the boot\'s workhorses. Option 1 invents a count of six. Option 3 begins honestly and then overreaches: units activate along the dependency graph, and plenty of them — timers, paths — happily wait until after you have logged in. Option 4 confuses systemd units with System V runlevels. Runlevels are the old init\'s states, which systemd treats as legacy compatibility, not as unit types.',
    },
    {
      q: 'Which statement about PID 1 is true on a mainstream Linux distribution?',
      options: [
        'PID 1 is the kernel\'s idle thread, and the kernel simply picks another one if it dies.',
        'PID 1 is GRUB\'s resident process, kept alive to hand control to the kernel.',
        'Any process can become PID 1 by requesting it through a system call.',
        'PID 1 is init — systemd on mainstream distros — and every orphan is re-parented to it; if it dies, the kernel panics.',
        'PID 1 is the first user\'s login shell, and each new user\'s shell inherits the number.',
      ],
      answer: 3,
      explain: 'Option 3 gives the census and both constitutional duties. PID 1 is init — systemd on the current major distributions. Every process whose parent dies is re-parented to it. And its own death is fatal to the machine: the panic reads "not syncing: attempted to kill init". Option 0 describes PID 0, the kernel\'s idle/swapper thread — the other half of the census. Option 1 keeps a ghost alive: GRUB is abandoned the instant the kernel starts, and nothing of stage 2 survives into the running system. Option 2 invents a privilege that does not exist — PID 1 is created once, by the kernel, at the user-space start. Option 4 mistakes the top of a session for the root of the tree: your shell is an ordinary descendant process with an ordinary PID.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'A Linux machine boots. Put these six events in the order the machine performs them: (a) systemd walks the unit dependency graph; (b) firmware runs the first boot code; (c) getty prints a login prompt; (d) vmlinuz self-decompresses and probes devices; (e) pivot_root slides the real root into place; (f) GRUB loads vmlinuz and the initramfs into memory.',
          solution: [
            'Take the ladder: each stage exists because the stage below it loaded it. Order the events by asking which stage owns each one.',
            'Stage 1 owns (b): firmware is the first code the CPU runs.',
            'Stage 2 owns (f): GRUB finds the kernel on /boot and loads it — and the initramfs — into memory.',
            'Stage 3 owns (d): the kernel decompresses itself, initializes and probes devices.',
            'Stage 4 owns (e): early user space loads the root drivers, then pivot_root fires.',
            'Stage 5 owns (a): systemd, as PID 1, walks the unit dependency graph.',
            'Stage 6 owns (c): getty prints the prompt last, on top of everything.',
            'Hence the order, checked rung by rung against the ladder below.',
          ],
          answer: 'b → f → d → e → a → c — firmware, bootloader, kernel startup, initramfs, init and PID 1, login.',
          figures: [
            { caption: 'The settled order as a horizontal strip: firmware, bootloader, kernel startup, initramfs, init and PID 1, then login — each stage loading only the next.', svg: os14StageStripSvg() },
          ],
        },
        {
          q: 'A disk\'s sector 0 is 512 bytes. The partition table needs four 16-byte entries, and the boot signature 0x55AA takes the final 2 bytes. How many bytes remain for bootstrap code — and why does that number force GRUB into a relay race?',
          solution: [
            'Take the sector as a budget: 512 bytes in total. One sector, three claimants.',
            'Subtract the table: 4 × 16 = 64 bytes.',
            'Now, subtract the signature: 2 bytes.',
            'Check what remains: 512 − 64 − 2 = 446 bytes of bootstrap code — the pinned identity reads 446 + 64 + 2 = 512.',
            'So, ask what 446 bytes can hold: not a kernel, not a filesystem driver, not even a menu — room for exactly one talent, loading the next piece.',
            'Hence the relay: boot.img lives in the 446 bytes and loads core.img; core.img carries the filesystem driver that reaches /boot; the menu and the kernel follow.',
          ],
          answer: '446 bytes — and that is why GRUB2\'s first leg does nothing but load the second.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'After boot you run journalctl -b, and among the first lines you find: Command line: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash — and, a little later: systemd[1]: Detected architecture x86-64. Which stages have you just witnessed, and what does each field tell you?',
          solution: [
            'Take the first line: it is the kernel command line — the exact contract GRUB handed over at the end of stage 2, echoed by the kernel for the record. The labelled anatomy below takes it apart field by field.',
            'Read BOOT_IMAGE: it names the file GRUB loaded, /boot/vmlinuz-4.15.0-112-generic, so stage 2 found the kernel image on /boot and loaded it.',
            'Now, read root=UUID: it names the real root for stage 4 to find — by UUID, an identifier that never shuffles when devices are enumerated in a different order.',
            'Read the trailing knobs: ro mounts that root read-only first so fsck can check it safely before the remount read-write; quiet and splash merely hush the messages.',
            'Take the second line: the speaker is systemd and its bracketed number is 1 — the PID census made visible, so user space has started and stage 5 is walking the graph.',
            'Check the order: the stage-2 contract appears before the stage-5 message, exactly as the ladder demands.',
            'Hence the two lines bracket the middle of the boot — the hand-off in, the manager at work.',
          ],
          answer: 'Stage 2\'s hand-off (the command line) and the start of stage 5 (systemd running as PID 1) — with root= naming the real root and ro deferring writes until fsck passes.',
          figures: [
            { caption: 'The two log lines taken apart: the kernel command line GRUB handed over at stage 2, and systemd\'s first messages at stage 5, with every field labelled.', svg: os14LogAnatomySvg() },
          ],
        },
        {
          q: 'You run efibootmgr on three machines. Machine A prints a list of boot entries; machine B reports that EFI variables are not supported; machine C has no /sys/firmware/efi directory. Which road — BIOS → MBR or UEFI → GPT — is each machine on, and where does each machine\'s boot loader live?',
          solution: [
            'Take the test from the tour: efibootmgr lists entries only on UEFI machines, so machine A is on the UEFI road.',
            'So, machine A\'s loader is a .efi program — for GRUB, grubx64.efi — on the EFI System Partition, a FAT32 filesystem the firmware can navigate by itself; its disk is GPT, with the 128-entry table.',
            'Now, machine B\'s complaint means no EFI variables: the firmware is BIOS, so B is on the BIOS → MBR road, with the loader\'s first leg in the 446 bootstrap bytes of sector 0.',
            'Check machine C: a missing /sys/firmware/efi agrees with B — no UEFI, so C takes the BIOS → MBR road too.',
            'Hence the pairing to state per machine, exactly as Figure 2 drew it.',
          ],
          answer: 'A: UEFI → GPT, with grubx64.efi on the FAT32 ESP; B and C: BIOS → MBR, with boot.img starting in sector 0\'s 446 bootstrap bytes and core.img after it.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Explain the claim that a systemd boot is a dependency-graph walk, not a line. Why does systemd\'s documentation prefer the Wants dependency to Requires for most boot-time units, and what does that preference buy at boot?',
          solution: [
            'Take the starting point: at boot systemd activates default.target — a target unit grouping service, socket and mount units as dependencies.',
            'So, the walk is a graph, not a line: a unit late in the boot can depend on several earlier units, joining branches back together, and units activate whenever their dependencies are ready — in parallel, not in a numbered sequence.',
            'Now, contrast the dependency kinds: Requires propagates failure — if a required unit fails, the dependent unit is deactivated too. Wants is activation-only — the dependency is started, but its failure does not drag the dependent down.',
            'Check the cost of strictness with the classic case: a login prompt with a strict Requires on a database server means one failed database leaves you unable to log in — no way into the machine to fix it.',
            'Hence the preference: Wants keeps the boot fault-tolerant, so one broken service does not cascade into a dead system — the robustness the old sequential init could not offer.',
          ],
          answer: 'Units activate along a dependency graph as they become ready; Wants is preferred because it starts dependencies without propagating their failures, so one broken service cannot cascade into an unbootable machine.',
        },
        {
          q: 'A service daemon forks twelve worker processes, and then the original daemon process exits. What did a classic System V init administrator lose track of, what do the PID-file conventions of that era say about it, and what does systemd\'s cgroup guarantee change? Why does stop now actually stop everything?',
          solution: [
            'Take the classic world: init ran a script. The script started a daemon. The daemon forked workers and detached — and init\'s knowledge ended when the script returned.',
            'So, finding the daemon later meant ps, a service-specific mechanism, or a semi-standardized PID note such as /var/run/myservice.pid — supervision by sticky note, with the twelve workers invisible either way.',
            'Now, the systemd world: every unit\'s processes land in a control group — a cgroup owned by that unit.',
            'Check the key property: forking does not escape a cgroup — the daemon and all twelve workers remain in the service\'s group even after the original process exits.',
            'So, stop becomes total: systemd can enumerate the group\'s members and signal every one of them, and status lists the true processes.',
            'Hence the supervision trick that helped systemd win: a service can never lose its children.',
          ],
          answer: 'The PID-file era lost the forked workers; cgroups keep every descendant in the unit\'s control group, so stopping the unit really stops all of it.',
        },
      ],
    },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.R — section A (part-os1R-a.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-a.ts — seat 1.R 'Unit 1 Completion Review', chunk a (CS RUN 23).
// FIRST THIRD: the compression discipline — the whole unit in four load-bearing
// sentences (one per seat), Illustration 1 (the mixed census quiz-walk that
// files seven scattered facts into their seats), then the census harvest: the
// terms block, the full revision table (every count the unit pinned, side by
// side) and the census-bar dashboard figure. Body figure 1 of 2 lives here
// (the census bar); the concept map, Illustration 2, the exam map, the quiz
// (key [2, 3, 1, 0, 4] per the pin census) and the three mixed exercise sets
// live in chunks b and c. Every number below is pinned in pins-os1.txt or
// derived from it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: the census bar (the unit's one-glance dashboard) */
/* ------------------------------------------------------------------ */

function os1RCensusBarSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669',
    green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 11, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The unit in numbers — every census, one glance', teal, '700', 13, 'start'))
  p.push(T(746, 24, 'one segment = one member', lime, '600', 10.5, 'end'))
  const rows = [
    { label: '1.1 · the three illusions', n: 3 },
    { label: '1.1 · the nine services (6 + 3)', n: 9 },
    { label: '1.2 · syscall categories', n: 6 },
    { label: '1.3 · THE\'s levels (0-5)', n: 6 },
    { label: '1.3 · kernel structures', n: 5 },
    { label: '1.4 · systemd unit types', n: 11 },
    { label: '1.4 · boot stages', n: 6 },
  ]
  rows.forEach((r, i) => {
    const y = 42 + i * 38
    p.push(T(200, y + 17, r.label, ink, '600', 11, 'end'))
    const fill = i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    for (let k = 0; k < r.n; k++) {
      const x = 212 + k * 39
      p.push(`<rect x="${x}" y="${y}" width="36" height="26" rx="4" fill="${fill}" stroke="${green}" stroke-width="1"/>`)
    }
    const endX = 212 + r.n * 39 - 3
    p.push(`<circle cx="${endX + 24}" cy="${y + 13}" r="13" fill="${orange}"/>`)
    p.push(T(endX + 24, y + 17.5, String(r.n), '#ffffff', '700', 13))
  })
  p.push(T(14, 330, 'also pinned: 2 modes · 3 traps · 3 parameter methods · 13 syscall numbers', tealLine, '600', 10.5, 'start'))
  p.push(T(14, 347, '4 sandwich layers · 5 HLW levels · 512 = 446 + 64 + 2', tealLine, '600', 10.5, 'start'))
  return `<svg viewBox="0 0 760 362" role="img" aria-label="Census bar dashboard: seven horizontal bands, one segment per member, counts in orange badges — three illusions, nine services, six syscall categories, six THE levels, five kernel structures, eleven systemd unit types, six boot stages." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 1.4 — A Linux Boots: the Live Tour (seat 1.4, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson14: Lesson = {
  id: 'os-a-linux-boots-the-live-tour',
  number: '1.4',
  title: 'A Linux Boots: the Live Tour',
  concepts: ['firmware', 'BIOS and UEFI', 'MBR and GPT', 'the bootloader', 'GRUB2', 'vmlinuz and initramfs', 'early user space', 'PID 1', 'systemd units', 'the boot log'],
  objectives: ['after this lesson, you can name the six boot stages in order and what each one hands to the next', 'after this lesson, you can explain why the kernel needs the initramfs detour', 'after this lesson, you can read a real boot log line', 'after this lesson, you can say what PID 1 does and why systemd won'],
  prerequisites: ['os-the-structures-census'],
  sources: ['cs-os-hlw3e-ch1-5-6', 'cs-os-web-the-systemd'],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

