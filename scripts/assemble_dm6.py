#!/usr/bin/env python3
# assemble_dm6.py — the DM RUN 6 assembler for DISCRETE MATHEMATICS ch.6
# 'Graphs: the Mathematics of Connections': the six authored seats
# (dm601..dm606) inlined into ch-06.ts + the book.ts chapter6 swap
# (planned object -> shipped import).
# Run: python3 scripts/assemble_dm6.py   (idempotent; verifies output)
import os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
WIP = f'{ROOT}/docs/research/dm-ch06-wip'
CHDIR = f'{ROOT}/src/data/library/books/mathematics/discrete-mathematics'
PARTS = ['part-dm601.ts', 'part-dm602.ts', 'part-dm603.ts', 'part-dm604.ts', 'part-dm605.ts', 'part-dm606.ts']

HEADER = '''import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 6 "Graphs: the Mathematics of Connections"
 * (CLOSED COMPLETE by the MATHS LANE DM RUN 6, 2026-12-15 — the owner's
 * whole-book directive; the six-seat chapter, the book's largest, authored
 * by the swarm with the orchestrator completing two seats' tails after the
 * gateway wall killed their reports mid-file — the filesystem-is-truth law).
 *
 * The six seats: 6.1 'Graphs and Their Vocabulary' (dm601 — 14,325 words,
 * the friendship register A..E with 7 edges and degrees 3,3,3,2,3, the
 * handshake lemma 14 = 2 x 7 with four odd vertices, the family census
 * K5 10 / K4 6 / K3,3 9 / C6 6 / W5 8 / Q3 12 edges 3-regular, the C(n,2)
 * extremal law, key 00412); 6.2 'Representation and Isomorphism' (dm602 —
 * 14,031 words, the C6-vs-C3+C3 same-sequence non-isomorphic pair, the
 * adjacency matrix row sums 3,3,3,2,3 symmetric zero diagonal, A2[A][B] = 1
 * and A2[A][A] = 3, the incidence matrix, the seven-invariants census,
 * key 00421); 6.3 'Bipartite Graphs, Matchings and Hall's Theorem' (dm603 —
 * 16,133 words, the committee graph with the perfect matching h1-j2,
 * h2-j1, h3-j3, the Hall violation register N({a,b}) = {x}, bipartite iff
 * no odd cycle C6 vs C5, K_{m,n} = mn, the augmenting-path law, key 00423);
 * 6.4 'Connectivity, Euler and Hamilton' (dm604 — 14,562 words, the
 * Konigsberg verdict degrees 3,5,3,3 four odd, the envelope's Euler path
 * A to C and the exhaustive NO-Hamilton with the missing D-B edge, Dirac
 * failing at B and D, kappa(K5) = 4, the 0-or-2 and bridge-cycle laws
 * proved both ways, key 00431); 6.5 'Planarity and Coloring: Euler's
 * Formula at Work' (dm605 — 16,650 words, the registers K4 4-6-4, cube
 * 8-12-6, C3 3-3-2, W5 5-8-5, the sparsity bounds E <= 3V-6 and E <= 2V-4
 * with the K5 10>9 and K3,3 9>8 obstructions, Kuratowski named, the
 * chromatic census chi(K4) = 4, chi(C5) = 3, chi(C6) = 2, chi(tree) = 2,
 * the six-color induction, key 00432); 6.6 'Shortest Paths: Dijkstra Met'
 * (dm606 — 14,728 words, the road network verdicts d(S) = 0, d(C) = 2,
 * d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 via S-A-B-T-D 7+3+5+4, the
 * settling order, prev-chain S-A-B-T, the caught-pin 22 told honestly, the
 * no-negative-weights law, BFS/DFS named, the algorithm block, key 01023).
 *
 * Chapter total 90,429 words; 53 body + 21 solution code-computed SVGs
 * (74 total, XML-audited clean); 90 exercises in the pinned ladder
 * (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 per seat); pins engine scripts/pins_dm6.py
 * 81/81 ALL GREEN (the verify-first law); the six keys 00412/00421/00423/
 * 00431/00432/01023 free + one-repeat + pairwise distinct on the live
 * library census. Chapters 7-10 planned (ch.7 'Trees' next per the
 * pointer). Lesson ids use the dm- prefix (verified unused across the
 * library).
 */

'''

CHAPTER_TAIL = '''
export const chapter6: Chapter = {
  number: 6,
  slug: 'graphs',
  title: 'Graphs: the Mathematics of Connections',
  summary:
    'Vertices, edges and the models they carry: graph terminology and types, representation (adjacency matrices — Linear Algebra cross-referenced), isomorphism, connectivity, Euler and Hamilton paths (the K\\u00f6nigsberg story verified), and shortest paths (Dijkstra\\u2019s algorithm met here, owned formally by Operations Research\\u2019s network chapter — cross-referenced both ways). Planar graphs (Euler\\u2019s formula and the non-planarity pair) and graph coloring (the chromatic number, the map-coloring story) — the two classic gates.',
  status: 'complete',
  lessons: [lessonDm601, lessonDm602, lessonDm603, lessonDm604, lessonDm605, lessonDm606],
}
'''

def main():
    bodies = []
    for part in PARTS:
        src = open(f'{WIP}/{part}').read()
        lines = src.split('\n')
        assert lines[0].startswith('import type { Lesson }'), part
        body = '\n'.join(lines[1:]).strip()
        assert 'MORE SECTIONS' not in body, f'{part} still carries its marker'
        bodies.append(body)

    chapter = (
        HEADER
        + '\n\n'.join(bodies)
        + '\n'
        + CHAPTER_TAIL
    )
    out = f'{CHDIR}/ch-06.ts'
    open(out, 'w').write(chapter)
    n = len(chapter.split('\n'))
    print(f'ch-06.ts written: {len(chapter):,} chars, {n:,} lines')
    # quick shape verification
    for i, part in enumerate(PARTS, 1):
        assert f'export const lessonDm60{i}' in chapter, f'lessonDm60{i} missing'
    assert 'export const chapter6' in chapter
    assert 'planned' not in chapter.split('export const chapter6')[1]
    print('shape verified: six lessons + chapter6 export present')

    # book.ts chapter6 swap ------------------------------------------------
    bp = f'{CHDIR}/book.ts'
    b = open(bp).read()
    if "import { chapter6 } from './ch-06'" in b:
        print('book.ts already swapped')
        return
    b = b.replace("import { chapter5 } from './ch-05'",
                  "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'")
    # find the planned chapter-6 object and replace it with the shipped ref
    m = re.search(r'  \{\n    number: 6,\n    slug: \'graphs\',.*?\n  \},\n', b, re.S)
    assert m, 'planned chapter6 object not found'
    b = b[:m.start()] + '  chapter6,\n' + b[m.end():]
    open(bp, 'w').write(b)
    print('book.ts chapter6 swap done (planned object -> shipped import)')

if __name__ == '__main__':
    main()
