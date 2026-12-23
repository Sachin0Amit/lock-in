#!/usr/bin/env python3
"""assemble_cs70.py — CS RUN 73 chapter assembler for algorithms ch.5
'Searching: Structures as Machinery' (the four staged seats 5.1-5.4 authored
against spec-alg501..504.md + pin_check_alg5.py 77/77 ALL GREEN).
Concatenates the 12 staged part files into
src/data/library/books/computer-science/algorithms/ch-05.ts with the four
lesson exports + the chapter5 export (status 'complete', lessons 5.1-5.4,
plannedLessons []). book.ts: wires the chapter5 import + entry swap, advances
the STATUS header to 5 of 10. Re-run-safe (idempotent).

THE MODULE-SCOPE LAW (RUN 68): each part file is a module so its builders are
module-private; a part referencing another part's builder carries its own
verbatim copy. The RUN-68 strip amendment: keep the FIRST definition of a
duplicated builder, strip later copies before the duplicate guard."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch05-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/algorithms'
OUT = BOOK / 'ch-05.ts'

SEATS = ['51', '52', '53', '54']
PARTS = {s: [f'part-alg{s}-{x}.ts' for x in 'abc'] for s in SEATS}
DIV = '// ' + '-' * 75

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 5 "Searching: Structures as Machinery"
 * (whole-chapter 4-of-4: CS RUN 73, 2026-12-24). The pins engine ALL GREEN
 * before any prose (pin_check_alg5.py, 77/77): the symbol-table ADT census
 * with the witness tree fork/bash/kill/cron/nice/grep/tar (depths 0,1,1,2,2,
 * 2,3 — height 3, average successful depth 11/7 = 1.571429, unsuccessful
 * hunts aaa 2 / dog 3 / heap 3 / quark 4 / sed 4 / zoo 4, max = height + 1,
 * rank(grep) = 3, rank(kill) = 4, select(4) = grep, select(7) = tar,
 * floor(heap) = grep, ceiling(heap) = kill, the sorted-insert chain height 6
 * = n − 1, the decision-tree floor ceil lg(n+1) at n = 7/15/63/1000 →
 * 3/4/6/10, the random-BST frame 2 ln n = 1.3863 lg n → 13.815511 at
 * n = 1000); the red-black witness 23,41,8,36,55,3,47,61,14 — per-insert
 * recolors/rotations (1,0),(0,0),(0,0),(3,0),(0,0),(0,0),(2,0),(0,0),(0,0)
 * = 6 recolors, 0 rotations, final in-order colors 3R 8B 14R 23B 36B 41R
 * 47R 55B 61R (5 red, 4 black, bh 3, height 4 levels), the rotation
 * mini-witnesses [10,5,1] (1,0),(0,0),(1,1) and [10,1,5] (1,0),(0,0),(1,2)
 * both ending 1R 5B 10R, the guarantee 2 lg(n+1) → 6/8/20 at n = 7/15/1023
 * against perfect floors 3/4/10, 39.863137 at a million against 20; the
 * augmentation census (sizes {20:7, 8:3, 26:3, leaves 1}, select(4) = 20,
 * select(2) = 8, select(6) = 26, rank(23) = 5, rank(12) = 3, rank(31) = 7,
 * the interval set [4,9],[1,6],[16,21],[8,12],[19,24],[11,15] with overlap
 * queries [7,10] → {[4,9],[8,12]}, [13,18] → {[11,15],[16,21]},
 * [5,5] → {[1,6],[4,9]}, [22,26] → {[19,24]}, max high 24, the rotation
 * re-derivation 8 → 7, 20 → 5); the hashing census (the progression register
 * 7,15,23,31,39,47,55 all slot 7 at m = 8 vs the perfect spread at m = 7,
 * the multiplicative slots [2,2,1,1,0,0,7] at four distinct, the universal
 * family p = 17 m = 6 keys [2,5,10,14] — 272 functions, expected pairs
 * 12/17 = 0.705882 ≤ C(4,2)/m = 1, 112 zero-collision, 0 collapses; the
 * exact chaining census n = 6 m = 4 — E[unsuccessful] 2.5, E[successful]
 * 1.625, E[max chain] 2.818359375 over all 4^6 = 4096; balls-and-bins
 * E[max load] 2.408179012 at n = m = 6, the frame lg n/lg lg n → 3.004472
 * at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ against floors 10/20/30; the
 * birthday expected pairs 0.693151). The four seats: 5.1 the symbol-table
 * contract and the BST claims, 5.2 the red-black guarantees proved,
 * 5.3 augmentation (order statistics and intervals), 5.4 hashing as a
 * randomized analysis. Quiz keys [0,1,2,4,3]/[4,0,2,3,1]/[0,2,3,1,4]/
 * [1,3,4,2,0] — pairwise distinct, probed FREE vs the live 430-key bank.
 * Sources: the banked extracts clrs3e-ch11-14-ref.txt (CLRS 3e ch.11-14)
 * + sedgewick4e-ch31-34-ref.txt (Sedgewick & Wayne 4e §3.1-3.4), the Data
 * Structures sibling book as the structure-owner cross-reference, MIT OCW
 * 6.006 S20 Lecture 4 (hashing, the comparison-model frame).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in
 * docs/research/algo-ch05-wip/pin_check_alg5.py and assembled by
 * scripts/assemble_cs70.py.
 */
'''

LESSONS = {}
LESSONS['51'] = ("lesson51", 'alg-symbol-tables-bst-claims', '5.1',
  'Symbol Tables and the BST Claims',
  ['The symbol-table contract: nine operations the ADT owes (get, put, contains, min, max, floor, ceiling, rank, select) — ch.3 priced the hunt, this seat prices the whole contract',
   'The witness tree built in insert order fork, bash, kill, cron, nice, grep, tar — depths 0,1,1,2,2,2,3, height 3, average successful depth 11/7 = 1.571429',
   'The unsuccessful hunt census: aaa 2, dog 3, heap 3, quark 4, sed 4, zoo 4 — max = height + 1, one honest step over the lg(n+1) = 3 floor',
   'The ordered operations priced on the size-free tree: rank(grep) = 3, rank(kill) = 4, select(4) = grep, select(7) = tar, floor(heap) = grep, ceiling(heap) = kill',
   'The disease named: the sorted-insert chain reaches height 6 = n − 1 — the worst case the next seat buys down',
   'The decision-tree floor: ceil lg(n+1) at n = 7/15/63/1000 → 3/4/6/10; the random-BST frame 2 ln n = 1.3863 lg n → 13.815511 at n = 1000, the average above the floor'],
  ['state the nine-operation contract and name which operations need ORDER, not just membership',
   'rebuild the witness tree from the pinned insert order and read every depth off it',
   'walk successful and unsuccessful hunts and price both in comparisons',
   'execute rank and select as size-free walks and read floor/ceiling off the gap',
   'derive the ceil lg(n+1) decision-tree floor and place the witness tree against it',
   'state why the sorted-insert chain is the worst case and what a guarantee would have to buy'],
  [],
  ['cs-alg-clrs3e-ch11-14', 'cs-alg-sedgewick4e-ch3'])

LESSONS['52'] = ("lesson52", 'alg-red-black-guarantees', '5.2',
  'Red-Black Trees: the Guarantees Proved',
  ['The cure proved: five color clauses as a height CONTRACT — every node red or black, the root black, NIL black, red nodes have black children, every root-to-NIL path carries the same black count',
   'The witness register 23, 41, 8, 36, 55, 3, 47, 61, 14 runs PURE RECOLOR: per-insert ops (1,0),(0,0),(0,0),(3,0),(0,0),(0,0),(2,0),(0,0),(0,0) — 6 recolors, 0 rotations',
   'The final tree: in-order colors 3R 8B 14R 23B 36B 41R 47R 55B 61R — 5 red, 4 black, black-height 3, height 4 levels (3 edges)',
   'The rotation mini-witnesses: [10,5,1] straight-line costs (1,0),(0,0),(1,1); [10,1,5] zigzag costs (1,0),(0,0),(1,2) — both end in-order 1R 5B 10R, at most 2 rotations per insert',
   'The guarantee proved in four steps: bh >= h/2, so n ≥ 2ᵇʰ − 1, so bh <= lg(n+1), so h <= 2 lg(n+1) — 2 lg(n+1) = 6/8/20 at n = 7/15/1023 against perfect floors 3/4/10',
   'At n = 1,000,000 the ceiling reads 39.863137 edges against the perfect floor 20 — the price of the guarantee never exceeds double the perfect shape'],
  ['check any colored tree against the five clauses and compute its black-height',
   'trace the witness register insert by insert and price every recolor and rotation',
   'classify a violation by the uncle\'s color and the shape (straight line vs zigzag) and name the fix',
   'carry the four-step proof through with the witness numbers stamped at each clause',
   'read the guarantee table against the perfect-BST floor and state the price of the promise',
   'bound the per-insert cost: at most 2 rotations and O(lg n) recolors, every insertion'],
  ['alg-symbol-tables-bst-claims'],
  ['cs-alg-clrs3e-ch11-14', 'cs-alg-sedgewick4e-ch3'])

LESSONS['53'] = ("lesson53", 'alg-augmenting-os-intervals', '5.3',
  'Augmenting Structures: Order Statistics and Intervals',
  ['The augmentation principle: one extra field, subtree-local, maintained in O(1) under rotation — the guaranteed tree from 5.2 taught to carry data',
   'The size-augmented witness (20, 8, 26, 3, 12, 23, 31): sizes {20:7, 8:3, 26:3, leaves 1} — order-statistic trees answer select and rank at O(lg n)',
   'The select walks: select(4) = 20 (the root, left size 3), select(2) = 8 (i = 2 = 1 + 1), select(6) = 26 — three cases priced',
   'The rank walks: rank(23) = 5, rank(12) = 3, rank(31) = 7 — the accumulator adds left-subtree sizes plus one per right turn',
   'The rotation audit: after the root rotation the sizes re-derive ONLY at the two touched nodes (8 → 7, 20 → 5) — five chips untouched, the O(1) claim honest',
   'Interval trees: max-high augmentation on the six intervals [4,9],[1,6],[16,21],[8,12],[19,24],[11,15] — overlap queries [7,10] → {[4,9],[8,12]}, [13,18] → {[11,15],[16,21]}, [5,5] → {[1,6],[4,9]}, [22,26] → {[19,24]}'],
  ['state the augmentation principle and name the two designs it powers',
   'rebuild the size map on the witness and walk select(4), select(2) and select(6) case by case',
   'execute rank walks with the accumulator and reconcile them with brute-force order',
   'verify the rotation-preservation law: only the two touched nodes re-derive',
   'build the max-high augmentation and run the overlap walk on the pinned queries',
   'design an augmentation for a new query (the range-count essay)'],
  ['alg-red-black-guarantees'],
  ['cs-alg-clrs3e-ch11-14', 'cs-alg-sedgewick4e-ch3'])

LESSONS['54'] = ("lesson54", 'alg-hashing-randomized-analysis', '5.4',
  'Hashing as a Randomized Analysis',
  ['The comparison floor attacked: hashing computes the slot from the key\'s value — the decision-tree law ceil lg(n+1) no longer applies',
   'The progression register 7, 15, 23, 31, 39, 47, 55: division m = 8 rains all seven keys into slot 7; m = 7 (prime) spreads them perfectly — the prime-table law priced',
   'The multiplicative method at A = (sqrt(5)-1)/2, m = 8: slots [2,2,1,1,0,0,7] — four distinct; the golden constant does not cure this register',
   'The universal family h_{a,b}(k) = ((a·k + b) mod 17) mod 6 on keys [2,5,10,14]: 272 functions, expected collision pairs 12/17 = 0.705882 <= C(4,2)/m = 1, 112 zero-collision functions, 0 collapses',
   'The exact chaining census (n = 6, m = 4, all 4⁶ = 4096 assignments): E[unsuccessful probes] = 2.5, E[successful probes per key] = 1.625, E[max chain] = 2.818359375',
   'The occupancy census: E[max load] = 2.408179012 at n = m = 6 exact; the frame lg n/lg lg n reads 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ against comparison floors 10/20/30 — expectation, never guarantee'],
  ['read the addressing spectrum: direct addressing, comparison search, hashing — and name what each pays',
   'price the division method on the progression register and state why the prime modulus cures it',
   'evaluate a universal family on a witness key set and verify the collision-pair bound',
   'derive E[unsuccessful] = 1 + alpha and E[successful] = 1 + (n−1)/(2m) and check them on the exact census',
   'reconcile the expected-max-load frame with the comparison floor at the same scale',
   'state the honest model census: hashing buys EXPECTED O(1), comparisons buy GUARANTEED O(lg n) — and what universal hashing does to the adversarial register'],
  ['alg-augmenting-os-intervals'],
  ['cs-alg-clrs3e-ch11-14', 'cs-alg-sedgewick4e-ch3', 'cs-alg-mit-6.006-l4'])

SUMMARY = ("Symbol tables as the search abstraction — the nine-operation contract priced on a "
"seven-key witness tree (height 3, average depth 11/7, the unsuccessful census, rank, select, "
"floor and ceiling) against the decision-tree floor ceil lg(n+1); red-black trees as the cure "
"PROVED — five color clauses, a pure-recolor witness (6 recolors, 0 rotations), the two rotation "
"mini-witnesses, and the four-step guarantee h <= 2 lg(n+1) with the price table 6/8/20 against "
"perfect floors 3/4/10; augmentation — size fields answering select and rank at O(lg n) "
"(sizes {20:7, 8:3, 26:3}, the walks select(4) = 20, rank(23) = 5, the O(1) rotation "
"re-derivation) and max-high fields answering interval overlaps on the six-bar witness; "
"hashing as a randomized analysis — the progression register's division failure and prime cure, "
"the multiplicative honesty, a 272-function universal family enumerated to its expected-pairs "
"bound 12/17, the exact chaining census (2.5 / 1.625 / 2.818359375), and the occupancy frame "
"3.004472 at the thousand scale against the comparison floor 10.")

def strip_later_dup(src, seen, fname):
    """The RUN-68 amendment: keep the FIRST definition of a duplicated
    module-private builder; strip the later copy (brace-matched)."""
    for m in list(re.finditer(r'\bfunction (alg5\d\w+)\(', src)):
        name = m.group(1)
        if name not in seen:
            continue
        i = src.find('{', m.end())
        depth = 0
        j = i
        while j < len(src):
            if src[j] == '{': depth += 1
            elif src[j] == '}':
                depth -= 1
                if depth == 0: break
            j += 1
        if depth != 0:
            raise SystemExit(f'unbalanced braces stripping {name} in {fname}')
        src = src[:m.start()] + src[j + 1:]
    return src

def lesson_export(seat):
    name, lid, num, title, concepts, objectives, prereq, sources = LESSONS[seat]
    lines = []
    lines.append('// ---------------------------------------------------------------------------')
    lines.append(f'// Lesson {num} export (swarm-authored; the part files carry the blocks)')
    lines.append('// ---------------------------------------------------------------------------')
    lines.append('')
    lines.append(f'export const {name}: Lesson = {{')
    lines.append(f"  id: '{lid}',")
    lines.append(f"  number: '{num}',")
    lines.append(f"  title: '{title}',")
    lines.append('  concepts: [')
    for c in concepts:
        lines.append(f"    '{c.replace(chr(39), chr(92) + chr(39))}',")
    lines.append('  ],')
    lines.append('  objectives: [')
    for o in objectives:
        lines.append(f"    '{o.replace(chr(39), chr(92) + chr(39))}',")
    lines.append('  ],')
    lines.append('  prerequisites: [')
    for p in prereq:
        lines.append(f"    '{p}',")
    lines.append('  ],')
    lines.append('  sources: [')
    for s_ in sources:
        lines.append(f"    '{s_}',")
    lines.append('  ],')
    lines.append(f"  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],")
    lines.append('}')
    return '\n'.join(lines)

def main():
    seen = set()
    out = [HEADER.rstrip('\n')]
    for seat in SEATS:
        for f in PARTS[seat]:
            src = (WIP / f).read_text(encoding='utf-8')
            # strip the per-file import (the assembled file imports once)
            src = re.sub(r"^import type \{ Block \} from '[^']+'\n", '', src)
            src = strip_later_dup(src, seen, f)
            for m in re.finditer(r'\bfunction (alg5\d\w+)\(', src):
                if m.group(1) in seen:
                    raise SystemExit(f'duplicate builder {m.group(1)} in {f}')
                seen.add(m.group(1))
            for m in re.finditer(r'export const (blocks\w+)', src):
                if m.group(1) in seen:
                    raise SystemExit(f'duplicate export {m.group(1)} in {f}')
                seen.add(m.group(1))
            out.append('')
            out.append(DIV)
            out.append(f'// seat {seat} part {f}')
            out.append(DIV)
            out.append(src.rstrip('\n'))
    for seat in SEATS:
        out.append('')
        out.append(lesson_export(seat))
    out.append('')
    out.append('// ---------------------------------------------------------------------------')
    out.append('// Chapter 5 export')
    out.append('// ---------------------------------------------------------------------------')
    out.append('')
    out.append('export const chapter5: Chapter = {')
    out.append('  number: 5,')
    out.append("  slug: 'searching-structures-as-machinery',")
    out.append("  title: 'Searching: Structures as Machinery',")
    out.append(f"  summary: '{SUMMARY.replace(chr(39), chr(92) + chr(39))}',")
    out.append("  status: 'complete',")
    out.append('  lessons: [')
    for seat in SEATS:
        out.append(f'  lesson{seat},')
    out.append('  ],')
    out.append('  plannedLessons: [],')
    out.append('}')
    OUT.write_text('\n'.join(out) + '\n', encoding='utf-8')
    nb = len([n for n in seen if not n.startswith('blocks')])
    print(f'ch-05.ts written: {len(out)} lines, {OUT.stat().st_size:,} chars, builders={nb}')

    # book.ts wiring
    bp = BOOK / 'book.ts'
    b = bp.read_text(encoding='utf-8')
    changed = False
    if "from './ch-05'" not in b:
        b = b.replace("import { chapter4 } from './ch-04'",
                      "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'")
        changed = True
    planned = re.search(
        r"  \{\n    number: 5,\n    slug: 'searching-structures-as-machinery',.*?\n  \},\n", b, re.S)
    if planned:
        b = b.replace(planned.group(0), '  chapter5,\n')
        changed = True
    b = b.replace(" * STATUS: IN PROGRESS — 4 of 10 chapters complete (CS RUN 71,",
                  " * STATUS: IN PROGRESS — 5 of 10 chapters complete (CS RUN 71,")
    b = b.replace(""" *   Selection' is next per the owner's finish-the-book
 *   directive (2026-12-12).
 * 31 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""",
""" *   Selection' 4 lessons — the sorting census and its bound,
 *   mergesort and quicksort honestly, linear-time sorting,
 *   selection. CS RUN 73, 2026-12-24: ch.5 'Searching:
 *   Structures as Machinery' 4 lessons — the symbol-table
 *   contract and the BST claims, the red-black guarantees
 *   proved, augmentation (order statistics and intervals),
 *   hashing as a randomized analysis. ch.6 'Graph Algorithms'
 *   is next per the owner's finish-the-book directive
 *   (2026-12-12).
 * 27 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""")
    if changed:
        b += ''  # marker only
    bp.write_text(b, encoding='utf-8')
    print('book.ts wired: chapter5 import + entry swap, STATUS 5 of 10')

if __name__ == '__main__':
    main()
