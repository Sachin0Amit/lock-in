#!/usr/bin/env python3
"""gen_assemble_cs40.py — one-shot generator: adapt assemble_cs39.py into
assemble_cs40.py (OS ch.8 'The Linux Practice Pole')."""
from pathlib import Path
import re

SRC = Path('scripts/assemble_cs39.py').read_text()
t = SRC

t = t.replace("assemble_cs39.py — CS RUN 39 chapter assembler for OS ch.7\n'File Systems and I/O'", "assemble_cs40.py — CS RUN 40 chapter assembler for OS ch.8\n'The Linux Practice Pole'")
t = t.replace("WIP = ROOT / 'docs/research/os-ch07-wip'", "WIP = ROOT / 'docs/research/os-ch08-wip'")
t = t.replace("SEATS = ['71', '72', '73', '74', '7R']", "SEATS = ['81', '82', '83', '84', '8R']")
t = t.replace('part-os7', 'part-os8').replace('blocks7', 'blocks8').replace('function (os7[A-Za-z0-9]+)', 'function (os8[A-Za-z0-9]+)')
t = t.replace('ch-07.ts', 'ch-08.ts')
t = t.replace("from './ch-07'", "from './ch-08'")
t = t.replace('chapter7', 'chapter8')

t = t.replace('Operating Systems - chapter 7 "File Systems and I/O"', 'Operating Systems - chapter 8 "The Linux Practice Pole"')
t = t.replace('(whole-chapter 5-of-5: CS RUN 39, 2026-12-09 — opened at lesson 1 and', '(whole-chapter 5-of-5: CS RUN 40, 2026-12-09 — opened at lesson 1 and')

i0 = t.index(' * closed in one run by the swarm')
i1 = t.index('PROVENANCE: ground =')
new_mid = """ * closed in one run by the swarm: fifteen part files (a recycle wiped
 * the first wave-1 delivery — the three seats relaunched clean); the
 * pins engine ALL GREEN 23/33 before any prose — OUR OWN FHS census,
 * the PATH resolution walk (ls to /usr/bin, ifconfig to /usr/sbin),
 * the chmod arithmetic (755/644/700), the signal census (2 SIGINT /
 * 9 SIGKILL / 15 SIGTERM / 18 SIGCONT / 19 SIGSTOP), the local IPC
 * census (pipe, FIFO, unix domain socket), the pipeline trace
 * (4,096 bytes, 1 pipe write, 7 matches, the LAST command's exit),
 * the device census (block vs character, major 8 the sd family), and
 * the two-pole ledger (the registry's five HKEY roots against /etc's
 * single tree).
 *
 """
t = t[:i0] + new_mid + t[i1:]

t = t.replace("""PROVENANCE: ground = cs-os-osc10e-ch11-14 (Silberschatz OSC 10e
 * ch.11 Mass-Storage + ch.12 I/O Systems + ch.13 File-System
 * Interface + ch.14 File-System Implementation, the banked extract
 * osc-ch11-14-ref.txt — pp.571-729) and cs-os-hlw3e-ch1-5-6 (the
 * banked How Linux Works extracts — the real ext4 craft).""",
              """PROVENANCE: ground = cs-os-hlw3e-ch2-3-8 (Brian Ward, How Linux Works
 * 3e ch.2 hierarchy + ch.3 devices + ch.8 processes, banked extracts)
 * + cs-os-osc10e-ch21 (the Windows 10 pole, banked) + cs-os-hlw3e-
 * ch1-5-6 (the boot-tour extracts).""")
t = t.replace('engine-pinned in scripts/pins_os7.py and closed per-lesson by the Z\n * census (verify-cs-os-ch07.ts).', 'engine-pinned in scripts/pins_os8.py and closed per-lesson by the Z\n * census (verify-cs-os-ch08.ts).')

i0 = t.index('LESSON_META = {')
i1 = t.index('CHAPTER_META = (')
new_meta = '''LESSON_META = {
    '81': ("lesson81", 'os-hierarchy-and-shell-lever', '8.1',
           'The Hierarchy and the Shell Lever',
           ['the single tree: one root, mount grafts, the drive-letter contrast', 'the path resolution walk: /var/log/syslog read root down', 'the FHS census: bin, etc, home, var, usr, tmp, proc, dev', 'the PATH walk: the first match wins, the shadow attack', 'the permissions trio: r4 w2 x1, the 755/644/700 arithmetic', 'the shell lever: read, expand, resolve, fork, exec, wait'],
           ['resolve absolute and relative paths with the dot-dot rule', 'recite the FHS one-liners', 'resolve a command through the PATH list and name the shadow risk', 'price a permission mask in octal and per class', 'narrate the shell REPL cycle', 'connect the shell lever to ch.2 fork/exec'],
           ['os-unit-7-completion-review', 'os-a-linux-boots-the-live-tour'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '82': ("lesson82", 'os-devices-as-files', '8.2',
           'Devices as Files',
           ['the device-file census: reads and writes routed to drivers', 'block devices against character devices', 'the major-minor census: major 8 the sd family, the minor the instance', 'the dd honesty: the byte mover that never asks', 'mount and fstab: the graft and the ledger', 'udev: the dynamic /dev built from hotplug events'],
           ['explain the everything-is-a-file answer to hardware access', 'distinguish block from character devices by their access shape', 'read an ls -l device line and name the driver and instance', 'explain dd power and disarm the destructive joke', 'read an fstab line and walk a mount', 'explain why udev builds /dev dynamically'],
           ['os-hierarchy-and-shell-lever', 'os-the-manager-layer-and-its-illusions'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '83': ("lesson83", 'os-signals-local-ipc-census', '8.3',
           'Signals and the Local IPC Census',
           ['the signal census: 2 SIGINT, 9 SIGKILL, 15 SIGTERM, 18 SIGCONT, 19 SIGSTOP', 'the disposition census: default, catch, block, ignore — the two exceptions', 'the kill walk: the polite 15 against the uncatchable 9', 'the local IPC census: pipe, FIFO, unix domain socket', 'the pipeline trace: 4,096 bytes, 1 pipe write, 7 matches', 'the exit honesty: the pipeline status is the LAST command exit'],
           ['recite the signal numbers with their catchability and defaults', 'explain the four dispositions and the two exceptions', 'walk kill -15 against kill -9 on a pid', 'choose among the three IPC families for a given need', 'trace the shell construction of a pipeline', 'explain the block conditions on the pipe ends'],
           ['os-devices-as-files', 'os-thread-libraries-ipc'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-hlw3e-ch1-5-6']),
    '84': ("lesson84", 'os-windows-pole', '8.4',
           'The Windows Pole: Registry, NTFS, Terminal Services',
           ['the design census: HAL, kernel, executive, subsystems — the hybrid honesty', 'the registry: five HKEY roots, keys and values, against /etc scattered text', 'NTFS: the MFT, the small-file win, the journaling bridge to ch.7', 'terminal services: sessions, fast user switching, the remote-desktop line', 'the two-pole ledger: file-tree-text-pipes against object-registry-graph'],
           ['recite the Windows layers and the five executive managers', 'walk the registry tree and contrast it with /etc honestly', 'explain the MFT one-row-per-file and the small-file win', 'connect NTFS journaling back to ch.7 durability ledger', 'price the two poles as disciplined answers to the same problems'],
           ['os-durability-journaling-recovery', 'os-unit-7-completion-review'],
           ['cs-os-osc10e-ch21', 'cs-os-hlw3e-ch1-5-6']),
    '8R': ("lesson8R", 'os-unit-8-completion-review', '8.R',
           'Unit 8 Completion Review',
           ['the unit census: four seats, four engine-verified flagships', 'the concept map: the boot tour to the shell to the tree to the devices to the signals to the pipeline to the Windows pole', 'the three bloodlines: everything-is-a-file, resolution, discipline', 'the honest trades recap: tree against letters, text against registry, catchable against uncatchable', 'the self-test ladder with worked answers', 'the drill week and the doorstep to protection and security'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades across the two poles', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
           ['os-hierarchy-and-shell-lever', 'os-devices-as-files', 'os-signals-local-ipc-census', 'os-windows-pole'],
           ['cs-os-hlw3e-ch2-3-8', 'cs-os-osc10e-ch21']),
}

'''
t = t[:i0] + new_meta + t[i1:]

i0 = t.index('CHAPTER_META = (')
i1 = t.index('def strip_imports')
new_cm = '''CHAPTER_META = (8, 'the-linux-practice-pole', 'The Linux Practice Pole',
                "The manager touched by hand (the How-Linux-Works/TLPI arc): the command line and the directory hierarchy, devices as files, the signals discipline and IPC census (pipes, FIFOs, sockets \\u2014 the local family), the shell as the user\\u2019s lever into the kernel\\u2019s services, and the other pole the syllabi name \\u2014 Windows\\u2019s design principles and system components (the registry, NTFS, terminal services and fast user switching, its networking stack) priced as the same discipline in a different dress.")

'''
t = t[:i0] + new_cm + t[i1:]

t = t.replace("number: 7,\\n    slug: 'file-systems-and-io',.*?\\n  \\},\\n", "number: 8,\\n    slug: 'the-linux-practice-pole',.*?\\n  \\},\\n")
t = t.replace("'  chapter7,\\n'", "'  chapter8,\\n'")
t = t.replace("elif '  chapter7,\\n' not in bt:", "elif '  chapter8,\\n' not in bt:")
t = t.replace("print('book.ts: planned ch.7 object replaced by chapter7 entry')", "print('book.ts: planned ch.8 object replaced by chapter8 entry')")
t = t.replace("raise SystemExit('book.ts: neither a planned ch.7 object nor a chapter7 entry — unexpected state')", "raise SystemExit('book.ts: neither a planned ch.8 object nor a chapter8 entry — unexpected state')")
t = t.replace('num7, slug7, title7, summary7 = CHAPTER_META', 'num8, slug8, title8, summary8 = CHAPTER_META')
t = t.replace('number: {num7},', 'number: {num8},')
t = t.replace("slug: '{slug7}',", "slug: '{slug8}',")
t = t.replace("title: '{title7}',", "title: '{title8}',")
t = t.replace("    '{summary7}',", "    '{summary8}',")

m = re.search(r'new_status = \((?:"""\n.*?"""|\'[^\n]*\n.*?\')\n', t, re.S) if False else None
i0 = t.index('new_status = (')
i1 = t.index("bt = bt[:m.start()] + new_status + bt[m.end():]")
new_status_py = '''new_status = (" * STATUS: chapters 1-8 COMPLETE (CS RUNS 23 + 34-40, 2026-12-04 to\\n"
              " *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\\n"
              " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,\\n"
              " *   'Deadlocks' 5/5, 'Memory Management' 5/5, 'File Systems and\\n"
              " *   I/O' 5/5 and 'The Linux Practice Pole' 5/5 (whole-chapter\\n"
              " *   open-and-close by RUN 40) = 39 lessons. Chapter 9 'Protection,\\n"
              " *   Security and Virtual Machines' is next per the CS pointer.\\n")
'''
t = t[:i0] + new_status_py + t[i1:]
t = t.replace("print('book.ts: STATUS header refreshed (7-of-10 chapters, 34 lessons)')", "print('book.ts: STATUS header refreshed (8-of-10 chapters, 39 lessons)')")
t = t.replace("print(f'ch-07.ts written: {len(\"\".join(out)):,} bytes (whole-chapter 5-of-5)')", "print(f'ch-08.ts written: {len(\"\".join(out)):,} bytes (whole-chapter 5-of-5)')")

Path('scripts/assemble_cs40.py').write_text(t)
print('assemble_cs40.py written,', len(t.splitlines()), 'lines')
