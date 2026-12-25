#!/usr/bin/env python3
"""assemble_cs71.py — CS RUN 75 chapter assembler for algorithms ch.6
'Graph Algorithms' (the assemble_cs70.py pattern, honest in-progress shape).

Seats 6.1 + 6.2 landed whole this fire (orchestrator direct-write after BOTH
swarm waves died empty — 8 launches, 0 landings, the RUN 41/42 wall). The two
deferred seats (6.3 'Shortest Paths: Dijkstra Derived', 6.4 'Maximum Flow,
Named') stay PLANNED verbatim in plannedLessons and ride CS RUN 76 DEBT-FIRST
per the time-budget law — specs spec-alg603/604.md, keys [3,4,0,2,1] /
[0,4,1,2,3] and the full ground are BANKED. Verifier grown to two sections +
the in-progress census; book.ts wires the chapter6 import + entry swap and
keeps the STATUS header at 5 of 10 COMPLETE chapters with the honest
in-progress note. Re-run-safe (idempotent).

Run:  cd /home/z/my-project && python3 scripts/assemble_cs71.py
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch06-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/algorithms'
OUT = BOOK / 'ch-06.ts'

SEATS = ['61', '62']
PARTS = {s: [f'part-alg{s}-{x}.ts' for x in 'abc'] for s in SEATS}
PLANNED = ['Shortest Paths: Dijkstra Derived', 'Maximum Flow, Named']
DIV = '// ' + '-' * 75

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 6 "Graph Algorithms" (OPENED IN-PROGRESS
 * by the CS RUN 75 swarm, 2026-12-26, the scheduled 01:05 IST Sat
 * fire, under the whole-chapter cadence AND the time-budget law).
 * The honest shape: both authoring waves died empty (4 whole-seat
 * launches + 4 fast-tier staged launches — the RUN 41/42 platform
 * wall), so the orchestrator direct-write fallback carried seats
 * 6.1 'BFS and DFS: the Discovery Discipline' and 6.2 'Minimum
 * Spanning Trees: Prim and Kruskal' COMPLETE on the banked specs;
 * 6.3 'Shortest Paths: Dijkstra Derived' and 6.4 'Maximum Flow,
 * Named' are preserved PLANNED and ride CS RUN 76 DEBT-FIRST (specs
 * spec-alg603/604.md, keys [3,4,0,2,1] / [0,4,1,2,3], the pin
 * engine pin_check_alg6.py 104/104 ALL GREEN and the CLRS ch.22-26 +
 * Sedgewick 4e ch.4 extracts all banked) — never thinned, never
 * half-gated.
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch06-ground): CLRS 3e ch.22-26 (Drive
 * cs-22 re-downloaded, pp. 589-712, 246,045 chars) + Sedgewick &
 * Wayne 4e ch.4 Graphs (Drive cs-04, pp. 515-690, 311,155 chars) +
 * the GATE CSE graphs web pole + the Data Structures sibling's
 * graph-walk boundary. STUDY-NEVER-REPRODUCE: every register below
 * is OUR OWN engine output (pin_check_alg6.py, 104/104 ALL GREEN
 * before any prose).
 *
 * SEAT 6.1 pinned registers (the engine's witness tables, copied
 * verbatim): the directed build DAG D1 — 8 vertices, 9 edges,
 * alphabetical discipline, discovery bundle 1, codegen 5, deploy 2,
 * docs 7, fmt 11, lint 15, test 8, types 12; finishes 4, 6, 3, 10,
 * 14, 16, 9, 13 (ticks 16 = 2V); classification 3 tree / 0 back /
 * 0 forward / 6 cross; topological order lint, fmt, types, docs,
 * test, codegen, bundle, deploy. The forward-edge mini-witness D3
 * (a,b,c: disc 1,2,3, fin 6,5,4, 2 tree + forward a-c). The cycle
 * witness D2 (c1..c4: disc 1,2,3,6, fin 8,5,4,7, back edge c3-c1).
 * The undirected service mesh U — 8 vertices, 9 edges, degrees
 * 4,2,2,1,3,2,2,2, handshake 18 = 2|E|; BFS from web distances
 * api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3,
 * level ledger 1/2/3/2, tree 7, cross 2 (cache-db, mail-worker),
 * ecc(web) 3, diameter 4 (mail-cdn), triangle api-cache-db kills
 * bipartiteness; DFS on U (api-rooted): disc 1,2,6,13,5,3,12,4 /
 * fin 16,11,7,14,8,10,15,9, 7 tree + 2 unique back (api-cache,
 * api-db); storage census lists 2E = 18 entries, traversal touches
 * V + 2E = 26, matrix V^2 = 64.
 *
 * SEAT 6.2 pinned registers: witness W — 8 vertices, 12 edges,
 * distinct weights 1..12; Kruskal takes a-b 1, c-d 2, a-c 3, d-e 5,
 * f-g 6, e-f 7, g-h 8 (cost 32), refuses b-c 4, b-d 9, e-g 10,
 * f-h 11, c-e 12 (7 merges + 5 refusals = 12 finds); Prim from a:
 * extraction order a..h, keys 1, 3, 2, 5, 7, 6, 8, improvements
 * [2,1,2,1,2,2,1] = 11, plain scans 7 x 12 = 84, same roster cost 32;
 * cut witnesses ({a,b,c,d}|rest): d-e 5 + c-e 12 crossing, min 5 in
 * MST; ({a,b}|rest): a-c 3, b-c 4, b-d 9 crossing, min 3 in MST;
 * cycle witness a-b-c (1,3,4): max b-c 4 refused; uniqueness via
 * all-distinct weights.
 */

/* =================================================================== */
''' + '\n'

LESSONS = {}
LESSONS['61'] = ("lesson61", 'alg-bfs-dfs-discovery-discipline', '6.1',
  'BFS and DFS: the Discovery Discipline',
  ['The graph block\'s frame: the Data Structures shelf owns storage; this book prices the ALGORITHMS on it',
   'BFS\'s queue discipline: level ledger 1/2/3/2 from web on the service mesh U, distances are shortest, tree = V-1 = 7',
   'The honest all-pairs census: ecc(web) = 3 but the diameter is 4 (mail-cdn) — one BFS never prices a diameter',
   'DFS\'s clock: D1 stamped to 16 ticks = 2V, the interval chart, and the nesting law d[u] < d[v] < f[v] < f[u]',
   'The four-case edge census: D1 reads 3 tree / 0 back / 0 forward / 6 cross — the DAG certificate',
   'The acyclicity theorem priced both ways: D2\'s back edge c3-c1 catches the cycle; the topological ladder reads off decreasing finish'],
  ['state the graph-block contract and the ds-sibling boundary in one sentence',
   'run BFS from a named source and read the level ledger, tree and cross edges off the replay',
   'stamp a directed witness with discovery/finish times and classify every edge',
   'read the topological order off decreasing finish times and check it against every edge',
   'certify acyclicity from a zero-back-edge census and cyclicity from one GRAY strike',
   'price the storage census (lists 2E entries, V + 2E touches, V^2 cells) and the honest diameter claim'],
  [],
  ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4'])

LESSONS['62'] = ("lesson62", 'alg-mst-prim-kruskal', '6.2',
  'Minimum Spanning Trees: Prim and Kruskal',
  ['From the free tree to the weighted question: the MST contract on witness W (8 vertices, 12 distinct weights)',
   'Kruskal\'s cheapest-first ledger: 7 takes (a-b 1 ... g-h 8), 5 refusals, cost 32 — union-find as the instrument',
   'Prim\'s grow-one-tree discipline: keys 1, 3, 2, 5, 7, 6, 8, improvements [2,1,2,1,2,2,1] = 11, 84 plain scans',
   'The cut property PROVED by exchange: ({a,b,c,d}|rest) crossed by d-e 5 + c-e 12, the minimum in the MST',
   'The cycle property as the dual: the triangle a-b-c (1,3,4) — the maximum b-c 4 refused',
   'Uniqueness from distinct weights: two greedy licences, one tree, cost 32 both ways'],
  ['state the MST contract and why spanning trees are minimal by edge count',
   'run Kruskal\'s ledger on a weighted witness and reconcile takes + refusals against |E|',
   'run Prim\'s rounds from a named seed and carry the key table round by round',
   'prove the cut property by the exchange argument and apply it to a named cut',
   'apply the cycle property to spot the refused edge of any cycle',
   'argue uniqueness from distinct weights and explain why the two instruments must agree'],
  ['alg-bfs-dfs-discovery-discipline'],
  ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4'])

SUMMARY = ("The graph block opens on its algorithms: BFS's queue discipline pricing the service mesh's "
"level ledger 1/2/3/2 with exact shortest distances (tree V-1 = 7, two same-level cross edges, "
"ecc(web) 3 against the honest diameter 4), DFS's clock stamping the build DAG to 16 ticks with the "
"interval chart, the four-case edge census reading 3 tree / 0 back / 0 forward / 6 cross as the DAG "
"certificate, the back-edge theorem catching D2's cycle, and the topological order read straight off "
"decreasing finish; then the weighted block — Kruskal's cheapest-first ledger (7 takes, 5 refusals, "
"cost 32) and Prim's grow-one-tree keys (1, 3, 2, 5, 7, 6, 8; 11 improvements) agreeing on the unique "
"MST of the all-distinct witness W, with the cut property proved by exchange and the cycle property "
"as its dual. Shortest paths (Dijkstra derived, Bellman-Ford's negative-edge honesty, Floyd-Warshall) "
"and maximum flow ride the next seats.")

def strip_later_dup(src, seen, fname):
    """The RUN-68 amendment: keep the FIRST definition of a duplicated
    module-private builder; strip the later copy (brace-matched)."""
    for m in list(re.finditer(r'\bfunction (alg6\d\w+)\(', src)):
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
    lines.append(f'// Lesson {num} export (orchestrator-written on the banked spec; the part files carry the blocks)')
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
            src = re.sub(r"^import type \{ Block \} from '[^']+'\n", '', src)
            src = strip_later_dup(src, seen, f)
            for m in re.finditer(r'\bfunction (alg6\d\w+)\(', src):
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
    out.append('// Chapter 6 export (IN-PROGRESS 2 of 4 — the honest RUN 75 close)')
    out.append('// ---------------------------------------------------------------------------')
    out.append('')
    out.append('export const chapter6: Chapter = {')
    out.append('  number: 6,')
    out.append("  slug: 'graph-algorithms',")
    out.append("  title: 'Graph Algorithms',")
    out.append(f"  summary: '{SUMMARY.replace(chr(39), chr(92) + chr(39))}',")
    out.append("  status: 'in-progress',")
    out.append('  lessons: [')
    for seat in SEATS:
        out.append(f'  lesson{seat},')
    out.append('  ],')
    out.append('  plannedLessons: [')
    for p in PLANNED:
        out.append(f"    '{p}',")
    out.append('  ],')
    out.append('}')
    OUT.write_text('\n'.join(out) + '\n', encoding='utf-8')
    nb = len([n for n in seen if not n.startswith('blocks')])
    print(f'ch-06.ts written: {len(out)} lines, {OUT.stat().st_size:,} chars, builders={nb}')

    # book.ts wiring
    bp = BOOK / 'book.ts'
    b = bp.read_text(encoding='utf-8')
    changed = False
    if "from './ch-06'" not in b:
        b = b.replace("import { chapter5 } from './ch-05'",
                      "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'")
        changed = True
    planned = re.search(
        r"  \{\n    number: 6,\n    slug: 'graph-algorithms',.*?\n  \},\n", b, re.S)
    if planned:
        b = b.replace(planned.group(0), '  chapter6,\n')
        changed = True
    b = b.replace(""" *   hashing as a randomized analysis. ch.6
 *   'Graph Algorithms' is next per the owner's
 *   finish-the-book directive (2026-12-12).
 * 27 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""",
""" *   hashing as a randomized analysis. CS RUN 75,
 *   2026-12-26: ch.6 'Graph Algorithms' opened
 *   IN-PROGRESS 2 of 4 (orchestrator direct-write
 *   after both swarm waves died empty) — 6.1 BFS and
 *   DFS and 6.2 Prim and Kruskal COMPLETE; 6.3
 *   Dijkstra and 6.4 flow ride RUN 76 DEBT-FIRST.
 * 25 planned lessons remain. Lesson ids use the `alg-` prefix
 * (verified unused across all existing lesson ids).""")
    if changed:
        b += ''  # marker only
    bp.write_text(b, encoding='utf-8')
    print('book.ts wired: chapter6 import + entry swap, STATUS note updated (in-progress 2 of 4)')

if __name__ == '__main__':
    main()
