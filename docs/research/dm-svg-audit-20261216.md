# DM SVG AUDIT — 2026-12-16 (owner-directed, run by the chemistry-lane orchestrator at the 23:35 IST fire)

Owner directive: "discrete mathematics do svg audit and push it later". This file is the audit
deliverable; the fixes landed on the shipped chapter sources (ch-01..ch-10.ts), the tooling
landed in `scripts/audit-dm-svg-*`, and the push happened at this run's end per the standing
run-end push law.

## Scope and method

- Corpus: all 424 shipped SVG figures of the discrete-mathematics book (ch-01..ch-10, 33 lessons),
  dumped with `scripts/audit-dm-shipped-svg.ts` (body figures + example figures + solution figures).
- Battery 1 — STATIC gates (`scripts/audit-dm-svg-static.py`): XML well-formedness, viewBox
  presence/sanity, NaN/undefined/Infinity attributes, raster embeds (<image>/data:image), external
  hrefs (hotlinks), watermark-pattern visible text, dangling url(#refs), per-lesson duplicate ids,
  degenerate paths, numeric sentinels. **FINAL: 424/424 CLEAN** (the 4 flagged items are false
  positives: graph-theory "source:", vending-machine "credit", "null graph" in an aria-label).
- Battery 2 — RENDERED gates (`scripts/audit-dm-svg-severity.sh` + `audit-dm-svg-severity.page.js`,
  the audit-svg-overlaps detector lineage): real-font headless render of every figure via the
  harness pages (`scripts/audit-dm-svg-harness.py` serves the dump as figure/svg DOM), measuring
  getBBox geometry with the figures' own font stack (Liberation Sans = Arial metrics — verified
  against PIL font metrics). Severity classes: CLIP (text past viewBox edge), RECT (text spill past
  a crossing rect border), T2T (text-text overlap), TINY (pill/badge labels >1.6px under the
  9.5/10.5px legibility floor). Opaque-shape-covered geometry (badges over edge endpoints, edges
  under node circles) is exempted, as in the shared detector.

## Results

| state | real-defect figures | CLIP | RECT | T2T | TINY |
|---|---|---|---|---|---|
| as shipped (maths RUN 10) | 237 / 424 | 201 | 510 | 63 | 115 |
| after this audit's fixes | 156 / 424 | 20 | 376 | 53 | 125 |

Fixes applied this run (all verified by re-render + re-audit):

1. **Shrink-to-fit (rounds 1-2, 264 patches)**: every CLIP/RECT-flagged caption text whose source
   call carried a literal font-size was shrunk to fit its constraint (viewBox minus margins, or
   the crossed container box), floored at 8px.
2. **Line-split (round 3, 107 calls across 10 chapters)**: long single-line captions that could not
   fit at a legible size were SPLIT into balanced multi-line stacks at word boundaries at their
   original font-size (the duality census, the Dijkstra captions, the closure-census captions, the
   Königsberg multigraph caption, and ~45 more), with stack-bottom room guards.
3. Gates re-run after every round: static audit 424/424 CLEAN each time, full-repo `tsc` DM files
   0 errors, `tsconfig.dm-ch10.json` scoped tsc exit 0, eslint 0, `lib:pack` v51 + `lib:check`
   PASS (914 lessons preserved exactly), all 10 chapter modules execute clean under bun.

## Residual fix-queue (for the maths lane's next shelter ride, priority order)

The remaining 156 figures are tight-but-readable or need bespoke layout work. Worst first
(magnitude = px): 60 rows listed; the full machine-readable list is reproducible via the battery.

<!-- FIX_QUEUE_START -->

- `ch-04/dm-inclusion-exclusion-and-derangements/figure-2` — RECT:536.6, RECT:507.6, RECT:478.6
- `ch-05/dm-partial-orderings-and-hasse-diagrams/figure-6` — RECT:454.9, RECT:94.9, CLIP:64.9
- `ch-04/dm-inclusion-exclusion-and-derangements/figure-8` — RECT:449.3
- `ch-06/dm-shortest-paths-dijkstra-met/figure-7` — RECT:432.6, RECT:368.1, T2T:5.6
- `ch-10/dm-the-doorsteps/figure-8` — RECT:364.1, RECT:332.5, RECT:313.4
- `ch-06/dm-shortest-paths-dijkstra-met/figure-2` — RECT:357.6
- `ch-10/dm-the-book-in-one-page/ex-L4-solfig-0` — RECT:354.9, RECT:223.2, T2T:7.7
- `ch-08/dm-boolean-algebra-minimization/ex-L5-solfig-0` — RECT:286.2, RECT:119.9, RECT:25.3
- `ch-02/dm-the-growth-of-functions-big-o-and-its-kin/figure-7` — RECT:285.8, RECT:261.5, RECT:249.3
- `ch-05/dm-partial-orderings-and-hasse-diagrams/figure-3` — RECT:276, T2T:8.8, RECT:3.5
- `ch-10/dm-the-doorsteps/figure-1` — RECT:243.4, RECT:29.4, CLIP:3.4
- `ch-01/dm-continuous-versus-discrete/figure-1` — RECT:225.3, RECT:12.4
- `ch-06/dm-shortest-paths-dijkstra-met/ex-L3-solfig-0` — RECT:191.5
- `ch-06/dm-bipartite-graphs-matchings-hall/ex-L5-solfig-0` — RECT:180.6, RECT:154.5, RECT:18.1
- `ch-01/dm-sets-functions-and-sequences-at-work/figure-6` — RECT:166.1
- `ch-06/dm-bipartite-graphs-matchings-hall/figure-9` — RECT:159.2, RECT:155.6, RECT:32
- `ch-10/dm-the-doorsteps/figure-3` — RECT:149.6, RECT:126.9, RECT:17.8
- `ch-05/dm-equivalence-relations-and-partitions/ex-L2-solfig-0` — RECT:148, RECT:9.1, RECT:7.1
- `ch-06/dm-shortest-paths-dijkstra-met/ex-L4-solfig-0` — RECT:132
- `ch-06/dm-bipartite-graphs-matchings-hall/figure-6` — RECT:113.6, RECT:13, T2T:6.4
- `ch-06/dm-graphs-and-their-vocabulary/figure-2` — RECT:113.3, CLIP:80.7, RECT:40.9
- `ch-05/dm-partial-orderings-and-hasse-diagrams/figure-2` — RECT:110.5, RECT:110, RECT:50.5
- `ch-05/dm-partial-orderings-and-hasse-diagrams/figure-4` — RECT:110.5, RECT:110, RECT:50.5
- `ch-03/dm-strong-induction-well-ordering-and-the-proof-census/figure-1` — RECT:110.3
- `ch-05/dm-equivalence-relations-and-partitions/figure-5` — RECT:108.3, RECT:108.3
- `ch-03/dm-recursive-algorithms-and-their-correctness/figure-6` — RECT:107, RECT:76, RECT:55
- `ch-06/dm-bipartite-graphs-matchings-hall/ex-L4-solfig-0` — RECT:106.7, CLIP:80.7
- `ch-05/dm-partial-orderings-and-hasse-diagrams/figure-1` — RECT:102.5, RECT:102, RECT:66.3
- `ch-01/dm-cartesian-products-and-power-sets/figure-8` — RECT:100.4, RECT:100.1, RECT:4.4
- `ch-06/dm-planarity-and-coloring/figure-9` — RECT:96.2, RECT:95.2, T2T:8.8
- `ch-01/dm-implication-contrapositive-and-contradiction/figure-7` — RECT:92.9, RECT:92, RECT:61
- `ch-01/dm-implication-contrapositive-and-contradiction/figure-3` — RECT:88.9, CLIP:28.9
- `ch-04/dm-the-pigeonhole-principle-at-depth/figure-2` — RECT:86, RECT:86, RECT:86
- `ch-09/dm-languages-and-grammars/figure-6` — RECT:80.1, RECT:54.4, CLIP:54.1
- `ch-08/dm-boolean-algebra-minimization/ex-L5-solfig-0` — RECT:77.9, RECT:76.1, T2T:5.7
- `ch-06/dm-planarity-and-coloring/figure-6` — RECT:69.9
- `ch-01/dm-the-logic-toolkit-assembled/figure-7` — RECT:64, T2T:6.7
- `ch-01/dm-the-logic-toolkit-assembled/ex-L5-solfig-0` — RECT:64, T2T:6.7
- `ch-03/dm-strong-induction-well-ordering-and-the-proof-census/figure-3` — RECT:63.1, RECT:49.8
- `ch-01/dm-sets-functions-and-sequences-at-work/figure-8` — CLIP:52.4
- `ch-04/dm-the-pigeonhole-principle-at-depth/figure-3` — CLIP:51.5
- `ch-04/dm-linear-recurrence-relations/figure-3` — RECT:50, RECT:50
- `ch-09/dm-finite-state-machines-without-output/figure-11` — RECT:45.5, T2T:5.7
- `ch-04/dm-linear-recurrence-relations/ex-L3-solfig-0` — RECT:44.5, RECT:42.5
- `ch-09/dm-languages-and-grammars/figure-3` — RECT:41.6, CLIP:15.6
- `ch-06/dm-planarity-and-coloring/figure-3` — RECT:41, TINY:2, TINY:2
- `ch-01/dm-the-logic-toolkit-assembled/figure-4` — CLIP:38.4, CLIP:20.7
- `ch-04/dm-linear-recurrence-relations/figure-8` — RECT:38, RECT:36.7
- `ch-03/dm-recursive-algorithms-and-their-correctness/figure-8` — RECT:37.4, RECT:36.2, RECT:35.8
- `ch-06/dm-graphs-and-their-vocabulary/ex-L5-solfig-0` — RECT:28.2, TINY:2
- `ch-06/dm-bipartite-graphs-matchings-hall/ex-L3-solfig-0` — RECT:27.6, RECT:11.7, TINY:2
- `ch-09/dm-languages-and-grammars/ex-L4-solfig-0` — RECT:26.4, RECT:5.9, TINY:2
- `ch-06/dm-connectivity-euler-and-hamilton/ex-L3-solfig-0` — RECT:25.9, TINY:2, TINY:2
- `ch-10/dm-the-craft-census/ex-L4-solfig-0` — RECT:25.8, RECT:3.7, TINY:2.1
- `ch-08/dm-boolean-expressions-and-their-algebra/figure-3` — RECT:24.8
- `ch-08/dm-boolean-expressions-and-their-algebra/figure-2` — RECT:23.8, RECT:3.9
- `ch-01/dm-sets-functions-and-sequences-at-work/ex-L5-solfig-0` — RECT:22.7
- `ch-05/dm-topological-sorting/figure-8` — RECT:22.7, RECT:21.1, RECT:20.9
- `ch-05/dm-topological-sorting/figure-1` — RECT:22.4, RECT:17.1, RECT:15.9
- `ch-09/dm-finite-state-machines-without-output/figure-9` — RECT:21.1

<!-- FIX_QUEUE_END -->

## Notes for the lane

- TINY (125): pill/chip labels 7-9px inside tight pills — bumping the font without widening the
  pill risks new RECT spills; each needs a pill-resize ride, not a font bump.
- RECT (376): mostly 3-10px text-vs-box-border crossings (borderline-cosmetic at native size);
  the >25px ones are listed in the queue above.
- CLIP (20): the residuals of the split pass — calls whose source shape defeated the matcher
  (multi-line calls, non-literal sizes) or stacks with no room below (NO-ROOM guards held).
- The harness serves the dump statically (no Next build needed): python3 -m http.server against
  /tmp/dm-svg-audit, then `bash scripts/audit-dm-svg-severity.sh`.
