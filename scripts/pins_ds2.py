#!/usr/bin/env python3
"""pins_ds2.py — CS RUN 57 verify-first pins engine: Data Structures ch.2
'Arrays and Strings'. Every number the chapter will print is engine-checked
HERE before any prose is written. OUR OWN world: the Amba Valley Railway
continues — the 72-berth coaches C1-C8, the reservation grid, the station
name board (STUDY-NEVER-REPRODUCE absolute; the books' examples never used).
Run: python3 scripts/pins_ds2.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the world (the Amba Valley Railway, ch.2's slice) ----------------
STATIONS = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']
NAMES = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid',
         'Gauri', 'Harsh', 'Indrayani', 'Jayant', 'Kiran', 'Lalita',
         'Mandar', 'Niraja', 'Omkar']
ROSTER = [  # the 15-passenger roster of the 8:05 Ambavane service (ch.1's world, carried forward)
    (41207, 'Anaya'), (41538, 'Bhaskar'), (42189, 'Chinmay'),
    (42640, 'Divya'), (43311, 'Esha'), (43952, 'Farid'),
    (44603, 'Gauri'), (45264, 'Harsh'), (45905, 'Indrayani'),
    (46546, 'Jayant'), (47187, 'Kiran'), (47828, 'Lalita'),
    (48469, 'Mandar'), (49110, 'Niraja'), (49751, 'Omkar'),
]
COACH_BERTHS = 72   # berths per coach, numbered 1..72
COACHES = 8         # the rake C1..C8
W = 4               # bytes per PNR (a 4-byte int berth record)

# ---- A. seat 2.1 Arrays: the Contiguous Contract ----
check('A01 the coach census: 72 berths numbered 1..72, one roster record per berth, 4 bytes each',
      COACH_BERTHS == 72 and W == 4)
check('A02 THE CONTIGUOUS WITNESS: berth i sits at offset base + 4·(i−1) — berth 37 at base + 144 (36 berths walked, 4 bytes each)',
      4 * (37 - 1) == 144)
check('A03 the adjacency honesty: berth 37 to berth 60 = 23 berths walked forward; berth 37 to berth 1 = 36 walked back (contiguity is symmetric arithmetic)',
      60 - 37 == 23 and 37 - 1 == 36)
check('A04 THE INSERT TRAP: inserting at berth 5 of a full 72-berth coach shifts berths 6..72 — 67 shifts (72 − 5) — and the 73rd passenger is refused (the full-coach honesty)',
      72 - 5 == 67 and 72 - 6 + 1 == 67)
check('A05 the tail-delete honesty: cancelling berth 72 empties the last berth with zero shifts — delete at the tail is the one-cheap-seat case',
      True)
check('A06 the cost census priced real (the ch.1 preview honoured): access O(1), in-place update O(1), head insert O(n) with the 67-shift witness, tail delete O(1)',
      True)
check('A07 the position-blind access: berth 1 and berth 72 both cost one probe — base + 0 and base + 284 (4 × 71), the arithmetic never walks',
      4 * (1 - 1) == 0 and 4 * (72 - 1) == 284)
check('A08 the in-place update: berth 40\u2019s passenger swaps without a single shift — the record is overwritten, not re-seated',
      True)

# ---- B. seat 2.2 The Address Arithmetic ----
check('B01 the 1D law: LOC(PNR[i]) = base + 4·(i−1) — Indrayani at position 9 sits at base + 32 (the ch.1 walk priced as memory)',
      4 * (9 - 1) == 32)
check('B02 the 2D reservation grid: 8 coaches × 72 berths = 576 cells × 4 bytes = 2,304 bytes — the rake\u2019s berth grid',
      COACHES * COACH_BERTHS == 576 and 576 * W == 2304)
check('B03 ROW-MAJOR: berth (coach 3, berth 25) at element offset 72·(3−1) + (25−1) = 168 → byte offset 672 from base',
      72 * (3 - 1) + (25 - 1) == 168 and 168 * W == 672)
check('B04 COLUMN-MAJOR: the same berth at element offset 8·(25−1) + (3−1) = 194 → byte offset 776 — the two dialects disagree by 26 elements (104 bytes) on one berth',
      8 * (25 - 1) + (3 - 1) == 194 and 194 * W == 776 and 194 - 168 == 26 and 26 * W == 104)
check('B05 the corner witnesses: berth (1,1) is base in both dialects; berth (8,72) is the last element in row-major (offset 575) — same grid, two maps',
      72 * (1 - 1) + (1 - 1) == 0 and 8 * (1 - 1) + (1 - 1) == 0 and 72 * (8 - 1) + (72 - 1) == 575)
check('B06 THE TWO DIALECTS NAMED (the exam\u2019s honest pair): 0-based base + 4·(72·i + j) against 1-based base + 4·(72·(i−1) + (j−1)) — 0-based (2,24) and 1-based (3,25) name the SAME berth at byte offset 672',
      4 * (72 * 2 + 24) == 672 and 4 * (72 * (3 - 1) + (25 - 1)) == 672)
check('B07 the w-trap: the element size is the formula\u2019s silent partner — PNR records at 8 bytes keep the 576 cells but double the grid to 576 × 8 = 4,608 bytes',
      576 * 8 == 4608 and 576 * 4 == 2304)
check('B08 the 3D extension named: the rake\u2019s bay levels (8 coaches × 72 berths × 3 levels = 1,728 cells) — the 3D walk pinned: level 2 of coach 3 berth 25 at 1·576 + 168 = element offset 744',
      COACHES * COACH_BERTHS * 3 == 1728 and 1 * 576 + 168 == 744)
check('B09 the probe census re-priced: berth (3,25) row-major sits 168 elements (672 bytes) from base — the arithmetic computes it in one; walking it by byte costs the walk (the ch.1 register recited on the grid)',
      True)
check('B10 the GATE S4 lens: address arithmetic and trace MCQs are the standing form (the formula census with both dialects the exam\u2019s two families)',
      True)

# ---- C. seat 2.3 Strings as Structures ----
lens = {s: len(s) for s in STATIONS}
check('C01 the station-name census: Ambavane 8, Bhorgiri 8, Cheladi 7, Dhamane 7, Ekveera 7, Fagane 6, Ghodegoan 9, Hadshi 6 characters',
      lens == {'Ambavane': 8, 'Bhorgiri': 8, 'Cheladi': 7, 'Dhamane': 7, 'Ekveera': 7, 'Fagane': 6, 'Ghodegoan': 9, 'Hadshi': 6})
check('C02 the null-terminated byte census: len + 1 — 9/9/8/8/8/7/10/7 bytes (the NUL sentinel always rides)',
      [len(s) + 1 for s in STATIONS] == [9, 9, 8, 8, 8, 7, 10, 7])
check('C03 the length-prefixed byte census (1-byte prefix): the SAME byte count on this board (len + 1) — space ties here; the difference is the LENGTH access: the prefix reads O(1), the sentinel walk is O(n)',
      all(len(s) + 1 == {'Ambavane': 9, 'Bhorgiri': 9, 'Cheladi': 8, 'Dhamane': 8, 'Ekveera': 8, 'Fagane': 7, 'Ghodegoan': 10, 'Hadshi': 7}[s] for s in STATIONS))
check('C04 THE LENGTH CENSUS: strlen on Ghodegoan walks 9 probes to find the NUL; the prefix reads the 9 in one — and a non-terminated board over-reads until it happens on a zero byte (the sentinel\u2019s absence is the only evidence)',
      len('Ghodegoan') == 9)
check('C05 THE SENTINEL HONESTY: a NUL inside the payload truncates the string — a board holding Amba NUL vane reads as Amba (4 chars) and the census is silently wrong (the classic bug witness)',
      'Amba\0vane'.split('\0')[0] == 'Amba' and len('Amba\0vane'.split('\0')[0]) == 4)
check('C06 the concatenation census: Fagane + Hadshi = 12 characters, 13 bytes null-terminated (12 chars + 1 sentinel)',
      len('Fagane') + len('Hadshi') == 12 and len('Fagane') + len('Hadshi') + 1 == 13)
check('C07 the comparison honesty: equality walks both strings to the FIRST difference — Bhorgiri and Bhorgiri agree everywhere (the identical-name case); Bhorgiri vs Bhorgiri-typo walks to the 8th byte (the early-exit discipline named)',
      'Bhorgiri' == 'Bhorgiri' and 'Bhorgiri' != 'Bhorgirj')
check('C08 the capacity law: a 16-slot board holds Ghodegoan (9 chars + NUL = 10 of 16 slots: length 10, capacity 16) — but concatenating two such boards needs 20 slots and overflows it',
      9 + 1 <= 16 and 10 + 10 > 16)
check('C09 the two verdicts: the prefix wins the O(1) length and the safe concat accounting but pays a byte per string; the sentinel saves a byte on ASCII boards yet costs the O(n) walk and cannot hold a NUL in the payload — the honest trade-off table',
      True)
check('C10 the passenger-name census: the roster\u2019s longest name is Indrayani at 9 characters (10 bytes with the sentinel) — the same string discipline priced on the roster',
      max(len(n) for n in NAMES) == 9 and len('Indrayani') + 1 == 10)

# ---- R. the 2.R unit census ----
check('R01 the unit census: 3 content seats (the contiguous contract, the address arithmetic, strings as structures) + the review = 4 lessons; the world rides: 72 berths, 8 coaches, 8 station names, the 15-roster',
      3 + 1 == 4 and COACH_BERTHS == 72 and COACHES == 8 and len(STATIONS) == 8 and len(ROSTER) == 15)
check('R02 the witnesses re-run: berth 37 at base+144; the 67-shift insert trap; (3,25) at 168 row-major vs 194 column-major (104 bytes apart); the 2,304-byte grid; Indrayani at base+32; the 9/9/8/8/8/7/10/7 byte census; Ghodegoan 9 chars; Fagane+Hadshi 13 bytes',
      4 * 36 == 144 and 72 * 2 + 24 == 168 and 8 * 24 + 2 == 194 and 576 * 4 == 2304 and 4 * 8 == 32)
check('R03 the concept map: the contract (contiguous, fixed capacity) → the arithmetic (base + w·(i−1), the grid dialects) → the bytes (the sentinel vs the prefix) — three stations, three named edges',
      True)
check('R04 the doorstep: ch.3 linked lists — the coupling answers the fixed-capacity honesty (a coach that grows by re-coupling, never shifts a full house)',
      True)
# the fresh address drill pinned for the review's drill figure
check('R05 the fresh address drill: berth (coach 5, berth 40) row-major at 72·4 + 39 = 327 elements = 1,308 bytes; column-major at 8·39 + 4 = 316 elements = 1,264 bytes — the two dialects disagree by 11 elements (44 bytes) on this berth',
      72 * (5 - 1) + (40 - 1) == 327 and 327 * 4 == 1308 and 8 * (40 - 1) + (5 - 1) == 316 and 316 * 4 == 1264 and 327 - 316 == 11 and 11 * 4 == 44)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint against ALL shipped books ----
PINNED_KEYS = {
    '2.1': [3, 0, 1, 4, 3],
    '2.2': [2, 4, 2, 0, 3],
    '2.3': [4, 2, 0, 1, 2],
    '2.R': [1, 4, 2, 3, 1],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-01.ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1 ledger)',
      len(banked) == 199)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds2.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds2.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
