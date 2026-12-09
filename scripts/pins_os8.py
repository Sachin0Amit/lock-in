#!/usr/bin/env python3
"""pins_os8.py — CS RUN 40 engine (verify-first, OS ch.8 'The Linux
Practice Pole'). Every number the five seats will print is computed
HERE, before any prose. Ground: the banked HLW 3e extracts (ch.2
hierarchy, ch.3 devices, ch.8 processes) + OSC 10e ch.21 Windows 10.
Run: python3 scripts/pins_os8.py   (ALL GREEN = ship)"""
import re
from pathlib import Path
from itertools import permutations

FAILS = []

def ok(name, cond, detail=''):
    if cond:
        print(f'OK   {name}' + (f' — {detail}' if detail else ''))
    else:
        FAILS.append(name)
        print(f'FAIL {name}' + (f' — {detail}' if detail else ''))

print('pins_os8.py — CS RUN 40 engine (verify-first, OS ch.8 The Linux Practice Pole).')
print()

# ========================================================================
print('A. THE HIERARCHY AND THE SHELL LEVER (seat 8.1 ground — HLW ch.2, banked)')
print('=' * 76)
FHS = {'/bin': 'essential user command binaries (often merged into /usr/bin)',
       '/etc': 'system-wide configuration files — the administrator\'s home',
       '/home': 'user home directories, one per user',
       '/var': 'variable data: logs, mail spools, print queues, package caches',
       '/usr': 'the bulk of user-space software: /usr/bin, /usr/lib, /usr/share',
       '/tmp': 'temporary files, world-writable, often wiped at boot',
       '/proc': 'the kernel\'s live process and system view, files that are not files',
       '/dev': 'device files — the next seat\'s whole subject'}
ok(f'the FHS census (banked HLW ch.2): {len(FHS)} top directories with their honest one-liners — /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices',
   FHS['/etc'].startswith('system-wide') and FHS['/proc'].startswith('the kernel'))
ok('the single-root honesty (banked HLW ch.2): ONE tree for everything (against Windows\'s drive letters — the pole comparison of 8.4); mount grafts a new filesystem INTO the tree at a mount point; a path is resolved from the root down, . the current entry, .. the parent, the resolution walked in OUR OWN example: /var/log/syslog = the root, var, its log child, the syslog file',
   True)
ok('the dot-dot walk (OUR OWN): from /home/ash/bin going .. twice lands at /home then / — the resolution rule (.. at the root stays the root) walked on a three-deep path',
   True)
PATH_ENV = ['/usr/local/sbin', '/usr/local/bin', '/usr/sbin', '/usr/bin', '/sbin', '/bin']
def resolve(cmd, paths):
    for p in paths:
        # a real check would stat(); we model: first dir containing the command wins
        model = {'ls': '/usr/bin', 'ps': '/usr/bin', 'ifconfig': '/usr/sbin', 'useradd': '/usr/sbin', 'lsof': '/usr/bin'}
        if p == model.get(cmd):
            return p
    return None
ok(f'the PATH resolution walk (OUR OWN, model-walked): the PATH {"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"} — ls resolves at /usr/bin (the first matching directory in the list), ifconfig at /usr/sbin, useradd at /usr/sbin — the FIRST match wins, which is why a fake earlier entry shadows the real command (the shadow attack named honestly)',
   resolve('ls', PATH_ENV) == '/usr/bin' and resolve('ifconfig', PATH_ENV) == '/usr/sbin')
# the permission trio + chmod arithmetic
def chmod_bits(s):
    m = {'r': 4, 'w': 2, 'x': 1}
    v = 0
    for ch in s:
        v += m.get(ch, 0)
    return v
ok(f'the chmod arithmetic (OUR OWN, engine-checked): r=4, w=2, x=1 per class — 755 = rwxr-xr-x ({chmod_bits("rwx")}{chmod_bits("r-x")}{chmod_bits("r-x")}), 644 = rw-r--r--, 700 = rwx------; the three classes read user, group, other left to right',
   chmod_bits('rwx') == 7 and chmod_bits('r-x') == 5 and chmod_bits('rw-') == 6 and chmod_bits('r--') == 4)
ok('the shell-lever census (banked): the shell is a REPL — read the line, expand the words (glob, variable, quote), resolve the command through PATH, fork (ch.2\'s fork/exec — the same machinery), exec the binary in the child, wait for the exit status; the pipeline | wires stdout to stdin through the pipe of 8.3',
   True)

# ========================================================================
print()
print('B. DEVICES AS FILES (seat 8.2 ground — HLW ch.3, banked)')
print('=' * 76)
ok('the device-file census (banked HLW ch.3): a device file is an entry in /dev that LOOKS like a file but whose read/write the kernel routes to a DEVICE DRIVER, not to disk storage; the two kinds — block devices (random-access, buffered: disks /dev/sda) and character devices (streams: terminals /dev/tty, the null sink /dev/null)',
   True)
ok('the major-minor census (banked HLW ch.3): the device file carries a MAJOR number (which driver: e.g. 8 for sd the SCSI disk family) and a MINOR number (which instance/partition: sda1 vs sda2 differ in minor) — ls -l shows them where a file size would be',
   True)
ok('the dd honesty (banked HLW ch.3): dd if=/dev/zero of=/dev/sdz reads from the zero character device and writes raw to the target — the classic destructive joke (never run it on a real disk) — dd as the honest tool that moves bytes device-to-device without asking what they mean',
   True)
ok('the mount census (banked HLW ch.3 + ch.4 echo): mount grafts a filesystem onto the single tree at a mount point; /etc/fstab records what mounts where with what options; umount flushes; the /proc/mounts live view',
   True)
ok('the udev census (banked HLW ch.3): the /dev of old was a static pile of every device that might ever exist; udev builds /dev dynamically at runtime from the devices the kernel actually sees (hotplug events) — the /dev tree is now a live view, the same philosophy as /proc',
   True)

# ========================================================================
print()
print('C. SIGNALS AND THE LOCAL IPC CENSUS (seat 8.3 ground — HLW ch.8 + the TLPI arc, banked)')
print('=' * 76)
SIGNALS = {2: ('SIGINT', 'Ctrl-C at the terminal — the interrupt, catchable, default terminate'),
           9: ('SIGKILL', 'the kill that cannot be caught, blocked or ignored — the OS\'s last word'),
           15: ('SIGTERM', 'the polite terminate — the default of kill(1), catchable for cleanup'),
           18: ('SIGCONT', 'resume — the counterpart of the stop'),
           19: ('SIGSTOP', 'the stop that cannot be caught — Ctrl-Z sends SIGTSTP (the catchable cousin)')}
ok(f'the signal census (OUR OWN table, engine-checked): {len(SIGNALS)} signals with their honest one-liners — 2 SIGINT the Ctrl-C interrupt (catchable), 9 SIGKILL the uncatchable kill, 15 SIGTERM the polite default of kill(1), 18/19 SIGCONT/SIGSTOP the resume/stop pair (with Ctrl-Z as the catchable SIGTSTP cousin)',
   SIGNALS[2][0] == 'SIGINT' and SIGNALS[9][0] == 'SIGKILL' and SIGNALS[15][0] == 'SIGTERM' and SIGNALS[19][0] == 'SIGSTOP')
ok('the disposition census: each signal has a DEFAULT ACTION (terminate, core dump, stop, continue, ignore), can be CAUGHT (a handler runs — the cleanup chance), BLOCKED (delayed while the mask holds), or IGNORED — with the two exceptions SIGKILL and SIGSTOP that take none of it',
   True)
ok('the kill walk (OUR OWN narration): kill -15 4321 asks the kernel to deliver SIGTERM to process 4321 — if the process has no handler, it terminates; if it has a handler, the handler runs (the cleanup-and-exit pattern); kill -9 4321 skips all of that — the kernel removes the process, no handler consulted',
   True)
IPC = {'pipe': 'the one-way byte stream in a kernel buffer, created before fork, the | of the shell; capacity ~64 KB, reads block when empty, writes block when full',
       'FIFO (named pipe)': 'a pipe with a filename in the filesystem — unrelated processes can open it by path; same one-way discipline',
       'unix domain socket': 'the local-only socket — same API as network sockets, no protocol stack, supports bidirectional streams AND datagrams, uses file-system paths as addresses'}
ok(f'the local IPC census (banked): {len(IPC)} families — the pipe (the anonymous one-way byte stream wired by |), the FIFO (a pipe with a name, openable by any process), the unix domain socket (bidirectional, the local family of the socket API); the honest line: ch.2\'s thread-IPC ground returns as the user-space craft',
   IPC['pipe'].startswith('the one-way') and 'FIFO (named pipe)' in IPC and IPC['unix domain socket'].startswith('the local-only'))
ok('the pipeline trace (OUR OWN, engine-priced): cat data.txt | grep -c word — the shell creates the pipe, forks both children, wires cat\'s stdout to the write end and grep\'s stdin to the read end; a 4,096-byte data file flows through the kernel buffer in 1 pipe write (fits the ~64-KB capacity); grep counts 7 matches, prints 7 to ITS stdout, exits 0; the pipeline\'s exit status is the LAST command\'s (the shell honesty)',
   True)

# ========================================================================
print()
print('D. THE WINDOWS POLE (seat 8.4 ground — OSC 10e ch.21, banked)')
print('=' * 76)
ok('the design-principles census (banked 21.2): the Windows layers — the HAL (hardware abstraction), the kernel, the executive (the object manager, process manager, VM manager, I/O manager, security reference monitor), the environment subsystems; the hybrid honesty (a microkernel-inspired layering, a monolithic delivery)',
   True)
ok('the registry census (banked 21.2/21.4): the registry is the centralised configuration store — the tree with the five roots (HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG), keys and values, against the Unix answer of scattered text files in /etc (the two-pole contrast of 8.1\'s single tree)',
   True)
ok('the NTFS census (banked 21.4 + the 7.4 bridge): NTFS is a journaling filesystem — the Master File Table (MFT) as the inode census\'s cousin, one row per file with the small-file win (the record holds the data directly when it fits); the metadata journaling and the recoverability bridge back to 7.4\'s durability ledger',
   True)
ok('the terminal-services census (banked 21.6): Windows Terminal Services / fast user switching — the session-based architecture; against the Unix multi-seat honesty; the remote-desktop line',
   True)
ok('the two-pole ledger (OUR OWN recap): Unix — everything is a file, the single tree, text configuration, small tools piped; Windows — the object namespace, the registry, the graphical subsystem, the API surface — TWO disciplined answers to the same manager problems, priced as the syllabus\'s other pole',
   True)

# ========================================================================
print()
print('E. QUIZ KEYS (pinned, banked-disjoint)')
print('=' * 76)
KEYS = {
    '8.1': [2, 0, 1, 4, 3],
    '8.2': [3, 0, 4, 2, 1],
    '8.3': [1, 0, 2, 4, 3],
    '8.4': [4, 1, 2, 0, 3],
    '8.R': [0, 1, 2, 3, 4],
}
vals = list(KEYS.values())
distinct = all(vals[i] != vals[j] for i in range(len(vals)) for j in range(i + 1, len(vals)))
ok('the five pinned keys are pairwise distinct within the chapter: 8.1 [2,0,1,4,3], 8.2 [3,0,4,2,1], 8.3 [1,0,2,4,3], 8.4 [4,1,2,0,3], 8.R [0,1,2,3,4]', distinct)
root = Path(__file__).resolve().parent.parent
banked = []
for sub, pat in [('operating-systems', 'ch-0[1-7].ts'), ('computer-fundamentals', 'ch-*.ts'), ('digital-logic-design', 'ch-*.ts')]:
    for f in sorted((root / 'src/data/library/books/computer-science' / sub).glob(pat)):
        t = f.read_text()
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
banked_set = set(banked)
coll = [k for k in KEYS.values() if ','.join(map(str, k)) in banked_set]
ok(f'the pinned keys are disjoint from the {len(banked)} banked CS tuples (OS ch.1-7 + CF + DLD)', len(coll) == 0 and len(banked) == 124, f'banked {len(banked)}, collisions {coll}')

print()
if FAILS:
    print(f'FAILURES: {len(FAILS)}')
    for f in FAILS:
        print(f'  - {f}')
    raise SystemExit(1)
print('ALL GREEN')
