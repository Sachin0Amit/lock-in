# spec-alg05 — seat 9.5 'Geometric Algorithms: Convex Hull, Sweep Line, Cross Products'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-geometric-algorithms-convex-hull-sweep-line-cross-products` (the orchestrator assigns number '9.5' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,3,0,4,1] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on stretching a rubber band around pinned nails: the hull is the
band. The cross product orient((0,0),(2,0),(1,2)) = +4 (left turn),
reversed = -4, collinear = 0. Graham scan on the 8-point witness [(0,3),
(1,1),(2,2),(4,4),(0,0),(1,2),(3,1),(3,3)]: hull = [(0,0),(3,1),(4,4),
(0,3)], area 10 by the shoelace. Point-in-polygon by ray casting: (2,1)
inside, (5,5) outside. The sweep line on three segments: two crossing pairs
(0,1) and (0,2); the endpoint touch (1,2) honestly not counted. Closest pair
on the witness = 1.0 between (1,1) and (1,2) — and the cross-reference to
ch.3's divide-and-conquer closest pair. Close on the sweep-line idea as
"move a curtain and only look at what it touches".

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

orient((0,0),(2,0),(1,2)) = +4, reversed -4, collinear 0; hull of the
8-point witness = [(0,0),(3,1),(4,4),(0,3)], area 10; (2,1) inside, (5,5)
outside; 3-segment witness: crossing pairs (0,1) and (0,2), endpoint touch
(1,2) not counted; closest pair 1.0 = (1,1)-(1,2). CLRS 3e ch.33 is the
ground; every number is OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the cross-product sign panel (left/right/zero), (2) the 8-point
witness with the hull band drawn, (3) the shoelace area diagram, (4) the
ray-cast inside/outside picture, (5) the sweep-line curtain with the two
crossings, (6) the closest-pair strip. Solutions: the Graham scan pop walk;
the segment-crossing test figure.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg05-a.ts`, then
`part-alg05-b.ts`, then `part-alg05-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks05a`,
`blocks05b`, `blocks05c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
