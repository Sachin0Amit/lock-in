# FIX_QUEUE_135 — the ch.5/ch.6 figure residuals + geo504 re-audit leftovers (run 134 output)

> Raised by the RUN 134 vision loop (audit_vlm_geo134.sh round 1 + the round-2/3
> re-audits). All fix work: part level + byte-equivalent twin mirror
> (ch-05.ts / ch-06.ts), harnesses green, re-pack, re-shoot, re-audit BOTH themes.

1. FIXED (run 135, orchestrator-direct per the run-134 geo501 precedent — five
   surgical label moves): geo504 (part-geo504.ts + ch-05.ts twin): vlmfig1 — the
   `k = 1` / `area 6 (fixed)` pair sat on the k=3 triangle's orange hypotenuse
   (stroke line y = 0.75x + 46 crossed both label boxes); moved as a pair to the
   clear pocket below the orange hypotenuse at (252, 330) / (252, 346) — ≥21px
   from the hypotenuse, ≥28px from the green triangle, ≥21px above the x-axis
   ray. vlmfig3 — the `upright copies` label crossed the inv(1,0) diagonal (at
   the label tail) and the inv(0,0) vertical at x=268; moved to the blank pocket
   right of the grid at (460, 350) — ≥27px from every stroke and tick label.
2. FIXED (run 135): geo502 (part-geo502.ts + ch-05.ts twin): in the F7 region the
   `the collapsed mirror y = 1.5` caption tail crossed the dashed vertical
   ascent arrow at x=302 (arrowhead band y ∈ [154,166] overlapped the label's
   last glyphs); re-anchored 'start' at (376, 140) above the line's right
   portion — 9px clear of the `(4, 2)` label, 69px clear of the arrow, 64px of
   viewBox margin (the P09h 0.62em/char width pin caught and vetoed the first
   attempt at x=450). The F7 caption-clipped-at-bottom half: the in-SVG caption
   lines sit at y=334/356 inside the 372-tall viewBox (13px clearance — not
   clipped); the clip was on the below-SVG HTML caption = crop-boundary
   artifact; confirmed by the run-135 re-shoot of the full figure block.
3. FIXED (run 135): geo602 (part-geo602.ts + ch-06.ts twin): fig2 — the
   `MN = NP` label's left edge sat on BOTH the dashed PB line (y = 0.6x + 19.6)
   and the AC triangle edge (y = −3x + 730), which cross at (197, 138) exactly
   under the 'M'; moved to the blank pocket outside the parallelogram's left
   edge at (115, 135) — ≥9px from the orange MP stroke, ≥15px from the N label,
   ≥44px from the dashed CP line.
4. FIXED (run 135): geo603 (part-geo603.ts + ch-06.ts twin): fig5 — the `V2`
   label at v[2]+(18,18) collided with the `72°` exterior-angle label at
   v[2]+40·(cos36°, sin36°) ≈ (420.6, 293.5) AND the r=22 exterior-angle arc
   (which passes through (405, 284), inside the old V2 box); moved to
   v[2]−(20,−26) → (368.3, 296) below-left of the vertex — ≥12px from the
   caption, ≥17px from the v1→v2 edge, ≥17px from the arc, ≥31px from the 72°
   label.
5. SITE CHROME (not an authored SVG — route to the UI fix lane, not the maths
   seats): the Σ Remember banner renders dark-green text on the dark-green
   banner background in dark theme (61-vlmsol0-dark). Fix in the site theme
   layer.
NOTE: the fig1 `√26` label + grid tick, the fig9 `y = x` label + foot labels,
the geo502 (1,0) label, the geo503 five defects, and the geo602 fig7
off-canvas trapezium are ALL FIXED and audit-PASSED in run 134 — do not re-open.

RUN 135 GATE RECORD: harnesses v-geo502 92/92, v-geo504 96/96, v-geo02 (geo602)
71/71, v-geo03 (geo603) 71/71 ALL GREEN; lane-scoped tsc (geometry lane + full
transitive imports) EXIT 0 — the full-repo tsc run died SIGKILL-137 at the
sandbox's 4GB memory cap twice (bunx and npx, both with skipLibCheck), honestly
noted; lib:pack verify PASS (255 lessons). Re-shoot + both-theme vision
re-audit of the five fixed figures: see the WORKLOG run-135 entry.
