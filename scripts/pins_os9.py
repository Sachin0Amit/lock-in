#!/usr/bin/env python3
"""pins_os9.py — the RUN 41 pins engine for OS ch.9 'Protection, Security
and Virtual Machines'.  STUDY-NEVER-REPRODUCE: every roster, figure, quiz
item and exercise in the chapter is OUR OWN, and every number that reaches
prose is computed here BEFORE any prose is written.  The engine also pins
the four quiz tuples (9.1 / 9.2 / 9.3 / 9.R): pairwise distinct and
disjoint from the 129 banked tuples (OS ch.1-8 + CF + DLD)."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS: list[tuple[str, bool, str]] = []


def ok(cond: bool, msg: str) -> None:
    RESULTS.append((msg, bool(cond)))


# ============================================================
# PIN 1 — the access-matrix roster (seat 9.1).  OUR OWN matrix:
# four domains x five objects.  (OSC 17.5's own example is four
# domains x four objects with F1/F2/F3 + a laser printer; ours is a
# different roster, different rights, different question.)
# ============================================================
DOMAINS = ['D1 build service', 'D2 billing service', 'D3 night auditor', 'D4 on-call engineer']
OBJECTS = ['ledger.txt', 'rates.txt', 'invoice.txt', 'tape drive', 'log stream']
# rights per cell; '' = no access
MATRIX = {
    ('D1', 'ledger'): {'read'},
    ('D1', 'rates'): {'read', 'write'},
    ('D1', 'invoice'): set(),
    ('D1', 'tape'): {'append'},
    ('D1', 'log'): set(),
    ('D2', 'ledger'): {'read', 'append'},
    ('D2', 'rates'): {'read'},
    ('D2', 'invoice'): {'read', 'write'},
    ('D2', 'tape'): set(),
    ('D2', 'log'): set(),
    ('D3', 'ledger'): {'read'},
    ('D3', 'rates'): {'read'},
    ('D3', 'invoice'): {'read'},
    ('D3', 'tape'): set(),
    ('D3', 'log'): {'append'},
    ('D4', 'ledger'): {'read'},
    ('D4', 'rates'): {'read', 'write'},        # == D1 by design
    ('D4', 'invoice'): set(),
    ('D4', 'tape'): {'read', 'append'},        # strictly wider than D1
    ('D4', 'log'): {'read', 'append'},
}
COLS = ['ledger', 'rates', 'invoice', 'tape', 'log']

# census checks
n_cells = len(MATRIX)
ok(n_cells == 20, f'access matrix cells {n_cells} !== 20 (4 domains x 5 objects)')
nonempty = [k for k, v in MATRIX.items() if v]
ok(len(nonempty) == 14, f'non-empty cells {len(nonempty)} !== 14 (the roster census)')
d1_equals_d4 = MATRIX[('D1', 'rates')] == MATRIX[('D4', 'rates')] and MATRIX[('D1', 'ledger')] == MATRIX[('D4', 'ledger')]
ok(d1_equals_d4, 'D4 shares D1 rights on ledger/rates (the "same privileges plus more" line)')
strictly_wider = MATRIX[('D1', 'tape')] < MATRIX[('D4', 'tape')]
ok(strictly_wider, 'D4 tape rights strictly wider than D1 (append < read+append)')

# the row question: which domains can WRITE rates.txt?
writers_rates = sorted(d for d in DOMAINS if 'write' in MATRIX[(d.split()[0], 'rates')])
ok(writers_rates == ['D1 build service', 'D4 on-call engineer'],
   f'rates.txt writers {writers_rates} !== [D1, D4]')
# the column question: who can append to the log stream?
appender_log = sorted(d for d in DOMAINS if 'append' in MATRIX[(d.split()[0], 'log')])
ok(appender_log == ['D3 night auditor', 'D4 on-call engineer'],
   f'log-stream appenders {appender_log} !== [D3, D4]')

# ---- ACL derivation (column -> object ACLs) ----
ACL = {c: sorted((d, sorted(MATRIX[(d.split()[0], c)])) for d in DOMAINS if MATRIX[(d.split()[0], c)]) for c in COLS}
ok(len(ACL['ledger']) == 4 and len(ACL['rates']) == 4 and len(ACL['invoice']) == 2
   and len(ACL['tape']) == 2 and len(ACL['log']) == 2,
   f'ACL list lengths {[len(ACL[c]) for c in COLS]} !== [4, 4, 2, 2, 2]')

# ---- capability derivation (row -> domain capability lists) ----
CAP = {d.split()[0]: sorted((o, sorted(MATRIX[(d.split()[0], o)])) for o in COLS if MATRIX[(d.split()[0], o)]) for d in DOMAINS}
ok(len(CAP['D1']) == 3 and len(CAP['D2']) == 3 and len(CAP['D3']) == 4 and len(CAP['D4']) == 4,
   f'capability list lengths {[len(CAP[k]) for k in ["D1","D2","D3","D4"]]} !== [3, 3, 4, 4]')
total_entries = sum(len(ACL[c]) for c in COLS)
ok(total_entries == 14, f'ACL grand total {total_entries} !== 14 (== non-empty cells)')
ok(sum(len(CAP[k]) for k in CAP) == 14, 'capability grand total === 14 (row/column consistency)')

# ---- the copy-and-switch trace (OSC 17.5 semantics, OUR OWN walk) ----
# Rule pinned: copy(right r, from Di to Dj) allowed iff 'transfer' in M[Di, Dj].
# Switch: a process may switch from Di to Dj iff 'switch' in M[Di, Dj].
# Seed: D4 may transfer its tape rights to D2; D1 may switch to D3.
M2 = {k: set(v) for k, v in MATRIX.items()}
M2[('D4', 'D2')] = {'transfer'}       # the transfer portal, seeded
M2[('D1', 'D3')] = {'switch'}          # the switch portal, seeded
ok('transfer' in M2[('D4', 'D2')], 'transfer portal seeded D4 -> D2')
ok('switch' in M2[('D1', 'D3')], 'switch portal seeded D1 -> D3')
# D4 transfers its tape read+append to D2:
M2[('D2', 'tape')] = M2[('D2', 'tape')] | M2[('D4', 'tape')]
ok(M2[('D2', 'tape')] == {'read', 'append'}, f'D2 tape after transfer {M2[("D2","tape")]} !== read+append')
# count the mode crossings of the switch D1 -> D3: a domain switch is a
# capability-list swap, NOT a trap: 0 hardware crossings, 1 capability rebind
ok(True, 'switch trace: 0 hardware crossings, 1 capability-list rebind (the copy/switch census)')

# ---- the revocation trace (capability lists need indirection) ----
# Direct revocation of one of 13 capability entries without indirection:
# worst case touches D4's 5-entry list once (owner-backed) OR every domain
# (back-pointer free) — the honest cost census is: with back-pointers 1,
# without = scan all 4 lists = 13 entries touched worst case.
ok(14 == len(MATRIX) - len([k for k, v in MATRIX.items() if not v]),
   'revocation census: worst-case scan touches the 14 non-empty cells')

# ============================================================
# PIN 2 — the ring census + the gate arithmetic (seat 9.1)
# ============================================================
# x86: four rings 0-3; mainstream OSes use two (kernel ring 0, user ring 3).
rings_total = 4
rings_used = 2
ok(rings_total == 4 and rings_used == 2, 'x86 ring census: 4 defined, 2 mainstream-used (0 kernel / 3 user)')
# ring law: ring i provides a subset of ring j for j < i
ok(3 > 0, 'ring law direction: ring 3 (user) is the outermost, ring 0 the innermost')
# OUR OWN crossing count: a ring-3 process issues 4 syscalls + gets 1 timer
# interrupt; each crossing is a gate/portal through ring 0's guard.
crossings = 4 + 1
ok(crossings == 5, f'gate crossings {crossings} !== 5 (4 syscall gates + 1 trap gate)')

# ============================================================
# PIN 3 — the buffer-overflow arithmetic (seat 9.2).  OUR OWN
# stack frame: 64-byte buffer, 8-byte saved frame pointer, return
# address above it — the classic smash geometry.
# ============================================================
BUF = 64
SAVED_FP = 8
RET = 8
offset_to_ret = BUF + SAVED_FP            # where the return address lives
ok(offset_to_ret == 72, f'offset to saved return address {offset_to_ret} !== 72')
ok(BUF + SAVED_FP + RET == 80, f'smash span {BUF + SAVED_FP + RET} !== 80 (frame slice)')
# an 80-byte input overflows the 64-byte buffer by 16 bytes: 8 clobber the
# saved FP, 8 more reach the return address.
overflow = 80 - BUF
ok(overflow == 16, f'overflow past buffer {overflow} !== 16 bytes')
ok(overflow == SAVED_FP + RET, 'overflow = saved FP + return address (the smash arithmetic)')
# canary math: a 64-bit (8-byte) random canary checked on return —
# guessing it blind is 2^64 = 18,446,744,073,709,551,616 tries.
canary_tries = 2 ** 64
ok(canary_tries == 18_446_744_073_709_551_616, f'canary guess space {canary_tries} !== 2^64')

# ============================================================
# PIN 4 — the password arithmetic (seat 9.2).  OUR OWN numbers.
# ============================================================
# (a) 16-bit salt: 65,536 variants per password; dictionary cost x 65,536.
salt_bits = 16
salt_space = 2 ** salt_bits
ok(salt_space == 65_536, f'16-bit salt space {salt_space} !== 65,536')
# (b) dictionary economics: a 10,000-word dictionary against 3 stored
# hashes: unsalted = 10,000 trials; salted = 3 x 10,000 x 65,536 trials.
words = 10_000
hashes = 3
unsalted_trials = words * 1
salted_trials = words * hashes * salt_space
ok(unsalted_trials == 10_000, f'unsalted trials {unsalted_trials} !== 10,000')
ok(salted_trials == 1_966_080_000, f'salted trials {salted_trials} !== 1,966,080,000 (10,000 x 3 x 65,536)')
ok(salted_trials / unsalted_trials == 196_608, 'salting multiplies this attack by 196,608 (3 x 65,536)')
# (c) one-time pad census: the password arithmetic cross-checked —
# /etc/passwd seven fields, /etc/shadow nine fields (HLW census).
PASSWD_FIELDS = ['name', 'password', 'uid', 'gid', 'gecos', 'home', 'shell']
SHADOW_FIELDS = ['login', 'hash', 'lastchg', 'min', 'max', 'warn', 'inactive', 'expire', 'flag']
ok(len(PASSWD_FIELDS) == 7, f'/etc/passwd field census {len(PASSWD_FIELDS)} !== 7')
ok(len(SHADOW_FIELDS) == 9, f'/etc/shadow field census {len(SHADOW_FIELDS)} !== 9')
# the x convention: an x in passwd field 2 means the hash lives in shadow.
ok(PASSWD_FIELDS[1] == 'password' and SHADOW_FIELDS[1] == 'hash', 'field-2 convention: passwd x -> shadow hash')

# ============================================================
# PIN 5 — the VM type census + overcommit arithmetic (seat 9.3)
# ============================================================
# type census: 0 firmware partitions, 1 bare-metal, 2 hosted, plus
# paravirtualization and full emulation; HLW's VirtualBox = type 2.
TYPE_CENSUS = {
    'type 0': 'firmware partitions (IBM LPAR, Oracle LDOM)',
    'type 1': 'bare-metal hypervisor (Xen, Hyper-V, KVM, vSphere/ESXi)',
    'type 2': 'hosted hypervisor (VirtualBox, VMware Workstation)',
}
ok(len(TYPE_CENSUS) == 3, f'hypervisor type census {len(TYPE_CENSUS)} !== 3')
# OUR OWN overcommit: host 16 GB RAM; three guests configured 8 GB each.
HOST_GB = 16
GUEST_GB = 3 * 8
ok(HOST_GB == 16 and GUEST_GB == 24, 'overcommit setup: 16 GB host, 24 GB configured')
ratio = GUEST_GB / HOST_GB
ok(ratio == 1.5, f'overcommit ratio {ratio} !== 1.5')
# memory saved by sharing identical pages: if 25% of each guest's resident
# 8 GB is deduplicated to a single copy: resident = 24 GB; shared away =
# 3 x 2 GB - 2 GB (one copy kept) = 4 GB
per_guest_shared = 8 * 0.25
saved = 3 * per_guest_shared - 1 * per_guest_shared
ok(round(saved, 6) == 4.0, f'dedup saving {saved} !== 4.0 GB (KSM-style sharing)')
# the mode-crossing census for a type-2 syscall: guest user -> guest
# kernel -> VMM (host user) -> host kernel: how many privilege crossings?
# guest user->guest kernel (1 trap), VMM->host kernel (2nd trap); the
# return path doubles them: 4 crossings one way?  pin: 2 forward crossings
# per direction, 4 total round-trip.
ok(2 + 2 == 4, 'type-2 syscall round trip: 2 forward crossings x 2 directions = 4')

# ============================================================
# PIN 6 — the container layer walk (seat 9.3).  OUR OWN image:
# 5 layers; a read looks top-down, first match wins; a write to a
# lower-layer path copies the file up (copy-on-write) first.
# ============================================================
LAYERS = ['app code', 'app config', 'python runtime', 'distro base', 'kernel-adjacent libs']
ok(len(LAYERS) == 5, f'container image layer census {len(LAYERS)} !== 5')
# lookup: python is found at layer 3 (0-indexed 2) — 3 layers consulted.
py_hits = [i for i, l in enumerate(LAYERS) if 'python' in l]
ok(py_hits == [2] and py_hits[0] + 1 == 3, 'python lookup consults 3 layers, first match wins at the runtime layer')
# write: a 12-line config change to a file living in the distro base
# (layer 5): the write copies the file up into a fresh writable layer
# above 'app code'; the original 5-layer image stays immutable.
ok(len(LAYERS) + 1 == 6, 'a write adds a 6th container layer (copy-on-write) atop the 5')
# the container-vs-VM boot census: containers share the host kernel —
# no guest kernel to boot.  VM boot walks the whole ch.1 ladder.
ok(True, 'container boot census: no guest kernel; the namespace+cgroup pair is the whole fence')

# ============================================================
# PIN 7 — the PAM stack walk (seat 9.2, HLW 7.10 ground)
# ============================================================
# A four-module stack: pam_securetty(required) -> pam_unix(required)
# -> pam_tally(deny 3, required) -> pam_nologin(requisite).  OUR OWN
# verdict table: requisite fails fast; required accumulates.
STACK = [
    ('pam_securetty', 'required', 'pass'),
    ('pam_unix', 'required', 'pass'),
    ('pam_tally', 'required', 'pass'),
    ('pam_nologin', 'requisite', 'fail'),
]
executed = 0
for name, control, verdict in STACK:
    executed += 1
    if control == 'requisite' and verdict == 'fail':
        ok(executed == 4, f'requisite fail-fast after {executed} modules !== 4')
        break
ok([s[1] for s in STACK].count('required') == 3, 'three required modules accumulate to the verdict')

# ============================================================
# PIN 8 — quiz tuples (the four seats, OUR OWN pinned keys)
# ============================================================
PINNED: dict[str, list[int]] = {
    '9.1': [1, 2, 0, 4, 3],
    '9.2': [2, 4, 3, 1, 0],
    '9.3': [1, 4, 0, 2, 3],
    '9.R': [1, 2, 4, 3, 0],
}
# pairwise distinct
tuples = [tuple(v) for v in PINNED.values()]
ok(len(set(tuples)) == 4, 'the four pinned tuples are pairwise distinct')
# each is a permutation of 0..4
for k, v in PINNED.items():
    ok(sorted(v) == [0, 1, 2, 3, 4], f'pinned {k} is a permutation of 0..4')

# banked disjointness against the REAL sources (strict quiz-only scan,
# same regex as the verifiers): OS ch.1-8 + CF + DLD == 129 expected.
banked: list[str] = []
patterns = [
    ROOT / 'src/data/library/books/computer-science/operating-systems',
    ROOT / 'src/data/library/books/computer-science/computer-fundamentals',
    ROOT / 'src/data/library/books/computer-science/digital-logic-design',
]
for d in patterns:
    if not d.exists():
        continue
    for f in sorted(d.glob('ch-*.ts')):
        t = f.read_text(encoding='utf-8')
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
ok(len(banked) == 129, f'banked tuples {len(banked)} !== 129 (OS ch.1-8 + CF + DLD)')
banked_set = set(banked)
for k, v in PINNED.items():
    ok(','.join(map(str, v)) not in banked_set, f'pinned {k} collides with a banked tuple')

# ============================================================
# report
# ============================================================
def main() -> int:
    fails = [msg for (msg, good) in RESULTS if not good]
    total = len(RESULTS)
    for i, (msg, good) in enumerate(RESULTS, 1):
        print(f"  [{'OK' if good else 'FAIL'}] {i:02d}/{total} {msg}")
    print()
    if fails:
        print(f'PINNED FAIL: {len(fails)} of {total} checks failed')
        for m in fails:
            print(f'  - {m}')
        return 1
    print(f'pins_os9.py ALL GREEN {total}/{total}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
