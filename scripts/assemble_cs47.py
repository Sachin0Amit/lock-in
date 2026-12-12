#!/usr/bin/env python3
"""assemble_cs47.py — CS RUN 47 chapter assembler for java-programming ch.2
'The Fundamental Structures' (the vocabulary chapter; six seats 2.1..2.R
authored by the swarm against the banked specs + pins — pins_jav2.py ALL
GREEN 85/85 before any prose; one silent single-backslash KaTeX corruption
in seat 2R part-a ($\\log_2$/$\\approx$) caught by the orchestrator's
post-swarm escape scan and fixed at the WIP source).
Concatenates the 18 staged part files into
src/data/library/books/computer-science/java-programming/ch-02.ts
with lesson exports + the chapter2 export (status 'complete', lessons
2.1..2.R, plannedLessons []). book.ts: wires the chapter2 import + entry,
keeps 'in-progress' (2 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['21', '22', '23', '24', '25', '2R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 2 "The Fundamental Structures" (the
 * language's vocabulary chapter, whole-chapter 6-of-6: CS RUN 47,
 * 2026-12-10). The pins engine ALL GREEN 85/85 before any prose: the
 * trek-club world gets its numbers (the roster Asha 34 Pune G 2,400 412,
 * Bala 28 Nashik T 1,800 265, Chetan 41 Pune M 2,000 388, Divya 25
 * Delhi T 1,800 154, Esha 31 Delhi G 2,400 301; the km array {412, 265,
 * 388, 154, 301} with sum 1,520 / mean 304.0 / max 412 / min 154; the
 * trips matrix 3 trails x 2 years {{7, 5}, {2, 4}, {2, 3}} holding
 * ch.1's 2026 pin of 12 with 2025 at 11, rows 12/6/5, grand 23). The
 * two worlds (8 primitives with their widths, the 32-bit wrap, 0.1 + 0.2
 * = 0.30000000000000004, the references and the pool); the control-flow
 * census (5 selection forms, 4 loop forms, the short-circuit, the
 * ternary, the fee sum 10,400 traced); strings' immutability discipline
 * (the chain, the pool, == vs equals, the method census on the trail
 * names, the builder); arrays, 2D arrays and the IO census (the index
 * law, the fence, the grid read both ways, Scanner and printf); and the
 * algorithmic spine in Java (linear 3 comparisons, binary 1 probe and
 * the 20-probe bound on a million, selection sort 4 passes 3 swaps, the
 * recursive 5-call sum, 5! = 120, the base-case law) with the theory
 * owned by the Algorithms shelf. The palette is the DLD slate scheme
 * authored from the start - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1 ch.3
 * 'Fundamental Programming Structures in Java' - the jav-src extract) +
 * cs-jav-ap-csa (the AP CS A unit census: types Units 1-2, control Units
 * 3-4, strings Unit 2, arrays Units 6-7 incl. 2D, recursion Unit 10; the
 * OCA/OCP registers). STUDY-NEVER-REPRODUCE absolute: every roster,
 * program, output, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_jav2.py and closed per-lesson by the Z
 * census (verify-cs-jav-ch02.ts).
 */
'''

LESSON_META = {
    '21': ("lesson21", 'jav-primitives-versus-references', '2.1',
           'Primitives versus References: the Two Worlds',
           ['the 8 primitive types with their widths (byte 8, short 16, int 32, long 64, float 32, double 64, char 16 Unicode, boolean) — the value world', 'int range −2,147,483,648 to 2,147,483,647 and the 32-bit wrap: max + 1 lands at the min; the cast law: (byte) 200 = −56, (int) 3.99 = 3', 'the binary floating-point honesty: 0.1 + 0.2 == 0.30000000000000004 (never test doubles with ==); integer division 7 / 2 = 3, 7 % 2 = 1, 7.0 / 2 = 3.5', 'the reference world: a variable holding the ADDRESS of a heap object; the literal pool; == comparing references; the null reference; assignment copying the address', 'the roster priced as types: ages sum 159 mean 31.8, fees sum 10,400, km sum 1,520 mean 304.0 — every column a type decision', 'var since Java 10: local type inference — the type is still there, the compiler writes it'],
           ['recite the 8 primitive types with their widths', 'predict the wrap: what (byte) 200 and int max + 1 print', 'explain why 0.1 + 0.2 fails the == test and what to use instead', 'tell the two worlds apart on the roster table: which columns hold values, which hold references', 'trace assignment between two reference variables and say what each one holds afterwards'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '22': ("lesson22", 'jav-selection-iteration-census', '2.2',
           'Selection and Iteration: the Control-Flow Census',
           ['the selection census: if, if/else, the else-if ladder, switch (statement + arrow form), the ternary — the threshold walk age >= 30 giving Asha, Chetan, Esha (3 of 5)', 'the boolean craft: && and || short-circuit (tier G && km > 350 → Asha only, Esha’s 301 fails the second test), ! negation, boolean variables carrying conditions honestly', 'the loop census: while, do-while (the body-first honesty — runs at least once), the classic for (init/test/update as three slots), for-each (no index)', 'break and continue; the labeled break named; the infinite-loop and off-by-one traps priced', 'the worked spine: the fee-sum loop 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 traced variable by variable; the city census Pune 2 / Delhi 2 / Nashik 1; the nested 5 × 3 pair walk (15 lines)', 'the switch fall-through trap in the old form and the default as the honest else'],
           ['walk the roster through the age-30 branch and name both arms', 'trace a fee-sum loop in a variable table, iteration by iteration', 'predict when the right side of && never runs', 'choose the loop shape for the trek-before-weather check and the gate-checked climb', 'read a nested loop and count its printed lines before running it'],
           ['jav-primitives-versus-references'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '23': ("lesson23", 'jav-string-immutability', '2.3',
           'Strings’ Immutability Discipline',
           ['the immutability contract: every String method RETURNS a new string, the original untouched — "Rajgad".toUpperCase() → "RAJGAD", the original stays', 'the design bet and its price: the pool can exist, sharing is safe, hash codes cache — but a loop of + manufactures discarded temporaries', 'the pool and the equality trap: literals intern ("Kalsubai" used twice is one object), new String never interns, == compares references while equals compares content — the classic predict-the-output', 'the method census on the trail names: length 8/6/16, charAt the two ends, substring(0, 10) = "Harishchan" (0-inclusive, 10-exclusive), indexOf("chandra") = 6, equalsIgnoreCase', 'the parse and format walks: Integer.parseInt("412") = 412 (the NumberFormatException risk), String.format with %s %d, printf with %.2f → 304.00', 'StringBuilder: 5 trail appends on ONE builder (34 chars joined) against 5 discarded temporaries — when the builder wins (loops) and when + is fine (one expression)'],
           ['state the immutability contract and prove it with toUpperCase on a trail name', 'predict == vs equals on literals, new String, and the pool', 'read the substring window law on the indexed line [0, 10)', 'walk parseInt and its failure mode', 'choose between + and StringBuilder for a given concatenation shape'],
           ['jav-primitives-versus-references', 'jav-selection-iteration-census'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '24': ("lesson24", 'jav-arrays-io-census', '2.4',
           'Arrays, 2D Arrays and the IO Census',
           ['the 1D walk: int[] km = {412, 265, 388, 154, 301} — fixed size at creation (the honest size law), 0-based indexing, km[5] → ArrayIndexOutOfBoundsException (the fence)', 'the aggregate walk: sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya); the enhanced for-each; Arrays.toString and Arrays.sort (the utility bench)', 'the two-worlds echo: an int[] holds VALUES, a String[] holds REFERENCES — the null slot priced', 'the 2D walk (the AP craft): trips[3][2] = {{7, 5}, {2, 4}, {2, 3}} — trips[0][1] = 5 (Kalsubai 2026); the 2026 column 12 (ch.1’s pin held), the 2025 column 11, rows 12/6/5, grand 23', 'row-major vs column-major traversal (the same 6 values, two orders); the row-length honesty trips[r].length; jagged rows legal', 'the IO census: Scanner on System.in (nextInt, nextLine, the newline trap), println, printf with %d %s %.2f'],
           ['declare, fill, and read the km array without touching the fence', 'trace the aggregate census: sum, mean, max, min', 'read the trips grid both ways — row sums, then column sums, then the grand total', 'predict the Scanner newline trap and its fix', 'walk a 2D grid with nested loops and count the visits'],
           ['jav-primitives-versus-references', 'jav-selection-iteration-census'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '25': ("lesson25", 'jav-search-sort-recursion', '2.5',
           'Searching, Sorting and Recursion in Java',
           ['the standing division of labor: the Algorithms shelf owns the theory (the O proofs, the merge proof); this seat owns the JAVA of the loops on the km array', 'linear search: 388 found at index 2 after 3 comparisons; 154 at index 3 after 4; 412 the best case at 1; O(n)', 'binary search on the sorted ledger: 301 found at mid 2 with 1 comparison, 154 in 2 probes; O(log n) — on 1,000,000 sorted entries at most 20 probes; the sorted precondition as the law', 'the sorting census: selection sort on {412, 265, 388, 154, 301} in 4 passes with 3 swaps → {154, 265, 301, 388, 412}; insertion sort the swap-adjacent walk to the same result; merge sort named with its split census (5 → 2 + 3 → singles, 3 levels) with the proof left to Algorithms; Arrays.sort the industrial answer', 'recursion: the 5-call sum (412 + 265 + 388 + 154 + 301 = 1,520 with the base case + 4 unwinds) drawn as a call stack; 5! = 120 down the ladder', 'the base-case law: without a floor, StackOverflowError; the Fibonacci caution (the naive tree recomputes fib(2) three times — the exponential honesty)'],
           ['trace a linear and a binary search probe by probe and count the comparisons', 'walk selection sort pass by pass and count the swaps', 'draw the recursion stack for the array sum and unwind it', 'state the sorted precondition and the base-case law and say what breaks without each', 'say where the O proofs live and what this chapter owns instead'],
           ['jav-arrays-io-census'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '2R': ("lesson2R", 'jav-unit-2-completion-review', '2.R',
           'Unit 2 Completion Review',
           ['the unit census: six lessons, one vocabulary — types (8 primitives, the wrap, the casts, the pool), control flow (5 + 4 forms, the short-circuit), strings (immutability, == vs equals, the builder), arrays (the fence, the grid, the IO census), the algorithmic spine (probes, passes, the recursion stack)', 'every number recited from the pins: int max 2,147,483,647; 0.1 + 0.2 = 0.30000000000000004; the fee sum 10,400; the km census 1,520/304.0/412/154; the trips grid 12 + 11 = 23; the 1-probe binary hit; the 3-swap selection walk; the 5-call recursive sum; 5! = 120', 'the concept map walked edge by edge: types → variables → control flow → strings (references, the pool) → arrays (the value/reference echo) → algorithms (the loops on the arrays)', 'the exam craft: the predict-the-output (the wrap, the mutation ignored, the loop off-by-one, the recursion trace), the find-the-bug (== on strings, km[5], the missing base case), the count-the-work (probes, passes) — AP Units 2/3/4/6/7/10 + OCA named as the unit’s map', 'the week plan: one seat per day (5 days), the map redrawn from memory, the doorstep on day 7', 'the doorstep: chapter 3 Objects and Classes — the constructor census, equals and hashCode PROVED inseparable, records, packages and JARs; the roster becomes objects'],
           ['recite the unit census seat by seat with every pinned number', 'walk the concept map and name each edge’s law', 'solve the three exam question shapes cold (predict, find-the-bug, count-the-work)', 'state the two-worlds discipline and where every later surprise traces from', 'say what chapter 3 gives the club and why the roster becomes objects'],
           ['jav-primitives-versus-references', 'jav-selection-iteration-census', 'jav-string-immutability', 'jav-arrays-io-census', 'jav-search-sort-recursion'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
}

CHAPTER_SUMMARY = ("The vocabulary chapter gives the club its data: the "
                   "two worlds (8 primitives with their widths, the 32-bit "
                   "wrap, binary floating-point honesty, the references "
                   "and the literal pool), the control-flow census (five "
                   "selection forms, four loop forms, the short-circuit "
                   "craft, the ternary), strings' immutability discipline "
                   "(the pool, the == trap, the method census on the trail "
                   "names, the builder), arrays with the AP-style 2D craft "
                   "(the index law, the aggregate walk, the trips grid "
                   "read both ways, the Scanner newline trap), and the "
                   "algorithmic spine in Java — linear and binary "
                   "searching, the sorting census, and recursion the Java "
                   "way, with the theory owned by the Algorithms shelf.")


def ts_list(items):
    if not items:
        return '[]'
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n' + lines + ',\n  ]'


def build_chapter() -> str:
    out = [HEADER]
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append('// ---------------------------------------------------------------------------\n// seat {0} part {1}\n// ---------------------------------------------------------------------------\n\n'.format(seat, part))
            out.append(src.rstrip() + '\n\n')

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
  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],
}}

'''.format(number=number, var=var, lid=lid, title=title,
           concepts=ts_list(concepts), objectives=ts_list(objectives),
           prereqs=ts_list(prereqs), sources=ts_list(sources), seat=seat))

    lessons_ts = ',\n'.join('  ' + LESSON_META[s][0] for s in SEATS)
    out.append('''// ---------------------------------------------------------------------------
// Chapter 2 export
// ---------------------------------------------------------------------------

export const chapter2: Chapter = {{
  number: 2,
  slug: 'fundamental-structures',
  title: 'The Fundamental Structures',
  summary: '{summary}',
  status: 'complete',
  lessons: [
{lessons}
  ],
  plannedLessons: [],
}}
'''.format(summary=CHAPTER_SUMMARY.replace("'", "\\'"), lessons=lessons_ts))
    return ''.join(out)


def wire_book() -> None:
    book = BOOK / 'book.ts'
    bt = book.read_text(encoding='utf-8')
    if "import { chapter2 } from './ch-02'" not in bt:
        bt = bt.replace("import { chapter1 } from './ch-01'",
                        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
        print('book.ts: chapter2 import added')
    planned_re = re.compile(r"  \{\n    number: 2,\n    slug: 'fundamental-structures',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter2,\n", bt, count=1)
        print('book.ts: planned ch.2 object replaced by chapter2 entry')
    elif re.search(r"^  chapter2,\n", bt, re.M):
        print('book.ts: chapter2 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.2 object nor a chapter2 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1 'The Java Idea' and ch.2 'The\n"
                  " *   Fundamental Structures' COMPLETE (CS RUNS 46-47, 2026-12-10,\n"
                  " *   whole-chapter 4-of-4 + 6-of-6: the platform chapter, then the\n"
                  " *   vocabulary chapter — types, control flow, strings, arrays, the\n"
                  " *   algorithmic spine). Chapters 3-9 planned (objects and classes,\n"
                  " *   inheritance/interfaces/generics, exceptions/IO/annotations, the\n"
                  " *   collections and streams, concurrency, the effective craft, the\n"
                  " *   synthesis). The DBMS book is PAUSED per the owner directive (2 of\n"
                  " *   10 chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-2 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-02.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-02.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs47.py done')


if __name__ == '__main__':
    main()
