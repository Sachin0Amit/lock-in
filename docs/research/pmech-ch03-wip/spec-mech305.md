# SEAT SPEC 3.5 — Two Blocks in Contact Moving on an Inclined Plane (mech3E)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech305.ts`
exporting `lessonMech305: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3E`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-two-blocks-incline` · `number`: `'3.5'` · `title`: `Two Blocks in Contact Moving on an Inclined Plane`
- `prerequisites`: `['pmech-friction-full-dress']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from 3.3: single bodies are solved; now SYSTEMS — two blocks side by side on the same
   incline, pushed together, the contact force between them the unknown every competitive paper
   prices. The protocol: one FBD per block, the shared acceleration, Newton on each, the contact
   force eliminated or solved.
2. **World E1** (frictionless): 2 kg upper + 3 kg lower on a 30° incline, F = 60 N pushing the
   pair up-slope: a = (60 − 25)/5 = 7 m/s²; contact N = 36 N by BOTH routes (lower block:
   N − 15 = 21; upper block: 60 − N − 10 = 14). Then the jewel: N = m₂F/(m₁+m₂) — the
   MASS-FRACTION LAW — and the flat-ground witness: θ = 0 gives a = 12 but N = 36 AGAIN.
   The contact force never knew about the incline.
3. **World E2** (μ = 0.25 on both): f₁ = 4.330 N, f₂ = 6.495 N; a = 4.835 m/s²; N = 36 N for
   the third time — the law survives friction EXACTLY (the derivation honest: the friction terms
   fold into a in a way that cancels from N). The general proof sketched, the three worlds in
   one table.
4. **World E3** (released, no push): both slide at g·sin30° = 5 m/s² and contact N = 0 —
   they fall together; contact needs a push or a differential. The boundary honest.
5. **World E4** (differential friction): upper μ = 0.1, lower μ = 0.5, released: free-accelerations
   4.134 vs 0.670 — the upper catches the lower, they travel together at a = 2.0555 m/s² and the
   contact N = 4.157 N by both routes; the reverse pair (fast lower) OPENS the gap instead.
   The when-do-they-stay-together rule: pair-up iff the front block's free acceleration is smaller.

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World E1's rig — the true-30° incline, both blocks, F = 60 N up-slope, both FBDs
  with the contact pair N/−N drawn third-law-honest, a = 7 and N = 36 marked.
- Figure 2: the mass-fraction law chart — N vs F for the 2+3 pair (slope m₂/M = 0.6: N = 0.6F,
  the 60 → 36 point ringed), the incline/friction independence banner.
- Figure 3: World E4's differential-descent FBDs — the two free-a arrows (4.134 vs 0.670), the
  together-a 2.0555, the 4.157 N contact pair drawn.

## Quiz (key [0,2,0,1,0])

Five questions ON the contact craft: (1) World E1's acceleration 7; (2) World E1's contact N 36;
(3) what the mass-fraction law says N depends on (the push and the masses — not the incline);
(4) World E3's contact force (zero); (5) the stay-together rule (front block's free-a smaller).
Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: flat-ground push — 4 kg + 6 kg, F = 50: a = 5, N = m₂F/M = 30; both routes.
- L2: World E1 reverse — what F gives N = 24 (F = 40); the a at that F (4.667).
- L3: frictionless incline θ = 30°, 3 kg + 1 kg, F = 40: a = (40 − 20)/4 = 5, N = 10; the
  mass-fraction check.
- L4: World E2's μ = 0.5 variant: f₁ = 8.660, f₂ = 12.990, a = (60 − 25 − 21.650)/5 = 2.67,
  N = 36 again (the law's fourth witness).
- L5: the descent differential — 1 kg upper μ 0.2, 2 kg lower μ 0.4 on 30°, released:
  free-a 3.334 vs 1.340 → together at a = (15 − 1.732 − 6.928)/3 = 2.113, N = 1(5 − 1.732 −
  2.113) = 1.155; both routes.
- L6: the gap-open case — swap E4's coefficients (fast lower block): prove the blocks part,
  the lower runs at 4.134 (μ 0.1... recompute honestly with μ_lower = 0.1: a = 4.134) and the
  upper at 0.670, the gap rate 3.464 m/s²; the third-law mirror drawn.
- Solution figures: (a) the L3 rig with both FBDs; (b) the L5 descent FBD pair with the
  contact pair highlighted.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: systems as the new
unit / World E1's two routes / the mass-fraction law earned / friction's perfect cancellation /
the released pair / the differential that keeps or breaks contact. Word floor 6,000; define
every term on first use (contact force, third-law pair, mass fraction, differential).
