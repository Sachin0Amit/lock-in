# SPEC tom502 — seat 5.2 'Tooth Terminology and Interference'
# slug: tom-tooth-terms-interference | id: tom502 | quiz key [1,1,2,0,4]
# Engine truth: scripts/pin_check_tm5.py (77 checks, 0 FAILURES).
# Palette/font family c502/f502. Word floor 6000. 6 body + 2 solution
# figures, code-computed SVG. STUDY-NEVER-REPRODUCE: the terminology
# structure is read-for-verification; every drawing and number OUR OWN.

## THE REGISTER (same SPUR-PAIR; the geometry seat)
m = 5 mm; φ = 20°; t = 20, T = 40; r = 50, R = 100 mm; a = 150 mm;
rb = 46.985, Rb = 93.969 mm; 20° full-depth addendum 1m = 5, dedendum
1.25m = 6.25 → rA = 55, RA = 105; roots 43.75 / 93.75; p = 15.708,
tooth thickness 7.854; pb = 14.761.
Contact ledger (full-depth): KP = 12.646, PL = 11.490, KL = 24.136 mm,
arc = 25.685 mm, ε = KL/pb = 1.635.
Stub variant: addendum 0.8m = 4, dedendum 1m = 5 → rA = 54, RA = 104;
KP = 10.360, PL = 9.516, ε = 1.347 (drop 0.289, still > 1).
Interference (geometry-derived): rack law t_min = 2A/sin²φ → 20° full
17.097 → 18; 14½° full 31.903 → 32; 20° stub 13.678 → 14; our pair
margins: KP ≤ PN = 34.202 (margin 21.556 mm), PL ≤ PM = 17.101 (margin
5.611 mm) — NO interference. Non-involute flank zones: r−rb = 3.015 mm
(pinion), R−Rb = 6.031 mm (wheel, the deeper zone).
Systems proportions (identity-checked): full-depth/14½° composite:
add 1m, ded 1.25m, working 2m, total 2.25m, thickness 1.5708m, clearance
0.25m, fillet 0.4m; stub: add 0.8m, ded 1m, working 1.6m, total 1.8m,
thickness 1.5708m, clearance 0.2m, fillet 0.4m.

## NARRATIVE ARC (8-10 blocks + lead)
1. LEAD: the gear tooth as a precision part — every millimetre of its
   profile is named, and the names are the design vocabulary. The two
   circles that matter most are not the ones you can see.
2. THE TERMINOLOGY REGISTER: pitch circle (the rolling-equivalent
   friction disc), pitch diameter; circular pitch p = πm = 15.708 mm (the
   arc allowance per tooth); module m = D/T = 5 mm (the SI master
   dollar — one number that sizes every radius); diametral pitch (the
   inch-world reciprocal); addendum 1m = 5 (the tip rise above the pitch
   circle), dedendum 1.25m = 6.25 (the root fall), clearance 0.25m
   (dedendum − addendum, the mating-tip breathing room), working depth
   2m, whole depth 2.25m, tooth thickness 7.854 mm (p/2), face vs flank
   (above/below the pitch circle), backlash (the deliberate thinning),
   top land, root fillet.
3. THE THREE SYSTEMS: 14½° composite (the B&S heritage), 14½° full-depth
   involute, 20° full-depth involute (our register's system), 20° stub
   (addendum 0.8m). The proportions table identity-checked (working = 2×
   addendum; total = working + clearance). Why 20° won: a bigger φ lifts
   the minimum tooth count down from 32 to 18 (the rack floor) and
   shortens the contact — the modern default. Why stub exists: undercut
   insurance at small tooth counts, paid in contact ratio (ε 1.635 →
   1.347 on our pair).
4. THE INTERFERENCE PROBLEM: the involute exists only OUTSIDE the base
   circle. The flank zone below the base circle (radial depth r − rb =
   3.015 mm on our pinion; 6.031 mm on the wheel — the deeper zone) is
   NOT involute. When the mating tip's contact would reach into that
   zone, the tip gouges the root — interference; the cutter's version is
   undercutting.
5. THE RACK FLOOR, DERIVED: pure triangle geometry → a ≤ r·sin²φ for the
   standard addendum → t_min = 2A/sin²φ. Engine-derived: 20° full →
   17.097 → 18; 14½° full → 31.903 → 32; 20° stub → 13.678 → 14. The
   KHK 17-floor honest note: 17 < 17.097, so 17 teeth undercut at 20°
   full depth — the floor quote is the continuous threshold.
6. OUR PAIR'S VERDICT: the tip-crossing limits KP ≤ PN = 34.202 mm and
   PL ≤ PM = 17.101 mm — our pair clears with margins 21.556 / 5.611 mm.
   No interference; 20/40 @ 20° full-depth is a clean pair. (The wheel
   is the greedy side: its margin is the thin one.)
7. THE REMEDY LANDSCAPE: more teeth (the floor law), a bigger φ (18 ←
   32), stub teeth (14), profile shift (the cutter offset that grows the
   effective tooth), larger centre distance — each with its price from
   the ledger.
8. THE CONTACT-RATIO COST ACCOUNT: ε full-depth 1.635 vs stub 1.347 on
   the same 20/40 pair — every remedy that shortens the tooth shortens
   the mesh window; both stay above the 1.2 design floor and the > 1
   continuity floor.
9. OBJECTIVES + TERMS recap (module, circular pitch, addendum, dedendum,
   clearance, working depth, interference, undercutting, stub, profile
   shift).

## FIGURES (6 body + 2 solution)
- f1 "the tooth anatomy": one tooth of our pinion drawn to scale (m = 5,
  r = 50) with every named feature pinned: pitch circle 50, addendum
  circle 55, root 43.75, thickness 7.854, backlash notch, fillet.
- f2 "the three systems side by side": the same 20-tooth pinion drawn in
  20° full-depth vs 20° stub (shorter tip, 4 mm) vs a 14½° flank angle —
  the visual comparison of the proportions table.
- f3 "the involute zone": the pinion with base circle 46.985 exposed, the
  non-involute band 3.015 mm shaded between pitch and base circles; the
  wheel's 6.031 mm band beside it.
- f4 "interference geometry": the line of action with tangent points at
  PM = 17.101 / PN = 34.202, the tip crossings K (12.646) and L (11.490)
  inside the window — margins labelled.
- f5 "the rack floor curve": t_min = 2/sin²φ computed over φ = 14.5° →
  25°, the 32/18/14-adjacent landmarks marked (stub curve at 0.8 addendum
  below it).
- f6 "the remedy ladder": the four remedies as a computed bar/step chart
  of their floor effect (18 full → 14 stub at 20°; the 14½° → 32 row).
- s1 (L4 flagship): the undercut tooth — a drawn tooth profile with the
  cutter path gouging the root below the base circle, the weakened root
  section shaded (computed proportions).
- s2 (L5/L6): our pair's clearance ledger — the mating tip at a − RA = 45
  mm from the pinion centre vs root 43.75 mm: the 1.25 mm breathing room
  drawn to scale.

## EXERCISES (15, L1..L6 census 3/3/3/3/2/1; steps-array solutions)
L1 recall (module definition; addendum/dedendum; which circle is
invisible-but-decisive). L2 register arithmetic (p = 15.708; thickness
7.854; clearance 1.25 mm; whole depth 11.25 mm = 2.25m). L3 systems
comparison (stub addendum 4 mm; working depth 1.6m = 8 mm; total 1.8m =
9 mm). L4 the rack floor (t_min at 20° full = 18; at 14½° = 32; stub 14;
the φ-lever). L5 our pair's margins (PN = 34.202 vs KP = 12.646 → 21.556
mm; PM = 17.101 vs PL = 11.490 → 5.611 mm). L6 capstone: the undercut
mechanics + the remedy decision (given a 12-tooth pinion at 20° full
depth, why it undercuts — 12 < 18 — and which remedy restores it).
Solution figures s1 on L4/L6, s2 on L5.

## QUIZ (5 items, key [1,1,2,0,4], explains ≥ 60 chars)
Cover: module/circular pitch relations, the three systems' addendum
coefficients, the rack-floor law, the interference zone location, the
stub trade.

## SOURCES ARRAY
khurmi-gupta-theory-of-machines-ch12 / khk-involute-gear-reference /
wikipedia-involute-gear / gate-2026-me-syllabus. Engine:
scripts/pin_check_tm5.py; SOURCE_LOG key eng-tm-ch05-ground.
