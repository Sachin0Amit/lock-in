# SEAT SPEC 4.R — The Rotation Registers (mech4R)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech40R.ts`
exporting `lessonMech40R: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson. This is the
UNIT REVIEW — the chapter's indexed whole.

- `id`: `pmech-the-rotation-register` · `number`: `'4.R'` · `title`: `The Rotation Registers`
- `prerequisites`: `['pmech-coriolis-in-the-large']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'libretexts-uniform-circular-motion', 'mechanics-ch03-force-registers']`

## Teaching arc

The unit review gathers every world, every ladder and every honesty label into one indexed
whole — the ch.3 'The Force Registers' pattern (rich narrative + heavy tables, not thin bullets):

1. **The ledger table** — every World re-witnessed in one table: A1's 20 m/s² / 10 N; A2's
   20 m/s ceiling; A3's 2.923581 s period and 11.547005 N; A4's 2.72042 × 10⁻³ Moon ledger;
   B1's 3.841873 at 51.340197°; B2's 5.590170; B3's 60 m/s²; B4's 2mg; B5's 11.180340 at
   26.565051°; C1's √5 / 5 / 6mg; C2's 10 m/s; C3's 1/9 stop and −2/3 leave and 13 top;
   C4's 6 m/s rod threshold; C5's 44.721360 / 100; D1's 9.090277°; D2's 10/3 and 10.8g;
   D3's 11.180340; D4's 0.034031; D5's 987g; E1's 9450.6 m; E2's (−1.248445, −2.727892);
   E3's 7.180380 °/h; E5's 4.375274 × 10⁻³.
2. **The conversion census table** — v/ω/T_p/f four-way ledger with the formulas and A1's
   numbers riding each row.
3. **The regime table** — the vertical-circle boundaries on r = 0.9: 2gr = 18 (oscillation
   ceiling), 5gr = 45 (loop floor), the rod's 4gr = 36; the three witnesses (4/6/7 m/s)
   seated in their rows.
4. **The frame table** — inertial vs rotating readings of the same events: D1's lean, D3's
   straight-line crate, D4's ω²R, E1's 2ωv; the pseudo-force honesty law (no third-law
   partner, frame-dependent).
5. **The killed-misreads section** — five, each with the honest correction: (1) "centripetal
   force is a new/fifth force" — killed: it is the LEDGER NAME for the radial resultant of
   real forces; (2) "the top minimum of a string loop is √(2gr)" — killed: √(gr) is the top
   minimum, 2gr is the OSCILLATION boundary in v_b²; (3) "the centrifugal force is real in
   inertial frames" — killed: frame-dependent bookkeeping; (4) "Coriolis decides which way
   the sink drains" — killed: 1.5 × 10⁻³ m/s² loses to residual currents by orders of
   magnitude; (5) "the Moon is weightless because there is no gravity up there" — killed:
   it RIDES the 2.72042 × 10⁻³ m/s² ledger (A4).
6. **The carry-forward paragraph** — ch.5 work-energy re-derives the vertical-circle speeds
   by the energy shortcut; ch.7 rotational dynamics grows the ω-ledger into torque arms; the
   geophysics registers (Foucault, trade winds) borrow 4.5's 2ωv directly.
7. **The honesty register** — g = 10 in the classroom worlds vs the real 9.8 (A4/D4/E-runs
   use REAL constants, named); the exact-transform honesty of E2; the small-window honesty
   of every approximation used.

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the chapter map — the six seats as stations on one arc (ledger → components →
  vertical regimes → frames → Coriolis → register), each station carrying its flagship number
  (20 m/s² · 3.841873 · 5 m/s · 10/3 rad/s · 9.45 km · 5 tables).
- Figure 2: the regime ruler — the v_b² axis from 0 to 49+ on r = 0.9 with the boundaries
  18/36/45 marked and the three witnesses + rod case seated (the review's visual index).
- Figure 3: the frame table drawn — the four frame-pairs (bend/plumb, crate/arc, Earth/ω²R,
  wind/2ωv) as four mini-panels, inertial vs rotating readings side by side.

## Quiz (key [0,2,3,2,0])

Five REVIEW questions spanning the chapter: (1) the three-route ledger equality (v²/r = ω²r =
4π²r/T_p²); (2) the regime of v_b² = 30 on r = 0.9 (leaves the circle — 18 < 30 < 45);
(3) the pseudo-force honesty law; (4) World D5's register (≈ 987g); (5) World E3's equator
value (0 — no precession). Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: the ledger conversions on r = 0.5 m, ω = 8 rad/s (v = 4, a_c = 32, T_p = 0.785398 s,
  f = 1.273240 Hz).
- L2: the conical census — θ = 60°, L = 2.0 m: h = 1.0, ω = √10 = 3.162278 rad/s,
  T_p = 1.986917 s, T_s = mg/cos60° = 20 N.
- L3: the regime census on r = 1.6 m (gr = 16): classify v_b = 6 (36 ∈ (32, 80) → leaves at
  cosφ = (2 − 36/16)/3 = −1/4, v² = 4); v_b = 10 (100 ≥ 80 → loops, v_top² = 36).
- L4: the frame census — the D1 pendulum at v = 16 (a_c = 6.4, tanθ = 0.64, θ = 32.619245°);
  the D3 slip speed with μ = 0.6, r = 25 (√150 = 12.247449).
- L5: the Coriolis census — the E3 rate at λ = 10° (2.604723 °/h) vs λ = 70° (14.095389 °/h);
  the E5 force on a 10⁴ kg truck at 20 m/s (2ωv × m = 0.0291685 × 10⁴ = 291.685 N).
- L6: the synthesis essay — prove the three-route ledger equality algebraically, then seat
  A1's numbers on all three routes; derive the rod's √(4gr) from energy and state why it
  differs from the string's √(5gr).
- Solution figures: (a) the L3 regime ruler for r = 1.6; (b) the L6 ledger-equality derivation
  panel with the three routes marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register — the ch.3 'The Force Registers' seat is the
direct model), every section >= 150 words, tables carrying the census. Word floor 6,000 —
the review reads as a chapter, not a list; every table row carries a phrase of honest prose.
Define every term on first use where it appears in the tables (ledger, regime, census).
