# MECH CH.9 'WORK, ENERGY AND IMPULSE-MOMENTUM' — MASTER PLAN + SEAT SPECS (ENG RUN 16 banked ground)

The honored fire (ENG RUN 16, 2026-12-15, the 13:35 IST slot) opens ch.9 WHOLE
per the pointer: TWO planned lessons, NO unit-review line in the registry.
The verify-first engine `scripts/pin_check_mech9.py` is 148-pins GREEN
(banked this run, before any prose). Authoring wave: ONE agent per lesson on
the specs below; orchestrator-writes on any empty response (the 8-for-8
degraded-gateway precedent, runs 12/13/14/15 + anatomy-22); assemble per
`scripts/assemble_eng8.py`'s pattern (adapt: const names c91/c92, helper
families mech9A/mech9B disjoint; section consts named per part; Block[]
annotations; book.ts swap: import chapter9, planned object replaced, status
'complete', plannedLessons folded out).

## Ground (SOURCE_LOG eng-mech-ch09-ground, 2026-12-15)
- NCERT class XI keph105 'Work, Energy and Power' (REAL BOOK, docs/research/
  mech-ch09-wip/keph105.pdf + .txt, 11,239 words extracted): W = F·d with the
  θ register, the WE theorem derived as the integral of N2 (dK = F dx, Kf − Ki
  = W), work as the area under the F-x curve (the trapezoid ledger of the
  tired-woman register re-created OUR OWN way in 9.1's W3), spring V_e = ½kx²
  from the integral, gravitational V_g = mgh, conservation K + V = const when
  only conservative forces act, the collision/impact census (the e register).
- The Hibbeler Dynamics ch.14/18 registers (particle work-energy ch.14,
  rigid-body work-energy ch.18, impulse-momentum ch.15/19) — the three-engine
  formulation census the GATE register names, carried by the UW ME230
  week-plan skeleton already banked for ch.8 (mech-ch08-wip/
  week7-planar-kinetics.pdf) and by the aerostudents B&J 12e register.
- The library's own continuity ties (the BOOK-THEORY of our own shelf):
  8.1's W4 rod release PREVIEWED the vertical ω = √(3g/L) via the
  acceleration route with the comment "energy preview" — 9.1's W6 DELIVERS
  that number via the energy route (ω = 4.952272 rad s⁻¹, both routes);
  8.2's clay capture (L conserved 1.5, K not) — 9.2's W5 prices a new
  capture honestly (the inelastic loss −3.7385 J); 8.2's brake backread —
  9.2's W3 reads the stop TIME and the swept ANGLE (187.5 rad) the
  impulse route makes trivial.

## FORMAT (from the shipped ch.8 — verify-eng-mech-ch08.ts is the gate list)
- File skeleton per part: DLD slate const (c91/c92, value-identical to the
  DLD slate exactly as c81/c82), helper family mech9A (seat 9.1) / mech9B
  (seat 9.2), disjoint from every earlier family; openingBlocks/sec1..6Blocks/
  termsBlocks/formulaBlocks/quizBlocks/exerciseBlocks; lesson consts
  lessonMech901/lessonMech902 with ids 'mech-work-energy-engine' (9.1) and
  'mech-impulse-momentum' (9.2), numbers '9.1'/'9.2', prereqs:
  9.1 → ['mech-kinetic-diagram-free-body', 'mech-potential-energy-reading'],
  9.2 → ['mech-angular-momentum-gyroscopic-glimpse', 'mech-kinetic-diagram-free-body'];
  sources carry BOTH real books (ncert-keph105-work-energy-power + the
  hibbeler/beer-johnston registers the earlier seats used).
- 6 body figures (mech9AF1..F6 / mech9BF1..BF6) + ≥2 solution figures per
  seat; every figure code-computed SVG on the 740-wide viewBox, aria-label,
  palette-only colors, dark-safe, P17 detector 0 issues (the RUN 15 debt
  proves the detector is the binding gate — build label clearance IN from
  the start: every text ≥9.5 units, badges ≥10.5 with dark-ink-on-light-disc
  + ring, no text over any shape/line/arc, no self-halo).
- Quiz 5 questions × 5 options, explains ≥60 chars, keys PINNED by the
  engine: 9.1 → [0,0,4,3,2], 9.2 → [0,1,0,3,4] (pairwise distinct, disjoint
  from all 23 banked keys of chs 1-8, spread ≥ 3, within-key variety).
- Exercises 13 per seat (L1:3, L2:3, L3:2, L4:2, L5:2, L6:1), every number
  from the engine's roster at the pinned rounding; Cengage-voice; each
  solution block ends with the 'pin-check' line naming the engine pin.
- Word floor 6,000 counted words per lesson (countLessonWords).
- Amendment-15 caret law: no caret notation outside $...$ anywhere;
  amendment-16 numbering-visibility law: badges/pills per §12 floors.

## SEAT 9.1 — 'The Work-Energy Engine' (part-mech901.ts)
Sections: (1) why a scalar engine — the F-x integral W = ∫F·ds, the constant-
force read W = F·s·cosθ (W1: 80 N × 12 m × cos35° = 786.3856 J, the zero-work
census: N and mg do nothing horizontally), the sign ledger; (2) the special
works: gravity mgh, spring ½kx² derived from the integral, couple W = M·θ
(W5's flywheel: 15 N·m over 4 rev = 376.991 J); (3) the kinetic census:
K = ½mv², K = ½I_Gω², rolling K = ½mv²(1 + I/(mR²)) with the translation/
rotation split priced (the L4-2 register: 282.528 + 141.264 = 423.792 = mgh);
(4) the WE theorem derived (dK = F dx from N2 — the keph105 derivation re-
voiced OUR OWN way) and read as a ledger (W2: the 1200 kg car, K = 240,000 J,
s = K/f = 66.6667 m; the reverse read f = 4800 N for s = 50 m); (5) variable
forces as areas (W3: the 90→30 N trapezoid − 20 N friction → ΔK = 600 J →
v = 6.9282 m s⁻¹; the honest note that Newton needs the instantaneous history
while energy only asks the endpoints); (6) conservation with potential
energy (V_g = mgh, V_e = ½kx², K1 + V1 = K2 + V2; W4's spring swap 16 J →
x = 0.282843 m; W6 THE TIE-BACK: the rod falls to vertical at
ω = √(3g/L) = 4.952272 rad s⁻¹ — the number 8.1's W4 previewed — with the
parallel-axis split K = 26.487 + 8.829 = 35.316 J = mgL/2); close on the
formulation census: when the energy engine is the honest tool (velocity-vs-
position questions, no time wanted, one scalar equation instead of the force
rows) — the L6-1 monster (the crest read: N = 0 needs v² = gR, the energy
route hands h = 1.5R = 3.3 m and v_top = 4.6456 m s⁻¹ in two lines).
Figure plan: F1 the angled-force work with the s·cosθ lever (W1), F2 the
braking ledger (W2, the K→distance bar), F3 the trapezoid area (W3), F4 the
spring swap with the K↔V_e bar pair (W4), F5 the flywheel M·θ wheel (W5),
F6 the rod-fall energy ledger with the vertical-ω badge (W6, the tie-back
framed as "the promise 8.1 made"); solution figures: L3-1's trapezoid
variant worked graphically, L5-1's rod swing with the energy ledger.

## SEAT 9.2 — 'Linear and Angular Impulse-Momentum' (part-mech902.ts)
Sections: (1) impulse J = ∫F dt and the linear impulse-momentum theorem
J = m·Δv (W1: the 0.16 kg ball stopped in 0.15 s → J = 4 N·s, F_avg =
26.6667 N; the average-force read as the rectangle equal to the pulse area);
(2) the pulse ledger with a REAL F(t) (W2: F = 60t ramp, J = triangle area
= 120 N·s → v = 3 m s⁻¹; area under the F-t curve IS the momentum change);
(3) the angular impulse-momentum ∫M dt = ΔH_G (W3 THE TIE-BACK: the 2.5
kg·m² flywheel at ω = 30 under a 6 N·m brake stops in t = 12.5 s, sweeping
θ = 187.5 rad = ωt/2 — the ramp-area read 8.2's backread hinted at; the
H^2/(2MI) identity verified); (4) conservation of linear momentum (W4: the
120/80 cart pair at 3.0 separates to 1.8/4.8 — p = 600 N·s before and
after, the spring's 216 J release honestly priced as the KE rise);
(5) conservation of angular momentum (W5 THE SECOND TIE-BACK: the 1.2
kg·m² disc at ω = 9 captures 0.4 kg clay at r = 0.5 → ω = 10.8/1.3 =
8.30769 rad s⁻¹, the capture's inelastic loss −3.7385 J priced — the same
audit ritual 8.2 taught, now with the impulse route); (6) impact
preliminaries: direct central impact, the e register e = (v_sep)/(v_appr)
(W6: the drop-rebound e = √(h1/h0) = 0.8 with v_in = 6.2642, v_out =
5.0113; the two-body ledger 2 kg at 5 on 3 kg at rest, e = 0.5 → 0.5 and
3.0 m s⁻¹ with the 11.25 J loss ledger; elastic/plastic named); close on
the formulation census: impulse is the honest engine when the force HISTORY
is unknowable (collisions) or the force is a given time function — the L6-1
hammer-pile monster: energy for the fall (5.4249 m s⁻¹), impulse for the
instant, work-resistance R = mgh/s = 49,050 N for the drive — three
engines, one problem, each priced where it is honest.
Figure plan: F1 the impulse pulse area = Δp (W1), F2 the F = 60t ramp with
the triangle area (W2), F3 the brake ramp ω(t) with the stop read (W3),
F4 the two-cart separation ledger (W4), F5 the turntable capture with the
H ledger (W5), F6 the impact rebound ladder + the two-body before/after
(W6); solution figures: L4-1's turntable variant, L5-2's two-body impact
before/after bar.
