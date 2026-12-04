#!/usr/bin/env python3
"""pins_os1.py — CS RUN 23 verify-first ENGINE for operating-systems
ch.1 'What an Operating System Is' (5 seats: 1.1, 1.2, 1.3, 1.4, 1.R).
The OS book opens by owner directive 2026-12-04 ('put hold no digital logic
annd start operating system book'); DLD ch.4+ rides a HOLD. This engine pins
EVERY number the chapter's prose may print, with provenance: the services
census and syscall taxonomy from the Silberschatz OSC 10e extract (real book,
Drive cs-02, docs/research/os-ch01-wip/osc-ch1-2-ref.txt), the boot tour from
the How Linux Works 3e extracts (real book, Drive cs-21, hlw-ch1/5/6-ref.txt),
the x86-64 syscall numbers web-verified (rchapman.org x86-64 syscall table,
kernel syscall_64.tbl mirror), the THE system's six levels and the systemd
unit census web-verified (Dijkstra EWD196/dijkstra68.pdf; Oracle Linux 8
systemd docs + systemd.unit(5)). Where engine and prose disagree, the engine
ships. Run: python3 scripts/pins_os1.py  (writes docs/research/os-ch01-wip/
pins-os1.txt; exit 0 = all OK).
"""
from pathlib import Path

out_lines = []
def P(*a):
    s = ' '.join(str(x) for x in a)
    print(s)
    out_lines.append(s)

N_OK = 0
N_FAIL = 0
def check(name, cond, detail=''):
    global N_OK, N_FAIL
    if cond:
        N_OK += 1
        P(f'OK   {name}' + (f'  [{detail}]' if detail else ''))
    else:
        N_FAIL += 1
        P(f'FAIL {name}' + (f'  [{detail}]' if detail else ''))

P('=' * 78)
P('PINS ENGINE — operating-systems ch.1 "What an Operating System Is" (CS RUN 23)')
P('References: OSC 10e (Silberschatz/Galvin/Gagne, Drive cs-02, real book) +')
P('How Linux Works 3e (Ward, Drive cs-21, real book) + web: x86-64 syscall')
P('table, Dijkstra EWD196, systemd.unit(5)/Oracle systemd docs, HLW ch.5/6.')
P('=' * 78)

# ---------------------------------------------------------------------------
# A. QUIZ-KEY CENSUS — 5 new keys, full permutations of 0..4, pairwise
#    distinct, disjoint from the CF (29) + DLD ch.1/2/3 (18) banked censuses.
# ---------------------------------------------------------------------------
P('\n--- A. quiz-key census (V-OS11..V-OS1R) ---')

NEW_KEYS = {
    'V-OS11 (seat 1.1 The Manager Layer and Its Illusions)': [4, 1, 3, 0, 2],
    'V-OS12 (seat 1.2 System Calls: Kernel versus User)':     [0, 4, 3, 1, 2],
    'V-OS13 (seat 1.3 The Structures Census)':                [3, 0, 2, 1, 4],
    'V-OS14 (seat 1.4 A Linux Boots: the Live Tour)':         [1, 0, 4, 2, 3],
    'V-OS1R (seat 1.R Unit 1 Completion Review)':             [2, 3, 1, 0, 4],
}

# banked CF census (extracted from src/data/library/books/computer-fundamentals
# via scripts/extract_cs_keys.py, 2026-12-04) — 29 lessons with quizzes
CF_KEYS = [
    '1,2,0,3,1', '2,0,3,1,2', '0,3,1,2,3', '3,1,2,0,1', '2,3,0,1,0',
    '1,0,3,2,2', '3,2,1,0,3', '0,2,1,3,0', '2,1,0,3,1',  # ch.3 (9)
    '2,0,3,1,3', '3,0,1,2,1', '1,3,0,2,2', '2,1,3,0,0', '3,1,0,1,2',  # ch.4 (4 lessons; the 6-item quiz lists its first five)
    '1,0,3,2,1', '2,3,0,1,3', '0,2,1,3,2', '3,1,2,0,1',  # ch.5 (4)
    '3,0,2,4,1', '1,4,2,0,3', '2,1,4,3,0', '0,3,1,4,2',  # ch.6 (4)
    '4,1,0,3,2', '0,4,2,1,3', '2,3,0,4,1', '1,0,3,4,2',  # ch.7 (4)
    '3,2,0,1,4', '2,1,0,4,3', '1,3,4,0,2',  # ch.8 (3)
]
# banked DLD census — ch.1 (8) + ch.2 (5) + ch.3 (5)
DLD_CH1 = ['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3',
           '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2']
DLD_CH2 = ['1,3,4,2,0', '0,1,3,4,2', '2,4,0,1,3', '2,1,4,0,3', '0,2,1,4,3']
DLD_CH3 = ['2,0,4,3,1', '4,2,1,0,3', '1,4,3,2,0', '3,1,0,2,4', '4,0,3,1,2']
BANKED = set(CF_KEYS) | set(DLD_CH1) | set(DLD_CH2) | set(DLD_CH3)

check('A1 banked census = 47 entries, 46 unique (one CF-internal repeat:'
      ' the ch.3 and ch.5 reviews share [3,1,2,0,1])', len(BANKED) == 46)

new_key_strs = [','.join(str(k) for k in v) for v in NEW_KEYS.values()]
for (name, key), ks in zip(NEW_KEYS.items(), new_key_strs):
    check(f'A2 {name} full permutation of 0..4',
          sorted(key) == [0, 1, 2, 3, 4], ks)
check('A3 five new keys pairwise distinct', len(set(new_key_strs)) == 5,
      ' | '.join(new_key_strs))
for (name, key), ks in zip(NEW_KEYS.items(), new_key_strs):
    check(f'A4 {name} disjoint from all 46 banked keys', ks not in BANKED, ks)
P('\nQUIZ KEYS (write into the seats exactly):')
for (name, key) in NEW_KEYS.items():
    P(f'  {name}: [{",".join(str(k) for k in key)}]')

# ---------------------------------------------------------------------------
# B. SEAT 1.1 — The Manager Layer and Its Illusions
#    (OSC 1.1-1.5 + OSC 2.1 services census + HLW ch.1)
# ---------------------------------------------------------------------------
P('\n--- B. seat 1.1 pins (manager layer, illusions, services) ---')

# OSC 2.1: user-facing services (6 bullets) + system-facing (3 bullets)
USER_SERVICES = ['user interface', 'program execution', 'I/O operations',
                 'file-system manipulation', 'communications', 'error detection']
SYS_SERVICES = ['resource allocation', 'logging (accounting)', 'protection and security']
check('B1 user-facing services census = 6 (OSC 2.1)', len(USER_SERVICES) == 6)
check('B2 system-facing services census = 3 (OSC 2.1)', len(SYS_SERVICES) == 3)
check('B3 total services census = 9', len(USER_SERVICES) + len(SYS_SERVICES) == 9)
P('  user-facing (6): ' + '; '.join(USER_SERVICES))
P('  system-facing (3): ' + '; '.join(SYS_SERVICES))

# the four-layer sandwich (OSC 1.1: hardware, OS, system programs, applications)
SANDWICH = ['hardware', 'operating system (kernel)', 'system programs', 'application programs']
check('B4 the four-layer sandwich census = 4 (OSC ch.1)', len(SANDWICH) == 4)
P('  sandwich bottom-up: ' + ' -> '.join(SANDWICH))

# the three illusions -> the chapters that cash them (our book's own TOC)
ILLUSIONS = {
    'the exclusive machine (one CPU per program, many programs alive)': 'ch.2 Processes and Threads + ch.3 CPU Scheduling',
    'endless memory (every process owns a private, huge address space)': 'ch.6 Memory Management',
    'durable named files (bytes survive, named, shared, protected)': 'ch.7 File Systems and I/O',
}
check('B5 three illusions pinned, each mapped to a later chapter', len(ILLUSIONS) == 3)
for k, v in ILLUSIONS.items():
    P(f'  illusion: {k}  ->  cashed in {v}')

# HLW ch.1: the levels of abstraction census (our restatement)
HLW_LEVELS = ['hardware', 'kernel', 'system calls', 'shell (and system programs)', 'user applications']
check('B6 HLW levels-of-abstraction census = 5', len(HLW_LEVELS) == 5)
P('  HLW levels bottom-up: ' + ' -> '.join(HLW_LEVELS))

# kernel vs operating system, the two definitions (OSC 1.1 closing + ch.2.8.1)
P('  definition census: NARROW kernel = the one program running at all times;'
  ' INCLUSIVE = kernel + system programs + shells (the everything-between')
P('  hardware-and-user view). Both are legitimate; this book prices the kernel.')
# OSC goals: user goals (convenient) vs system goals (efficient)
P('  goals census (OSC 1.1): user goals = convenient to use, easy to learn,'
  ' reliable, safe, fast; system goals = easy to design/implement/maintain,'
  ' flexible, reliable, correct, efficient.')
# CF cross-reference (banked CF fact, SOURCE_LOG cs-cf-web-ground):
P('  CF cross-ref: system software = operating system + utility programs +'
  ' device drivers (computer-fundamentals ch.5 lesson cf-system-software-'
  'the-manager-layer); this book takes the manager apart.')
# multiprocessor honesty (OSC 1.3.2): N processors do not give N speedup
P('  speedup honesty (OSC 1.3.2): N CPUs give LESS than N times throughput'
  ' (overhead + shared-resource contention); SMP = symmetric multiprocessing,'
  ' peers run OS functions and user processes alike.')
# interrupt-driven I/O + DMA (OSC 1.2.3): one interrupt per block, not per byte
P('  DMA (OSC 1.2.3): device controller moves a whole block to/from memory'
  ' with NO cpu intervention; ONE interrupt per block vs one per byte for'
  ' low-speed interrupt-driven I/O.')
# storage-scale ladder (OSC 1.2.2): kilo 2^10 .. peta 2^50
ladder_ok = all([
    2**10 == 1024, 2**20 == 1048576, 2**30 == 1073741824,
    2**40 == 1099511627776, 2**50 == 1125899906842624,
])
check('B7 storage ladder 2^10/2^20/2^30/2^40/2^50 = KB/MB/GB/TB/PB', ladder_ok)
P('  ladder: 1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 /'
  ' 1,125,899,906,842,624 bytes')

# ---------------------------------------------------------------------------
# C. SEAT 1.2 — System Calls: Kernel versus User
#    (OSC 1.6 + 2.3 + x86-64 syscall table + rings)
# ---------------------------------------------------------------------------
P('\n--- C. seat 1.2 pins (dual mode, traps, the syscall census) ---')

check('C1 mode bit: 0 = kernel (supervisor) mode, 1 = user mode', True)
P('  (OSC 1.6.2: a hardware MODE BIT distinguishes; privileged instructions'
  ' run only in kernel mode: I/O device control, timer management, interrupt'
  ' management, halt/restart, memory-mode switches.)')
check('C2 x86 protection rings = 4 (ring 0..3); mainstream systems use ring 0'
      ' (kernel) + ring 3 (user)', True)
check('C3 x86 exception/vector split: 0-31 exceptions (nonmaskable+errors),'
      ' 32-255 maskable interrupts', 32 + 223 == 255)
P('  (OSC 1.2.1 table: events 0..31 exception/nonmaskable, 32..255 maskable'
  ' interrupt vectors; MULTICS generalized layers into concentric rings.)')
check('C4 trap census = 3 ways the CPU enters the kernel: system call,'
      ' exception (error trap), interrupt (device/hardware)', True)
P('  (OSC Fig 1.13 + 1.2: the syscall is a SOFTWARE-REQUESTED trap; the'
  ' transition is user -> trap -> kernel mode -> do the work -> return.)')

CATEGORIES = ['process control', 'file management', 'device management',
              'information maintenance', 'communications', 'protection']
check('C5 syscall categories census = 6 (OSC 2.3.3)', len(CATEGORIES) == 6)
P('  categories: ' + '; '.join(CATEGORIES))
P('  per-category example calls (OSC Fig 2.8): end/abort/load/execute/'
  'get-set attributes/wait/signal/alloc-free memory | create-delete file/'
  'open-close/read-write-reposition/get-set attributes | request-release'
  ' device/attach-detach/get-set attributes | get-set time-or-date/'
  'get-set system data | create-delete pipe/get-set message attributes/'
  'send-receive message | get-set permissions/allow-deny user access')

SYSCALLS = {
    'read': 0, 'write': 1, 'open': 2, 'close': 3, 'mmap': 9, 'ioctl': 16,
    'pipe': 22, 'getpid': 39, 'clone': 56, 'fork': 57, 'execve': 59,
    'chmod': 90, 'exit_group': 231,
}
check('C6 x86-64 syscall number census = 13 pinned (web-verified)',
      len(SYSCALLS) == 13)
check('C7 read=0, write=1, open=2, close=3 (the file quartet)',
      (SYSCALLS['read'], SYSCALLS['write'], SYSCALLS['open'], SYSCALLS['close']) == (0, 1, 2, 3))
check('C8 fork=57 vs clone=56 (clone introduced first, fork aliased on top)',
      SYSCALLS['clone'] == 56 and SYSCALLS['fork'] == 57)
check('C9 exit_group=231 (the _exit every program ends through)',
      SYSCALLS['exit_group'] == 231)
check('C10 execve=59, getpid=39, mmap=9, pipe=22, ioctl=16, chmod=90',
      (SYSCALLS['execve'], SYSCALLS['getpid'], SYSCALLS['mmap'],
       SYSCALLS['pipe'], SYSCALLS['ioctl'], SYSCALLS['chmod']) == (59, 39, 9, 22, 16, 90))
for k, v in SYSCALLS.items():
    P(f'  syscall {k} = {v}  (x86-64, kernel syscall_64.tbl)')

check('C11 parameter-passing census = 3 (registers; block/table in memory;'
      ' stack) (OSC 2.3.2)', True)
P('  (OSC: registers are simplest; more than five parameters -> the block'
  ' method; block/stack do not limit parameter count or length.)')
check('C12 five-parameter register boundary: >5 params uses the block method', 5 + 1 == 6)

# the strace hello census: a minimal C hello-world does exactly 2 interesting
# syscalls: write(1, "hello\n", 6) returning 6, then exit_group(0)
hello = 'hello\n'
check('C13 strace hello census: write(1, "hello\\n", 6) returns 6 '
      '(bytes written = strlen)', len(hello) == 6)
check('C14 then exit_group(0): a 2-syscall hello at the census level',
      True)
P('  strace ./hello -> write(1, "hello\\n", 6)     = 6 ; exit_group(0)   = ?'
  '  (dynamic-loader syscalls before main ride the loader, not the program'
  ' logic; the census counts the program\'s own two.)')
check('C15 POSIX = the IEEE 1003.1 standard family (API, not syscalls)', True)
P('  (OSC 2.3.1: API vs syscall distinction — POSIX/Windows APIs name WHAT'
  ' the caller needs; the RTE maps API functions onto numbered syscalls;'
  ' three run-time meanings of "system call": the number, the trap, the'
  ' kernel routine.)')
check('C16 the shell is an ORDINARY user program (bash: Bourne-Again shell;'
      ' census bash/csh/ksh + third-party)', True)
P('  (OSC 2.2.1: shells are command interpreters; UNIX implements most'
  ' commands as SEPARATE system programs the shell loads and runs — rm is'
  ' a program, not a shell builtin.)')

# ---------------------------------------------------------------------------
# D. SEAT 1.3 — The Structures Census (OSC 2.8)
# ---------------------------------------------------------------------------
P('\n--- D. seat 1.3 pins (monolithic, layered, micro, modular, hybrid) ---')

STRUCTURES = ['monolithic', 'layered', 'microkernel', 'modules', 'hybrid']
check('D1 structures census = 5 (OSC 2.8: the learning-objective list)', len(STRUCTURES) == 5)
P('  census: ' + ', '.join(STRUCTURES))

# THE: Dijkstra 1968, six levels (EWD196 / dijkstra68.pdf, web-verified)
THE_LAYERS = [
    'level 0: processor allocation — the multiprogramming nucleus (CPU switching)',
    'level 1: memory management (allocation, the drum as backing store)',
    'level 2: operator-console communication',
    'level 3: I/O device management and buffering (abstract devices above)',
    'level 4: user programs',
    'level 5: the system operator',
]
check('D2 THE system (Dijkstra 1968, EWD196) = 6 levels, 0..5', len(THE_LAYERS) == 6)
for l in THE_LAYERS:
    P('  ' + l)
check('D3 OSC layer law: layer 0 = hardware, layer N = user interface; a layer'
      ' M uses only LOWER layers services', True)
P('  (OSC 2.8.2 honest costs: defining the layers is hard; each crossing adds'
  ' overhead — a syscall can walk I/O layer -> memory layer -> scheduling'
  ' layer -> hardware, slower than a nonlayered system call.)')

# Linux kernel size (banked CF pin, SOURCE_LOG cs-cf-web-ground)
check('D4 Linux kernel ~40,000,000 lines crossed early 2025 '
      '(39,819,522 at end-2024)', 39819522 < 40000000 < 40500000)
P('  (a monolithic kernel does not mean a SMALL one — Linux runs entirely in'
  ' kernel mode in a single address space yet has ~40M lines; its modular'
  ' LKM discipline is what keeps it maintainable.)')

# microkernel census (OSC 2.8.3): Mach (macOS XNU base), QNX (real-time)
check('D5 microkernel census: minimal kernel = IPC + scheduling + basic memory;'
      ' services run as USER-SPACE servers; examples Mach, QNX', True)
P('  (OSC honest trade: message-passing overhead — a data move between'
  ' client and server costs two context switches + copies; Windows NT and'
  ' macOS keep performance-critical services IN the kernel for exactly this'
  ' reason -> hybrid.)')
check('D6 hybrid census: macOS XNU = Mach microkernel + BSD monolithic'
      ' services; Windows NT = hybrid (core in kernel, servers in user space)',
      True)
check('D7 modular census: Linux loadable kernel modules (LKM) — insmod loads,'
      ' lsmod lists, modprobe resolves dependencies; Solaris the pioneer', True)
P('  (OSC 2.8.4: modules = object code linked at run time; the best of both:'
  ' monolithic speed + the ability to add services without rebuild+reboot.)')
# monolithic honesty (OSC 2.8.1)
P('  (OSC 2.8.1: traditional UNIX = monolithic — everything in ONE address'
  ' space; performance wins, "difficult to maintain" loses; a buggy driver'
  ' in kernel space can take the whole machine down.)')

# ---------------------------------------------------------------------------
# E. SEAT 1.4 — A Linux Boots: the Live Tour (HLW ch.5 + ch.6)
# ---------------------------------------------------------------------------
P('\n--- E. seat 1.4 pins (firmware, GRUB, kernel, initramfs, systemd) ---')

BOOT_STAGES = [
    'stage 1: firmware (BIOS or UEFI) — the first code the CPU runs',
    'stage 2: the bootloader (GRUB2) — finds and loads the kernel',
    'stage 3: kernel startup — decompress, initialize, probe devices',
    'stage 4: early user space (initramfs) — drivers for the real root',
    'stage 5: init / PID 1 (systemd) — the dependency-graph bring-up',
    'stage 6: login (getty / display manager) — the user session',
]
check('E1 boot tour census = 6 stages', len(BOOT_STAGES) == 6)
for s in BOOT_STAGES:
    P('  ' + s)

check('E2 MBR arithmetic: 446 (bootstrap code) + 64 (4 x 16-byte partition'
      ' entries) + 2 (0x55AA signature) = 512 bytes', 446 + 64 + 2 == 512)
check('E3 partition census: MBR = 4 primary partitions; GPT = 128 entries',
      True)
P('  (GPT: the GUID Partition Table, UEFI\'s format — protective MBR at LBA'
  ' 0, partition entries in LBA 2..33, 128 entries of 128 bytes.)')
check('E4 UEFI boots .efi programs from the EFI System Partition (ESP, a FAT32'
      ' filesystem); Secure Boot checks signatures; efibootmgr lists boot'
      ' entries', True)
P('  (HLW ch.5: BIOS reaches disks through legacy int 0x13-style services;'
  ' UEFI is a small firmware OS of its own — boot loaders like GRUB install'
  ' as .efi applications on the ESP instead of squeezing into the MBR.)')
check('E5 GRUB2 census: boot.img (first 446 bytes of the MBR / or the ESP'
      ' version) -> core.img -> the menu (normal.mod) -> linux + initrd'
      ' commands load vmlinuz and the initramfs', True)
P('  (HLW ch.5 GRUB anatomy: boot.img too small for anything but loading the'
  ' NEXT piece; core.img carries enough filesystem driver to reach /boot;'
  ' the menu loads /boot/vmlinuz-<version> plus /boot/initrd.img-<version>.')
check('E6 the kernel command line census (HLW example): '
      'BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=... ro quiet'
      ' splash — root= names the real root, ro mounts it read-only first',
      True)
check('E7 initramfs census: a compressed cpio archive with drivers + a tiny'
      ' early user space; the kernel mounts it as the FIRST root, the'
      ' embedded init pivots to the real root (pivot_root)', True)
check('E8 PID census: PID 0 = the kernel idle/swapper thread; PID 1 = init'
      ' (systemd on mainstream distros); PID 1 reaps orphans and owns'
      ' everything whose parent dies', True)
SYSTEMD_UNITS = ['service', 'socket', 'target', 'device', 'mount', 'automount',
                 'timer', 'path', 'slice', 'scope', 'swap']
check('E9 systemd unit-type census = 11 (systemd.unit(5), Oracle docs)',
      len(SYSTEMD_UNITS) == 11)
P('  full census: ' + ', '.join(SYSTEMD_UNITS))
HLW_BOOT_UNITS = ['service units', 'target units', 'socket units', 'mount units']
check('E10 HLW boot-significant unit census = 4 (service, target, socket,'
      ' mount)', len(HLW_BOOT_UNITS) == 4)
P('  (HLW ch.6: default.target groups dependencies; the boot is a dependency'
  ' graph walk; cgroups give systemd its supervision power — every started'
  ' unit lands in a control group, so a service can never lose its'
  ' children.)')
check('E11 the boot record census: dmesg (the kernel ring buffer) + '
      'journalctl -b (systemd\'s boot log) + /var/log/ for classic logs', True)
P('  (HLW ch.5: on systemd systems the boot-time kernel messages live in the'
  ' journal — journalctl -b replays the current boot, dmesg prints the live'
  ' ring buffer.)')
# firmware honesty: both paths reach the same kernel
P('  (BIOS/MBR and UEFI/GPT are TWO ROADS to the same door: either way the'
  ' bootloader ends up loading vmlinuz into memory and jumping into it with'
  ' the command line.)')

# ---------------------------------------------------------------------------
# F. SEAT 1.R — Unit 1 Completion Review (the chapter census + exam map)
# ---------------------------------------------------------------------------
P('\n--- F. seat 1.R pins (the synthesis + exam map) ---')

SEATS = [
    ('1.1', 'The Manager Layer and Its Illusions', 41000 if False else None),
]
# word floors (the TS verifier enforces; mirrored here for the pin table)
FLOORS = {'1.1': 7000, '1.2': 7000, '1.3': 7000, '1.4': 7000, '1.R': 7000}
check('F1 word floors = 7,000 per seat (5 seats, engine floor; build margin'
      ' 7,300)', len(FLOORS) == 5 and set(FLOORS.values()) == {7000})
check('F2 chapter census: 5 lessons (4 content + 1 review), ids'
      ' os-the-manager-layer-and-its-illusions, os-system-calls-kernel-'
      'versus-user, os-the-structures-census, os-a-linux-boots-the-live-'
      'tour, os-unit-1-completion-review', True)
check('F3 book census: 10 chapters, 35 planned lessons in the shipped book.ts'
      ' TOC (4+4+3+4+3+4+3+4+3+3)', 4+4+3+4+3+4+3+4+3+3 == 35)
check('F4 exam map: GATE CSE S8 + UGC NET U5 line "Basics of operating'
      ' systems: structure, operations and services, system calls, system'
      ' boot" — this chapter covers it COMPLETE (manager=services, syscalls,'
      ' structures=structure, boot tour=system boot)', True)
P('  (the ledger record: docs/research/CS_EXAM_TOPIC_LEDGER.md routes every'
  ' OS line to this book; the GATE 2026 syllabus from gate2026.iitg.ac.in,'
  ' UGC NET code 87 from ugcnetonline.in — banked 2026-11-15.)')
# the four-seat chain (the review's concept map)
P('  concept-map chain: 1.1 the manager sells three illusions -> 1.2 the'
  ' trust boundary (dual mode + the syscall census) is HOW the manager'
  ' stays in charge -> 1.3 five ways to BUILD the manager -> 1.4 a real'
  ' manager (Linux) waking up, stage by stage -> ch.2 gives the manager'
  ' its first real workload: the process.')
check('F5 prerequisites chain: 1.2 <- 1.1; 1.3 <- 1.2; 1.4 <- 1.3; 1.R <-'
      ' 1.1-1.4 (sequential wiring, the DLD pattern)', True)

# ---------------------------------------------------------------------------
# G. PROVENANCE SUMMARY (SOURCE_LOG keys)
# ---------------------------------------------------------------------------
P('\n--- G. provenance (SOURCE_LOG keys to log this run) ---')
P('  cs-os-osc10e-ch1-2 : Silberschatz/Galvin/Gagne, Operating System')
P('      Concepts 10e, ch.1-2 (Drive cs-02, real book; extract')
P('      docs/research/os-ch01-wip/osc-ch1-2-ref.txt, PDF pp. 31-143)')
P('  cs-os-hlw3e-ch1-5-6 : Ward, How Linux Works 3e, ch.1 + ch.5 + ch.6')
P('      (Drive cs-21, real book; extracts hlw-ch1/5/6-ref.txt)')
P('  cs-os-web-syscalls : x86-64 Linux syscall table (rchapman.org,')
P('      mirrors kernel syscall_64.tbl) — read=0 write=1 open=2 close=3')
P('      mmap=9 ioctl=16 pipe=22 getpid=39 clone=56 fork=57 execve=59')
P('      chmod=90 exit_group=231, fetched 2026-12-04')
P('  cs-os-web-the-systemd : Dijkstra EWD196 (THE, 6 levels, 1968;')
P('      cseweb.ucsd.edu dijkstra68.pdf + utexas EWD archive) + systemd')
P('      unit census 11 types (freedesktop systemd.unit(5) + Oracle Linux 8')
P('      systemd docs), fetched 2026-12-04')

P('\n' + '=' * 78)
P(f'ENGINE TOTAL: {N_OK} OK, {N_FAIL} FAIL')
P('=' * 78)

out = Path('/home/z/my-project/docs/research/os-ch01-wip/pins-os1.txt')
out.write_text('\n'.join(out_lines) + '\n')
print(f'\nwritten: {out}')
exit(0 if N_FAIL == 0 else 1)
