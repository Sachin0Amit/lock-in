#!/usr/bin/env python3
"""assemble_cs76.py — CS RUN 76 chapter assembler for algorithms ch.6
'Graph Algorithms' (the assemble_cs71.py pattern, honest COMPLETE shape).

Seats 6.3 + 6.4 landed whole this fire (orchestrator direct-write after the
wave died empty — 2 more launches on top of RUN 75's 8, the RUN 41/42 wall).
The chapter now closes COMPLETE 4 of 4: SEATS ['61','62','63','64'],
PLANNED [], status 'complete', book.ts STATUS refreshed to 6 of 10 chapters
complete with 18 planned lessons remaining. Re-run-safe (idempotent).

Run:  cd /home/z/my-project && python3 scripts/assemble_cs76.py
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch06-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/algorithms'
OUT = BOOK / 'ch-06.ts'

SEATS = ['61', '62', '63', '64']
PARTS = {s: [f'part-alg{s}-{x}.ts' for x in 'abc'] for s in SEATS}
PLANNED = []
DIV = '// ' + '-' * 75

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 6 "Graph Algorithms" (CLOSED COMPLETE
 * 4 of 4 by the CS RUN 76 swarm, 2026-12-26, the scheduled
 * 03:05 IST Sat fire, under the whole-chapter cadence). Seats
 * 6.1 'BFS and DFS: the Discovery Discipline' and 6.2 'Minimum
 * Spanning Trees: Prim and Kruskal' landed in RUN 75 (orchestrator
 * direct-write after both waves died empty); 6.3 'Shortest Paths:
 * Dijkstra Derived' and 6.4 'Maximum Flow, Named' landed in RUN 76
 * the same honest way (the wave died empty again — 10 launches now —
 * and the orchestrator direct-write fallback law carried both seats
 * whole on the banked specs, keys [3,4,0,2,1] / [0,4,1,2,3] seated
 * FREE vs the 446-lesson live bank by pin_check_alg6.py 104/104
 * ALL GREEN).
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
 *
 * SEAT 6.3 pinned registers: witness SP — 6 vertices, 8 edges
 * (src->hub2 2, src->hub1 4, hub1->hub3 5, hub2->hub1 1, hub2->hub3 8,
 * hub2->hub4 10, hub3->dst 3, hub4->dst 2); Dijkstra distances src 0,
 * hub2 2, hub1 3, hub3 8, dst 11, hub4 12; settle order src, hub2,
 * hub1, hub3, dst, hub4; improvements 7 = 2 + 3 + 2 (hub1 inf->4,
 * hub2 inf->2, hub1 4->3, hub3 inf->10, hub4 inf->12, hub3 10->8,
 * dst inf->11), edge scans 8 = |E|; route src->hub2->hub1->hub3->dst
 * = 11. The negative-edge witness SPN — hub4->hub2 -8; Dijkstra
 * settles hub2 (2) BEFORE hub4 (3), the -5 correction lands one
 * extraction too late; wrong answers hub2 2 / hub1 3 / hub3 8 /
 * dst 11, every one short by EXACTLY 7; true Bellman-Ford field src 0,
 * hub2 -5, hub1 -4, hub4 3, hub3 1, dst 4; BF converges in 3 changing
 * passes (pass 1 hub2 -5; pass 2 hub1 -4, hub3 3, dst 6; pass 3
 * hub3 1, dst 4; pass 4 confirms), budget |V|-1 = 5, V*E = 48 slots.
 * Floyd-Warshall 4x4: open [[0,3,inf,7],[8,0,2,inf],[5,inf,0,1],
 * [2,inf,inf,0]]; after k=2 [[0,3,5,7],[8,0,2,15],[5,8,0,1],
 * [2,5,7,0]]; final [[0,3,5,6],[5,0,2,3],[3,6,0,1],[2,5,7,0]];
 * priced improvements a->d 7->6 (via c 5+1), b->d 15->3 (via c 2+1),
 * c->a 5->3 (via d 1+2), b->a 8->5 (final route b-c-d-a 2+1+2);
 * 48 cell updates census, Theta(n^3) growth.
 *
 * SEAT 6.4 pinned registers: network N — 5 vertices, 7 edges
 * (s->a 12, s->b 8, a->b 5, a->c 6, b->c 9, b->t 7, c->t 10);
 * bounds s-out 20, sink-in 17; Edmonds-Karp 4 BFS shortest-first
 * rounds: s->b->t bottleneck 7, s->a->c->t bottleneck 6,
 * s->b->c->t bottleneck 1 (s->b's last unit), s->a->b->c->t
 * bottleneck 3; total 7+6+1+3 = 17; final roster s->a 9/12 (slack),
 * s->b 8/8 SATURATED, a->b 3/5, a->c 6/6 SATURATED, b->c 4/9,
 * b->t 7/7 SATURATED, c->t 10/10 SATURATED; conservation s out 17,
 * a 9 = 3+6, b 8+3 = 11 = 4+7, c 6+4 = 10 = 10; residual at 17:
 * forward slack s->a 3, a->b 2, b->c 5 + seven undo arrows; t
 * unreachable — the certificate; all 8 cuts enumerated:
 * {s,a,b,c}|{t} = 17 THE UNIQUE MINIMUM (b->t 7 + c->t 10), {s,a} 19,
 * {s} 20, {s,a,b} 22, {s,a,c} 23, {s,b} 28, {s,b,c} 29, {s,c} 30;
 * max-flow == min-cut priced; the bipartite matching ride named.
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

LESSONS['63'] = ("lesson63", 'alg-shortest-paths-dijkstra-derived', '6.3',
  'Shortest Paths: Dijkstra Derived',
  ['The weighted question: from cheap connections to cheap routes — dist(v) as the minimum-weight walk',
   'Dijkstra\'s settle-minimum discipline on SP: 7 improvements over 8 edge scans, route src->hub2->hub1->hub3->dst = 11',
   'The settle seal proved: at settle time every unsettled key is already >= k, and non-negative suffixes only add cost',
   'The negative-edge trap SPN: hub2 sealed at 2, the -5 correction one extraction too late, every wrong answer short by EXACTLY 7',
   'Bellman-Ford\'s ripple: 3 changing passes inside a 5-pass budget, 48 worst-case slots, no precondition',
   'Floyd-Warshall\'s all-pairs rule: try k as an intermediate — 48 cell updates on the 4x4, four priced improvements'],
  ['run Dijkstra on a weighted digraph and read the settle order, distances and improvement census',
   'reconstruct optimal routes from parents and price them against the register',
   'explain why the settle seal is sound under non-negative weights and what one negative edge breaks',
   'trace Bellman-Ford pass by pass on the ripple ledger and state the convergence certificate',
   'evolve a Floyd-Warshall matrix round by round and recompute any cell by hand',
   'choose the instrument by contract: one source or all pairs, precondition or none'],
  ['alg-bfs-dfs-discovery-discipline'],
  ['cs-alg-clrs3e-ch22-26', 'cs-alg-gate-cse-graphs'])

LESSONS['64'] = ("lesson64", 'alg-maximum-flow-named', '6.4',
  'Maximum Flow, Named',
  ['The capacity question: throughput priced, not movement — cap/flow stamps on network N',
   'The flow contract: capacity constraint, conservation, value — and the 20 vs 17 a-priori bounds',
   'Edmonds-Karp\'s four pinned BFS rounds: bottlenecks 7 + 6 + 1 + 3 = 17, shortest-first',
   'The residual graph: forward slack and undo arrows — one instrument behind augmenting, terminating and the min cut',
   'Max-flow = min-cut priced: all 8 cuts enumerated, unique minimum {s,a,b,c}|{t} at 17',
   'The named census: bipartite matching rides unit flows; integrality; the min cut as bottleneck certificate'],
  ['state the flow contract and audit any proposed flow with the two-column conservation test',
   'run Edmonds-Karp\'s BFS rounds on a network, hunting each bottleneck',
   'read the residual graph: forward slack, undo arrows, and the zero-walls of saturation',
   'certify optimality from residual unreachability and name the min cut as the reachable set',
   'enumerate a network\'s cuts and prove max-flow = min-cut from bound plus construction',
   'convert a bipartite matching into a unit-capacity flow and say why integrality matters'],
  ['alg-bfs-dfs-discovery-discipline', 'alg-shortest-paths-dijkstra-derived'],
  ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4'])

SUMMARY = ("The graph block closes on its four questions: BFS and DFS's discovery discipline "
"(the level ledger 1/2/3/2, the interval clock, the DAG certificate), MST's cut and cycle "
"properties (cost 32 both instruments agree), shortest paths' three instruments (Dijkstra's "
"settle seal with the 7-improvement/8-scan census and the route at 11, Bellman-Ford's "
"3-changing-pass ripple over the -8 trap with every wrong answer short by exactly 7, "
"Floyd-Warshall's 48-cell all-pairs census), and maximum flow (Edmonds-Karp's 7+6+1+3 = 17 "
"on BFS shortest-first, the residual's undo arrows, and all 8 cuts enumerated with the unique "
"minimum {s,a,b,c}|{t} at 17 — max-flow = min-cut priced). Dynamic programming waits behind "
"the door.")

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
    out.append('// Chapter 6 export (COMPLETE 4 of 4 — the honest RUN 76 close)')
    out.append('// ---------------------------------------------------------------------------')
    out.append('')
    out.append('export const chapter6: Chapter = {')
    out.append('  number: 6,')
    out.append("  slug: 'graph-algorithms',")
    out.append("  title: 'Graph Algorithms',")
    out.append(f"  summary: '{SUMMARY.replace(chr(39), chr(92) + chr(39))}',")
    out.append("  status: 'complete',")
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

    # book.ts wiring: STATUS header refresh (import + entry already wired in RUN 75)
    bp = BOOK / 'book.ts'
    b = bp.read_text(encoding='utf-8')
    assert "import { chapter6 } from './ch-06'" in b and '  chapter6,' in b, 'book.ts chapter6 wiring missing — rerun assemble_cs71 first'
    b2 = b.replace('STATUS: IN PROGRESS — 5 of 10 chapters complete (CS RUN 71,',
                   'STATUS: IN PROGRESS — 6 of 10 chapters complete (CS RUN 76,')
    if "CLOSED COMPLETE\n *   4 of 4" not in b2:
        pat = re.compile(r" \*   intervals\), hashing as a randomized analysis\. ch\.6\n"
                         r" \*   'Graph Algorithms' is next per the owner's\n"
                         r" \*   finish-the-book directive \(2026-12-12\)\.\n"
                         r" \* 27 planned lessons remain\.")
        b2, n = pat.subn(
            " *   intervals), hashing as a randomized analysis. CS RUN 76,\n"
            " *   2026-12-26: ch.6 'Graph Algorithms' CLOSED COMPLETE\n"
            " *   4 of 4 — 6.3 'Shortest Paths: Dijkstra Derived' and 6.4\n"
            " *   'Maximum Flow, Named' joined 6.1 and 6.2 (orchestrator\n"
            " *   direct-write on the banked specs after the wave died\n"
            " *   empty — 10 launches across RUNS 75-76).\n"
            " * 18 planned lessons remain.", b2)
        if n != 1:
            raise SystemExit(f'book.ts STATUS pattern matched {n} times (want 1)')
    bp.write_text(b2, encoding='utf-8')
    print('book.ts refreshed: STATUS 6 of 10 complete, 18 planned lessons remain')

if __name__ == '__main__':
    main()
