#!/usr/bin/env python3
"""assemble_cs68.py — CS RUN 69 chapter assembler for algorithms ch.3
'Divide and Conquer' (the four banked seats 3.1-3.4 authored against
specs-alg3-seats.md + pins_alg3.py ALL GREEN). Concatenates the 12 staged
part files into src/data/library/books/computer-science/algorithms/ch-03.ts
with the four lesson exports + the chapter3 export (status 'complete',
lessons 3.1-3.4, plannedLessons []). book.ts: wires the chapter3 import +
entry, advances the STATUS header to 3 of 10. Re-run-safe (idempotent).

THE MODULE-SCOPE LAW (learned in RUN 68): each part file is a module so its
builders are module-private — a part referencing another part's builder
carries its own verbatim copy. part-a AND part-b both declare
alg34StrassenPanelSvg; this assembler STRIPS the later copy (keep the
first) before the duplicate guard, then raises on any other duplicate."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch03-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/algorithms'
OUT = BOOK / 'ch-03.ts'

SEATS = ['31', '32', '33', '34']
PARTS = {s: [f'part-alg{s}-{x}.ts' for x in 'abc'] for s in SEATS}
DIV = '// ' + '-' * 75

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 3 "Divide and Conquer" (whole-chapter 4-of-4: CS
 * RUN 69, 2026-12-22). The pins engine ALL GREEN before any prose
 * (pins_alg3.py): the three-step census (divide into smaller instances of
 * the same problem, conquer recursively, combine) with the frame
 * T(n) = a·T(n/b) + f(n); the mergesort quartet T(2) = 4, T(4) = 12,
 * T(8) = 32, T(16) = 80 with the level audit 64 + 16 = n·lg n + n; the
 * substitution proof closing at c ≥ 1 with the honest base witness c = 2;
 * the quadratic tree 4T(n/2)+n priced 240 internal + 256 leaves = 496;
 * the four master verdicts (2T(n/2)+n → Θ(n lg n) case 2; 2T(n/2)+1 →
 * Θ(n) case 1; 4T(n/2)+n → Θ(n²) case 1; 7T(n/2)+n² → Θ(n^lg 7),
 * lg 7 = 2.807355); the minimal recurrence T(n) = T(n/2)+1 → Θ(lg n)
 * with the closed form ⌊lg n⌋ + 1; the walk ledger on the six-key
 * register [12, 28, 33, 47, 55, 91] (91, 28, 47 at 3 looks, 12 at 2, the
 * absent 50 at exactly 3 — every walk opening at index 2); the maximum
 * subarray sum 10 over days 5-13; Strassen's seven products M1..M7 =
 * 77, 30, −12, −16, 24, −7, −21 reproducing C = [[16,12],[14,28]] at
 * 7 mults + 18 adds; the exponent margin 7¹⁰ = 282,475,249 vs
 * 8¹⁰ = 1,073,741,824 (factor 3.801, growing without limit); the closest
 * pair (2,3)-(3,4) at √2 = 1.414214 with the second at 3.6056 and the
 * δ-strip's 7-point packing window. The four seats: 3.1 the divide idea
 * and its checklist, 3.2 recurrences solved three ways, 3.3 binary
 * search the minimal case, 3.4 the census (subarray, Strassen, closest
 * pair). Quiz keys [0,2,0,3,1]/[1,0,4,3,1]/[2,4,1,0,2]/[3,2,4,1,3] —
 * pairwise distinct, probed free vs the live bank. Sources: the banked
 * extracts clrs3e-ch4-ref.txt (CLRS 3e ch.4) + clrs3e-ch34-ref.txt
 * (§33.4); the ch.2 census rides (banked clrs3e-ch3-ref.txt).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in scripts/pins_alg3.py
 * and scanned per-file by scripts/scan_cs68.py.
 */
'''

LESSONS = {}
LESSONS['31'] = ("lesson31", 'alg-divide-idea-checklist', '3.1',
  'The Divide Idea and Its Checklist',
  ['From growth classes to the family that builds them: the recursive split as the design move the ch.2 census prices',
   'The three-step census: divide into smaller instances of the same problem, conquer recursively (directly when small), combine into the original answer — the recurrence frame T(n) = a·T(n/b) + f(n) names the three costs',
   'The archetype priced exactly: mergesort T(n) = 2T(n/2) + n with T(1) = 1 — the quartet T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80',
   'The level-sum audit at n = 16: four internal levels each summing 16 (16, 2×8, 4×4, 8×2) + 16 unit leaves = 64 + 16 = 80 = n·lg n + n',
   'The checklist: divide wins when the subproblems are smaller instances of the SAME problem (self-similarity), independent (no shared work to double-charge), and the combine is cheap',
   'The level count rides the halving census: ⌊lg n⌋ + 1 levels — ch.2\'s logarithm made structural'],
  ['recite the three-step census and read a, b and f(n) off any recurrence in the frame\'s dress',
   'price the mergesort quartet 4, 12, 32, 80 exactly and audit the level sums at n = 16',
   'apply the three-question checklist to decide whether a problem admits a divide-and-conquer attack',
   'connect the recursion tree\'s depth to the halving census ⌊lg n⌋ + 1 banked in ch.2',
   'state why independence (no shared work) is what makes the recurrence honest'],
  [],
  ['cs-alg-clrs3e-ch4', 'cs-alg-clrs3e-ch3'])

LESSONS['32'] = ("lesson32", 'alg-recurrences-three-methods', '3.2',
  'Recurrences: Substitution, Tree, Master',
  ['The frame is a promise, not an answer: three instruments turn T(n) = a·T(n/b) + f(n) into a Θ class',
   'Substitution: the guess T(n) ≤ c·n·lg n closes because 2c(n/2)·lg(n/2) + n = c·n·lg n − cn + n ≤ c·n·lg n exactly when c ≥ 1 — the honest base needs the witness c = 2',
   'The strengthened-guess trap: when the guess misses by a lower-order term, subtract d·n and re-induct — too-weak guesses fail in ways strengthening fixes',
   'The recursion tree as a level-sum ledger: the 4T(n/2)+n tree at n = 16 prices internal sums 16 + 32 + 64 + 128 = 240 plus 256 unit leaves = 496 — the leaves dominate, the Θ(n²) verdict (n^lg 4 = n²)',
   'The master method: three cases comparing f(n) against the watershed n^lg a — case 1 below, case 2 on (the ridge Θ(n^lg a · lg n)), case 3 above with the regularity condition',
   'The four verdicts priced on OUR recurrences: 2T(n/2)+n → Θ(n lg n) (case 2); 2T(n/2)+1 → Θ(n) (case 1); 4T(n/2)+n → Θ(n²) (case 1, the tree audit); 7T(n/2)+n² → Θ(n^lg 7) — Strassen\'s exponent lg 7 = 2.807355'],
  ['carry a substitution proof through the induction step and the base, exhibiting the witness constant',
   'price a recursion tree level by level and name whether internal levels or the leaf bank dominates',
   'apply the master method\'s three cases and state the watershed compare each case hinges on',
   'check the regularity condition that case 3 demands',
   'reconcile the tree audit with the master verdict on the same recurrence',
   'repair a too-weak guess with the strengthened form and re-induct'],
  ['alg-divide-idea-checklist'],
  ['cs-alg-clrs3e-ch4', 'cs-alg-clrs3e-ch3'])

LESSONS['33'] = ("lesson33", 'alg-binary-search-minimal', '3.3',
  'Binary Search: the Minimal Case',
  ['The minimal divide-and-conquer: ONE subproblem, the constant combine — the discard of half',
   'The minimal recurrence T(n) = T(n/2) + 1 with T(1) = 1 priced by the master method: n^lg 1 = 1, f = Θ(1) rides the watershed, case 2 → Θ(lg n); the closed form ⌊lg n⌋ + 1',
   'The walk ledger on OUR register [12, 28, 33, 47, 55, 91]: hunting 91, 28 and 47 takes 3 looks, 12 takes only 2, the absent 50 takes exactly 3 — every walk opens at index 2 (33), the register\'s middle',
   'The invariant: if the key is present it lies in the live range [lo, hi] — initialization (the full range), maintenance (the discard is lawful only because the register is sorted), termination (the range empties or the key is found)',
   'The decision-tree honesty: n sorted keys → n + 1 outcomes → tree height ≥ lg(n+1) — binary search within one look of the floor',
   'The off-by-one cliff: the ceiling steps at the powers of two — 4 looks at n = 15, 5 at n = 16, 5 at n = 17'],
  ['price the minimal recurrence through the master method and derive the closed form ⌊lg n⌋ + 1',
   'walk every hunt on the six-key register look by look and count the bill, including the failed hunt',
   'state the three-leg invariant and name the leg that leans on sortedness',
   'derive the lg(n+1) lower bound from the outcome census and place binary search against it',
   'locate the ceiling cliffs of ⌊lg n⌋ + 1 at the powers of two'],
  ['alg-recurrences-three-methods'],
  ['cs-alg-clrs3e-ch4', 'cs-alg-clrs3e-ch3'])

LESSONS['34'] = ("lesson34", 'alg-dc-census-flagships', '3.4',
  'The Census: Subarray, Strassen, Closest Pair',
  ['Three flagships price the frame on real problems: a sum, a product, a distance',
   'The maximum subarray on OUR 16-day register: the best window sums 10 over days 5-13 — the crossing-window census (wholly left / wholly right / crossing) prices T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) against the brute O(n²)',
   'Strassen on OUR matrices A = [[3,1],[2,4]], B = [[5,2],[1,6]]: the classical C = [[16,12],[14,28]] at 8 multiplications + 4 additions; the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21 reproduce it at 7 + 18',
   'The exponent margin: T(n) = 7T(n/2) + Θ(n²) = Θ(n^lg 7), lg 7 = 2.807355 — at n = 2¹⁰ the bill 7¹⁰ = 282,475,249 vs 8¹⁰ = 1,073,741,824, the factor 3.801 growing without limit',
   'The closest pair on OUR 8 points: sort by x, split at the median, δ = min of the halves, the δ-strip with the 7-point packing window — T(n) = 2T(n/2) + Θ(n) = Θ(n lg n)',
   'The pair priced: (2,3)-(3,4) at √2 = 1.414214, the second-closest at 3.6056, the strip candidates enumerated on the witness set'],
  ['run the three-case census (wholly left, wholly right, crossing) on a sum problem and price its recurrence',
   'compute Strassen\'s seven products on a 2×2 witness and recombine them to the classical product entry by entry',
   'price the exponent margin 7¹⁰ against 8¹⁰ and explain why the saving grows without limit',
   'execute the closest-pair divide census on a small point set and enumerate the strip candidates',
   'apply the 7-point packing argument to bound the strip work',
   'read the census: three problems, one frame, one instrument pricing them all'],
  ['alg-binary-search-minimal'],
  ['cs-alg-clrs3e-ch4', 'cs-alg-clrs3e-ch34'])

SUMMARY = ("The divide idea and its three-question checklist — self-similarity, independence, a cheap combine — "
"with the frame T(n) = a·T(n/b) + f(n) naming the three costs and the mergesort archetype priced exactly "
"(the quartet 4, 12, 32, 80 with the level audit 64 + 16 = n·lg n + n); recurrences solved three ways — "
"the substitution proof closing at c ≥ 1 with the honest base witness c = 2, the recursion tree as a "
"level-sum ledger (the 4T(n/2)+n audit 240 + 256 = 496), and the master method's three cases against the "
"watershed n^lg a with the four verdicts incl. Strassen's Θ(n^lg 7); binary search as the minimal case "
"(one subproblem, a constant combine, Θ(lg n) with the closed form ⌊lg n⌋ + 1, the walk ledger on the "
"six-key register, the live-range invariant, the lg(n+1) decision-tree floor); and the census: the maximum "
"subarray's crossing-window sum 10 over days 5-13, Strassen's seven products reproducing the classical "
"product with the exponent margin 3.801 at the thousand scale, and the closest pair at √2 behind the "
"δ-strip's 7-point window.")

def strip_later_dup(src, seen, fname):
    """The RUN-68 amendment: keep the FIRST definition of a duplicated
    module-private builder; strip the later copy (brace-matched)."""
    for m in list(re.finditer(r'\bfunction (alg3\d\w+)\(', src)):
        name = m.group(1)
        if name not in seen:
            continue
        # brace-match the body from the first '{' after the signature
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

def main():
    seen = set()
    out = [HEADER.rstrip('\n')]
    for seat in SEATS:
        for f in PARTS[seat]:
            src = (WIP / f).read_text(encoding='utf-8')
            # strip the per-file import (the assembled file imports once)
            src = re.sub(r"^import type \{ Block \} from '[^']+'\n", '', src)
            src = strip_later_dup(src, seen, f)
            for m in re.finditer(r'\bfunction (alg3\d\w+)\(', src):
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
    # lesson exports
    for seat in SEATS:
        out.append('')
        out.append(lesson_export(seat))
    # chapter export
    out.append('')
    out.append('// ---------------------------------------------------------------------------')
    out.append('// Chapter 3 export')
    out.append('// ---------------------------------------------------------------------------')
    out.append('')
    out.append('export const chapter3: Chapter = {')
    out.append('  number: 3,')
    out.append("  slug: 'divide-and-conquer',")
    out.append("  title: 'Divide and Conquer',")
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
    print(f'ch-03.ts written: {len(out)} lines, {OUT.stat().st_size:,} chars, builders={nb}')

    # book.ts wiring
    bp = BOOK / 'book.ts'
    b = bp.read_text(encoding='utf-8')
    if "from './ch-03'" not in b:
        b = b.replace("import { chapter2 } from './ch-02'",
                      "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'")
    # swap the planned chapter-3 object for the shipped import
    planned = re.search(
        r"  \{\n    number: 3,\n    slug: 'divide-and-conquer',.*?\n  \},\n", b, re.S)
    if planned:
        b = b.replace(planned.group(0), '  chapter3,\n')
    # status header advance
    b = b.replace(" * STATUS: IN PROGRESS — 2 of 10 chapters complete (CS RUN 67,",
                  " * STATUS: IN PROGRESS — 3 of 10 chapters complete (CS RUN 69,")
    b = b.replace(""" *   logarithms. ch.3 'Divide and Conquer' is next per
 *   the owner's finish-the-book directive (2026-12-12).
 * 39 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""",
""" *   logarithms. CS RUN 69, 2026-12-22: ch.3 'Divide and
 *   Conquer' 4 lessons — the divide idea and its checklist,
 *   the recurrences solved three ways, binary search the
 *   minimal case, the census (subarray, Strassen, closest
 *   pair). ch.4 'Sorting and Selection' is next per
 *   the owner's finish-the-book directive (2026-12-12).
 * 35 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""")
    bp.write_text(b, encoding='utf-8')
    print('book.ts wired: chapter3 import + entry, STATUS 3 of 10')

def lesson_export(seat):
    name, lid, num, title, concepts, objectives, prereq, sources = LESSONS[seat]
    lines = []
    lines.append('// ---------------------------------------------------------------------------')
    lines.append(f'// Lesson {num} export (orchestrator-written; the part files carry the blocks)')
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

if __name__ == '__main__':
    main()
