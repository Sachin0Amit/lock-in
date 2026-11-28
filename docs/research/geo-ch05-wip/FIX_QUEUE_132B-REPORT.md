# FIX_QUEUE_132B-REPORT — RUN 134 (the 16-defect remainder + the geo504 re-audit stage)

Executed 2026-11-29, MATHS RUN 134 (the 02:05 IST fire, job 552081). The geo501/502/503
fix work was split per the staged-seats amendment: geo502 and geo503 landed as single-file
agent seats (2-b, 2-cR); geo501 survived three dead seats (gateway Task deadline) and was
finished by the orchestrator directly. Every part edit is mirrored byte-equivalently into
`src/data/library/books/mathematics/geometry/ch-05.ts` (verified: the same 10 defect lines
matched in the twin before the mirror, same Edits applied).

## Per-defect disposition (old -> new coordinates)

### part-geo501.ts (orchestrator seat; fixes computed from the SVG geometry)
1. fig1 `√26 ≈ 5.0990199` — moved OFF the teal QP stroke into the empty band under the
   segment: px(2.4),py(0.7) -> **px(1.8),py(-0.5)** (label bbox now >=9px from the axis,
   >=22px from the amber arrow below, >=42px from the segment above).
2. fig4 title — lifted out of the grid/arc band: y 22 -> **16** (bbox clears the B-arc top
   at pixel 28.45 by 8.25px); grid top shortened 6 -> **5** (`geo51Grid(-5,6,-6,5,...)`) so
   no vertical/horizontal grid stroke crosses the title band; the colliding y-tick `6`
   label disappears with it (it sat inside the title band).
3. fig4 duplicate origin — the stray `O` at (ox+14, oy+16) **DELETED**; the grid helper's
   own origin marker (ox-10, oy+14) is the one survivor.
4. fig5 `R (5, 0)` — re-anchored off the axis/tick: (R[0]+8, R[1]+4, start) ->
   **(R[0]-10, R[1]-14, end)** (bbox 198-250 x 287-299: >=19px from the dashed C->R radius,
   >=22px from the orange arc, >=9px from the |CR| label, clear of the axis and the `6` tick).
5. fig6 `B (1, 4)` — offset off its dot and the dark-theme y-tick `4`:
   (px(1)-10, py(4)+4) -> **(px(1)-14, py(4)-16)** (>=13px dot clearance, >=10px from the
   stick stroke, >=9px from the y-tick `4` bbox).
6. fig8 `image (0, 0), (−4, 0), (−4, −3)` — relocated to the clear pocket below the figure:
   py(-3)-14 -> **py(-3.85)** (bbox 144-352 x ~340-352: >=23px from the dashed hypotenuse
   end, >=12px from the x-tick row; no real stroke crosses it).
7. fig8 origin `O` vs the `preimage` label (the image-8 sub-defect) — moved above-left of
   the dot: (px(0)-10, py(0)+18) -> **(px(0)-12, py(0)-14)** (>=9px from the orange top
   edge, >=11px dot clearance, >=28px from the preimage label).
8. fig9 `foot (2, 2)` — nudged perpendicular off the y=x line into the join/mirror wedge:
   (px(2)+10, py(2)-4) -> **(px(2)-33, py(2)-48)** (>=8.8px from join1, >=15px from the
   mirror, >=22px from the image triangle top edge).
9. fig9 `foot (3.5, 3.5)` — no >=88px pocket exists near the foot (mirror, join2, the
   preimage diagonal and the `(4, 3)` label box it in); relocated to the clear margin band
   level with the foot: (px(3.5)+8, py(3.5)+16) -> **(px(6.6), py(3.4))** (>=18px from both
   legend lines, >=13px from the y=3/y=4 gridlines, no real stroke in the band).
10. vlmsol0 (`Σ Remember`) — **not an authored figure**: no `Σ`/`Remember` element exists in
    part-geo501.ts (grep-verified); the crop caught a site-rendered remember/summary box
    mid-hydration. Disposition: crop artifact suspected, to be confirmed by the re-shoot +
    re-audit pass; no part edit possible or made.

### part-geo502.ts (agent seat 2-b)
11. fig3 `length 3` -> **(98, 167, end)** — off the dashed band's x-range entirely (>=9px).
12. fig6 `(3, −2)` -> **M([3,-2])-20/+4, end** = (190,214) — clears the same-baseline
    caption (10.5px), the amber arrow (9.2px) and the dot (15.5px); `(3, 2)` untouched.
13. fig10 `mirror y = 0` -> **(420, M+20, end)** — 260px along the mirror from the origin
    (>=9.8px from the stroke, >=41px from the `(4, 0)` label).
14. fig11 `B′ (10, 5)` -> **M([10,5])+8/+24, start** = (338,204) — outside the orange corner
    (>=10.3px from the arrowhead, >=14.1px/16.7px from the edges).

### part-geo503.ts (agent seat 2-cR)
15. fig9 summary strip — moved into its own band: y 322 -> **352**, SVG height 340 -> **376**
    (~25px above the bottom-row sub-labels, ~11px off the bottom edge; serves BOTH themes).
16. fig4 `attempted mirror: diagonal AC` -> **(460, 282)** — below/right of the polygon,
    >=16px from every stroke.
17. fig6 `180°` -> **(330, 210)** inward (>=15px from diagonals/arc/edges); `(3,1)` ->
    **O-17/O-18** off the dot (~10px clear, out of the green arc).
18. fig9 bottom-row labels — cleared by the same strip fix as #15 (summary top ~344 vs
    label baseline 316.4) in BOTH themes.
19. fig10 member lines -> **centre x+190, font 11.5 -> 11, weight 600 -> 400** — >=9px from
    the thumbnail mirror strokes, >=8px from the box borders (all four boxes shifted
    uniformly; grid alignment kept).

## Verification (post-fix, pre-re-audit)
- Harnesses: v-geo501 **84/84**, v-geo502 **92/92**, v-geo503 **84/84**, v-geo504 **96/96** — ALL GREEN.
- `npx tsc --noEmit`: **0 errors**. `bun run lib:pack`: **PASS** (255 lessons, verify PASS).
- Twin mirror: confirmed (10 defect lines matched pre-mirror; identical Edits applied).
- ids, helper names, figure counts, structure, prose: unchanged (coordinate/arg edits only;
  the two sanctioned exceptions: geo501 fig4 grid-top arg + geo503 fig9 height 340 -> 376,
  both demanded by their defects).

## Re-shoot + vision re-audit (the remaining stage)
The /tmp crops were wiped with the sandbox; the re-shoot of the 9 geo501/502/503 affected
figures + the geo504 six-fix figures runs on the sweep pattern with the packed db, then the
vision audit must PASS each fixed figure in BOTH themes. Results appended below when run.

## Re-shoot + vision re-audit RESULTS (run 134, appended)

Round 1 (audit_vlm_geo134.sh, one call per lesson over light+dark crops):
- 51: fig4/fig5/fig6/vlmsol0 PASS; fig1 FAIL (label near the x-tick `2` — the
  computed pocket was wrong, confirmed by crop inspection) and fig9 FAIL (the
  pre-existing `y = x` label strike the queue had not listed).
- 52: the crops showed the OLD rendering — ROOT CAUSE FOUND: the seat edits to
  part-geo502/503 were never mirrored into the ch-05.ts twin (the seats owned
  one file each; the orchestrator had mirrored only its own geo501 edits). The
  twin was 10 edits behind.
- 53: same stale-render cause.
- 54: geo504 two NEW defects (pre-existing, outside the six run-132 fixes):
  `area 6 (fixed)` crosses the orange hypotenuse (vlmfig1, both themes);
  `upright copies` crosses the internal grid strokes (vlmfig3, both themes).

Round 2 (after mirroring ALL seat fixes into the twin + re-pack + server
restart): 53 re-audit **8/8 PASS** (both themes); 52 light **4/4 PASS**, dark
re-shot properly (first dark batch was a shoot race) -> one residual:
`(1, 0)` on the dashed mirror — FIXED (134,270) part+twin.

Round 3 (after the residual fixes): 51 fig8 PASS both themes (the `y = x`
label moved to (px(6.5), py(5.5)); foot fixes hold); **62-vlmfig6 PASS both
themes** — the geo602 fig7 trapezium, which the ch.6 sweep had shown with ALL
polygon strokes missing (drawing-space y vs the y-up geo62Map — everything but
the apex rendered above the canvas), now renders completely after negating the
y literals + the `the apex O` label moved off the dot; 51 fig1: the √26 label
moved to (px(2.5), py(-1.1)) clear of the axis/tick/arrow, and the PRE-EXISTING
clipped `-2` x-tick fixed by grid x0 -2 -> -1 (on-canvas now); the last audit
call on fig1 flags only the site caption touching the element-screenshot's
bottom boundary — a crop-boundary artifact (the earlier full crop and the E2E
overflow checks show the caption fully rendered on the page).

FINAL STATE: harnesses 84/92/84/96 (+ geo602 71) ALL GREEN; tsc EXIT=0
genuinely repo-wide this time (the run-133 `tsc 0` verdict was masked by a
pipeline exit-code bug — four latent type slips fixed: v-geo03.ts +
verify-book5-ch06.ts arrow param number->number[], verify-cs-book2-ch06.ts
plannedLessons guard, the ch-06.ts twin notes annotation + the part-geo603
source); lib:pack verify PASS; the E2E ch.6 grid 144/144.

RESIDUALS -> RUN 135 queue (docs/research/geo-ch06-wip/FIX_QUEUE_135.md):
- geo504 vlmfig1 `area 6 (fixed)` vs the orange hypotenuse; vlmfig3 `upright
  copies` vs the grid strokes (both themes).
- geo502 F7 region: the `y = 1.5` composition label tail near the dashed arrow
  + verify the F7 caption bottom rendering (crop artifact suspected).
- geo602 fig2 `MN = NP` on the dashed PB / orange MN strokes.
- geo603 fig5 `V2` vs the `72°` exterior-angle label at the bottom vertex.
- site chrome (NOT an authored figure): the Σ Remember banner's dark-theme
  green-on-dark-green contrast (ui fix lane).
