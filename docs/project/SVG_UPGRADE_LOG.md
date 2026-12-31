# SVG UPGRADE LOG — the svg-upgrade lane (job 593369, 3x daily :50 IST)

Created on first fire 2027-01-01 (owner directive 2026-12-31: improve every
existing inline SVG of the already-authored books — fix all overlapping,
verify with the vision model, make the diagrams look premium, log everything,
one book at a time, chapter by chapter, push to GitHub after each chapter).

- Law: docs/project/FIGURE_VERIFICATION_PROTOCOL.md §2/§3/§4/§7/§12 + §13.
- State pointer: docs/project/SVG_UPGRADE_POINTER.json (the pointer supersedes
  the payload on what is next).
- Quality law: NO ceiling — zero defects is the FLOOR; audit → fix → re-audit
  without counting rounds; deferred polish is logged, never claimed done.
- Line format (append-only): `YYYY-MM-DD | book/lessonId | figure #k (caption
  head) | DOM/VLM/PREMIUM | PASS/FIXED/FAIL-OPEN | what changed`.
- Chapter-close block after each chapter: audited/fixed/upgraded counts, gates,
  commit sha, push sha.

---

## RUN 1 — 2027-01-01 (00:50 IST fire, job 593369) — foundation-mathematics ch-01 "Numbers and Place Value"

State built on first fire: SVG_UPGRADE_POINTER.json (35 authored books, registry order, 1,140 lessons, 4,639 figure blocks)
+ this log + protocol §13. CENSUS: ch-01 = 3 lessons, 6 body figures + 10 solution figures = 16 SVG figures.

Per figure (YYYY-MM-DD | book/lessonId | figure #k (caption head) | DOM/VLM/PREMIUM | verdict | what changed):
2027-01-01 | fm/fm-numbers-digits-place-value | fig 1 (the same digit 5 in four numerals) | DOM 0 / VLM PASS / PREMIUM FIXED | seat bands, ×10 arrows + hero digit 5 recoloured violet→house amber (#f59e0b/#d97706/#b45309); value-box ink #44403c
2027-01-01 | fm/fm-numbers-digits-place-value | fig 2 (number line −10..10) | DOM 0 / VLM PASS / PREMIUM FIXED | origin dot teal (reference mark), 7 and −4 dots amber per caption+aria, marked labels #b45309
2027-01-01 | fm/fm-numbers-digits-place-value | fig 3 (solution: −4 + 7 = 3 walk) | DOM 0 / VLM FIXED / PREMIUM FIXED | footer caption explicit #44403c (was currentColor 0.75 = washed in dark); walk hops/arrows/badges teal (#0f766e, disc #ccfbf1 + digit #134e4a); start dot teal, landing dot amber per caption; tick labels split teal/amber
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 4 (4589 vs 4598 seat chart) | DOM 0 / VLM FIXED / PREMIUM FIXED | tens highlight amber family; footer reworded to the unambiguous "the verdict: 4,598 − 4,589 = 9, and the ones 9 vs 8 cannot rescue 4,589"
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 5 (nine-vs-ten domination bars) | DOM 0 / VLM PASS / PREMIUM FIXED | deciding bar amber; "= 10" value moved onto a white plate with dark ink (§12); unclosable-gap chip/labels #b45309
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 6 (seat scan 45,306/45,036) | DOM 0 / VLM PASS / PREMIUM FIXED | hot cell amber; scan arrow teal; "total 270" banner → light plate (#fef3c7) + dark ink #1c1917 (was white-on-amber)
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 7 (bucket sort 88/808/8,008/8,080) | DOM 0 / VLM PASS / PREMIUM FIXED | ordering axis arrow teal; "tens seat: 0 < 8" note #b45309
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 8 (slotting board 9,75,410 / 1,04,579) | DOM 0 / VLM FIXED / PREMIUM FIXED | promoted 1 green + 0 stone per colors array; result banner → light plate + dark ink; footer digit-sum claim made explicit (greatest 26, smallest 26; the difference 8,70,831 has digit sum 27 = 9 × 3) after two VLM clarity catches
2027-01-01 | fm/fm-comparing-ordering-numbers | fig 9 (rotation walk of 257) | DOM 0 / VLM FIXED / PREMIUM FIXED | step arrows teal; formula lines #44403c font-weight 600 (were currentColor 0.85 = washed in dark); result banner → light plate + dark ink
2027-01-01 | fm/fm-rounding-and-estimating | fig 10 (number line 40..50) | DOM 0 / VLM PASS / PREMIUM FIXED | rounding arcs + marker amber (#d97706), labels #b45309; midpoint 45 tick/label teal (reference-mark role)
2027-01-01 | fm/fm-rounding-and-estimating | fig 11 (4,829/4,851 close-numbers trap) | DOM 0 / VLM FIXED / PREMIUM FIXED | dashed midpoint line → amber diamond raised to y 46-58 (7 px clear of the 4,851 dot; was 1 px = read as one node); −29/+49 re-seated mid-curve (190,80)/(525,80) off the endpoint labels; true-gap bracket + dots teal; bottom bracket green #16a34a/#166534; separator convention verified commas by pixel check
2027-01-01 | fm/fm-rounding-and-estimating | fig 12 (rounding ladder 6,749) | DOM 0 / VLM FIXED / PREMIUM FIXED | legend↔tile contradiction closed: deciding tiles orange (#ffedd5/#ea580c), stepped tiles green (#dcfce7/#16a34a), kept tiles amber (#fef3c7/#d97706) exactly as the legend claims; all 24 tile digits de-haloed + explicit #1c1917 (white halo washed glyphs on tints); direction arrows + rounds text green
2027-01-01 | fm/fm-rounding-and-estimating | fig 13 (bus capacity bracket) | DOM 0 / VLM FIXED / PREMIUM FIXED | "spare 27" label re-seated to x=470 anchor-start (was crossed by the dashed requirement line); requirement line green #166534 per caption; green axis tick at 1,293 (x=390.4) to separate it from the 1,300 tick; bar 1 amber tint, bar 2 green tint
2027-01-01 | fm/fm-rounding-and-estimating | fig 14 (wallet ladder ₹2,012/2,040/2,100) | DOM 0 / VLM FIXED / PREMIUM FIXED | bill line green #166534 per caption; nearest-grain bar teal, round-up bar green; added the missing 2,000 gridline axis + 2,000/2,150 end ticks so the zoomed scale is self-evident
2027-01-01 | fm/fm-rounding-and-estimating | fig 15 (midpoint worst case 150..450) | DOM 0 / VLM PASS / PREMIUM FIXED | +50 arrows + marker orange #ea580c per caption; summary box amber tint; error footer #44403c
2027-01-01 | fm/fm-rounding-and-estimating | fig 16 (round-half-to-even ties) | DOM 0 / VLM FIXED / PREMIUM FIXED | the promised "teal tick" made real (even-neighbour ticks #0f766e, were slate); midpoint dots amber per caption (#fef3c7/#d97706); +5 arrows/labels #b45309, −5 #0f766e (two markers, proper − glyph); summary chip amber plate; footer dangling "·" → em-dash; aria "(error -5)" → "(error −5)"

Chapter close — foundation-mathematics ch-01:
- audited 16 / fixed 16 / upgraded 16 / FAIL-OPEN 0. Zero-defect floor reached and the premium bar applied everywhere (house palette only: 0 violet/blue/slate hits remain in the chapter; tinted fills + saturated strokes; §12 numbering law).
- Fix-ladder rounds: 1 census+audit → fixes → 4 gate+vision re-rounds (rate-limit pauses included); every re-round rode fresh screenshots light+dark with VLM verdicts; VLM claims pixel-verified before acting (2 overreads caught: f6-dark "dark-on-dark" false, f1 dashed-line-at-1,300 false — position 390.4 = 130 + 93 × 2.8 exact).
- Gates: scoped tsc 0 (tsconfig.fm-ch01-svg.json), eslint 0, lib:pack v80 verify PASS, DOM detector 0 issues on all 16 (incl. expanded solution mounts), lesson routes 200 ×3, KaTeX errors 0 (67/170/138 rendered), overflow 0 px at 390 and 1280.
- Commit: see below. Pointer → foundation-mathematics ch-02.
- PUSH: first attempt rejected (remote moved — the chemistry lane's RUN 26 landed mid-run); fetched, rebased dcb7069a onto b018988c (one conflict: WORK_INVENTORY.json, both lanes regenerated — resolved by re-running the deterministic builder on the merged tree, committed as 1f6c6d9e); second push first-try; git ls-remote origin refs/heads/main == 1f6c6d9e761ceac5bea803a4ac4039a24e143174 == local HEAD. No token in any file.
