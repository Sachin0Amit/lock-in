# TM_CH05 REFERENCE EXTRACT — ENG RUN 45 (2026-12-26, the 13:35 IST fire)
# Theory of Machines ch.5 'Toothed Gearing' — the v9.2 amendment-9
# multi-book reference ground, banked BEFORE any prose (the bank-first law).
# Study-never-reproduce absolute: everything below is OUR OWN paraphrase of
# concepts/structures read for verification — no figure, example text,
# roster or number list is copied from any source; every number the lessons
# carry is engine-computed in scripts/pin_check_tm5.py from OUR OWN new
# SPUR-PAIR register (designed for this chapter; it carries the book's
# continuity ω = 20 rad s⁻¹ from the engine slider-crank / VALVE-CAM line).

## REF 1 — THE REAL BOOK (primary): Khurmi & Gupta, `Theory of Machines`
(R.S. Khurmi & J.K. Gupta, 14th ed., S. Chand; the downloaded working copy
`khurmi-tom.pdf` in this refs/ dir — 17,852,376 bytes, byte-size-identical
to the RUN 38/41/44 working copies; in this edition Toothed Gearing is
**chapter 12**, printed pp. 382+, read this pass; delete at unit completion
per the standing step-(2d) law). Structure read (our paraphrase of the arc):
- 12.1-12.3 the gear-drive case: friction wheels slip under load → teeth
  positive drive; advantages (positive, exact VR, compact, big powers,
  small centre distances, efficiency high) / disadvantages (make-cost,
  lubrication-at-speed, vibration and noise when errors ride the profile,
  no-not-quiet-at-distance).
- 12.4 classification: by shaft axis (parallel — spur/helical/herringbone;
  intersecting — bevel; skew — worm/hypoid/spiral), by rim shape, by the
  engagement manner (external vs internal vs rack-and-pinion).
- 12.5 TERMS: pitch circle (the rolling-equivalent friction disc), pitch
  diameter, circular pitch p = πD/T, diametral pitch P = T/D (per-unit-inch
  family), module m = D/T = 1/P (the SI bookkeeping dollar), addendum,
  dedendum, clearance, whole depth, working depth, tooth thickness
  (= p/2 at the pitch circle), face/flank, backlash, top land, root fillet.
- 12.6-12.7 THE LAW OF GEARING: the common normal at the point of contact
  must always pass through the pitch point (the fixed intersection of the
  line of centres); then ω1/ω2 stays constant. Conjugate profiles defined;
  conjugates are infinite (many pairs satisfy the law) — practice uses two:
  cycloidal and involute.
- 12.8 velocity of sliding at a contact point Q: vs = (ω1 ± ω2)·QP along
  the common tangent, QP = the contact point's distance from the pitch
  point; PLUS at external contact (pure roll at P, sliding grows toward
  the tips), MINUS for internal.
- 12.9-12.10 cycloidal teeth: face = epicycloid (rolling circle outside the
  pitch circle), flank = hypocycloid (inside); the rolling circles may be
  unequal per pair, but interchangeability demands equal rolling-circle
  diameters across the set; the common normal at contact passes through P
  by construction. Honest costs: exact interchange needs exact rolling
  circles; the profile is double-curved — hard to cut accurately.
- 12.11-12.12 involute teeth: the taut-string unwinding from the base
  circle traces the profile; the generating (pressure) line is the string
  itself; the line of action = common tangent to BOTH base circles; the
  obliquity/pressure angle φ is fixed for the pair (the involute's
  signature: the normal at every contact point IS the line of action, so
  the law of gearing holds at every centre distance); altering the centre
  distance changes φ and the working pressure geometry but NOT the velocity
  ratio (r_b = r·cosφ shifts, the ratio rides the base-circle radii).
- 12.13 the comparison: involute wins on interchangeability (one cutter per
  module+pressure angle cuts any tooth count), centre-distance tolerance,
  straight-flank rack cutting, and the constant direction of the
  pressure line; cycloidal wins historically on the small tooth counts and
  the convex-against-concave contact (lower Hertz stresses) — clocks keep it.
- 12.14-12.15 systems: 14½° composite (B&S), 14½° full-depth involute,
  20° full-depth involute, 20° stub involute; the standard proportions
  register (addendum/dedendum/working depth/total depth/tooth thickness
  1.5708m/clearance/fillet) read as the comparative table structure.
- 12.16-12.18 the contact ledger: path of approach KP = √(RA² − R²cos²φ) −
  R·sinφ; path of recess PL = √(rA² − r²cos²φ) − r·sinφ; path of contact
  KL = KP + PL; arc of contact = path of contact / cosφ; contact ratio
  (number of tooth pairs in mesh) = arc of contact / circular pitch = path
  of contact / (circular pitch × cosφ) = path of contact / base pitch.
- 12.19-12.22 INTERFERENCE: the involute contact must stay between the two
  base-circle tangent points N (pinion side) and M (wheel side); the
  limiting addendum radius O₁N = r·√(1 + (R/r)(R/r + 2)·sin²φ) (law of
  cosines on triangle O₁NP with PN = R·sinφ); the matching min-teeth
  formula t = 2·AP / [√(1 + (T/t)(T/t + 2)·sin²φ) − 1] with AP the
  addendum in module units × ... (the engine derives ALL of these from
  raw triangle geometry at double precision — never transcribed); the
  rack limit t_min = 2·a/(m·sin²φ) for a standard-addendum rack; the
  systems' minimum-teeth table (composite 12 / 14½° full 32 / 20° full 18 /
  20° stub 14) read as the rack-limit column; undercutting = the cutter
  gouging the root when the tooth is thinner than the interference limit
  demands; remedies (bigger φ, stub teeth, profile shift, more teeth,
  larger centre distance).
- Their worked-example STRUCTURE read (single-reduction 120 kW pair, the
  arc-of-contact 1.75×cp probe, the min-teeth-for-ratio 3:1 back-solve) —
  their numbers are theirs; ours ride the SPUR-PAIR register in
  pin_check_tm5.py.

## REF 2 (INTERNET, real industry reference): KHK Gear Technical Reference,
`Involute Gear Profile` page, https://khkgears.net/new/gear_knowledge/
gear_technical_reference/involute_gear_profile.html — live-fetched
2026-12-26: the involute definition (point on a line rolling without slip
on the base circle), the line of contact/line of action as the common
tangent of the two base circles, inv α = tan α − α (α in rad), base pitch
pb = πm·cos α, transverse contact ratio εα = path of contact / base pitch,
m = 25.4/P, and the 17-tooth no-undercut floor at 20° (the profile-shift
remedy named). Corroborates REF 1's 12.16-12.18/12.19-12.22 laws.

## REF 3 (INTERNET, open encyclopaedia): Wikipedia, `Involute gear`,
https://en.wikipedia.org/wiki/Involute_gear — live-fetched 2026-12-26:
contact between a pair of involute teeth is at a single point; the tangent
at any point of the profile is perpendicular to the generating line; the
force line follows the generating line (tangent to both base circles = the
line of action); "the gears obey the fundamental law of gearing: the
angular velocity ratio between two gears of a gearset must remain constant
throughout the mesh" — the law quoted-for-corroboration; cycloidal gearing
kept for clocks (the specialty niche), involute the modern standard.

## THE CARRIED REGISTERS (continuity, all OUR OWN):
- The engine slider-crank line has carried ω = 20 rad s⁻¹ since ch.2/3; the
  VALVE-CAM register (ch.4) reused it. Ch.5's SPUR-PAIR register steps the
  same 20 rad s⁻¹ onto the gear shaft: a single-reduction spur pair off the
  same engine train, pinion 20 teeth @ 20 rad s⁻¹, wheel 40 teeth, module
  5 mm, φ = 20°, standard 20° full-depth proportions (addendum 1m,
  dedendum 1.25m). All radii/rates/contacts/interference numbers are
  engine-computed in scripts/pin_check_tm5.py at double precision.
