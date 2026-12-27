# CG_CH05_MASTER_PLAN — Coordinate Geometry ch.5 'The Parabola' (maths RUN 159)

## Ground (reference-scan-first, amendment 9)
- **Book 1 (real book):** Cengage M3-05 'Parabola' — Drive id `13bU6vtG7_lRAW-f8foYKH40cseChqKWy`, 80 PDF pages,
  scanned (no text layer). Extraction: Tesseract OCR of 100-DPI renders, PDF page N = printed 5.(N−2)
  (PDF 3→5.1, 14→5.12, 30→5.28 — same +2 offset as m3-04). Working corpus:
  `docs/research/cg-ch05-wip/ref-m3-05-ocr.txt` (~27.8k words, PDF pages 3–48 = printed 5.1–5.46).
  Method shapes only, zero book prose reproduced (study-never-reproduce).
- **Book 2 (internet):** OpenStax College Algebra 2e §8.3 'The Parabola' (fetched 2026-12-25): standard forms
  y²=4px / x²=4py (+ vertex (h,k) forms), focus/directrix/latus-rectum-feature table, derive-from-focus-and-directrix
  recipe — the sequencing cross-check the book.ts syllabus note pins.
- **Book 3 (internet):** AMSI Senior Topics 'Chords, tangents and normals' (focal chord definition, (0,a) on-line test).
- Logged in `docs/project/SOURCE_LOG.md` key `cg-ch05-ground`.

## Book structure (book.ts)
ch.5 'The Parabola' planned, 3 lessons — becomes shipped chapter5, 5 of 13:
1. **5.1 cg501 'Focus, Directrix and the Standard Parabola'** — conic introduction, the equidistance definition,
   derivation of y²=4ax, the four standard forms, latus rectum 4a, shifted-axis forms (axis parallel to x/y),
   equation from focus+directrix, position of a point (S₁ sign), chord bisected at a point (T=S₁), focal distance x+a.
2. **5.2 cg502 'Focal Chords and the Parametric Form'** — parametric point (at², 2at), focal chord condition
   t₁t₂ = −1, focal segments SP = a(1+t²), semi-latus rectum 2a as the harmonic mean of focal segments,
   focal-chord length L = 4a(1+m²)/m², perpendicular focal chords 1/L₁+1/L₂ = 1/(4a), chord of contact of parametric
   ends, focal-chord midpoint, slope-1 focal chord illustration, latus rectum as the axis-perpendicular focal chord.
3. **5.3 cg503 'Tangents and Normals to the Parabola'** — tangent point form yy₁ = 2a(x+x₁), slope form y = mx + a/m
   (contact (a/m², 2a/m)), parametric tangent ty = x + at², tangent to any parabola T = 0, pair of tangents T² = SS₁,
   chord of contact, tangent intersection (at₁t₂, a(t₁+t₂)) (focal-chord ends meet on the directrix; perpendicular
   tangents t₁t₂ = −1), subtangent 2x₁, normal point form / parametric normal y + tx = 2at + at³, slope form
   y = mx − 2am − am³, contact (am², −2am), three normals from an external point (cubic), conormal points t₁+t₂+t₃ = 0,
   subnormal constant 2a, reflection property.

## Shared workhorse
P: y² = 12x (a = 3) throughout all three seats — focus (3,0), directrix x = −3, latus rectum 12, semi-latus rectum 6.
(The ch.4 precedent: one shared workhorse per chapter, every seat's witnesses read off it.)

## Verifier-first
`scripts/pin_check_cg5.py` — every number any seat writes is computed and asserted BEFORE prose.
Shipped gate: `scripts/verify-book6-ch05.ts` on the verify-book6-ch03/04 pattern (id/number/title/words ≥ 6000/
key exact + pairwise distinct + whole-library disjoint / body figs ≥ 6 / exercises ≥ 10 on the L1–L5 ladder /
solution figs ≥ 3 / caret law 0 + no raw $ / aria+viewBox all / pins from pin_check_cg5 re-asserted against the
shipped strings).

## Seated quiz keys (probed FREE vs the live library census at assembly)
cg501 10024 · cg502 13212 · cg503 10043 (re-seated at RUN 160 assembly vs the LIVE 1,152-key census — the RUN 159 planned 34012/41203/20431 had been taken by dld-map-method-two-three-vars and the-linux-practice-pole; FIRST-SHIPPED-STANDS, pure option reorders).

## Staged seats (write-early-often; the amendment-5 ladder)
Per seat: `docs/research/cg-ch05-wip/part-cg5NN-helpers.ts` (pure SVG builders, slate family, caret-free,
dollar-free, aria+title/desc) then `part-cg5NN-body.ts` (the Lesson object referencing the builders).
Assembly: `scripts/assemble_cg5.py` → ch-05.ts + book.ts swap (planned ch.5 → shipped chapter5, 5 of 13).

## Figure plans (code-computed SVG, true-to-scale, amendment 10/11)
- cg501: cone-cut conic family · focus-directrix construction with witness equalities · four-forms quadrant grid ·
  latus-rectum anatomy · shifted parabola with witness · position regions (concave/convex) · T=S₁ bisected chord.
- cg502: parametric point anatomy · focal chord segments · harmonic-mean visual · L(m) family curve ·
  perpendicular focal chord pair · parametric-end chord + midpoint · latus rectum as focal chord.
- cg503: tangent point-form anatomy (subtangent) · slope-form contact map · focal-chord tangents meeting on the
  directrix · pair of tangents + chord of contact · normal anatomy (subnormal 2a) · three normals/conormal points ·
  reflection property.
Solution figures: ≥3 per seat drawn from the same pins (QF family).
