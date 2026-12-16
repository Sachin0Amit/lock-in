#!/usr/bin/env python3
"""assemble_cs67.py — CS RUN 67 chapter assembler for algorithms ch.2
'Analysis' (the four banked seats 2.1-2.4 authored against specs-alg2-seats.md
+ pins_alg2.py ALL GREEN). Concatenates the 12 staged part files into
src/data/library/books/computer-science/algorithms/ch-02.ts with the four
lesson exports + the chapter2 export (status 'complete', lessons 2.1-2.4,
plannedLessons []). book.ts: wires the chapter2 import + entry, advances the
STATUS header to 2 of 10. Re-run-safe (idempotent)."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/algorithms'
OUT = BOOK / 'ch-02.ts'

SEATS = ['21', '22', '23', '24']
PARTS = {s: [f'part-alg{s}-{x}.ts' for x in 'abc'] for s in SEATS}
DIV = '// ' + '-' * 75

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 2 "Analysis" (whole-chapter 4-of-4: CS RUN 67,
 * 2026-12-17). The pins engine ALL GREEN before any prose (pins_alg2.py:
 * the RAM census + what we count + the insertion-sort line table 15/15
 * worst · 12/10 witness · 5/0 best + the cost-model frame; the O/Omega/
 * Theta definitions with the two exhibits — ½n²−3n held from n₀ = 22
 * after the naive n₀ = 10 failed, 2n²+3n+1 repaired to n₀ = 4 after the
 * naive n₀ = 1 failed at 6 > 4 — + the duality mirror + the property
 * census; the six-family growth table digit for digit (lg [3,7,10,13,17,20],
 * n lg n [33,664,9,966,132,877,1,660,964,19,931,569]) + the doubling
 * census 22,528/10,240 = 2.2 + the one-second quartet 100M/~4.5M/10,000/464
 * + the technology ratio 50,171.7 = n/lg n + the monotonicity census;
 * the three log laws + the base-change lg 10 = 29.90/9 = 3.32 + the handy
 * conversion 27 vs the true 29.90 + the halving quartet 5/10/20/30 with
 * the doubling rule +1 + the floor/ceiling census + lg(n!) = Θ(n lg n) at
 * ratios 0.656/0.79/0.856 + the mod census 30,031 = 59 × 509). The four
 * seats: 2.1 the RAM model and what we count, 2.2 asymptotic notation
 * priced, 2.3 the growth census table, 2.4 logarithms the slow miracle.
 * Quiz keys [0,0,1,3,4]/[0,1,1,3,2]/[0,1,3,4,0]/[0,2,1,3,1] — pairwise
 * distinct, probed free vs the live bank. Sources: the banked extracts
 * clrs3e-ch3-ref.txt (CLRS 3e ch.3) + sedgewick4e-ch14-ref.txt (§1.4).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in scripts/pins_alg2.py
 * and scanned per-file by scripts/scan_cs67.py.
 */
'''

LESSONS = {}
LESSONS['21'] = ("lesson21", 'alg-ram-model-counting', '2.1',
  'The RAM Model and What We Count',
  ['The unit of the calculus: one step under the random-access machine contract — one instruction at a time, no concurrency, each a constant tick',
   'The honest instruction set: arithmetic, data movement, control — and the honesty band named (caches, unequal prices, compiler rewrites) rather than hidden',
   'Running time = the number of primitive operations executed — counted, never timed in seconds',
   'The input-size census: a register by length, a polynomial by degree, a graph by |V| and |E| jointly',
   'The worst/average/best trichotomy with the worst case as the usual contract — bounding from above for any input',
   'The insertion walk priced line by line on the witness [47, 33, 91, 28, 55, 12]: 15 · 15 worst, 12 · 10 ours, 5 · 0 best — the inner sum n(n−1)/2 derived by the pairing argument',
   'The cost model: name the charged operation, count its frequency, let the leading term carry the story — the triple hunt\'s 56-test guard on eight values'],
  ['recite the three-clause RAM contract and its three instruction families',
   'define running time as a count of primitive operations and name the input-size measure per problem family',
   'price the insertion walk\'s three cases on the six-key witness with the inner sum derived',
   'read a line-by-line cost table and derive its worst-case sum',
   'name the charged operation of a method and state its frequency class',
   'state the trichotomy and defend the worst case as the default contract'],
  [],
  ['cs-alg-clrs3e-ch3', 'cs-alg-sedgewick4e-ch14'])

LESSONS['22'] = ("lesson22", 'alg-asymptotic-notation-priced', '2.2',
  'Asymptotic Notation: Big-Oh Honestly, Definitions Priced',
  ['Why "about n², eventually, up to a constant" needs three symbols, not one',
   'O priced: the set definition with the constants c and n₀ — the upper bound, eventually, up to a constant',
   'Ω priced: the lower-bound mirror — and the blanket Ω(n) every input of the insertion walk inherits from its sorted floor',
   'Θ priced: the sandwich c₁g ≤ f ≤ c₂g — our exhibit ½n² − 3n held between ¼n² and ½n² from the verified n₀ = 22, the naive n₀ = 10 having failed at 25 > 20',
   'The second exhibit caught failing: 2n² + 3n + 1 = O(n²) with c = 4 — the naive n₀ = 1 fails at 6 > 4, repaired at n₀ = 4 with 45 ≤ 64',
   'The Θ theorem: f = Θ(g) iff f = O(g) and f = Ω(g), welded at n₀ = max',
   'The duality mirror: f = O(g) iff g = Ω(f) — one inequality, two honest sentences',
   'The property census: O and Ω transitive and reflexive but not symmetric; Θ the equivalence relation; transpose symmetry the bridge',
   'The abuse of notation — f = O(g) as one-way membership over a set — and the exam trap: O is not the tight bound; only Θ pins'],
  ['recite the three set definitions with their quantifier chains',
   'verify a bound claim by exhibiting constants and checking the threshold — including catching a naive witness that fails',
   'prove the sandwich theorem in both directions and use it to weld one-sided bounds',
   'apply the duality mirror to flip a bound claim and read it from the other end',
   'recite the property census and say why only Θ classifies',
   'answer the exam three-liner with constants and name the O-trap'],
  ['alg-ram-model-counting'],
  ['cs-alg-clrs3e-ch3', 'cs-alg-sedgewick4e-ch14'])

LESSONS['23'] = ("lesson23", 'alg-growth-rates-census', '2.3',
  'Growth Rates: the Census Table',
  ['The census table: six families priced at n = 10 through 10⁶ — lg [3, 7, 10, 13, 17, 20], √n [3, 10, 32, 100, 316, 1,000], n lg n [33, 664, 9,966, 132,877, 1,660,964, 19,931,569], the polynomial rows scaling by degree, the exponential leaving at 10³⁰',
   'The row read and the column read — what each family is, and what it costs where you live',
   'The constant family Θ(1) with no column, and the square-root row between log and linear',
   'The doubling census: +1, ×2, ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off every panel',
   'The one-second census at 10⁸ ops/s: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line',
   'The technology revisit: 10¹² / 19,931,569 = 50,171.7 = n / lg n — machine-independent, growing without limit',
   'The monotonicity census: eventually monotone families are why every "for all n ≥ n₀" promise stands',
   'The estimation craft: name the family, pull the row, take one root or one division'],
  ['recite the census table\'s lg and n lg n rows digit for digit',
   'identify a family from two timings via the doubling test',
   'derive each one-second census cell with its one-line argument',
   'price the technology gap exactly and explain the n/lg n identity',
   'prove lg n < n by the doubling argument and conclude n lg n < n²',
   'state the monotonicity census and the licence it grants threshold claims'],
  ['alg-asymptotic-notation-priced'],
  ['cs-alg-clrs3e-ch3', 'cs-alg-sedgewick4e-ch14'])

LESSONS['24'] = ("lesson24", 'alg-logarithms-slow-miracle', '2.4',
  'Logarithms: the Slow Miracle',
  ['The slowest-growing useful function: coverage doubling per look is why halving methods pay lg',
   'The three laws priced on worked numbers — products to sums, quotients to differences, powers out front — with lg 1000 = 9.9658 bracketed between 2⁹ and 2¹⁰',
   'The base-irrelevance law: log_b(n) = lg(n)/lg(b), the constant priced as lg 10 = 29.90/9 = 3.32 — one Θ class, any base',
   'The handy conversion lg(n) ≈ 3·log₁₀(n) and its honesty: 27 against the true 29.90 — a field tool, never a pin',
   'The halving census: ⌊lg n⌋ + 1 — the quartet 16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30 — with doubling adding exactly one look, forever',
   'The floor/ceiling census: the four worked pairs with the negative trap, and the bracket chain that keeps brackets honest in arithmetic',
   'The exponential asymmetry: every polynomial O(aⁿ), every lg n under every polynomial — proved by the doubling census',
   'The factorial\'s logarithm: lg(n!) = Θ(n lg n) — ratios 0.656 / 0.79 / 0.856 climbing to 1 (Stirling) — and the courier\'s 6! = 120 tours',
   'The mod census: a mod n = a − ⌊a/n⌋·n priced on the banked 30,031 = 59 × 509'],
  ['price the three log laws on register numbers in both directions',
   'apply the base-change identity and price its constant from banked registers',
   'distinguish the handy estimate from the exact pin and never let it inside a floor',
   'recite and derive the halving census quartet with the +1 examined look',
   'price all four floor/ceiling pairs including the negatives, and apply the bracket chain',
   'state the exponential asymmetry and the factorial-log verdict with their witnesses'],
  ['alg-growth-rates-census'],
  ['cs-alg-clrs3e-ch3', 'cs-alg-sedgewick4e-ch14'])

SUMMARY = ("The random-access machine and what we count (the three-clause contract, the input-size census, "
"the insertion walk priced line by line at 15 · 15 / 12 · 10 / 5 · 0), asymptotic notation honestly — "
"Big-Oh, Big-Omega and Big-Theta defined as sets with their constants, the naive witnesses caught failing "
"and repaired, the sandwich theorem and the duality mirror — the growth census table priced digit for digit "
"with the doubling test and the one-second census, and the logarithm as the slow miracle: the three laws, "
"the base-change identity, the halving census ⌊lg n⌋ + 1, the floor/ceiling discipline, the exponential "
"asymmetry and lg(n!) = Θ(n lg n).")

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
    x = 'a' if seat == '21' else ('b' if seat == '22' else ('c' if seat == '23' else 'd'))
    lines.append(f"  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],")
    lines.append('}')
    return '\n'.join(lines)

def main():
    # duplicate-const guard across parts
    seen = set()
    out = [HEADER.rstrip('\n')]
    for seat in SEATS:
        for f in PARTS[seat]:
            src = (WIP / f).read_text(encoding='utf-8')
            # strip the per-file import (the assembled file imports once)
            src = re.sub(r"^import type \{ Block \} from '[^']+'\n", '', src)
            for m in re.finditer(r'\bfunction (alg2\d\w+)\(', src):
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
    out.append('// Chapter 2 export')
    out.append('// ---------------------------------------------------------------------------')
    out.append('')
    out.append('export const chapter2: Chapter = {')
    out.append('  number: 2,')
    out.append("  slug: 'analysis',")
    out.append("  title: 'Analysis',")
    out.append(f"  summary: '{SUMMARY}',")
    out.append("  status: 'complete',")
    out.append('  lessons: [')
    for seat in SEATS:
        out.append(f'  lesson{seat},')
    out.append('  ],')
    out.append('  plannedLessons: [],')
    out.append('}')
    OUT.write_text('\n'.join(out) + '\n', encoding='utf-8')
    print(f'ch-02.ts written: {len(out)} lines, {OUT.stat().st_size:,} chars, builders={len(seen & set(re.findall(r"alg2\\w+", " ".join(seen))))}')

    # book.ts wiring
    bp = BOOK / 'book.ts'
    b = bp.read_text(encoding='utf-8')
    if "from './ch-02'" not in b:
        b = b.replace("import { chapter1 } from './ch-01'", "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'")
    # swap the planned chapter-2 object for the shipped import
    planned = re.search(
        r"  \{\n    number: 2,\n    slug: 'analysis',.*?\n  \},\n", b, re.S)
    if planned:
        b = b.replace(planned.group(0), '  chapter2,\n')
    # status header advance
    b = b.replace(" * STATUS: IN PROGRESS — 1 of 10 chapters complete (CS RUN 65,",
                  " * STATUS: IN PROGRESS — 2 of 10 chapters complete (CS RUN 67,")
    b = b.replace(""" *   2026-12-15: ch.1 'The Algorithm Idea' 6 lessons — the
 *   definition census, the correctness reasoning, the
 *   computational thinking, the modeling, the expression
 *   layer, the unit review). ch.2 'Analysis' is next per
 *   the owner's finish-the-book directive (2026-12-12).
 * 43 planned lessons, zero written. Lesson ids will use the `alg-` prefix
 * (verified unused across all existing lesson ids).""",
""" *   2026-12-15: ch.1 'The Algorithm Idea' 6 lessons — the
 *   definition census, the correctness reasoning, the
 *   computational thinking, the modeling, the expression
 *   layer, the unit review. CS RUN 67, 2026-12-17: ch.2
 *   'Analysis' 4 lessons — the RAM model, the asymptotic
 *   notation priced, the growth census table, the
 *   logarithms. ch.3 'Divide and Conquer' is next per
 *   the owner's finish-the-book directive (2026-12-12).
 * 39 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""")
    bp.write_text(b, encoding='utf-8')
    print('book.ts wired: chapter2 import + entry, STATUS 2 of 10')

if __name__ == '__main__':
    main()
