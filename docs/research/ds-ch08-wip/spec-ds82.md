# SPEC seat 82 — 'Representations: Matrix versus List' (part-ds82-a/b/c.ts, blocks82a/b/c)

**Lesson meta:** id ds-representations-matrix-list, number 8.2. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-graph-idea-vocabulary.

**Arc:** (1) the representation question: the same map, two storages; (2) THE MATRIX: the 8 × 8 adjacency matrix — 64 cells, 22 non-zero (2 × 11 symmetric), 42 zero, the diagonal empty (no self-tracks); (3) THE LIST: the adjacency list — 22 entries (11 × 2), Ambavane's [Bhorgiri, Cheladi, Fagane] and the rest of the census; ch.3's pointer craft riding; (4) THE SPACE PRICE: the dense matrix V² = 64 cells whatever the tracks; the sparse list 2E = 22 riding the tracks — on the sparse map the list wins 22 against 64; on a dense network the matrix's zeros are honest structure; (5) THE QUERIES PRICED: the edge query (the matrix one cell read O(1) against the list's degree walk) and the degree query (the list's O(1) length against the matrix's row walk); the choice table on one plate; close to the traversals (8.3). GATE lens: the representation census.

**Quiz key (V-DS82): [1, 3, 0, 4, 0]**
**Pins:** B01-B07.
**Builders:** ds82MatrixSvg() (the 8×8 matrix with the 22 non-zero cells), ds82ListSvg() (the adjacency lists), + ds82SpacePriceSvg() (solution — the 64-vs-22 census), ds82QuerySvg() (solution — the two queries priced).
**Figures:** body: the matrix; the lists. Solution: the space price; the query plate.
