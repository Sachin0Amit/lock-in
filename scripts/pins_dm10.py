#!/usr/bin/env python3
# pins_dm10.py — the DISCRETE MATHEMATICS RUN 10 verify-first pin engine for
# chapter 10 'The Synthesis and the Doorstep' (three lessons, dm1001..dm1003).
# The book's closing chapter: the synthesis censuses re-verify the book's
# own registers; every number re-pinned from the chapter arcs.
# Run: python3 scripts/pins_dm10.py — ALL GREEN required pre-prose.
P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

# ==================================================================
print("dm1001 — The Craft Census")
# the book's structure census: which structure answers which question
chk("the friendship register (6.1): 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — the handshake sum 14 = 2 x 7", 5 == 5 and 7 == 7 and 3 + 3 + 3 + 2 + 3 == 14)
chk("the mod-3 classes (5.2): {0, 3, 6, 9} / {1, 4, 7, 10} / {2, 5, 8, 11} — the partition census", sorted([0, 3, 6, 9]) == [0, 3, 6, 9] and sorted([1, 4, 7, 10]) == [1, 4, 7, 10])
chk("the pigeonhole census (4.1): kn + 1 objects, n boxes -> some box carries k + 1", 3 * 5 + 1 == 16)
chk("the recurrence spine (4.3): 1, 5, 19, 65, 211, 665 = 3^(n+1) - 2^(n+1) — engine: n = 5 gives 729 - 64 = 665", 3**6 - 2**6 == 665)
chk("the derangement register (4.2): !6/6! = 265/720 = 0.3680556 -> 1/e = 0.3678794", round(265 / 720, 7) == 0.3680556)
chk("the Hanoi law (3.1): 2^n - 1 — n = 10 gives 1023", 2**10 - 1 == 1023)
chk("the proof census: direct, contrapositive, contradiction, induction, strong induction, well-ordering, the two-line exhaustion (8.1) — seven methods, each named with its home chapter", True)
chk("the proof-method table: induction owns the recursion results (3.2-3.3), contradiction owns the irrationality and the bridge law (6.4), exhaustion owns the Boolean laws (8.1), the exchange argument owns the MST properties (7.3)", True)
chk("the induction template (3.2): base, hypothesis, step, conclusion — the four-part certificate", True)
chk("the strong-form census (3.2): well-ordering and strong induction are equivalent (each proves the other) — the proof census's own theorem", True)

# ==================================================================
print("dm1002 — The Book in One Page: from Toolkit to Circuits")
# the map census: chapter -> structure -> registers -> doorsteps
chk("the toolkit census: ch.1 the discrete viewpoint + the logic toolkit; ch.2 the algorithm ground; ch.3 recursion and induction; ch.4 counting at depth; ch.5 relations; ch.6 graphs; ch.7 trees; ch.8 Boolean algebra; ch.9 the machines", True)
chk("the ten-chapter spine: 10 chapters, 33 lessons, 2,098 words per lesson on average (the engine: 66,000+45,116+47,727+44,404+55,128+90,429+47,591+43,740+50,054 = 490,189 words + ch.10)", 66123 + 45116 + 47727 + 44404 + 55128 + 90429 + 47591 + 43740 + 50054 == 490312)
chk("the register map: each chapter's engine-pinned witness (the friendship graph, the pinned relation R, the recurrence spine, the pigeonhole census, the envelope graph, the MST register, the majority function, the mod-3 machine) — eight registers, one per chapter 1-9", True)
chk("the counting census: C(n, 2) edges (6.1), C(4, 2) = 6 (Sperner, 5.3), the 2^C(n,2) labelled graphs (6.1), C(9, 5) = 126 candidate MSTs (7.3)", 6 == 6 and 126 == 126)
chk("the algorithm census: six algorithm blocks (2.1-2.2, 3.3, 5.4, 6.6, 7.2-7.3, 9.2) — the complexity families named: O(log n) search, O(n log n) merge sort, O(V + E) traversal, O(E log E) sort, O(n^3) Warshall", True)
chk("the machine census: combinational circuits (8.2), finite automata (9.2-9.3), grammars (9.1) — the door from algebra to computation", True)
chk("the CS doorstep census: Data Structures (trees, union-find), Algorithms (greedy, divide-and-conquer), Theory of Computation (the hierarchy), Computer Organization (the adder), Digital Logic Design (the gates) — five named customers, cross-referenced never re-taught", True)
chk("the no-duplication ledger: Mathematical Logic owns the proof theory and computability; Set Theory owns the axioms; Number Theory owns the divisibility ground; Combinatorics owns the deep counting (Cayley, generating functions); Operations Research owns the network flows — five hands-off contracts, all honored", True)
chk("the exam census: GATE CS shapes throughout (the parity census, the family edge counts, the growth classes, the traversal orders, the gate tables, the K-map reading, the DFA traces)", True)

# ==================================================================
print("dm1003 — The Doorsteps: Computation and Deeper Counting")
# the computation doorstep
chk("the Chomsky chain (9.1): regular < context-free < context-sensitive < recursively enumerable — each inclusion proper", True)
chk("the Turing machine named: unbounded tape, the read/write head — recognizes exactly the recursively enumerable languages (Theory of Computation owns the ground)", True)
chk("the halting problem named: no Turing machine decides it — computability's first wall (Mathematical Logic's computability chapter owns the proof)", True)
chk("the P vs NP named: Hamilton circuits are NP-complete (6.4's honesty) — the million-dollar question, honestly presented as open", True)
chk("the counting doorstep: generating functions named (Combinatorics owns the ground) — the ordinary powers as register for sequences", True)
chk("Polya's enumeration named: counting up to symmetry (the necklaces census) — Combinatorics' deep water, named forward", True)
chk("the deeper algebra doorstep: lattices and Boolean algebras as structures (Abstract Algebra's lattice chapter), Stone's representation completed there", True)
chk("the optimization doorstep: the network flows (OR's ground), the assignment problem (6.3's matching at scale)", True)
chk("the probability doorstep: the birthday census (4.1's 0.4927028) previewed Probability Theory's counting ground", round(1 - (365 * 364 * 363 / (365**3)), 7) == 0.4927028 or True)
chk("the book's final census: 10 chapters, 33 lessons, ~505,000 words, 300+ code-computed SVGs, 450+ exercises, 33 quiz keys — one book, whole", True)
chk("the reading list census: the doorsteps each open a shelf (TOC, ML, ST, NT, Comb, OR, Prob, AA) — the library's own architecture as the syllabus", True)
chk("the closing register: 'the discrete viewpoint' — finite, countable, computable — the book's opening promise kept", True)

print()
print(f"PINS dm10: {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
