# SEAT SPEC 3.6 — Friction Acting on Multiple Surfaces (mech3F)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech306.ts`
exporting `lessonMech306: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3F`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-multi-surface-friction` · `number`: `'3.6'` · `title`: `Friction Acting on Multiple Surfaces`
- `prerequisites`: `['pmech-two-blocks-incline']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-friction', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from 3.5: contact systems now wear friction at EVERY interface — the stack A-on-B-on-floor
   carries two friction surfaces plus the floor, and each takes its own coefficient. The craft:
   enumerate every interface, name its normal (N_AB = m_A·g ≠ N_floor = (m_A+m_B)·g), then test
   the together-or-slip question per interface.
2. **World F1** (the stack): A = 2 kg on B = 3 kg on the floor; μs(A,B) = 0.4, μk(A,B) = 0.3,
   μs(floor) = 0.25, μk(floor) = 0.2. The interface census: f_AB_max = 8 N, f_floor_max = 12.5 N.
   Pull F = 15 N on B → both together at a = 0.5 (A needs just 1 N of the 8 available). The
   slip threshold F = 32.5 N (a reaches μs·g = 4). Above it (F = 45): A slides — kinetic 6 N
   drives A at 3 m/s² while B runs at 9.667 m/s²; relative slip 6.667 m/s².
3. **World F3** (the yank): A = 1 kg on B = 4 kg, frictionless floor, μ = 0.4 — friction can
   only GIVE A a = μg = 4 m/s²; yank B at F = 20 → a_B = 5 > 4 → A slips and trails at 4.
   The friction-can-accelerate register named honestly (friction is the ONLY forward force on
   A — it opposes relative slip, and here that means driving A forward; the NCERT train-box
   register cited as the reading).
4. **World F2** (the wall presses): 2 kg held against a wall by a horizontal push, μ = 0.5 —
   one wall needs F = 40 N (μF = mg); TWO parallel walls need 20 N (2μF = mg) — the
   multi-surface doubling law. The friction-direction honesty: at the slipping edge friction
   points UP both walls; the hold margin (F > 40 static-safe, F < the slip-down threshold).
5. The synthesis ladder: one interface → 3.3's ladder; two interfaces → the stack; two walls →
   the doubling law; the yank → friction as the driver. The when-to-assume-together protocol
   (assume together, check the demanded friction against the supply, split if it fails).

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World F1's stack — A on B on floor, ALL contact forces drawn (N_AB = 20 N,
  N_floor = 50 N, the friction pair at each interface with their 8/12.5 N ceilings), the
  F = 15 case annotated.
- Figure 2: the together/slip map for World F1 — a_A and a_B vs F from 0 to 45 N: the shared
  line to 32.5, then the split (a_A flat-lines at 3, a_B climbs the (F − 16)/3 line), the
  threshold ringed.
- Figure 3: the wall presses — one-wall FBD (μF = 40 N) beside the two-wall FBD (2μF = 20 N),
  the doubling banner.

## Quiz (key [0,2,2,1,2])

Five questions ON the multi-surface craft: (1) what N between A and B equals in World F1 (20 N,
not 50); (2) World F1's slip threshold 32.5 N; (3) World F3's ceiling for A (4 m/s²); (4) the
two-wall doubling law; (5) what friction does for the yanked upper block (drives it forward).
Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World F1 census — the four coefficient ceilings computed; the F = 12.5 boundary argued.
- L2: World F1 at F = 20 (a = 1.5, A needs 3 ≤ 8, together) and F = 30 (a = 3.5, needs 7 ≤ 8,
  still together — near the edge).
- L3: World F3 at F = 12 (a_B = 3 < 4, together at 3, f = 3) and F = 16 (a_B = 4 — the exact
  threshold, f = 4, the margin zero).
- L4: the stack variant — A = 3 kg on B = 2 kg (weights swapped), same coefficients:
  f_AB_max = 12, threshold F = 5·4 + 12.5 = 32.5 again? Recompute honestly (threshold
  (mA+mB)·μs·g + μs_floor·(mA+mB)·g = 20 + 12.5 = 32.5 — the mass order did not matter;
  prove it from the formula).
- L5: the two-wall hold — 4 kg with μ = 0.3: one wall 133.33 N, two walls 66.67 N; the
  push-direction honesty (friction up while slipping down).
- L6: the full F1 split-state ledger at F = 40: A at 3 m/s² (f = 6), B at (40 − 6 − 10)/3 =
  8 m/s², the relative slip 5 m/s², the time for B to outpace A by 1 m (t = √(2·1/5) =
  0.632 s); every step from the FBDs.
- Solution figures: (a) the L4 swapped-stack FBDs; (b) the L6 split-state FBD pair with both
  friction arrows.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the interface census /
the stack's two ceilings / the threshold and the split / friction as a driver / the wall presses
and the doubling law / the together-first protocol. Word floor 6,000; define every term on first
use (interface, stack, slip threshold, yank, doubling law).
