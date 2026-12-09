#!/usr/bin/env python3
"""assemble_cs41.py — CS RUN 41 chapter assembler for OS ch.9
'Protection, Security and Virtual Machines', WHOLE-CHAPTER
OPEN-AND-CLOSE 4-of-4 (seats 9.1, 9.2, 9.3, 9.R authored by the swarm —
12 part files; the engine pins ALL GREEN 51/51 BEFORE any prose: OUR
OWN 4x5 access-matrix roster (14 non-empty cells, the ACL [4,4,2,2,2]
and capability [3,3,4,4] totals), the smash geometry (return address at
offset 72, the 80-byte span, the 2^64 canary), the salt arithmetic
(65,536 variants, the 196,608x dictionary multiplier), the /etc/passwd
7-field and /etc/shadow 9-field censuses, the PAM four-module stack,
the hypervisor type census (0/1/2), the overcommit ledger (24 GB on
16 GB, ratio 1.5, the 4-GB dedup saving, the 4-crossing round trip) and
the 5-layer container image walk). Concatenates the 12 staged part
files into src/data/library/books/computer-science/operating-systems/
ch-09.ts with lesson exports + the chapter9 export (status 'complete',
lessons 9.1..9.R, plannedLessons []). book.ts: wires the chapter9
import + entry and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/os-ch09-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/operating-systems'

SEATS = ['91', '92', '93', '9R']
PARTS = {s: [f'part-os{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 9 "Protection, Security and Virtual
 * Machines" (whole-chapter 4-of-4: CS RUN 41, 2026-12-09 — the last
 * content chapter before ch.10's synthesis closes the book; opened and
 * closed in one run by the swarm: twelve part files; the pins engine
 * ALL GREEN 51/51 before any prose — OUR OWN 4x5 access-matrix roster
 * (14 non-empty cells, the ACL [4,4,2,2,2] and capability [3,3,4,4]
 * totals reading the same 14 two ways, the copy/switch portals, the
 * 5-gate arithmetic), the smash geometry (64-byte buffer, return
 * address at offset 72, the 80-byte span, the 2^64 canary), the salt
 * arithmetic (16-bit salt = 65,536 variants, the 196,608x dictionary
 * multiplier), the /etc/passwd 7-field and /etc/shadow 9-field
 * censuses, the PAM four-module stack with the requisite verdict, the
 * hypervisor type census (type 0 firmware partitions / type 1
 * bare-metal / type 2 hosted), the overcommit ledger (24 GB configured
 * on a 16-GB host, ratio 1.5, the 4-GB KSM dedup saving, the
 * 4-crossing type-2 round trip) and the 5-layer container image walk
 * (the 3-layer lookup, the 6th copy-on-write layer).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch16-17 (Silberschatz, Galvin,
 * Gagne, Operating System Concepts 10e ch.16 Security + ch.17
 * Protection, banked extracts) + cs-os-osc10e-ch18 (ch.18 Virtual
 * Machines, banked) + cs-os-hlw3e-ch7 (Brian Ward, How Linux Works 3e
 * ch.7 users/authentication — the passwd/shadow/PAM craft, banked) +
 * cs-os-hlw3e-ch17 (ch.17 Virtualization — VirtualBox/Docker/Kubernetes,
 * banked).
 * STUDY-NEVER-REPRODUCE absolute: every roster, stack frame, ledger,
 * layer walk, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os9.py and closed per-lesson by the Z
 * census (verify-cs-os-ch09.ts).
 */
'''

LESSON_META = {
    '91': ("lesson91", 'os-protection-domains-access-matrices', '9.1',
           'Protection Domains and Access Matrices',
           ['protection vs security: the internal law against the external war', 'mechanism vs policy: the split that makes both thinkable', 'the ring census: 4 defined, 2 mainstream-used, the gate arithmetic (5 crossings)', 'the domain: a set of object-right pairs, the UNIX uid echo', 'the 4x5 access-matrix roster: 14 non-empty cells, the row and column questions', 'the two readings: the ACL column [4,4,2,2,2] and the capability row [3,3,4,4] — 14 both ways', 'the copy-and-switch portals: transfer and switch, the 0-crossing rebind', 'revocation: the ACL one-edit against the capability chase (14 worst case)', 'the policy families: RBAC, MAC, capability systems, language-based'],
           ['state the protection-vs-security split and the least-privilege principle', 'recite the ring census and price the gate crossings', 'read an access matrix by row and by column', 'derive the ACL and capability lists from one matrix', 'walk the copy and switch operations under their portal rules', 'price revocation under both readings', 'name the four policy families and their one-line laws'],
           ['os-unit-8-completion-review', 'os-system-calls-kernel-versus-user'],
           ['cs-os-osc10e-ch16-17', 'cs-os-hlw3e-ch7']),
    '92': ("lesson92", 'os-security-mechanism-census', '9.2',
           'The Security Mechanism Census',
           ['the five violations: confidentiality, integrity, availability, theft of service, denial of service', 'the program-threat census: trojan, trap door, login spoofer, overflow, virus, worm', 'the smash geometry: 64-byte buffer, return address at 72, the 80-byte span', 'the canary: a $2^{64}$ blind guess', 'cryptography at census level: symmetric, asymmetric, the one-time pad (the Cybersecurity cross-reference declared)', 'the salt arithmetic: 65,536 variants, the 196,608x dictionary multiplier', 'the Linux craft: /etc/passwd 7 fields, /etc/shadow 9 fields, the field-2 conventions', 'the PAM stack: required accumulates, requisite aborts', 'the defense census: virus protection, auditing, IDS, firewall, hardening'],
           ['recite the five potential violations with their verbs', 'narrate the smash and the canary defense', 'price the salt multiplier on a dictionary attack', 'read a passwd and a shadow line field by field', 'walk a PAM stack to its verdict', 'recite the defense census'],
           ['os-protection-domains-access-matrices', 'os-the-process-concept'],
           ['cs-os-osc10e-ch16-17', 'cs-os-hlw3e-ch7']),
    '93': ("lesson93", 'os-virtual-machines-manager-managed', '9.3',
           'Virtual Machines: the Manager Managed',
           ['the definition: one machine as many, the identical interface, Popek and Goldberg (1974)', 'the history: CP/67, the collapse, the 1998 return', 'the building blocks: trap-and-emulate, the popf honesty, binary translation, VT-x/AMD-V', 'the type census: 0 firmware, 1 bare-metal, 2 hosted — the named products', 'the life cycle: create, clone, sprawl, delete (the type-0 refusal)', 'the overcommit ledger: 24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving', 'the 4-crossing type-2 round trip', 'the container: namespaces + cgroups, the 5-layer image walk, the 6th COW layer, no guest kernel', 'the pitfalls and the JVM runtime pole (the Cloud Computing doorstep declared)'],
           ['define virtualization and name the formal requirements', 'narrate the history arc and the 1998 return', 'classify a hypervisor by type from its product name', 'price an overcommit ledger with dedup saving', 'walk a type-2 syscall round trip', 'walk a container image layer lookup and a copy-on-write', 'state the container-vs-VM isolation trade'],
           ['os-security-mechanism-census', 'os-paging-translation-walked'],
           ['cs-os-osc10e-ch18', 'cs-os-hlw3e-ch17']),
    '9R': ("lesson9R", 'os-unit-9-completion-review', '9.R',
           'Unit 9 Completion Review',
           ['the unit census: three seats, three engine-verified flagships', 'the concept map: the ring ladder to the domain to the matrix to the two readings to the portals', 'the three bloodlines: mechanism-vs-policy, least privilege, the manager managed', 'the honest trades: ACL vs capability, canary vs overflow, VM vs container, the type ladder', 'the self-test ladder: the cousin matrix, the cousin salt, the cousin ledger', 'the spaced-repetition week plan', 'the doorstep: ch.10 the synthesis — the manager on one page, the craft census, Distributed and Cloud'],
           ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'price the three cousin problems cold', 'defend the honest trades both ways', 'schedule the week of drills', 'state the doorstep into ch.10'],
           ['os-protection-domains-access-matrices', 'os-security-mechanism-census', 'os-virtual-machines-manager-managed'],
           ['cs-os-osc10e-ch16-17', 'cs-os-osc10e-ch18']),
}

CHAPTER_SUMMARY = ("The manager as guard: protection domains and access matrices "
                   "(the ACL/capability two readings, the copy-and-switch portals, the "
                   "policy families), the security mechanism census (the five violations, "
                   "the smash geometry and the canary, the salt arithmetic, the PAM craft "
                   "— the Cybersecurity cross-reference declared), and virtual machines as "
                   "the manager managed (the hypervisor type ladder, the overcommit "
                   "ledger, the container fence — the modern deployment echo handed to "
                   "Cloud Computing).")


def build_chapter() -> str:
    out = [HEADER]
    # ---- 1) part files: strip the type import, keep everything else ----
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types'\s*\n", '', src, flags=re.M)
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if 'import ' in [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append(f'// ---------------------------------------------------------------------------\n// {seat} part {part}\n// ---------------------------------------------------------------------------\n\n')
            out.append(src.rstrip() + '\n\n')

    # ---- 2) lesson exports ----
    for seat in SEATS:
        var, lid, number, title, concepts, objectives, prereqs, sources = LESSON_META[seat]
        out.append('''// ---------------------------------------------------------------------------
// Lesson {number} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{number}',
  title: '{title}',
  concepts: {concepts},
  objectives: {objectives},
  prerequisites: {prereqs},
  sources: {sources},
  blocks: [...{bvar}a, ...{bvar}b, ...{bvar}c],
}}

'''.format(number=number, var=var, lid=lid, title=title,
           concepts=ts_list(concepts), objectives=ts_list(objectives),
           prereqs=ts_list(prereqs), sources=ts_list(sources),
           bvar='blocks' + seat))

    # ---- 3) chapter export ----
    lessons_ts = ',\n'.join(f'  {LESSON_META[s][0]}' for s in SEATS)
    out.append(f'''// ---------------------------------------------------------------------------
// Chapter 9 export
// ---------------------------------------------------------------------------

export const chapter9: Chapter = {{
  number: 9,
  slug: 'protection-security-and-vms',
  title: 'Protection, Security and Virtual Machines',
  summary: '{CHAPTER_SUMMARY}',
  status: 'complete',
  lessons: [
{lessons_ts}
  ],
  plannedLessons: [],
}}
''')
    return ''.join(out)


def ts_list(items):
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n    ' + lines + ',\n  ]'


def wire_book() -> None:
    book = BOOK / 'book.ts'
    bt = book.read_text(encoding='utf-8')
    if "import { chapter9 } from './ch-09'" not in bt:
        bt = bt.replace("import { chapter8 } from './ch-08'",
                        "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'")
        print('book.ts: chapter9 import added')
    m = re.search(r"  \{\n    number: 9,\n    slug: 'protection-security-and-vms',.*?\n  \},\n", bt, re.S)
    if m:
        entry = "  chapter9,\n"
        bt = bt[:m.start()] + entry + bt[m.end():]
        print('book.ts: planned ch.9 object replaced by chapter9 entry')
    elif re.search(r"^  chapter9,\n", bt, re.M):
        print('book.ts: chapter9 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.9 object nor a chapter9 entry — unexpected state')
    new_status = (" * STATUS: chapters 1-9 COMPLETE (CS RUNS 23 + 34-41, 2026-12-04 to\n"
                  " *   2026-12-09): 'What an Operating System Is' 5/5, 'Processes and\n"
                  " *   Threads' 5/5, 'CPU Scheduling' 4/4, 'Synchronization' 5/5,\n"
                  " *   'Deadlocks' 5/5, 'Memory Management' 5/5, 'File Systems and\n"
                  " *   I/O' 5/5, 'The Linux Practice Pole' 5/5 and 'Protection, Security\n"
                  " *   and Virtual Machines' 4/4 (whole-chapter open-and-close by RUN\n"
                  " *   41) = 43 lessons. Chapter 10 'The Synthesis and the Doorstep'\n"
                  " *   is next per the CS pointer — the final chapter.\n")
    m = re.search(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*", bt)
    if m:
        bt = bt[:m.start()] + new_status + bt[m.end():]
        print('book.ts: STATUS header refreshed (9-of-10 chapters, 43 lessons)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-09.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-09.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs41.py done')


if __name__ == '__main__':
    main()
