#!/usr/bin/env python3
"""assemble_ds7.py — CS RUN 62: assemble data-structures ch.7
'Hash Tables' (the O(1)-honest chapter) from the 4-seat
swarm bank (12 part files in docs/research/ds-ch07-wip/) into
src/data/library/books/computer-science/data-structures/ch-07.ts, and
wire book.ts (import + the ch.6 entry swap + the STATUS header advance).
The assemble_ds5.py pattern: byte-pass-through of the part files,
import-stripped, concatenated a->b->c per seat; word floors checked
(7,000 engine floor per seat); quiz keys checked against the pinned
tuples."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch07-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-07.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('71', 'ds-hash-functions-direct-address', '7.1', 'Hash Functions: the Direct-Address Growth', [0, 1, 0, 3, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The direct-address promise: the key as the index — one read, O(1)',
      'THE DIRECT-ADDRESS WITNESS: 49,752 slots for 15 passengers — the honest waste priced',
      'THE DIVISION METHOD h(k) = k mod 7 — the engine census: chains of three at slots 0/2/6, pairs at 3/5, lone keys at 1/4 — 5 of 7 collide',
      'The multiplication method named honestly (A ≈ 0.618)',
      'The good-modulus honesty: a prime not close to a power of two',
      'THE BIRTHDAY CENSUS: 23 people, 365 days — 50.7%'],
     ['Price the direct-address promise and its waste on the 15-PNR roster',
      'Walk the division method key by key and name the slot census',
      'Name the chain census: the longest chain 3, Kiran third in slot 0',
      'Choose the honest modulus: a prime away from the powers of two',
      'Compute the birthday census at 23 people: 50.7%'],
     ['ds-unit-6-completion-review']),
    ('72', 'ds-collision-resolution-chaining-probing', '7.2', 'Collision Resolution: Chaining versus Probing', [1, 2, 0, 4, 0],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['SEPARATE CHAINING on the seven-slot table — the worst walk 3, the average 1 + α',
      'THE OPEN-ADDRESSING REFUSAL: the eighth key probes forever — the α < 1 law witnessed',
      'LINEAR PROBING on m = 31 — the probe census averaging 2.0 with Omkar’s 5-probe bill',
      'THE PRIMARY CLUSTER of 6 — the clustering disease named; quadratic probing named honestly',
      'DOUBLE HASHING on the same table — the census averaging 1.53'],
     ['Walk the chains on the seven-slot table: Kiran’s worst-case 3-probe walk',
      'Witness the refusal: 15 keys into 7 slots — the eighth probes forever',
      'Trace the linear probe ledger on m = 31: the census, the cluster, the bill',
      'Trace the double-hash ledger: the same keys averaging 1.53',
      'Compare the disciplines on one plate: chaining, linear, double'],
     ['ds-hash-functions-direct-address']),
    ('73', 'ds-load-factor-arithmetic-rehashing', '7.3', 'The Load-Factor Arithmetic and Rehashing', [2, 0, 3, 0, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE LOAD FACTOR α = n/m — 15/31 ≈ 0.48, the honest half-full register',
      'THE PROBE-COST FORMULA 1/(1 − α) ≈ 1.94 — the witnesses ride the bound',
      'The chaining bill 1 + α — 3.14 over-full, 1.48 grown',
      'REHASHING 7 → 31 — every key re-seated once, the honest slot-25 census',
      'The growth law: the amortized honesty keeps every insert O(1) on average'],
     ['Compute the load factor on both tables: 15/7 ≈ 2.14 and 15/31 ≈ 0.48',
      'Price the unsuccessful search at the bound 1/(1 − α) ≈ 1.94',
      'Walk the rehash: 15 re-seats, the census before and after',
      'Name the honest census: 10 of 31 slots used, the longest chain still 3',
      'Charge the rehash amortized across the inserts that caused it'],
     ['ds-collision-resolution-chaining-probing']),
    ('7R', 'ds-unit-7-completion-review', '7.R', 'Unit 7 Completion Review', [3, 1, 4, 0, 0],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The unit recited: 3 content seats + the review — the O(1)-honest unit',
      'The concept map: the promise → the hash function → the collision discipline → the load-factor law → the growth',
      'The witnesses re-run: every engine-pinned number walked again',
      'The craft census: hash-function identification, probe traces, the α arithmetic',
      'The cost table updated: ten structures priced, array through hash'],
     ['Re-run the direct-address waste and the m = 7 census',
      'Re-run the birthday census and the open-addressing refusal',
      'Re-run both probe ledgers: the 2.0 cluster against the 1.53 spread',
      'Re-run the α arithmetic and the rehash walk',
      'Name the ch.8 doorstep: graphs — the matrix against the list, DFS/BFS, union-find'],
     ['ds-hash-functions-direct-address', 'ds-collision-resolution-chaining-probing', 'ds-load-factor-arithmetic-rehashing']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds7.ts')],
                         capture_output=True, text=True).stdout
    for line in out.splitlines():
        parts = line.split()
        if len(parts) == 2 and parts[0] == seat:
            return int(parts[1])
    raise SystemExit(f'wordcheck produced no count for seat {seat}: {out[-200:]}')


def quiz_keys(blocks_ts: str) -> list:
    quiz = blocks_ts[blocks_ts.index("kind: 'quiz'"):]
    quiz = quiz[:quiz.index("kind: 'exercises'")]
    return [int(m) for m in re.findall(r'answer: (\d+),', quiz)]


all_words = {}
out = []
out.append('''import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 7 "Hash Tables" (the O(1)-honest chapter: the
 * roster found in one probe; whole-chapter 4-of-4: CS RUN 62, 2026-12-12,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds7.txt 35
 * witnesses ALL GREEN before any prose — OUR OWN hash simulators on the PNR
 * roster; four seats authored against COMMON_SPEC + seat specs on the SAME
 * railway world. Seat 7.1 walks the hash functions (the direct-address
 * promise and its 49,752-slot waste; the division census on m = 7 with the
 * chains of three; the multiplication method; the birthday census 23 at
 * 50.7%); 7.2 the collision disciplines (separate chaining on the seven-slot
 * table; THE OPEN-ADDRESSING REFUSAL — the eighth key probes forever; the
 * linear probe ledger on m = 31 averaging 2.0 with Omkar's 5-probe bill and
 * the primary cluster of 6; double hashing averaging 1.53); 7.3 the
 * load-factor arithmetic (α = 15/31 ≈ 0.48; the probe-cost bound 1/(1 − α)
 * ≈ 1.94; the chaining bill 1 + α; REHASHING 7 → 31 with the honest
 * slot-25 census; the amortized growth law); 7.R the unit review. Quiz keys
 * pairwise distinct, banked-disjoint near-permutations against the
 * 222-tuple ledger. The palette is the DLD slate scheme — the library-wide
 * standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.11 'Hash Tables', the banked
 * extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba
 * Valley Railway world (the PNR roster) replaces the books' examples
 * throughout.
 */''')

for seat, lid, num, title, keys, sources, concepts, objectives, prereqs in SEATS:
    parts = []
    for p in 'abc':
        f = WIP / f'part-ds{seat}-{p}.ts'
        if not f.exists():
            raise SystemExit(f'MISSING part file: {f}')
        parts.append(strip_import(f.read_text(encoding='utf-8'), seat, p))
    body = '\n\n'.join(parts)
    kw = quiz_keys(body)
    if kw != keys:
        raise SystemExit(f'seat {seat}: quiz keys {kw} != pinned {keys}')
    w = count_words(seat)
    all_words[seat] = w
    if w < 7000:
        raise SystemExit(f'seat {seat}: word floor FAIL — {w} < 7000 (engine floor)')
    prereq_ts = ', '.join(f"'{p}'" for p in prereqs)
    concept_ts = '\n'.join(f'          {c!r},' for c in concepts)
    objective_ts = '\n'.join(f'          {o!r},' for o in objectives)
    source_ts = ', '.join(f"'{s}'" for s in sources)
    out.append(chr(10).join(parts))
    out.append(f'''
const lesson{seat}: Lesson = {{
  id: '{lid}',
  number: '{num}',
  title: '{title}',
  concepts: [
{concept_ts}
  ],
  objectives: [
{objective_ts}
  ],
  prerequisites: [{prereq_ts}],
  sources: [{source_ts}],
  blocks: [
    ...blocks{seat}a,
    ...blocks{seat}b,
    ...blocks{seat}c,
  ],
}}''')

ch_lessons = ',\n  '.join(f'lesson{s}' for s, *_ in SEATS)
out.append(f'''
export const chapter7: Chapter = {{
  number: 7,
  slug: 'hash-tables',
  title: 'Hash Tables',
  summary: 'Direct addressing grown up: hash functions and the division/multiplication practice, collision resolution (separate chaining versus open addressing — linear and quadratic probing, double hashing), the load-factor arithmetic with the probe-cost formulas, and rehashing as honest growth.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-07.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter7 } from './ch-07'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter7 } from './ch-07'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter6,', i))
# the inline ch.7 object runs from that '{' to its matching close before number: 8
k = bt.find('number: 8,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.6 object end')
bt = bt[:j] + 'chapter7,' + bt[close + 2:]
# the STATUS header comment advance
old_status = (
    " * STATUS: IN PROGRESS — ch.1-6 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues' — CS RUN 61, 2026-12-12, whole-chapter 4-of-4, the\n"
    " *   debt-paying chapter: ch.4's O(n) waitlist promise kept). Chapters 7-9\n"
    " *   planned. Lesson ids use the `ds-` prefix (verified unused across all\n"
    " *   existing lesson ids).")
new_status = (
    " * STATUS: IN PROGRESS — ch.1-7 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues', 'Hash Tables' — CS RUN 62, 2026-12-12, whole-chapter\n"
    " *   4-of-4, the O(1)-honest chapter: the roster found in one probe). Chapters\n"
    " *   8-9 planned. Lesson ids use the `ds-` prefix (verified unused across all\n"
    " *   existing lesson ids).")
if old_status not in bt:
    raise SystemExit('the STATUS header block not found — inspect book.ts header shape')
bt = bt.replace(old_status, new_status)
BOOK.write_text(bt)
print('book.ts wired: chapter7 import + the chapters array + the STATUS comment advance')
print('DONE')
