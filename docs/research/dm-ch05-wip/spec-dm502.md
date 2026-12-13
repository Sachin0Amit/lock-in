# SPEC dm502 — Discrete Mathematics 5.2 "Equivalence Relations and Partitions" (DM RUN 5, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch05-wip/part-dm502.ts`** — export `export const lessonDm502: Lesson`, ≥ 4 STAGED SAVES with the marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH05_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm5.py (dm502 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch04-wip/part-dm402.ts (the house sibling); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-equivalence-relations-and-partitions', number '5.2', title 'Equivalence Relations and Partitions', concepts: ['equivalence relation', 'the equivalence class', 'the partition', 'the quotient set', 'congruence mod n', 'the fraction relation'], prerequisites ['dm-properties-and-closures'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm5.py's dm502 section MUST appear exactly
Congruence mod 3 on {0..11}: the classes **{0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}**; the class of 7: **[7] = {1, 4, 7, 10}**; **[a] = [b] iff a ~ b** (witness 7 ~ 1 so [7] = [1]); the quotient set carries **3** classes; partitions of a 3-set: **Bell(3) = 5**; of a 4-set: **Bell(4) = 15**; the fraction relation **(a,b) ~ (c,d) iff ad = bc**: **1/2 ~ 2/4 (1·4 = 2·2 = 4)** and **2/4 ~ 3/6 (2·6 = 3·4 = 12)** — one rational, many fractions; the definition law: reflexive AND symmetric AND transitive; the classes partition (disjoint, exhaustive).

## 3. STRUCTURE
(i) "The Definition and the Divisor" — the three properties recalled from 5.1; the equivalence defined; mod 3 on {0..11} as the canonical example (Arithmetic and Number Systems credited — the residue classes revealed as THE example); the three classes drawn.
(ii) "The Class Machine" — [a] defined; the two theorems ([a] = [b] iff a ~ b; classes are equal or disjoint); [7] = [1, 4, 7, 10] worked; the quotient set A/~.
(iii) "Partitions" — the definition (disjoint, exhaustive); the bijection: equivalence relations ↔ partitions (the fundamental theorem of this section); Bell(3) = 5 and Bell(4) = 15 — the partition census drawn for a 3-set.
(iv) "The Fraction Relation" — (a,b) ~ (c,d) iff ad = bc on ℤ⁺ × ℤ⁺; proved an equivalence; the fractions 1/2, 2/4, 3/6 as one class — the rationals AS quotient classes (Foundation Mathematics' fraction ground recalled).
(v) "The Quotient World" — ℤ/nℤ; the mod-12 clock; Topology's quotient spaces named forward (book name); the CS shelf's hash functions and congruence classes (databases).
(vi) "The exam shape" — GATE CS callout (class counts, partition counts, property checks — L5 exam-style); the chapter-arc naming (5.3 the order world — the OTHER great family).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm502`/`dm502c`/`f502`.
REQUIRED: F1 the mod-3 clock on {0..11} (the three classes coloured); F2 the class machine ([a] = [b] iff a ~ b — the classes as boxes that either coincide or miss); F3 the partition lattice of a 3-set (the 5 partitions, Bell(3) = 5); F4 the fraction classes (1/2, 2/4, 3/6 in one class, ad = bc checked); F5 the disjointness proof picture; F6 the quotient map π: A → A/~; F7 the equivalence ↔ partition bridge diagram; F8 the census table-figure (Bell numbers 1, 2, 5, 15, 52 — the register). Solution figures: a class computed from a new modulus; a partition counted; a class-equality verified.

## 5. QUIZ (key [0,0,2,1,4] — PINNED 00214) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (e.g. prove the partition ↔ equivalence bijection in full; prove the class theorem — [a] = [b] or [a] ∩ [b] = ∅).

## 7. LAWS — Unicode superscripts in plain text; minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (equivalence relation, equivalence class, partition, quotient set, congruence mod n, the fraction relation, Bell numbers, the class theorem); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 2, 1, 4. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
