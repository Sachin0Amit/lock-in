# SEAT B SPEC — 8.2 'Complementarity Read' (EXAM-GAP LANE RUN 68, THE BOOK CLOSE)

- id `mod-complementarity-read`, number '8.2', export `lessonMod8B`, part `docs/research/mod-ch08-wip/part-mod8B.ts`, engine `v-mod8B.ts`, harness `check_mod8B.ts`.
- Quiz key PINNED **[3, 1, 0, 4, 3]**.
- prerequisites: ['mod-the-duality-ledger', 'mod-uncertainty-pair'] (8.1 written by assembly; ch.5.3 WRITTEN).
- sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'].

OUTLINE (every number from pin_check_mod8.py GROUND S4):
1. THE GRAMMAR QUESTION: 8.1 laid the four entries on the ledger. 8.2 asks the
   deeper question — can ONE experiment show BOTH faces at once? Home-first:
   a shadow needs light AND needs the wall; change the setup, change what
   the world will tell you. Bohr's answer named: complementarity — the two
   faces are complete but never simultaneous. Definition callout
   (complementarity principle) + the five-year-old line.
2. THE WHICH-PATH PRICE: mark the slits — know which slit each photon took —
   and the fringes are gone. The dimming register: visibility V (how strong
   the stripes are) and which-path knowledge D (how well you know the slit)
   obey the Englert bound V² + D² ≤ 1. DERIVATION block (>= 3 steps, result
   at block level): the bound priced — D = 0 → V ≤ 1 (pure wave); D = 0.6 →
   V ≤ 0.8 EXACT (1 − 0.36 = 0.64); D = 0.8 → V ≤ 0.6 (1 − 0.64 = 0.36);
   D = 0.28 → V ≤ 0.96 EXACT (1 − 0.0784 = 0.9216). Both faces at once, each
   dimmed by the other; the bound never broken.
3. THE UNCERTAINTY DRAWER: the same grammar in position-momentum —
   Δx·Δp ≥ ħ/2 = 5.2728591e-35 J·s [ch.5 re-read]. The worked ladder: an
   electron confined to Δx = 0.1 nm (an atom's size) carries Δp ≥
   5.272859088230783e-25 kg·m/s → Δv ≥ 578838.1806073801 m/s ≈ 5.79e5 m/s —
   a third of the Bohr speed α·c = 2187691.2636430627 m/s (the shipped
   2.1877e6 [ch.3]). EXAMPLE blocks: the confinement walk worked both ways.
4. WHY NOT BOTH AT ONCE (the honest physics): the detector that learns the
   path must exchange momentum with the particle; the exchange is not noise —
   it is the bound priced. The single-photon register named gently: one
   photon in the apparatus at a time still builds fringes over time — the
   wave face needs no crowd; but add which-path optics and the stripes fade
   per the bound.
5. THE EXAM REGISTER: JEE Main/NEET ask the duality face per setup (the
   photoelectric door vs the interference door); boards ask the complementarity
   sentence; the deep books (quantum mechanics) price the formal bound.
   The exam habit: name the setup first, then the face.
6. HONESTY BEAT: complementarity is a statement about experiments, not about
   moods — V and D are measured numbers; the bound is arithmetic; nothing
   here is poetry.

FIGURE PLAN (>= 4 body figures):
F1 the two-slit crossroads (unmarked slits → stripes; marked slits → no
stripes, drawn as two panels); F2 the V-D trade circle (V² + D² ≤ 1 drawn as
the quarter circle with the (0.6, 0.8), (0.8, 0.6), (0.28, 0.96) points);
F3 the uncertainty drawer (Δx shrinks → Δp grows, the ħ/2 = 5.2728591e-35
hyperbola feel); F4 the electron-confinement ladder (Δv = 5.79e5 m/s at the
atom's size beside the Bohr speed 2.1877e6). SOLUTION FIGURES: exactly 3.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
L1 concept ×2 (what complementarity claims; what V and D measure);
L2 bound pricing ×3 (D = 0.6 → V ≤ 0.8; D = 0.8 → V ≤ 0.6; D = 0.28 → V ≤ 0.96);
L3 uncertainty ×3 (Δp at 0.1 nm = 5.272859088230783e-25; Δv = 5.79e5 m/s;
the ħ/2 register);
L4 grammar ×3 (why the marked slits kill stripes; why one photon still
fringes; the bound's shape);
L5 exam-style ×2 (the face-per-setup census; the Bohr-speed comparison);
L6 research ×2 (derive Δp ≥ ħ/(2Δx); argue the bound from the two-panel
experiment — no formula beyond V² + D² ≤ 1 priced).
