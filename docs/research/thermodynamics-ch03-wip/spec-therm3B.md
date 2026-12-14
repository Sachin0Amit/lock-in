# SPEC seat B — therm-quality-and-the-steam-tables (Thermodynamics ch.3, lesson 3.2)

COMPACT RETRY, WAVE 2 (engineering/thermodynamics). The wave-1 spec file was absent at
seat-B launch; this contract is the wave-2 reconstruction, built on the register that
exists on disk. The three exemplars READ BEFORE WRITING (mandatory):
docs/research/thermodynamics-ch01-wip/part-therm1A.ts, part-therm1B.ts, part-therm1C.ts
(the book's written voice: formal definitions + symbolic restatement, roman-list example
runs, single-idea callouts, Exam corner mapping GATE 2026 ME Section 3 + FE item 11,
derivations for every non-trivial formula).
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not
verified. Read the register first.

## Pin register (GREEN before prose) — TWO files, one census
1. SHARED TABLE BANK: docs/research/thermodynamics-ch03-wip/pin_check_therm03.py
   (seat A, lesson 3.1 — the saturation-table bank: A-4 rows 0.01/50/80/100/150/200 degC,
   A-5 rows 100/200/500/1000/2000/10000 kPa, A-6 rows 0.1 MPa+200 degC and 1 MPa+200 degC,
   critical point, R = 0.4615, the 25 degC liquid row). Seat B copies those rows VERBATIM —
   one book, one table census, two seats, zero digit drift.
2. SEAT-B REGISTER: docs/research/thermodynamics-ch03-wip/pin_check_thermo3.py
   (this seat's own file, the exact name the brief names): re-declares the shared bank
   unchanged, then pins the seat-B extensions (the full 200 kPa A-5 row vf/vg/hf/hfg/hg;
   Psat 90 degC = 70.183 true anchor; vf 90 degC = 1.036e-3 true anchor; and every DERIVED
   census below), the quiz key, the 15 exercise answers, the id/prereq clash checks and
   the 6300-word floor. Both registers run GREEN before prose; the TS engine recomputes
   every derived line again.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/thermodynamics-ch03-wip/part-therm3B.ts
   - line 1: `import type { Lesson } from '../../../src/data/library/types'`
   - ends with `export const lessonTherm3B: Lesson = { ... }` (export is the last statement)
2. ENGINE: /home/z/my-project/docs/research/thermodynamics-ch03-wip/v-therm3B.ts
   - imports countLessonWords from '../../../src/data/library/types' and
     { lessonTherm3B as lesson } from './part-therm3B'
   - ENGINE section recomputes EVERY pinned number (E01..E32+), PINS section audits the
     part (P01..P27+)
   - final line prints exactly `therm3B TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/thermodynamics-ch03-wip/v-therm3B.ts

## STAGED SAVES (mandatory — write early, often)
Stage 0: skeleton (imports + c3B/f3B/r3B helpers + all figure/sol builders + lesson object
with every lesson-level field + placeholder blocks[]). Stage 1: body sections 1-4.
Stage 2: body sections 5-8 + terms + exam corner + quiz + exercises + formula cards.
Re-run the engine after each stage (mid-flight fails are the engine WORKING; the final run
must print 0 fail and exit 0).

## Lesson identity
- id: 'therm-quality-and-the-steam-tables'; number: '3.2'; title: 'Quality and the Steam Tables'
- prerequisites: ['therm-saturation-dome-read-honestly', 'therm-closed-system-energy-balance']
  (the planned 3.1 seat-A id + the shipped 2.2 energy-balance lesson)
- concepts (8): quality (x), saturated liquid, saturated vapour, the lever rule,
  the saturation tables (T-based and P-based), the superheated-vapour table,
  linear interpolation, the compressed-liquid approximation
- objectives: exactly 5 items
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc']
- NO 'words' field (honest counts only; word floor 6300)

## THE VOICE (binding — same rules as the ch01 exemplars)
Cengage style: formal definitions + symbolic restatement; roman-list example runs;
single-idea callouts (insight/warn/definition/theorem/historical/exam); a derivation for
every non-trivial formula; every section closes a loop the exercises then rebuild.
Boundary of ownership (no cross-seat duplication): seat A (3.1) owns the dome geometry,
the 100 degC boil leg (W 169.47 / dU 2087.06), the 200-L kettle census (x 0.119), the
x = 0.3/0.7 mixture rows, the hfg-decay fractions, the ideal-gas honesty census, the
2 MPa/80 degC corrected-h census, the four-leg piston journey, the Tsat ladder deltas and
the dome-width census. Seat B (3.2) owns the TABLES-as-craft: reading the four tables,
the region tests, the lever rule run at tank scale, interpolation and its honesty,
the compressed-liquid approximation ladder, and the u/h closure on a mixture tank.

## Numbers you MUST use (from the registers — no others)
SHARED BANK (pin_check_therm03.py, verbatim): R = 0.4615 kJ/(kg K); triple point 0.01 degC /
273.16 K / 0.6117 kPa; P_atm = 101.325 kPa; A-4 rows — 0.01 degC (P 0.6117, vf 1.000e-3,
hf 0.0, hfg 2500.9), 50 degC (P 12.35, vf 1.0121e-3, vg 12.03, hf 209.34, hfg 2381.9,
hg 2591.3), 80 degC (P 47.4, vf 1.0291e-3, hf 334.91), 100 degC (P 101.42, vf 1.043e-3,
vg 1.6720, uf 418.94, ug 2506.0, ufg 2087.0, hf 419.04, hfg 2256.5, hg 2675.5), 150 degC
(P 476.16, vf 1.0905e-3, vg 0.3928, hfg 2113.7), 200 degC (P 1554.9, vf 1.1565e-3,
hfg 1939.8); A-5 rows — 100 kPa (Tsat 99.63, vf 1.0432e-3, vg 1.6940, hf 417.44, hfg 2257.5,
hg 2674.9), 200 kPa Tsat 120.23, 500 kPa Tsat 151.86, 1 MPa Tsat 179.91, 2 MPa Tsat 212.42,
10 MPa Tsat 311.06; A-6 rows — (0.1 MPa, 200 degC) v 2.172 h 2875.3, (1 MPa, 200 degC)
v 0.2060 h 2828.3; liquid row 25 degC hf 104.92 vf 1.003e-3; critical point vc 0.003155,
Tc 373.95 degC = 647.1 K, Pc 22.064 MPa; water bulk modulus 2.2e6 kPa.
SEAT-B EXTENSIONS (pin_check_thermo3.py): the 200 kPa A-5 row COMPLETED — vf 1.061e-3,
vg 0.8857, hf 504.71, hfg 2201.9, hg 2706.7 (self-check hf+hfg vs hg within 0.1);
true Psat 90 degC = 70.183 kPa; true vf 90 degC = 1.036e-3 m3/kg.
DERIVED seat-B census (the engine recomputes each):
- D-B1 the 200 kPa tank: 0.5 m3 / 4 kg -> v_avg = 0.125; region test 0.001061 < 0.125 < 0.8857
  -> saturated mixture; x = 0.1250/0.884639 -> 0.140101 (~0.140); m_vap = 0.560404 (~0.560 kg),
  m_liq = 3.44 kg; V_vap = 0.49635 m3, V_liq = 0.0036494 m3; liquid = 86.0% of the MASS but
  0.73% of the VOLUME.
- D-B2 mixture enthalpy on that state: h = 504.71 + x*2201.9 = 813.198 (~813.2 kJ/kg).
- D-B3 the u/h closure: uf = hf - P*vf = 504.498, ug = hg - P*vg = 2529.56;
  u = uf + x*(ug-uf) = 788.207 (~788.2); closure u = h - P*v_avg = 813.198 - 25.0 exact within
  rounding; ufg = hfg - P*vfg = 2201.9 - 200*0.884639 = 2024.972 (~2025.0) vs ug-uf = 2025.06
  (the derivation confirmed to table rounding).
- D-B4 quality from enthalpy at 200 kPa, h = 1500: x = 995.29/2201.9 = 0.452011 (~0.452);
  v = 0.001061 + x*0.884639 = 0.400922 (~0.4009 m3/kg).
- D-B5 quality from volume at 100 degC, v = 1.0: x = 0.998957/1.670957 = 0.59784 (~0.598);
  h = 419.04 + x*2256.5 = ~1768 kJ/kg (quote to 4 sig figs, engine tol 0.5).
- D-B6 the superheat trick at 150 degC, v = 0.5: v > vg = 0.3928 -> superheated directly;
  the fraudulent lever rule gives x = 0.4989095/0.3917095 = 1.273674 (~1.27 > 1) — the flag.
- D-B7 region tests at 200 kPa: T 100 < Tsat 120.23 -> compressed liquid; T 120.23 ->
  saturation; T 150 > Tsat -> superheated vapour.
- D-B8 the compressed-liquid ladder at 80 degC: 200 kPa -> h ~ hf = 334.91, the pressure
  correction vf*(P - Psat) = 1.0291e-3*152.6 = 0.157 kJ/kg = 0.047% (~0.05%) — vs seat A's
  2 MPa case at 0.60%: the correction ladder (when it matters).
- D-B9 the interpolation contrast at 90 degC (chord between the 80 and 100 degC rows):
  Psat linear = 47.4 + 54.02/2 = 74.41 vs true 70.183 -> +6.02% overshoot (pressures curve
  ABOVE the chord); vf linear = (1.0291+1.043)/2 e-3 = 1.03605e-3 vs true 1.036e-3 ->
  +0.005% (liquid lines are straight) — the honesty census.
- D-B10 the hfg ladder falls: 2500.9 > 2381.9 > 2256.5 > 2113.7 > 1939.8 (0.01->200 degC),
  monotone toward 0 at Tc; pressure side: 2257.5 (99.63 degC) > 2201.9 (120.23 degC).
- D-B11 the two-table handshake: Tsat@100 kPa = 99.63 vs Psat@100 degC = 101.42; the row
  pair is one dome crossing read from two directions (101.42 within 0.1% of P_atm 101.325).
- D-B12 the dome-closing census: vg/vf at 50 degC = 12.03/1.0121e-3 = 11886 (~11900x);
  at 150 degC = 0.3928/1.0905e-3 = 360.2 (~360x); at Tc = 1 (vf = vg = vc);
  vc/vf@200 degC = 0.003155/1.1565e-3 = 2.728 (~2.7x).
- D-B13 the vf ladder grows: 1.000 -> 1.0121 -> 1.0291 -> 1.043 -> 1.0905 -> 1.1565 e-3,
  +15.65% from triple point to 200 degC; the millilitre rule (vf ~ 0.001 m3/kg = 1 L/kg)
  holds to 100 degC (1.043 L/kg) and bends past it.
- D-B14 the superheat volume climb at 0.1 MPa: v 1.6940 -> 2.172 (200 degC) = 1.282 (~1.28x).
- D-B15 counting census: 3 kg liquid + 1 kg vapour -> m = 4, x = 0.25, m_vap = 1 kg.

## Figures (>= 4 body, kind:'figure', self-contained SVG via builders therm3BFig1..N)
Palette: DLD SLATE census — const c3B = { ink:'#1e293b', mid:'#64748b', teal:'#059669',
tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb',
panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff',
paper:'#ffffff' } — HARD-CODED hexes ONLY; these 11 hexes are the WHOLE allowed census.
Font f3B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif". SVG laws: strokes >= 1.2 px;
text via therm3BTxt with white halo; minus U+2212 in figure text; NO caret ^ in SVG text
args (Unicode superscripts: m³, kg/m³, 10⁻³); labels match prose; no label overlaps.
Body figure plan:
  Fig1 The quality lever — the tie-line from vf (x = 0) to vg (x = 1), a state dot at
       x = 0.25, the lever arms (1-x) and x labelled, the two pure-state ends named.
  Fig2 The table family — four cards (T-based saturation, P-based saturation, superheated,
       compressed liquid) with the region each owns and the handshake between the first two.
  Fig3 The interpolation chord — two pinned rows, the chord, the true curve bending below,
       the interpolated point, the honest error arrow.
  Fig4 The region-test flowchart — a state in, three tests (T vs Tsat@P, v vs vf..vg,
       P vs Psat@T), three verdicts out (compressed / mixture / superheated).
  Fig5 The converging ladders — vf rising 1.000 -> 1.1565 (e-3) and vg falling 12.03 ->
       0.3928 against T, both heading for vc = 0.003155 at 373.95 degC.
Solution figures (>= 3, embedded in exercise figures arrays, builders prefixed r3B):
  r3BSolTank (L3Q2, the 0.5 m3 tank split: 0.496 m3 vapour over a 0.00365 m3 liquid layer),
  r3BSolDome (L2Q3, the 150 degC / v = 0.5 point beyond vg = 0.3928, x = 1.27 flag),
  r3BSolBars (L4Q1, the u/h closure bars: 813.2 = 788.2 + 25.0, with ufg = 2025.0),
  r3BSolChord (L5Q1, the 90 degC interpolation pair: 74.41 vs 70.183 and the straight vf).

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [2,4,0,1,2]:
  Q1 (answer 2): quality x is defined only for -> the saturated liquid-vapour mixture region
  Q2 (answer 4): water at 200 kPa and 150 degC -> superheated vapour, because 150 > Tsat = 120.23
  Q3 (answer 0): the 0.5 m3 / 4 kg tank at 200 kPa -> x = 0.140 (distractors 0.560, 0.859, 0.125, 1.27)
  Q4 (answer 1): h = hf + x*hfg at 200 kPa, x = 0.140 -> 813.2 kJ/kg (distractors 504.71, 2201.9, 2706.7, 104.92)
  Q5 (answer 2): the 90 degC Psat interpolation -> 74.41 kPa, ~6% above the true 70.183 —
        pressures curve above the chord (distractors 'exact', 70.183, 47.4, 101.42)
Every explain >= 40 chars, says why wrong options fail.

## Exercises (kind:'exercises' BLOCK; sets L1..L6 census 2/3/3/3/2/2 = 15)
Steps-array solutions (>= 2 lines, Cengage connectives) + terminal `answer`; >= 3 questions
carry figures arrays. Every number from the register.
  L1 (2): Q1 3 kg liquid + 1 kg vapour -> x = 0.25, m_vap = 1 kg; Q2 the millilitre rule:
      1 kg saturated liquid -> 1.003 L at 25 degC, 1.043 L at 100 degC.
  L2 (3): Q1 read the full 200 kPa A-5 row and verify hf + hfg ~ hg (2706.61 vs 2706.7);
      Q2 quality from v = 1.0 m3/kg at 100 degC -> x = 0.598, h ~ 1768 kJ/kg;
      Q3 the 150 degC / v = 0.5 trick -> x = 1.27 > 1 -> superheated [SOL FIG r3BSolDome].
  L3 (3): Q1 quality from h = 1500 kJ/kg at 200 kPa -> x = 0.452, v = 0.4009;
      Q2 the 0.5 m3 / 4 kg tank at 200 kPa -> x = 0.140, m_vap 0.560 kg, V_vap 0.496 m3,
      86% mass / 0.73% volume [SOL FIG r3BSolTank];
      Q3 the region tests at 200 kPa: T = 100 / 120.23 / 150 degC verdicts.
  L4 (3): Q1 the u/h closure on the tank state: h = 813.2, u = 788.2, P*v_avg = 25.0,
      ufg = 2025.0 [SOL FIG r3BSolBars];
      Q2 compressed liquid at 200 kPa, 80 degC: h ~ 334.91, correction 0.157 kJ/kg (0.05%);
      Q3 derive ufg = hfg - P*vfg = 2024.972 (~2025.0) and match ug - uf = 2025.06.
  L5 (2): Q1 the 90 degC interpolation contrast: Psat 74.41 vs 70.183 (+6.02%) and
      vf 1.03605e-3 vs 1.036e-3 (+0.005%) [SOL FIG r3BSolChord];
      Q2 the hfg fall (2256.5 -> 2113.7 -> 1939.8) plus the two-table handshake (99.63 / 101.42).
  L6 (2): Q1 the critical census (373.95 degC, 647.1 K, 22.064 MPa, vc 0.003155) and why
      quality dies at the top (vf = vg; vc/vf@200 degC = 2.73x);
      Q2 the dome-closing census: vg/vf 11900x at 50 degC -> 360x at 150 degC -> 1 at Tc.

## Hygiene gates the engine must check
(Same battery as the ch01 exemplars, adapted: quiz key [2,4,0,1,2]; namespace c3B/f3B/r3B/
therm3B only; no cross-seat tokens (c1A/c1B/c1C/f1A/f1B/f1C/therm1A/therm1B/therm1C/
therm3A/therm3C/c3A/c3C absent); no lone backslash TeX; U+2212 present in source; no caret
in therm3BTxt args; word count >= 6300; NO words field; exercises census 2/3/3/3/2/2 with
steps arrays; explains >= 40 chars; >= 4 body figures with >= 4 therm3BFig builders in
source; >= 3 solution-figure questions; captions never start with 'Figure'; >= 1 table
block and >= 1 roman list; >= 4 formula cards; >= 4 callouts incl. one exam callout;
>= 8 term pairs; >= 1 derivation.)
