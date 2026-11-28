# FIX_QUEUE_135 — the ch.5/ch.6 figure residuals + geo504 re-audit leftovers (run 134 output)

> Raised by the RUN 134 vision loop (audit_vlm_geo134.sh round 1 + the round-2/3
> re-audits). All fix work: part level + byte-equivalent twin mirror
> (ch-05.ts / ch-06.ts), harnesses green, re-pack, re-shoot, re-audit BOTH themes.

1. geo504 (part-geo504.ts): vlmfig1 — the `area 6 (fixed)` label crosses the
   orange hypotenuse stroke; vlmfig3 — the `upright copies` label crosses the
   internal diagonal grid strokes. Both flagged in light AND dark.
2. geo502 (part-geo502.ts): in the F7 region the `y = 1.5` composition caption
   tail was reported near the dashed vertical arrow, and the F7 caption's last
   line was reported clipped at the figure bottom — inspect the crop first
   (crop-boundary artifact suspected for the caption half); fix what is real.
3. geo602 (part-geo602.ts): fig2 — the `MN = NP` label sits on the dashed PB /
   orange MN strokes; move clear (>=8px) in both themes.
4. geo603 (part-geo603.ts): fig5 — the `V2` label collides with the adjacent
   `72°` exterior-angle label at the bottom vertex; separate.
5. SITE CHROME (not an authored SVG — route to the UI fix lane, not the maths
   seats): the Σ Remember banner renders dark-green text on the dark-green
   banner background in dark theme (61-vlmsol0-dark). Fix in the site theme
   layer.
NOTE: the fig1 `√26` label + grid tick, the fig9 `y = x` label + foot labels,
the geo502 (1,0) label, the geo503 five defects, and the geo602 fig7
off-canvas trapezium are ALL FIXED and audit-PASSED in run 134 — do not re-open.
