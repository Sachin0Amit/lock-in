# GEO CH11 MASTER PLAN — "Proof's Edge: the Parallel Postulate" (book 5, GEOMETRY)

**Status:** banked by MATHS RUN 145 (2026-12-04) — the reference ground the three lessons'
`sources: ['geo-ch11-master-plan']` key names. The RUN 143 agent reports died with them;
every historical/sourced claim below was RE-VERIFIED against fresh web sources this run
(see SOURCE_LOG row `geo-ch11-master-plan`), then the three staged parts were validated
ALL GREEN by their engines (v-geo111 117/0, v-geo112 120/0, v-geo113 114/0 — RUN 144).

## The chapter spine (three seats)

| Seat | Lesson | id | Quiz key | Prereqs |
|---|---|---|---|---|
| 11.1 | Equivalent Forms of the Parallel Postulate | geo-equivalent-forms-of-the-parallel-postulate | 40213 | geo-parallel-lines-and-the-fifth-postulate, geo-angle-sum-of-a-triangle-and-its-consequences, geo-axioms-theorems-and-the-shape-of-a-proof |
| 11.2 | Hilbert's Axioms: the Full Rulebook | geo-hilberts-axioms-the-full-rulebook | 12043 | geo-euclids-five-postulates-the-rules-of-the-game, geo-axioms-theorems-and-the-shape-of-a-proof, geo-parallel-lines-and-the-fifth-postulate |
| 11.3 | The Non-Euclidean Door: when Parallel Lines Misbehave | geo-the-non-euclidean-door-when-parallel-lines-misbehave | 34102 | geo-parallel-lines-and-the-fifth-postulate, geo-cross-sections-and-solids-of-revolution, geo-half-angle-and-solid-angle-at-the-vertex |

Equation tags run through the chapter: 11.1/11.2 (seat 111), 11.3/11.4 (seat 112), 11.5/11.6 (seat 113).

## VERIFIED FACT SHEET (every claim a lesson prints, checked 2026-12-04)

### The Hilbert rulebook (seat 112 — the census is byte-pinned)

- **The Townsend (1902, Open Court, translator E. J. Townsend; authorized by Hilbert; Gutenberg
  eBook #17384) presents the five groups in THIS order** — verified verbatim from the book's own
  CONTENTS: §2 Group I: Axioms of connection · §3 Group II: Axioms of Order · §5 **Group III:
  Axiom of Parallels (Euclid's axiom)** · §6 Group IV: Axioms of congruence · §8 Group V: Axiom
  of Continuity (Archimedes's axiom). The German-first-edition order (III = congruence, IV =
  parallels) that modern textbooks print is the "modern regrouping" the lesson reconciles —
  the ENGLISH 1902 printing carries III = parallels, IV = congruence, exactly as the lesson's
  census prints. (Sources: the Townsend CONTENTS transcription; Sossinsky's Geometries overview
  listing "III. Axiom of parallels. IV. Axioms of congruence"; the independence-lecture
  transcription "I, 1-7. Axioms of connection. II, 1-5 Axioms of order. III. Axioms of parallels
  (Euclid's axiom). IV, 1-6 Axioms of congruence".)
- **The census 7 + 5 + 1 + 6 + 1 = 20 numbered axioms** (I.1–I.7 connection; II.1–II.5 order with
  Pasch at II.5; III one parallel axiom; IV.1–IV.6 congruence; V one continuity axiom —
  Archimedean) — the Townsend-era numbering; "I, 7. Upon every straight line there exist at
  least two points" confirmed in the University of Michigan scan of the book.
- **The axiom of completeness appears as a REMARK, not a numbered axiom, in that printing** —
  Hilbert added V.2 (completeness) in the FRENCH translation (1900); the authorized English
  Townsend translation incorporated the French changes and is "considered to be a translation of
  the 2nd edition"; the German text proper carried V.2 from the second edition. Counting the
  remark: 21. Hilbert's own closing sentence, verified verbatim: "However, in what is to follow,
  no use will be made of the 'axiom of completeness'." (Sources: Wikipedia "Hilbert's axioms"
  history section; Pogonowski, Extremal axioms, 2019, quoting Hilbert 1950 pp. 15–16; Baldwin,
  Archimedes–Descartes–Hilbert–Tarski, 2017.)
- **E. H. Moore (1902), "On the projective axioms of geometry", Trans. AMS 3, proved the old
  four-point order axiom redundant; E. H. Moore and R. L. Moore proved it independently;
  revised editions renumbered Pasch's axiom from II.5 to II.4.** The lesson's derivation step
  ("delete the old II.4; Pasch promoted II.5 → II.4") matches the recorded history.
- **Modern regrouping 8 + 4 + 6 + 1 + 2 = 21**: incidence 8 (the old I.7 split — modern I.3 and
  I.8), order 4 (old II.4 deleted, Pasch renumbered), congruence 6, parallels 1, continuity 2.
  The incidence gain cancels the order loss: 7 + 5 = 12 = 8 + 4.

### The non-Euclidean door (seat 113 — the machines are engine-certified)

- **Poincaré disk distance machine**: cosh d = 1 + 2·|u−v|² / ((1−|u|²)(1−|v|²)) — the canonical
  form, confirmed against the INRIA/Isabelle formalization paper (Poincaré disc model,
  d(u,v) = arccosh(1 + 2·…)) and the Wikipedia metric tensor ds² = 4|dx|²/(1−|x|²)². The lesson's
  witnesses are engine-recomputed from THIS formula (the origin lane d(O→r) = ln((1+r)/(1−r)):
  0.5108256 / 1.0986123 / 1.9459101 / 2.9444390 at r = 0.25/0.5/0.75/0.9; the witness triangle
  OB = OC = ln 3 = 1.0986123, BC = arccosh(25/9) = 1.6806998, base angles arctan(3/5) =
  30.9637565°, sum 151.9275131°, defect 28.0724869° = 0.4899573 rad EXACTLY = π/2 − 2·arctan(3/5)).
- **Girard's theorem (1629)**: spherical excess E = A+B+C−π; area = R²·E on the radius-R sphere —
  confirmed (MathWorld "Girard's Spherical Excess Formula"; Wikipedia "Spherical trigonometry").
  The octant witness: sum 270°, E = 90° = π/2 = 1.5707963, area = πR²/2 on the unit sphere.
- **Hyperbolic angle sum strictly < 180°, decreasing with triangle size** — standard (Greenberg;
  the defect = area law is the hyperbolic Gauss–Bonnet twin of Girard's).

### The two-thousand-year hunt (seats 111 + 113 — the dates)

- **Saccheri, 1733, "Euclides ab omni naevo vindicatus"** — the three hypotheses (right/obtuse/
  acute summit angles); he died the same year.
- **Playfair's axiom** (through a point not on a line, exactly one parallel exists) — equivalent
  to Euclid's fifth through I.29–I.31 chains; the standard equivalence map the seat 111 machine walks.
- **Lobachevsky, 1829, "On the principles (origins) of geometry" in the Kazan Messenger** — the
  FIRST published non-Euclidean geometry (Britannica; Jenkovszky et al., Symmetry 15(3):707, 2023:
  "Lobachevsky's first publication on the new geometry was dated 1829"); the 1840 Berlin summary
  (Geometrische Untersuchungen) gave the outside world its first real look.
- **Bolyai, 1832, the 26-page Appendix ("the Science Absolute of Space")** appended to his father
  Farkas Bolyai's Tentamen; Gauss's 1832 reply to Farkas ("to praise it would be to praise
  myself"); Gauss's private decades (his 1824 letter to Taurinus shows how deep the work ran).
- **Beltrami, 1868, the pseudosphere model (Saggio); Klein, 1871, the projective models and the
  NAMES hyperbolic/elliptic/parabolic** — the door locked open: the new geometry is consistent
  relative to Euclid's, and the fifth postulate is unprovable from the others.

## Assembly pins (RUN 145)

- assemble_run142.py wraps the three validated parts into `ch-11.ts` in the order 111 → 112 → 113.
- verify-book5-ch11.ts wraps the three green v-files as sections + the Z census
  (chapters 1–11 complete, 12 planned; the three new keys 40213 | 12043 | 34102 disjoint from
  every shipped key).
- book.ts ch.11 swap: three plannedLessons titles fold, STATUS refresh.
