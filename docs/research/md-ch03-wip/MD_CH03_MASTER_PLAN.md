# MD_CH03_MASTER_PLAN — machine-design ch.3 'Fatigue and the S-N Diagram' (ENG RUN 56)

Owner: ENG lane, job 551676, the 2026-12-31 01:35 IST fire. Whole-chapter cadence:
the 3 planned lessons, one seat each, chapter closed COMPLETE this run (the
35-minute law absolute).

## The seats

| seat | lesson id | number | title | key |
| --- | --- | --- | --- | --- |
| md301 | md-endurance-limit-modifiers | 3.1 | The Endurance Limit and Its Modifiers | [4,0,4,3,2] |
| md302 | md-goodman-soderberg-gerber | 3.2 | Goodman, Soderberg, Gerber | [2,4,3,4,1] |
| md303 | md-miners-rule-cumulative | 3.3 | Cumulative Damage by Miner's Rule | [4,4,2,0,3] |

Prereq chain: `md-stress-concentration-design` (ch.2's close) -> 3.1 -> 3.2 -> 3.3.
Sources keys (see SOURCE_LOG): eng-md-ch3-shigley-ch7 (REAL BOOK, the EXACT live
7.1-7.17 register via the LoC ECIP TOC), eng-md-ch3-marin-web (the six Marin
factors + the machined a/b constants + the reliability table), eng-md-ch3-lines-web
(the Haigh diagram, Goodman/Soderberg/Gerber geometry), eng-md-ch3-miner-web
(Wöhler 1860-1870, Basquin 1910, Palmgren 1924, Miner 1945, sum n/N = 1),
gate-2026-me-syllabus.

## The registers (ALL pinned by scripts/pin_check_md3.py — 83/83 ALL GREEN pre-prose)

- **M13 the witness steel + the S-N diagram:** hot-rolled bar, S_ut = 600 MPa
  declared, S_y = 380 MPa declared (Soderberg's anchor); Se' = 0.5·S_ut =
  300 EXACT; the 10^3 anchor S_f = 0.9·S_ut = 540 EXACT; the knee at 10^6
  (below Se the part never quits); the Basquin log-log line from (10^3, 540)
  to (10^6, Se); slope b = log10(Se/540)/3 = -0.150714; the amplitude whose
  life is EXACTLY 10^4 is 381.662454 (quoted 381.662), EXACTLY 10^5 is
  269.752276 (quoted 269.752); life at amplitude 300 MPa = 49402.72 cycles.
- **M14 the Marin census (the funnel):** ka surface machined = 4.51·S_ut^-0.265
  = 0.827878; hot-rolled = 2.70·S_ut^-0.265 = 0.495626; forged = 0.755·S_ut^-0.265
  = 0.138592 (polished ceiling 1.0 EXACT); kb size = 1.24·32^-0.107 = 0.855797
  on the witness d = 32 mm (band 2.79-51 mm); kc load: bending 1 EXACT,
  axial 0.85 declared, torsion 0.59 declared; kd room temperature 1 EXACT;
  ke reliability 0.897 at 90%, 0.814 at 99% (declared table values);
  Se = ka·kb·kc·kd·ke·Se' = 190.656140; the funnel ratio Se/Se' = 0.635520.
- **M15 the fluctuating vocabulary + the three lines:** cycle W (sigma_max 350,
  sigma_min -50): sigma_m = 150 EXACT, sigma_a = 200 EXACT, R = -50/350 =
  -0.142857, A = 200/150 = 1.333333; the zoo (fully reversed sigma_m 0 / R -1;
  released sigma_m = sigma_a, R = 0; static sigma_a 0 / R = +1; any 0-to-max
  cycle A = 1 EXACT). On W with Se 190.656140: Goodman n = 0.769818,
  Soderberg n = 0.692643, Gerber n = 0.904533 — ALL THREE FAIL (n < 1), the
  ordering law n_S < n_G < n_Ger priced. Load-line intersect: sigma_m* =
  115.472644, sigma_a* = 153.963526, and n along the load line = sigma_m*/150
  = n_Goodman (the geometry-behind-n identity). The honest de-rate: the whole
  cycle scaled by 0.6 -> (210, -30): sigma_m = 90 EXACT, sigma_a = 120 EXACT;
  Goodman n = 1.283029, Soderberg n = 1.154405, Gerber n = 1.507556 — SAFE on
  all three, ordering law holds; Goodman n scales as 1/t (0.769818/0.6 =
  1.283029); the Soderberg-Goodman gap = sigma_m·(1/S_y - 1/S_ut) = 0.086842;
  yield line: de-rated peak 210 < S_y = 380 (cycle W peak 350 < 380 raw but
  the local Kf peak does not hold).
- **M16a fatigue feels every notch (the ch.2 carry priced):** q = 0.9 on the
  carried Kt = 3 hole -> Kf = 1 + 0.9·2 = 2.8 EXACT; local state on the de-rated
  cycle: sigma_a = 2.8·120 = 336 EXACT, sigma_m = 2.8·90 = 252 EXACT; Goodman n
  through the notch = 0.458225; THE LAW: the notch divides the margin by Kf —
  n_local = n_free/Kf EXACT (1.283029/2.8 = 0.458225); the hole eats the whole
  margin; the responses named (bigger fillet radius -> q drops, remove the
  notch, upsize the section).
- **M16b Miner's rule on OUR spectrum:** block A amplitude 540 (N = 10^3 EXACT
  anchor), n = 300 -> damage 0.3 EXACT; block B amplitude 381.662 (N = 10^4
  EXACT by construction), n = 3,000 -> 0.3 EXACT; block C amplitude 269.752
  (N = 10^5 EXACT by construction), n = 20,000 -> 0.2 EXACT; Miner sum
  M = 0.3 + 0.3 + 0.2 = 0.8 EXACT, reserve 0.2 EXACT — the schedule survives.
  The over-schedule: n = 300 / 4,000 / 60,000 -> 0.3 + 0.4 + 0.6 = 1.3 EXACT —
  quits before the schedule completes (first-passage at M = 1). The free lunch:
  a fourth block at amplitude 180 < Se runs 500,000 cycles and adds ZERO
  damage (the knee law priced). History: Wöhler 1860-1870 railroad axles
  (the endurance limit named there), Basquin 1910 log-log, Palmgren 1924,
  Miner 1945, the design criterion sum n_i/N_i = 1, and the honesty note
  (sequence effects ignored; overload first stretches, underload first
  shortens).
- **Quiz keys** (probe_md3_keys.py, free vs the FRESH LIVE census 1,196
  lessons / 844 distinct keys dumped 2026-12-30T20:13:44.728Z, disjoint from
  the md ch.1 + ch.2 banks + the carried tm keys, pairwise spreads 5/4/4):
  md301 [4,0,4,3,2] / md302 [2,4,3,4,1] / md303 [4,4,2,0,3].

## Word floors + hard laws (identical to ch.1/ch.2's runs)
>= 6,000 counted words per lesson; exercise census 3/3/3/3/2/1; quiz 5x5 vs the
seated contract; >= 6 body + >= 2 solution figures per lesson; helper families
mdJ (seat 3.1, palette c742), mdK (seat 3.2, palette c752), mdL (seat 3.3,
palette c762); no `^` anywhere; no `$` in any text field; unicode superscripts
(10³..10⁶, ²) the sanctioned power convention; aria on every svg;
amendment-16 zero-overlap discipline (labels on plates or haloed, never on
strokes; fontSize >= 9.5; in-viewBox); svg text carries no LaTeX commands;
born ELI5 with the formal-callout + 'In five-year-old words:' gloss anchors and
the Sol./Now,/So,/Hence staircase kept.

## Assembly + gates (the RUN 55 method, the recycle law carried)
scripts/assemble_md3.py builds ch-03.ts from part-md301/302/303.ts and seats
chapter3 in book.ts (planned ch.3 object replaced; STATUS -> chs 1-3 COMPLETE).
scripts/verify-md-ch03.ts (the verify-md-ch02 pattern) + tsconfig.md-ch03.json.
Gate order: pin -> verifier -> scoped tsc -> eslint -> KILL THE SERVER FLEET ->
lib:pack +3 -> lib:check -> BUILD (2560 cap) -> e2e-md3.sh (3 seats x 3 modes +
the audit) -> VLM sample -> ledgers (both twins) -> pointer -> RUN 57 -> push +
ls-remote. EVERY lane script force-added at the run-end commit (the recycle law
born at RUN 55).
