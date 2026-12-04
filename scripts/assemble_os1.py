#!/usr/bin/env python3
"""assemble_os1.py — CS RUN 23 chapter assembler for operating-systems ch.1
'What an Operating System Is' (the book's OPENING chapter, owner directive
2026-12-04 'put hold no digital logic annd start operating system book').
Concatenates the five seats' three part files each (15 files) into
src/data/library/books/computer-science/operating-systems/ch-01.ts with the
five lesson exports + the chapter1 export (status complete, plannedLessons
empty — the FULL CLOSE per the whole-chapter cadence). Cross-seat top-level
names verified disjoint (27 functions, all unique). Sibling-import lines
(part-b/c importing from part-a within a seat) are stripped — after
concatenation every function lives in the same file. The per-file
`import type { Block }` lines collapse into one header import.
book.ts wiring: chapter1 import added, the literal ch.1 object replaced by
the import, book status planned -> in-progress, the header STATUS comment
updated. Re-run-safe (idempotent against an already-assembled ch-01.ts).
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/os-ch01-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['11', '12', '13', '14', '1R']
PART_SUFFIX = ['a', 'b', 'c']

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 1 "What an Operating System Is" (FULL CLOSE
 * by the CS RUN 23 swarm, 2026-12-04, under the whole-chapter cadence - the
 * book OPENS here by owner directive 2026-12-04 'put hold no digital logic
 * annd start operating system book'; DLD rides a HOLD with ch.4+ deferred).
 * All five seats shipped whole in one launch: 1.1 'The Manager Layer and
 * Its Illusions' (V-OS11, key [4,1,3,0,2]), 1.2 'System Calls: Kernel
 * versus User' (V-OS12, [0,4,3,1,2]), 1.3 'The Structures Census'
 * (V-OS13, [3,0,2,1,4]), 1.4 'A Linux Boots: the Live Tour' (V-OS14,
 * [1,0,4,2,3]) and 1.R 'Unit 1 Completion Review' (V-OS1R, [2,3,1,0,4]) -
 * quiz keys pairwise distinct full permutations of 0..4, disjoint from the
 * CF (29) + DLD ch.1/2/3 (18) banked censuses (engine-checked,
 * scripts/pins_os1.py 58 OK 0 FAIL).
 *
 * PROVENANCE: ground = the RUN 23 reference scans banked under citation
 * keys `cs-os-osc10e-ch1-2` (Silberschatz/Galvin/Gagne, Operating System
 * Concepts 10e, ch.1-2 - Drive cs-02, real book; extract
 * docs/research/os-ch01-wip/osc-ch1-2-ref.txt, PDF pp. 31-143),
 * `cs-os-hlw3e-ch1-5-6` (Ward, How Linux Works 3e, ch.1 + ch.5 + ch.6 -
 * Drive cs-21, real book; extracts hlw-ch1/5/6-ref.txt),
 * `cs-os-web-syscalls` (x86-64 Linux syscall table, rchapman.org mirror of
 * the kernel syscall_64.tbl) and `cs-os-web-the-systemd` (Dijkstra EWD196
 * THE system + the systemd.unit(5) 11-type census, freedesktop/Oracle) -
 * all logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os1.py (the verify-first pin table) and
 * closed by the Z census (scripts/verify-cs-os-ch01.ts).
 */

'''

LESSON_META = {
    '11': {
        'id': 'os-the-manager-layer-and-its-illusions',
        'number': '1.1',
        'title': 'The Manager Layer and Its Illusions',
        'concepts': "['the manager layer', 'the three illusions', 'kernel versus operating system', 'the four-layer sandwich', 'the services census', 'resource management', 'user view and system view', 'control program']",
        'objectives': "['say what an operating system is without hand-waving', 'list the nine services in the two censuses', 'map each illusion to the chapter that cashes it', 'price the OS as both government and illusionist']",
        'prereq': None,
        'sources': "['cs-os-osc10e-ch1-2', 'cs-os-hlw3e-ch1-5-6']",
    },
    '12': {
        'id': 'os-system-calls-kernel-versus-user',
        'number': '1.2',
        'title': 'System Calls: Kernel versus User',
        'concepts': "['dual mode', 'the mode bit', 'privileged instructions', 'the trap', 'system call interface', 'the six categories', 'parameter passing', 'POSIX API versus syscall', 'strace', 'the shell as a program']",
        'objectives': "['explain why the CPU has two modes and what the mode bit protects', 'walk a system call from the library call through the trap to the kernel and back', 'place any named call in its category', 'read an strace line']",
        'prereq': "'os-the-manager-layer-and-its-illusions'",
        'sources': "['cs-os-osc10e-ch1-2', 'cs-os-web-syscalls']",
    },
    '13': {
        'id': 'os-the-structures-census',
        'number': '1.3',
        'title': 'The Structures Census',
        'concepts': "['monolithic kernel', 'the layered approach', 'THE system', 'microkernel', 'message passing', 'loadable kernel modules', 'hybrid structure', 'XNU', 'the design-space trade']",
        'objectives': "['name the five structures and one real OS per structure', 'explain what each buys and what each costs', 'place Linux in the census honestly (monolithic AND modular)', \"say why no pure structure ships today\"]",
        'prereq': "'os-system-calls-kernel-versus-user'",
        'sources': "['cs-os-osc10e-ch1-2', 'cs-os-web-the-systemd']",
    },
    '14': {
        'id': 'os-a-linux-boots-the-live-tour',
        'number': '1.4',
        'title': 'A Linux Boots: the Live Tour',
        'concepts': "['firmware', 'BIOS and UEFI', 'MBR and GPT', 'the bootloader', 'GRUB2', 'vmlinuz and initramfs', 'early user space', 'PID 1', 'systemd units', 'the boot log']",
        'objectives': "['name the six boot stages in order and what each one hands to the next', 'explain why the kernel needs the initramfs detour', 'read a real boot log line', 'say what PID 1 does and why systemd won']",
        'prereq': "'os-the-structures-census'",
        'sources': "['cs-os-hlw3e-ch1-5-6', 'cs-os-web-the-systemd']",
    },
    '1R': {
        'id': 'os-unit-1-completion-review',
        'number': '1.R',
        'title': 'Unit 1 Completion Review',
        'concepts': "['the manager recap', 'the three illusions', 'the nine services', 'dual mode and the trap', 'the six syscall categories', 'the five structures', 'the six boot stages', 'the exam map']",
        'objectives': "['compress the whole unit into its load-bearing sentences', 'answer mixed questions across all four seats', \"read the unit's concept map fluently\", 'know exactly which exam lines this unit serves']",
        'prereq': "['os-the-manager-layer-and-its-illusions', 'os-system-calls-kernel-versus-user', 'os-the-structures-census', 'os-a-linux-boots-the-live-tour']",
        'sources': "['cs-os-osc10e-ch1-2', 'cs-os-hlw3e-ch1-5-6', 'cs-os-web-syscalls', 'cs-os-web-the-systemd']",
    },
}


def lesson_export(seat: str) -> str:
    m = LESSON_META[seat]
    var = 'lesson' + seat
    prereq_line = f"  prerequisites: [{m['prereq']}],\n" if m['prereq'] else ''
    return (
        f"// ---------------------------------------------------------------------------\n"
        f"// Lesson {m['number']} — {m['title']} (seat {m['number']}, the CS RUN 23 swarm)\n"
        f"// ---------------------------------------------------------------------------\n\n"
        f"export const {var}: Lesson = {{\n"
        f"  id: '{m['id']}',\n"
        f"  number: '{m['number']}',\n"
        f"  title: '{m['title']}',\n"
        f"  concepts: {m['concepts']},\n"
        f"  objectives: {m['objectives']},\n"
        f"{prereq_line}"
        f"  sources: {m['sources']},\n"
        f"  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],\n"
        f"}}\n\n"
    )


def clean_part(src: str) -> str:
    # strip the per-file type import and any sibling part imports (functions
    # all live in the assembled file after concatenation)
    lines = src.split('\n')
    kept = []
    for ln in lines:
        if ln.startswith('import type { Block }'):
            continue
        if re.match(r"import \{[^}]*\} from '\./part-os1", ln):
            continue
        kept.append(ln)
    txt = '\n'.join(kept)
    # normalize: no more than one blank line run inside
    txt = re.sub(r'\n{4,}', '\n\n\n', txt)
    return txt.strip('\n')


def main() -> None:
    parts = []
    for seat in SEATS:
        for suf in PART_SUFFIX:
            f = WIP / f'part-os{seat}-{suf}.ts'
            parts.append(
                f"// ---------------------------------------------------------------------------\n"
                f"// seat {LESSON_META[seat]['number']} — section {suf.upper()} "
                f"(part-os{seat}-{suf}.ts, authored by the {seat} seat agent)\n"
                f"// ----------------------------------------------------------------===========\n\n"
                + clean_part(f.read_text())
            )
    lessons = ''.join(lesson_export(s) for s in SEATS)
    chapter = (
        "export const chapter1: Chapter = {\n"
        "  number: 1,\n"
        "  slug: 'what-an-operating-system-is',\n"
        "  title: 'What an Operating System Is',\n"
        "  summary:\n"
        "    'The manager layer priced honestly: what it does for programs (the illusion of exclusive machine, files, endless memory), the system-call interface (kernel versus user mode as the boundary of trust — traps and the syscall census, what the shell actually does), the structures census (monolithic, micro, modular, hybrid) and the Linux tour — the system that boots, from firmware to init, as the live example.',\n"
        "  status: 'complete',\n"
        "  lessons: [lesson11, lesson12, lesson13, lesson14, lesson1R],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )
    out = HEADER + '\n\n'.join(parts) + '\n\n' + lessons + chapter
    (BOOK / 'ch-01.ts').write_text(out)
    print(f'ch-01.ts written: {(BOOK / "ch-01.ts").stat().st_size:,} bytes')

    # ---- book.ts wiring ----
    bt = BOOK / 'book.ts'
    txt = bt.read_text()
    if "import { chapter1 } from './ch-01'" not in txt:
        txt = txt.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # replace the literal chapter-1 object (number 1 ... up to the ch.2 object start)
    pat = re.compile(
        r"  \{\n    number: 1,\n    slug: 'what-an-operating-system-is',.*?\n  \},\n  \{\n    number: 2,",
        re.S,
    )
    m = pat.search(txt)
    if m:
        txt = txt[:m.start()] + '  chapter1,\n  {\n    number: 2,' + txt[m.end():]
    else:
        # already wired? verify
        if re.search(r'^  chapter1,\n  \{\n    number: 2,', txt, re.M):
            print('book.ts ch.1 already wired')
        else:
            raise SystemExit('FATAL: ch.1 literal not found and not already wired')
    txt = txt.replace("  status: 'planned',\n  accent: ['#0369a1', '#075985'],",
                      "  status: 'in-progress',\n  accent: ['#0369a1', '#075985'],", 1)
    # header STATUS comment update
    txt = txt.replace(
        " * STATUS: PLANNED (CS full-shelf planning pass, 2026-11-15) — 10 chapters /",
        " * STATUS: IN-PROGRESS (CS RUN 23, 2026-12-04) — ch.1 'What an Operating\n"
        " *   System Is' COMPLETE 5/5 (the book OPENS here by owner directive\n"
        " *   2026-12-04; DLD rides a HOLD) — 10 chapters /",
        1,
    )
    bt.write_text(txt)
    print('book.ts wired: chapter1 imported, status in-progress')

    # ---- DLD book.ts HOLD note (owner directive: hold digital logic) ----
    dld = ROOT / 'src/data/library/books/computer-science/digital-logic-design/book.ts'
    dt = dld.read_text()
    hold_note = (
        " * OWNER HOLD (directive 2026-12-04, 'put hold no digital logic annd start\n"
        " *   operating system book'): DLD authoring is PAUSED at the ch.3 close\n"
        " *   (ch.1-3 COMPLETE, 18 lessons, RUNS 16-22); ch.4+ remain planned and\n"
        " *   ride a LATER owner release - the CS lane moved to operating-systems.\n"
    )
    if 'OWNER HOLD' not in dt:
        dt = dt.replace(
            " * STATUS: IN-PROGRESS (CS RUN 16, 2026-12-01) - ch.1 staged close\n"
            " *   4/8 seats shipped (1.1-1.4); seats 1.5-1.7 + 1.R ride the next\n"
            " *   fires; computer-fundamentals is COMPLETE (CS shelf book #1).\n",
            " * STATUS: IN-PROGRESS - chapters 1-3 COMPLETE (CS RUNS 16-22, 2026-12-01\n"
            " *   to 2026-12-04): 'Binary Systems' 8/8, 'Boolean Algebra and Logic\n"
            " *   Gates' 5/5, 'Simplification of Boolean Functions' 5/5 = 18 lessons.\n"
            " *   computer-fundamentals is COMPLETE (CS shelf book #1).\n" + hold_note,
            1,
        )
        dld.write_text(dt)
        print('DLD book.ts: HOLD note added')
    else:
        print('DLD book.ts: HOLD note already present')


if __name__ == '__main__':
    main()
