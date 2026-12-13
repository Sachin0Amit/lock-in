# SPEC dm105 — Discrete Mathematics 1.5 "Surjections, Injections, Inverses and Composition" (DM RUN 1, seat E; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm105.ts`**
Export `export const lessonDm105: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm105 section — ALL GREEN); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-surjections-injections-inverses-and-composition', number '1.5', title 'Surjections, Injections, Inverses and Composition', concepts: ['injective functions', 'surjective functions', 'bijections', 'composition of functions', 'inverse functions', 'the counting census of functions', 'the pigeonhole counting law'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'aa-one-one-and-onto-classifying-the-machines', 'aa-composition-machines-in-series', 'aa-inverse-functions-the-machine-undone'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm105` section MUST appear exactly
f(x) = 2x on ℤ: **injective** (2a = 2b → a = b), **NOT surjective** — 3 is odd, no integer maps to it. f(x) = x+1 on ℤ: **bijective**, inverse **f⁻¹(x) = x − 1**. Composition witnesses f(x) = x+1, g(x) = x²: **g∘f(3) = (3+1)² = 16** but **f∘g(3) = 3² + 1 = 10** — NOT commutative. Associativity witness h(x) = 3x: **h(g(f(2))) = 27 = (h∘g)∘f(2) = h∘(g∘f)(2)**. Socks-and-shoes: f(x) = x+3, g(x) = 5x on ℤ: g(f(x)) = **5x + 15**; its inverse is **(x − 15)/5**; check at 55: 55/5 − 3 = **8** and 5·8 + 15 = **55** — (g∘f)⁻¹ = f⁻¹∘g⁻¹. The counting census: functions 3-set → 4-set: **4³ = 64**; injections 3-set → 5-set: **5·4·3 = 60 = 5!/2!**; bijections of a 3-set: **3! = 6** (the six permutations 123, 132, 213, 231, 312, 321 listed). The pigeonhole counting law: 4 pigeons, 3 holes → some hole holds ≥ **⌈4/3⌉ = 2**; 10 pigeons → ≥ **⌈10/3⌉ = 4** (the DEPTH is ch.4's ground — only the counting law used here). The mod witnesses (the ch.5 bridge): **17 mod 5 = 2**; **(17+8) mod 5 = 0 = (2+3) mod 5**. The parity map {1,…,6} → {0,1} is **surjective**. The size laws: injection m→n needs **m ≤ n**; surjection **m ≥ n**; bijection **m = n**. FOLD: the machine vocabulary banked by Advanced Algebra ch.1 — recalled by lesson name, never re-taught; THIS lesson's ground is the COUNTING laws and the CS-side reading (mod, hashing, pigeonhole as census).

## 3. STRUCTURE
(i) "The Machine Census, Recalled and Sharpened" — injective/surjective/bijective formal definitions ("A function f : A → B is said to be injective if …") + Thus-lines; the arrow readings; f(x) = 2x on ℤ dissected; the parity map surjective-not-injective; x+1 bijective.
(ii) "The Finite Cardinality Laws" — the three laws argued by the pigeonhole counting law (⌈4/3⌉ = 2, ⌈10/3⌉ = 4); the pigeonhole named forward to ch.4; "same size by bijection" as the honest definition (the Cantor door named to Set Theory).
(iii) "Composition" — (g∘f)(x) = g(f(x)) formal; the series machine; the 16-vs-10 witness; associativity (27 = 27); non-commutativity priced; the domain-codomain chaining law.
(iv) "Inverses" — f⁻¹ defined; the existence law: an inverse exists IF AND ONLY IF f is bijective (both directions on arrows); the undo witnesses; socks-and-shoes with the 5x+15 / (x−15)/5 register and the 55 → 8 check.
(v) "The Counting Census" — nᵐ functions (the 2³ = 8 bridge from 1.3 recalled); injections n(n−1)⋯(n−m+1) = 60; bijections n! = 6 with the permutations listed; surjections NAMED FORWARD to ch.4; the algorithm block: pseudocode enumerating all functions of a 2-set → 2-set.
(vi) "The CS doorstep" — mod as the surjection machine (17 mod 5 = 2; the addition law — hashing's ground, the ch.5 bridge); the exam callout (GATE CS: composition evaluation, inverse existence, counting; L5, exam-style); the arc naming (1.6 closes with the product and power-set machines).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm105` (palette const dm105c, font f105 — never bare dm/fdm).
REQUIRED: F1 the arrow census four-panel (injective-not-surjective / surjective-not-injective / bijective / neither); F2 f(x) = 2x on a small integer window with the missed odds ringed; F3 the composition pipeline (x → x+1 → (x+1)² at x = 3, both orders shown, 16 vs 10 badges); F4 associativity chain (2 → 3 → 9 → 27); F5 the inverse undo (x+3 and x−3 as opposing arrows; 5x+15 and (x−15)/5 crossing at 55 ↔ 8); F6 socks-and-shoes order swap; F7 the counting census table-figure (64/60/6 registers); F8 the permutation lattice (the 6 bijections of {1,2,3} as swap-lines from 123). Solution figures: the bijection-check on x+1; the 5·4·3 = 60 choice-stages; the 6-permutation listing.

## 5. QUIZ (key [4,0,3,1,4] — PINNED 40314) — 5 × 5; explains refute with 16 vs 10, the missed 3, the 60/6 registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (the pigeonhole ceiling law ⌈p/q⌉ argued from division-with-remainder).

## 7. LAWS — no carets (nᵐ Unicode; general exponents $...$); U+2212; formal definitions + Thus-lines; terms ≥ 8 (injective, surjective, bijective, composition, inverse function, permutation, pigeonhole principle, the cardinality laws); formula cards 5–6 (nᵐ census, injection census n!/(n−m)!, bijection n!, (g∘f)⁻¹ law, the existence law, the ceiling pigeonhole bound); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–11,000); Advanced Algebra by lesson name; ch.4/ch.5 named forward by chapter.

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm105.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm105} = await import('./docs/research/dm-ch01-wip/part-dm105.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm105))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm105.ts` — empty.
Report: word count, figures, exercise census, quiz key, tsc result, pinned-number confirmation.
