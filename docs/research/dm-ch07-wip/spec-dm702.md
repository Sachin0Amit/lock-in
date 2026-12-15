# SPEC dm702 — Discrete Mathematics 7.2 "Traversals and Applications" (DM RUN 7, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch07-wip/part-dm702.ts`** — export `export const lessonDm702: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH07_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm7.py (dm702 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch06-wip/part-dm601.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-traversals-and-applications', number '7.2', title 'Traversals and Applications', concepts: ['preorder, inorder, postorder', 'the expression tree and postfix notation', 'decision trees and the height bound', 'binary search trees', 'the prefix property and codes', 'the traversal census — which order answers which question'], prerequisites ['dm-rooted-and-binary-trees', 'dm-recursive-algorithms-and-their-correctness'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm7.py's dm702 section MUST appear exactly
The pinned expression tree **(a + b) × (c − d)** — **preorder X P a b M c d; inorder a P b X c M d; postorder a b P c d M X (the postfix notation)**; the second register — the 7-vertex R..F tree: **preorder R A C D B E F; inorder C A D R E B F; postorder C D A E F B R** (all engine-verified); the postfix evaluation **(2 + 3) × (9 − 4) = 5 × 5 = 25**; the decision-tree census — **8 coins at ⌈log2 8⌉ = 3 weighings; 15 items at 4 comparisons**; the BST register **5, 3, 8, 1, 4, 7, 9** (the complete tree) with the search walks (**4: 5 → 3 → 4; 6: 5 → 8 → 7 absent; 9: 5 → 8 → 9**) and **the inorder = the sorted order 1 3 4 5 7 8 9**; the prefix-property census — **{0, 10, 11} legal; {0, 01, 11} the violation; the Kraft equality 1/2 + 1/4 + 1/4 = 1**.

## 3. STRUCTURE
(i) "The Three Walks" — preorder, inorder, postorder defined recursively (each a one-line recursive definition on the R..F register); all three orders computed on BOTH registers (the engine's lists verbatim); the recursive-definitions lesson (3.1) named as the machinery; why three orders (each answers a different question — the census).
(ii) "Expression Trees and the Polish Pair" — the (a + b) × (c − d) register; the postorder = the postfix (reverse Polish) notation; the evaluation stack run on 2, 3, 9, 4 → 25 (the algorithm block); the preorder = the Polish prefix; the infix ambiguity (a + b × c − d the bracket trap) and why machines prefer the bracket-free orders; the compiler's expression parsing named (the CS doorstep).
(iii) "Decision Trees and the Logarithm" — the 8-coin register (3 weighings, the balanced tree of height 3, each leaf one verdict); the height bound h ≥ ⌈log2 L⌉ for L leaves; the sorting lower bound named honestly (n! leaves ⟹ ⌈log2 n!⌉ comparisons — Ω(n log n) named forward to Algorithms); binary search on 15 items at 4 comparisons.
(iv) "Binary Search Trees" — the BST property defined; the 5, 3, 8, 1, 4, 7, 9 register built insert-by-insert; the three search walks (4 found at 3 comparisons; 6 absent at 3; 9 found at 3); the inorder = sorted-order theorem stated and witnessed; the worst-case honesty (the degenerate chain — the n-comparison trap, the ⌈log2(n+1)⌉ only for BALANCED trees); Data Structures named as owner.
(v) "Prefix Codes and the Kraft Equality" — the code-as-leaf-reading; the prefix property = no codeword is a prefix of another = the decoding is unambiguous; {0, 10, 11} vs {0, 01, 11}; the Kraft equality 1/2 + 1/4 + 1/4 = 1 on the full register; Huffman named forward (the optimality proof owned by Combinatorics/OR); the ch.9 doorstep (the Kleene/theory-of-computation tie).
(vi) "The exam shape" — the GATE CS callout (traversal orders on a drawn tree — the classic GATE item; postfix evaluation; the BST search-cost census — L4/L5); the chapter arc naming (7.3 the weighted world).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm702c`/`f702`.
REQUIRED: F1 the R..F register with all three traversal orders drawn as annotated walks; F2 the expression tree (a + b) × (c − d) with the three orders listed; F3 the postfix evaluation stack run (2, 3, 9, 4 → 25 — the four stack states); F4 the 8-coin decision tree (height 3, the leaves = verdicts); F5 the BST register drawn (the insert sequence 5, 3, 8, 1, 4, 7, 9); F6 the search walks (4 / 6 / 9 — three panels, three comparisons each); F7 the degenerate BST (the chain trap — 7 items, 7 comparisons worst case) beside the balanced register; F8 the prefix-code panel ({0, 10, 11} the legal tree vs {0, 01, 11} the violation). Solution figures: a traversal census on a new 7-vertex register; a postfix evaluation on a new expression; a search-cost audit on a new BST.

## 5. QUIZ (key [0,1,3,0,2] — PINNED 01302) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the BST inorder = sorted-order theorem by induction on the tree; prove the decision-tree height bound h ≥ ⌈log2 L⌉).

## 7. LAWS — Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; formal definitions + Thus-lines; terms ≥ 8 (preorder, inorder, postorder, expression tree, postfix notation, decision tree, binary search tree, prefix property, Kraft equality); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 1, 3, 0, 2. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
