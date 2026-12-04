import type { Block } from '../../../src/data/library/types'
import { os14LogAnatomySvg, os14StageStripSvg } from './part-os14-a'

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part C: systemd, login, the boot log, the close,         */
/* the quiz (key V-OS14) and the exercises                             */
/* ------------------------------------------------------------------ */

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Stage 5 · PID 1 and the systemd Dependency Machine' },

  { kind: 'para', text: 'Stage 5 begins when the pivot has finished and the real init execs as PID 1. **init** is a user-space program like any other — it lives in /sbin alongside the other system binaries — and its main purpose is to start and stop the essential service processes of the machine. Two older varieties are worth naming because you will meet them on older systems and in exam papers: System V init, the traditional sequenced init with its origins in Unix System V, standard before RHEL 7.0 and Debian 8; and Upstart, the init on Ubuntu before 15.04. Others exist, especially on embedded platforms — Android runs its own init, and runit is popular on lightweight systems. But on all current releases of the major distributions, the standard implementation is **systemd**, and the rest of this section is about how it thinks.' },

  { kind: 'para', text: 'First, the world it replaced, because systemd\'s design only makes sense against it. System V init ran a series of scripts, one at a time, in sequence — each script starting one service or configuring one piece of the machine, moving through numbered runlevels 0 through 6 on the way. The scheme was simple and flexible, and it had four honest costs. Performance suffered, because two parts of the boot sequence could not normally run at once. Managing the running system was hard: to find a service daemon\'s PID you needed ps, some service-specific trick, or a semi-standardized PID file such as /var/run/myservice.pid — supervision by sticky note. The scripts carried heavy boilerplate. And there was little notion of on-demand startup: nearly everything fired at boot, whether or not anyone ever used it.' },

  { kind: 'para', text: 'systemd\'s answer is the **unit**: a named goal for a system task, with instructions for carrying it out and dependencies on other units. When you activate a unit, systemd first activates its dependencies, then the unit itself — and crucially, it does not follow a rigid sequence: units activate whenever they are ready, in parallel, and after boot systemd can keep activating units in response to system events. Units come in eleven types, and the census is pinned: service, socket, target, device, mount, automount, timer, path, slice, scope and swap. Four of those do the boot-time work on a typical machine — service units controlling the daemons, target units grouping other units, socket units representing incoming connection points, and mount units representing filesystem attachments. Table 1 lays out all eleven for revision.' },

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

  { kind: 'para', text: 'The boot itself is triggered by activating one special unit: **default.target**, normally a target unit that groups a crowd of service, socket and mount units as dependencies (on most systems it is a link to some higher-level target — the one that brings up your graphical desktop, for instance). You might expect the dependencies to form a tree, one unit branching into the next stage of the boot; they actually form a graph, because a unit that comes late in the boot can depend on several earlier units, joining branches back together. So the honest mental model is the one worth taking into the exam: the boot is a dependency-graph walk, not a line. Nothing steps through a numbered sequence — units become ready, and systemd activates whatever their readiness unlocks, which is exactly where the parallel speed-up over System V init comes from.' },

  { kind: 'para', text: 'The second half of systemd\'s victory is supervision, and it rests on **cgroups** — control groups, a kernel feature for grouping processes. Every unit systemd starts lands in its own control group, and membership is inherited: a daemon may fork a dozen workers and detach itself from its original process, but none of the children can escape the service\'s cgroup. That is the end of the PID-file era. A service can never lose its children; status commands show the real processes; and stop actually stops everything in the group, not just the one process a script happened to launch. Chapter 2 will give you the process machinery to read this precisely — for now, hold the one sentence: systemd tracks what it starts, because the kernel groups it, and so stopping is total.' },

  { kind: 'callout', tone: 'insight', title: 'Why systemd won', text: 'Not one feature but a pair. The dependency graph replaced the sequential script line: units activate in parallel as they become ready, and with Wants-style dependencies a single failed service does not cascade into a dead boot. And cgroups replaced the sticky note: every started unit\'s processes stay in a control group, so supervision is real and stopping is total. Speed and control, together, are why every major distribution adopted it — and why "the boot is a graph walk, not a line" is the sentence to carry into the exam hall.' },

  { kind: 'heading', text: 'Stage 6 · Login, the Boot Log, and the End of the Tour' },

  { kind: 'para', text: 'The last hand-off belongs to the user. As the dependency graph fills in, activation reaches the login units. On a text console, **getty** is the program that prints the login prompt — one per virtual console, /dev/tty1 under your fingers at ALT-F1, /dev/tty2 one keystroke away — and it is respawned: log out, and the prompt comes back, because the unit system restarts it. On a graphical desktop, a **display manager** plays the same role with pictures: the login screen is stage 6. Either way, remember the rough order in which user space fills in: init first, then essential low-level services such as udevd and the logging daemon, then network configuration, then the mid- and high-level services such as cron and printing, and only at the end the login prompts, GUIs and high-level applications. Your session starts on top of everything the five stages built — the top of the graph, not its center.' },

  { kind: 'para', text: 'Now the black box, opened. Splash screens hide the boot, but the machine keeps a complete record, and two commands read it. **dmesg** prints the kernel ring buffer — the kernel\'s own rolling in-memory log, written from the first instruction of stage 3. **journalctl -b** replays the current boot from the journal — kernel messages plus every service\'s messages, in order; on a systemd machine the boot-time kernel messages live in the journal, and older systems keep theirs in /var/log files such as kern.log. Read a real boot and the tour unrolls in front of you, stage by stage: a microcode line and a Linux version line; the Command line echo of stage 2\'s contract; the device probes of stage 3, where a disk announces itself — sd 2:0:0:0: [sda] 468862128 512-byte logical blocks, a 240 GB disk introducing its sectors; the freeing of unused kernel memory as the kernel tidies up; Run /init as init process — stage 3 handing the machine to stage 4; EXT4-fs (sda1): mounted filesystem — the real root arriving; and then the systemd[1] lines, whose [1] is the PID census made visible: systemd running in system mode, detecting the architecture, setting the hostname, and Reached target after Reached target as the graph of stage 5 fills in toward the door.' },

  { kind: 'para', text: 'That last observation is the practical payoff of the whole lesson: the last log line names the stage that died. A boot failure is never a mystery once you can read backward from the final message through the ladder — which is exactly what Illustration 3 practises.' },

  { kind: 'example', title: 'Illustration 3. Three failures, three stages', steps: [
    'Take failure A: a blinking cursor right after the firmware logo — no menu, no messages, nothing. The logo proves the firmware ran, so stage 1 completed; but nothing it loaded ever answered, so stage 2 never came up. On the BIOS road, suspect a wiped MBR bootstrap; on the UEFI road, suspect Secure Boot rejecting an unsigned loader.',
    'Take failure B: a burst of kernel messages, then a halt on a panic reading "not syncing: attempted to kill init". The kernel itself ran, so stages 1 through 3 worked; the message names the crime — init, PID 1, died — and by the constitutional rule the kernel panicked in response. The death belongs to stage 5.',
    'Take failure C: services flash by, then the boot stalls after Reached target Local File Systems, and no login prompt ever appears. Targets are being reached, so stage 5\'s graph walk is running; what is stuck is a unit that the login target waits on — the failure lives at the tail of stage 5, before stage 6 can open the door.',
    'Hence the diagnostic rule: read the last line, name its stage, and work backward through the ladder from there.',
  ], answer: 'A = stage 2 (no boot loader answered the firmware); B = stage 5 (PID 1 died and the kernel panicked); C = the tail of stage 5 into stage 6 (a waited-on unit never finished).' },

  { kind: 'para', text: 'The tour compresses into one sentence, and it is worth memorizing exactly: firmware finds a loader, the loader finds a kernel, the kernel finds its drivers, the drivers find the root, systemd builds the machine, login opens the door. Six stages, six hand-offs, one machine awake. Notice what the sentence does not contain: no stage trusts the next, no stage could do the next one\'s job, and no stage survives its own success — the firmware is jumped away from, GRUB is abandoned mid-air, the initramfs is deleted. Booting is not a program; it is a relay of expendables, each runner built to hand the baton on and vanish.' },

  { kind: 'para', text: 'And with the door open, this book changes gear. Every illusion lesson 1.1 priced — the exclusive machine, endless memory, durable named files — is about to be sold to real customers, because the manager is finally running and the machine is finally idle: PID 0 is looping, PID 1 is supervising, and no workload exists yet. The process is chapter 2\'s subject, and it is the very next thing that happens on your machine: the moment you log in, the manager meets its first workload. The next time you watch a machine boot, count the stages — and when the prompt appears, you will know exactly which six miracles just ran to put it there.' },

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
      q: 'At power-on the CPU executes its first instruction even though RAM is empty. Where does that first instruction come from?',
      options: [
        'The boot loader copies it from /boot into RAM a moment before the CPU starts.',
        'Firmware burned into the motherboard\'s flash — the CPU\'s first fetch is wired to land there.',
        'The kernel\'s self-decompressor, present in the first sector of every disk.',
        'The EFI System Partition, which the CPU can read without any code running.',
        'An interrupt raised by the disk controller, as in interrupt-driven I/O.',
      ],
      answer: 1,
      explain: 'Correct is option 1: stage 1 is firmware — the only code that exists without being loaded. It lives in flash on the motherboard, survives power-off, and the hardware is arranged so the first fetch lands inside it. Option 0 reverses the chain: nothing has loaded the boot loader yet, because loading it is precisely the firmware\'s job. Option 2 confuses the legs of the relay: the kernel arrives only at stage 3, carried by GRUB. Option 3 forgets that reading a FAT32 filesystem is itself work done by code — the UEFI firmware reads the ESP; a bare CPU cannot. Option 4 misapplies the device-interrupt idea from lesson 1.2: an interrupt needs a handler, and no handler exists until firmware runs.',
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
      explain: 'Option 0 is the pinned arithmetic: 446 + 64 + 2 = 512, the 64 table bytes holding exactly four 16-byte primary-partition entries and the final two bytes holding 0x55AA. Option 1 abandons the table — an MBR disk could not then describe its own four primary partitions. Options 2 and 3 are the classic swapped-number traps; keep the three sizes ordered small to large — 2, 64, 446 — and the pairs cannot swap. Option 4 misses the point of the relay: 512 bytes cannot hold GRUB2, which is exactly why boot.img\'s only talent is loading the next, larger piece.',
    },
    {
      q: 'Why does the Linux boot take an initramfs detour instead of mounting the real root immediately during kernel startup?',
      options: [
        'To run fsck on the root before the kernel initializes its memory structures.',
        'Because the real root must always be mounted read-only, and the kernel cannot do that alone.',
        'Because GRUB cannot load a full kernel image without an archive beside it.',
        'To give Secure Boot a second chance to verify the kernel\'s signature.',
        'The driver needed to reach the real root (RAID, LVM, NVMe, a filesystem module) may be a loadable module stored on that very root — the initramfs breaks the loop.',
      ],
      answer: 4,
      explain: 'Option 4 states the chicken-and-egg: on a modular kernel the root-disk drivers are files, and the files live on the root. The kernel therefore mounts the initramfs — a compressed cpio archive carrying those drivers plus a tiny early user space — as its first root, and pivots to the real root only after the drivers load. Option 0 gets the timing wrong: fsck runs later, on the real root, and the ro flag exists to make that check safe, not to cause the detour. Option 1 confuses effect with cause — read-only mounting is policy applied once the root is reachable. Option 2 is backwards: GRUB loads vmlinuz perfectly well on its own; the initrd command loads the archive as cargo. Option 3 misplaces Secure Boot entirely: signature checking happens in firmware, before any loader runs.',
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
      explain: 'Option 2 is the census: eleven types — service, socket, target, device, mount, automount, timer, path, slice, scope, swap — and the boot-significant four are service, socket, target and mount: the daemons, the connection points, the groupings and the filesystem attachments. Option 0 swaps device into the big four and drops mount; device units exist, but they are not the boot\'s workhorses. Option 1 invents a count of six. Option 3 begins honestly and then overreaches: units activate along the dependency graph, and plenty of them — timers, paths — happily wait until after you have logged in. Option 4 confuses systemd units with System V runlevels; runlevels are the old init\'s states, which systemd treats as legacy compatibility, not as unit types.',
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
      explain: 'Option 3 gives the census and both constitutional duties: PID 1 is init — systemd on the current major distributions — every process whose parent dies is re-parented to it, and its own death is fatal to the machine: the panic reads "not syncing: attempted to kill init". Option 0 describes PID 0, the kernel\'s idle/swapper thread — the other half of the census. Option 1 keeps a ghost alive: GRUB is abandoned the instant the kernel starts, and nothing of stage 2 survives into the running system. Option 2 invents a privilege that does not exist — PID 1 is created once, by the kernel, at the user-space start. Option 4 mistakes the top of a session for the root of the tree: your shell is an ordinary descendant process with an ordinary PID.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'A Linux machine boots. Put these six events in the order the machine performs them: (a) systemd walks the unit dependency graph; (b) firmware runs the first boot code; (c) getty prints a login prompt; (d) vmlinuz self-decompresses and probes devices; (e) pivot_root slides the real root into place; (f) GRUB loads vmlinuz and the initramfs into memory.',
          solution: [
            'Take the ladder: each stage exists because the stage below it loaded it, so order the events by asking which stage owns each one.',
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
            'Take the sector as a budget: 512 bytes in total.',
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
            'Take the first line: it is the kernel command line — the exact contract GRUB handed over at the end of stage 2, echoed by the kernel for the record; the labelled anatomy below takes it apart field by field.',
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
            'Now, contrast the dependency kinds: Requires propagates failure — if a required unit fails, the dependent unit is deactivated too; Wants is activation-only — the dependency is started, but its failure does not drag the dependent down.',
            'Check the cost of strictness with the classic case: a login prompt with a strict Requires on a database server means one failed database leaves you unable to log in — no way into the machine to fix it.',
            'Hence the preference: Wants keeps the boot fault-tolerant, so one broken service does not cascade into a dead system — the robustness the old sequential init could not offer.',
          ],
          answer: 'Units activate along a dependency graph as they become ready; Wants is preferred because it starts dependencies without propagating their failures, so one broken service cannot cascade into an unbootable machine.',
        },
        {
          q: 'A service daemon forks twelve worker processes, and then the original daemon process exits. What did a classic System V init administrator lose track of, what do the PID-file conventions of that era say about it, and what does systemd\'s cgroup guarantee change? Why does stop now actually stop everything?',
          solution: [
            'Take the classic world: init ran a script; the script started a daemon; the daemon forked workers and detached — and init\'s knowledge ended when the script returned.',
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
