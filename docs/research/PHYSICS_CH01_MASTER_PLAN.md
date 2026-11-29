# PHYSICS_CH01_MASTER_PLAN — foundation-physics ch.1 'What Physics Measures'

Run: PHYSICS RUN 1 (2026-11-29, the 20:35 IST fire, job 554931). Lane: PHYSICS
(the physics cron job). Protocol: docs/project/RUN_PROTOCOL.md v9.2. Pointers:
docs/project/PHYSICS_AUTHORING_POINTER.json (seeded 2026-11-29).

## The lesson roster (5 lessons + unit review — raw plannedLessons consolidated)

The raw `plannedLessons` list (20 scraped topic lines) consolidates into SIX
seats, exactly like cf ch.1 (4 + review) and wh ch.3 (4). ch.2 owns significant
figures / dimensional analysis (no-duplication contract — ch.1 only previews).

| # | id | title | number | absorbs raw topics | quiz key (pairwise distinct) |
|---|----|----|----|----|----|
| 1 | pf-the-scope-of-physics | The Scope of Physics | 1.1 | The Scope of Physics; Concepts; Physics and Its Role in Technology; Troposphere/Stratosphere/Mesosphere/Ionosphere; Hydrodynamics; Magnetization | [2,0,1,3,0] |
| 2 | pf-the-si-system | The SI System: Length, Time, Mass | 1.2 | The SI System; SI Prefixes; Using and Converting Units | [1,3,2,0,1] |
| 3 | pf-estimation-and-order-of-magnitude | Estimation and Order of Magnitude | 1.3 | Estimation and Order of Magnitude; astronomical length units | [0,1,3,2,3] |
| 4 | pf-the-physicists-tool-kit | The Physicist's Tool Kit | 1.4 | Theoretical skills; Elementary Trigonometry; Differentiation (preview); How to Analyze and Draw the Graphs; The Physics Tool Kit; Inquiry 2 (data) | [3,0,2,1,2] |
| 5 | pf-laws-theories-and-guesses | Laws, Theories and Guesses | 1.5 | Laws, Theories and Guesses; Inquiry (loop) | [1,2,0,3,1] |
| R | pf-unit-1-completion-review | Unit 1 Completion Review | 1.R | the census + formula cards + doorway to ch.2 | [2,3,1,0,3] |

Word floors: 1.1–1.5 ≥ 6,000; 1.R ≥ 4,000. Exercises ≥ 12 questions per seat
across all six levels L1–L6 (sets of levels, ≥2 per level), Cengage-chain
solutions, exact answers. Quiz: exactly 5 items × 4 options, the EXACT key
above, every explain ≥ 60 chars. Body figures: ≥ 2 SVG per lesson (house
palette helper pattern, viewBox with margins, role="img" aria-label, dark-mode
safe). Solution figures where they aid. Prerequisites chain: 1.3←[1.2];
1.4←[1.2]; 1.5←[1.3,1.4]; 1.R←[1.1,1.2,1.3,1.4,1.5].

## PINS (every number the seats may write — brute-forced in scripts/pin_check_pf101.py)

1. Defining constants (EXACT, BIPM/NIST): ΔνCs = 9192631770 Hz; c = 299792458 m/s;
   h = 6.62607015e-34 J s; e = 1.602176634e-19 C; k = 1.380649e-23 J/K;
   NA = 6.02214076e23 /mol; Kcd = 683 lm/W.
2. Conversions (exact): 1 inch = 2.54 cm; 1 ft = 0.3048 m; 1 mile = 1609.344 m;
   1 lb = 0.45359237 kg; 1 h = 3600 s; 1 d = 86400 s; Julian year = 31557600 s;
   72 km/h = 20 m/s exactly.
3. Astronomy: 1 ly = 299792458 × 31557600 = 9.4607304725808e15 m (write 9.4607e15);
   1 AU = 149597870700 m exactly (IAU 2012); 1 arcsec = π/648000 = 4.8481368e-6 rad;
   1 pc = AU/1 arcsec = 3.0857e16 m ≈ 3.26 ly; Earth–Moon = 384400 km; Earth
   equatorial circumference = 40075 km; Sun mass 1.989e30 kg; Milky Way ≈ 1e5 ly
   ≈ 9.46e20 m across.
4. Ladders: Planck length 1.616e-35 m; proton 8.4e-16 m; atom 1e-10 m; human 1.7 m;
   Earth radius 6.37e6 m; length-ladder span ≈ 61 orders (log10(4.4e26/1.616e-35));
   electron 9.109e-31 kg → universe ordinary matter ~1e53 kg → ≈ 84 orders;
   Planck time 5.39e-44 s; universe age 13.8e9 y ≈ 4.35e17 s; SI prefixes span
   10^-30…10^30 = 60 orders (CGPM 2022 added R 1e27, Q 1e30, r 1e-27, q 1e-30);
   atmosphere bands 0–12–50–80–1000 km.
5. Eratosthenes: shadow 7.2° = 360°/50; ×50 → 250000 stadia; stadion ≈ 157.5 m →
   39375 km; modern 40075 km; shortfall (40075-39375)/40075 ≈ 1.7%.
6. Fermi tuners: 1e6 people ÷ 2.5 = 4e5 households; 1-in-10 → 4e4 pianos; 1
   tuning/yr → 4e4 tunings; 4/day × 250 d = 1e3/yr per tuner; → 4e4/1e3 = 40 tuners.
7. Tool kit: 3-4-5 triangle tan θ = 0.75 → θ = 36.87°; d = 30 m → h = 22.5 m;
   sin 30° = 0.5; cos 60° = 0.5; tan 45° = 1; uniform x-t slope 5 m/s (x = 5t);
   x = 3t² average 0→2 s = 6 m/s; tangent at t = 2 s = 12 m/s (ch.3 doorway preview).
8. Inquiry: pendulum T = 2π√(L/g), g = 9.81; L = 1.0 m → T ≈ 2.006 s; L = 0.25 m
   → T ≈ 1.003 s; √(1.0/0.25) = 2 (T ∝ √L); timing ±0.1 s on 2.0 s = ±5%.

## References (amendment 9: books AND internet; logged in SOURCE_LOG.md at ship)

- ncert-keph101-units — NCERT Class 11 Physics Part 1, ch. 'Units and
  Measurements' (the canonical school register; SI base quantities, prefixes).
- hrw-fop-measurement — Halliday, Resnick & Walker, Fundamentals of Physics,
  ch.1 'Measurement' (1-1 Measuring Things / 1-2 Time / 1-3 Mass; the
  university arc; real book).
- bipm-si-defining-constants — BIPM, SI defining constants (the seven exact
  values, 2019 revision).
- nist-si-redefinition — NIST, 'Meet the Constants' (cross-check of the same).

## Wip contract

- docs/research/pf-ch01-wip/part-pf101.ts … part-pf1R.ts — each exports
  `export const lessonPf101: Lesson` (import type { Lesson } from
  '../../../src/data/library/types'); house palette helpers at top; figure
  blocks with inline SVG strings.
- docs/research/pf-ch01-wip/v-pf101.ts … — seat harnesses (ENGINE recomputes
  pins; PINS audit the part file; redirectable import line; bottom label).
- scripts/pin_check_pf101.py — the verify-first gate (ALL GREEN before prose).
- scripts/assemble_pf1.py — JOB 1 ch-01.ts from the six parts; JOB 2
  scripts/verify-pf-ch01.ts (six sections + CLOSED 6-of-6 Z census); JOB 3
  book.ts swap (chapter1 import, status 'complete', plannedLessons removed).
