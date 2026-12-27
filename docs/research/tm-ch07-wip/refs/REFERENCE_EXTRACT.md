# REFERENCE_EXTRACT.md — tm ch.7 ground (ENG RUN 47, reference-scan-first)

## eng-tm-ch07-governor-chapter (the real-book-class chapter ground)
- Source: https://rskr.irimee.in/sites/default/files/TOM_Ch_6_Governor.pdf
  (18 pp, fetched live 2026-12-27, 709,515 bytes; transcribed /tmp/tm7-refs/gov.txt).
- Structure: 6.1 intro (the flywheel/governor division anchor: the flywheel does not
  control mean speed, the governor has no influence over cyclic fluctuations but
  controls the mean speed); 6.2 classification (centrifugal vs inertia); 6.3 gravity
  family (Watt — the h-N graph, sensitiveness collapse at speed; Porter — the
  half-governor equilibrium construction); 6.4 spring family (Hartnell — bell cranks,
  rollers, spring around the spindle); 6.5 effort & power (the c-factor construction:
  speed N → (1+c)N, the sleeve-load shift IS the effort; power = effort ×
  displacement); 6.6 characteristics (sensitiveness = the range/mean ratio, the
  smaller the ratio the more sensitive; isochronism = equilibrium speed constant for
  all radii in the working range; hunting = the over-sensitive continuous
  fluctuation); 6.7 controlling force (F = m·ω²r; F/r ∝ N²; the straight line
  F = ar+b / ar / ar−b — the intercept sign decides unstable / isochronous / stable);
  6.8 insensitiveness (friction at the sleeve).
- STUDY-NEVER-REPRODUCE: arc anchors + definitions only; every number in the seats is
  OUR register (pin_check_tm7.py 68/68).

## roymech-flywheel (the flywheel pole)
- Source: https://roymech.org/Useful_Tables/Cams_Springs/Flywheels.html (live-fetched
  2026-12-27 via curl).
- Anchors: E = I·ω²/2 with I = M·k²; the FES application census (presses/shears,
  IC/steam engines, transport, UPS/renewables); the sizing pipeline (speed range
  ωmin..ωmax against the energy range Emin..Emax); rotating-ring stresses.
- STUDY-NEVER-REPRODUCE: the pipeline and definitions only.

## testbook-flywheel-governors-formulas (the exam register)
- Source: https://testbook.com/prep/wp-content/uploads/2026/10/flywheel-and-governors-
  formulas-engineering-cheatsheet.pdf (2 pp, fetched live 2026-12-27).
- Anchors: the flywheel-vs-governor master distinction; work/cycle = T_mean·θ_cycle
  (2π two-stroke, 4π four-stroke); P = T_mean·ω; ΔE = the max area above/below the
  mean line; C_E = ΔE/work-per-cycle; C_s = (ω1−ω2)/ω_mean = 2(ω1−ω2)/(ω1+ω2);
  ΔE = I·ω̄²·C_s = m·k²·ω̄²·C_s; typical C_s 0.002-0.05 alternators, 0.05 machine
  tools, 0.1-0.2 punch presses; Watt h = 895/N² (60-80 rpm only, insensitive at
  speed); Porter N² = (895/h)·(m+M(1+q)/2)/m, friction ±F/g on M; Proell
  N² = (895/h)·(a/e)·(m+M)/m; Hartnell s = 2(a/b)²·ΔFc/Δr, the 200-500 rpm class;
  effort = the mean sleeve force for the 1% change; power = effort × lift.
- The 895 constant is the textbook's rounded convention; OUR register carries
  g·3600/(4π²) = 894.565 with g = 9.81 exactly (stated honestly in prose).

## GATE 2026 ME + the book.ts poles (carried)
- ENGINEERING_TOC_SURVEY.md: the 'flywheels and governors' block of the GATE ME
  dynamics syllabus; Khurmi & Gupta + Rattan named as the chapter poles in book.ts.
  No new fetch needed (survey banked).
