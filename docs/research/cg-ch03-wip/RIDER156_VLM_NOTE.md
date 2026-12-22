# RIDER 156 — ch.1 VLM light/dark sweep attempt (results-or-block)

**Verdict: PARTIAL PASS — instrument path finally works end-to-end; light theme swept on 1 lesson, dark still blocked.**

## What worked (the unblock, after 4 prior deferrals)
- Pre-existing foreign dev server on :3000 was wedged (EADDRINUSE for new boots, HTTP-dead for clients) — killed, fresh `bun run dev` up in ~6s.
- NAV FAIL root cause: cold-compile redirect race; fix = warm the lesson URL with curl (200) BEFORE `agent-browser open`.
- Second consecutive `open` in a daemon session fails; fix = `agent-browser close` before each capture run (patched into /tmp copy of figure-audit-capture-viewport.sh; repo script untouched).
- Repo scripts untouched; used /tmp/cg156-capture.sh (copy) + existing figure-audit-bboxes.page.js; z-ai vision CLI shape per audit_vlm_geo147.sh.

## Results — lesson cg-the-centres-of-a-triangle-in-coordinates (light, 1280x900)
- 11/11 figure crops captured (f0–f10, viewport-scroll method, /tmp/fig/*.png).
- z-ai vision (glm-5.3-flash) on first 3 crops, audit prompt per geo147:
  - f0 (centroid/median figure): PASS
  - f1 (circumcircle, R=3.5355 label): PASS
  - f2: PASS — OVERALL: PASS
- Crops f3–f10 captured but not vision-checked (time box).

## Still blocked / next rider actions
- DARK theme: `NAV FAIL (on /)` twice even with close-first + warm route — dark capture needs its own warm/nav debug (~1 fix attempt budgeted).
- Vision-check remaining 8 light crops (single batched z-ai call).
- Sweep the other 5 ch.1 lessons (cg-axes-quadrants…, cg-distance-section…, cg-polar-coordinates, cg-locus…, cg-shift-of-origin…) with the now-working plumbing: warm-curl → close → capture → vision.
