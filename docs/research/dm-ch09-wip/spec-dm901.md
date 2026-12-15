# SPEC dm901 — Discrete Mathematics 9.1 "Languages and Grammars" (DM RUN 9, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch09-wip/part-dm901.ts`** — export `export const lessonDm901: Lesson`, >= 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH09_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm9.py (dm901 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch08-wip/part-dm801.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-languages-and-grammars', number '9.1', title 'Languages and Grammars', concepts: ['the alphabet, string, and language', 'the phrase-structure grammar', 'derivations and parse trees', 'the Chomsky hierarchy (types 0-3)', 'the balanced world as the pinned register', 'ambiguity named'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'dm-boolean-expressions-and-their-algebra'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25-45 words.

## 2. THE ENGINE — every pinned number in pins_dm9.py's dm901 section MUST appear exactly
**G1: S -> 0S1 | 01 deriving 0^n 1^n — 01, 0011, 000111** (the unique parse per n; the derivation census: n = 3 takes S -> 0S1 twice then the base once — 3 steps, 6 symbols); **G1's language is NOT regular (the pumping lemma's classic target, named)**; **G2: S -> aSb | bSa | SS | ε deriving the balanced world — ab, ba, abab, abba, baab, baba, aabb, bbaa all engine-enumerated; aa, bb, aba, abb refused**; **the Chomsky hierarchy: type 0 phrase-structure, type 1 context-sensitive, type 2 context-free (G1 and G2 both), type 3 regular — the strict inclusions with the witness pair (0^n 1^n context-free not regular; a^n b^n c^n context-sensitive not context-free, named forward)**; **the regular register 0*1* with its type-3 grammar S -> 0S | T, T -> 1T | ε**; the grammar-automaton bridge named (each type pairs with a machine class — 9.2-9.3); **ambiguity named** (two parse trees for one string — the compiler's warning).

## 3. STRUCTURE
(i) "The Vocabulary of Languages" — alphabet, string (including ε), language as a set of strings; the countability census (finite strings over a finite alphabet: countably many); the examples table (the languages this chapter owns).
(ii) "The Grammar as a Machine for Making Strings" — the phrase-structure grammar defined (V, T, S, P); G1 introduced and derived on n = 1, 2, 3 (the three derivations written out); the parse tree drawn; the deterministic parse (unique per n).
(iii) "The Balanced World" — G2 introduced (a/b as brackets); the eight engine-enumerated length-2/4 strings; the refused strings (aa, bb, aba, abb); the parenthesis reading (the compiler's parser named — Data Structures doorstep); the SS production (concatenation closure).
(iv) "The Chomsky Hierarchy" — the four types defined with their production restrictions; the strict-inclusion chain; the witness pair; the type table (each type, its productions, its machines, its exemplars); the honest note: type-3 = the regular languages = the 9.3 recognizers (the bridge).
(v) "Ambiguity and the Parse" — ambiguity defined (one string, two trees); a small ambiguous grammar exhibited (E -> E + E | E * E with a + b * c the classic); why compilers care (the evaluation order); the disambiguation move named.
(vi) "The exam shape" — the GATE CS callout (derivation items: derive a given string or refuse; the type-classification item; the membership census — L4/L5); the chapter arc naming (9.2 the machines with output, 9.3 the recognizers).

## 4. FIGURES — >= 8 BODY + >= 3 SOLUTION, viewBox 760, exact palette, helpers `dm901c`/`f901`.
REQUIRED: F1 the derivation of 0011 written as a rewrite chain; F2 the parse tree of 000111; F3 G2's balanced world as a bracket census (the eight strings in a grid, the four refused struck); F4 the parse tree of a balanced string (abab's two trees if ambiguous or the single tree); F5 the Chomsky hierarchy as nested boxes (types 3-in-2-in-1-in-0 with the witness labels); F6 the type table-figure (types, productions, machines, exemplars); F7 the ambiguous grammar's two parse trees (E -> E + E | E * E on a + b * c); F8 the grammar-automaton bridge panel. Solution figures: a derivation of a new string in G1-style; a membership decision on a new balanced-world string; a type-classification walk.

## 5. QUIZ (key [0,1,3,4,3] — PINNED 01343) — 5 x 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, >= 3 solution figures; L4/L5 GATE exam-style; L6 research (prove G1's language is exactly 0^n 1^n by induction on the derivation; prove the balanced world is closed under the two productions and that aa is not derivable).

## 7. LAWS — Unicode superscripts in plain text (no carets); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms >= 8 (alphabet, string, language, grammar, derivation, parse tree, the four types, ambiguity); formula cards 5-6; >= 2 tables; word floor >= 8,000 REAL (aim 9,000-12,000).

## 8. SELF-GATES — tsc exit 0; words >= 8000; placeholder grep empty; SVG XML audit zero errors (no raw < or > in SVG text); eaten-latex clean; quiz key exactly 0, 1, 3, 4, 3. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
