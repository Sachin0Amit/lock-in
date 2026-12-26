# TM_CH05 MASTER PLAN — ENG RUN 45 (2026-12-26, the 13:35 IST fire)

Theory of Machines **ch.5 'Toothed Gearing'** — WHOLE-CHAPTER OPEN + CLOSE
per the whole-chapter cadence: 3 planned lessons from book.ts
('The Law of Gearing and the Involute', 'Tooth Terminology and
Interference', 'Velocity Ratio Bookkeeping'), one authoring agent per
lesson (orchestrator direct-write fallback per the RUN 41/42/43/44 wave
law), the chapter closed COMPLETE in this single run.

## THE REGISTER (OUR OWN — engine truth: scripts/pin_check_tm5.py, 77 checks, 0 FAILURES)

**SPUR-PAIR register** (designed for this chapter; carries the engine
line's ω = 20 rad s⁻¹ from ch.2/3/4): a single-reduction spur pair off the
same engine train —

- pinion **20 teeth** @ **ω₁ = 20 rad s⁻¹** (190.986 rpm), module **m = 5 mm**,
  pressure angle **φ = 20°**
- wheel **40 teeth**, so ω₂ = 10 rad s⁻¹ (95.493 rpm), VR = T/t = 2 exactly
- r = 50 mm, R = 100 mm, a = r+R = 150 mm
- base circles rb = 46.985 mm, Rb = 93.969 mm (r·cosφ, R·cosφ)
- 20° full-depth proportions: addendum 1m = 5, dedendum 1.25m = 6.25 →
  addendum circles 55 / 105 mm; roots 43.75 / 93.75 mm
- circular pitch p = πm = 15.708 mm; tooth thickness 7.854 mm (1.5708m);
  base pitch pb = πm·cosφ = 14.761 mm
- inv 20° = tan φ − φ = 0.014904 (rad); inv 14.5° = 0.005545
- line of action NM = a·sinφ = 51.303 mm; PN = R·sinφ = 34.202 mm (wheel
  side), PM = r·sinφ = 17.101 mm (pinion side); NM = PN+PM identity green
- pitch-line velocity v = ω₁·r = 1.0 m/s exactly
- centre-distance insensitivity: VR rides the base-circle radii (identity
  green at a 6% centre-distance stretch)

**Contact ledger (full-depth):** KP = 12.646 mm (approach), PL = 11.490 mm
(recess), KL = 24.136 mm, arc of contact = KL/cosφ = 25.685 mm,
**ε = KL/pb = 1.635** (healthy 1.2–2.0 band). **Stub variant (0.8m):**
KP 10.360, PL 9.516, ε = 1.347 — a 0.289 drop, still > 1.

**Sliding velocity ledger:** vs = (ω₁+ω₂)·QP = 30·QP; zero at the pitch
point, linear both legs; 0.379 m/s at engagement start K, 0.344 m/s at
disengage L (K > L — the approach tip slides faster).

**Interference (derived from raw triangle geometry, never transcribed):**
- rack law t_min = 2A/sin²φ: 20° full → 17.097 → **18 teeth**; 14½° full →
  31.903 → **32**; 20° stub (A=0.8) → 13.678 → **14** — the three table
  rows reproduced; KHK's 17-floor consistent (17 < 17.097 undercuts)
- our pair clears both limits: KP ≤ PN with margin **21.556 mm**, PL ≤ PM
  with margin **5.611 mm** → NO interference in the 20/40 @ 20° pair
- non-involute flank zones: r − rb = 3.015 mm (pinion), R − Rb = 6.031 mm
  (wheel — the deeper zone)

**Systems proportions (all engine-checked identities):**
| system | add | ded | working | total | thickness | clearance | fillet |
|---|---|---|---|---|---|---|---|
| 14½° full / 20° full | 1m | 1.25m | 2m | 2.25m | 1.5708m | 0.25m | 0.4m |
| 20° stub | 0.8m | 1m | 1.6m | 1.8m | 1.5708m | 0.2m | 0.4m |

**Bookkeeping glance (lossless):** torque ratio 2:1 at constant power —
P = ω·T balances exactly (engine identity green).

## THE SEATS

| seat | id | slug | title | key | words floor | figures |
|---|---|---|---|---|---|---|
| 5.1 | tom501 | tom-gearing-law-involute | The Law of Gearing and the Involute | [0,2,4,3,3] | 6000 | 6 body + 2 solution |
| 5.2 | tom502 | tom-tooth-terms-interference | Tooth Terminology and Interference | [1,1,2,0,4] | 6000 | 6 body + 2 solution |
| 5.3 | tom503 | tom-velocity-ratio-bookkeeping | Velocity Ratio Bookkeeping | [4,0,1,4,2] | 6000 | 6 body + 2 solution |

Keys seated FREE by probe_tm5_keys.py vs the FRESH LIVE census
(1139 lessons / 797 distinct — grown by exactly ch.4's three banked
seats): pairwise spread 5/5/5, zero collisions vs LIVE census and the
14-key tm bank. Every lesson ≥ 6000 counted words; exercise census
3/3/3/3/2/1-ish L1..L6 15 exercises (never thinner than ch.4's
censuses); every exercise solution carries a solution figure where one
aids understanding (2 per lesson minimum by the figure floor).

## REFERENCE GROUND

SOURCE_LOG key **eng-tm-ch05-ground** (three refs): REF 1 the real book
Khurmi & Gupta 14e ch.12 'Toothed Gearing' pp. 382+ (working copy
refs/khurmi-tom.pdf, 17,852,376 bytes byte-identical to the RUN 38/41/44
copies; untracked, delete at unit completion); REF 2 KHK Gear Technical
Reference involute page (live-fetched); REF 3 Wikipedia Involute gear
(live-fetched; METU OCW probed — no gearing section, negative logged).
Full extract: refs/REFERENCE_EXTRACT.md. STUDY-NEVER-REPRODUCE absolute:
structure read for verification; every figure/register/exercise OUR OWN
from the SPUR-PAIR register.

## THE SHIP CHAIN

part-tom501/2/3.ts banked here → the swarm (staged; direct-write
fallback) → assemble_tm5.py → ch-05.ts + book.ts swap (status complete,
plannedLessons folded) → verify-tm-ch05.ts grown to 3 seats → the SVG
audit → e2e-tm5 → gates (scoped tsc tsconfig.tm-ch05.json / eslint /
lib:pack +3 / BUILD / routes 200×3) → ledgers + push per chapter close.
The 35-minute law stays absolute.
