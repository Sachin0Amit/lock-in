# RUN 23 — VLM DEBT REPORT (ch.6 'Chemical Kinetics (the fold)', the deferred crop sweep)

Audit-only sweep, CHEMISTRY RUN 23 debt-first rider. Nothing in ch-06.ts, the rasters, or any
shipped file was modified; no git commands were run. Vision model: `z-ai vision` (glm-5.3-flash).
Body-SVG pages rendered with Playwright (python, Chromium headless, viewport 1280×900,
full-page shots) from local wrapper HTML built from the SVG strings extracted out of
`src/data/library/books/chemistry/physical-chemistry/ch-06.ts` (28 body figures, 4 per lesson;
solution figures and the raster figures excluded per scope). Dark pages carry the identical,
unmodified SVGs on #101010; light pages on #fffdf5. Artifacts in /tmp/fphys6-vlm/.

## PART A — the seven rasters (public/figures/physical-chemistry/)

| file | verdict | notes |
|---|---|---|
| fphys-6-1-race.webp | **FAIL** (item 3) | Item 1 came back self-contradictory: label "FAIL" followed by "No watermark, logo, credit text, or overlay mark is visible." A targeted watermark-only re-check returned **PASS** outright — the item-1 flag is a verdict-label hallucination, refuted by the model's own description; watermark column recorded clean. Item 3 stands: "mid-ground runners show garbled limb structure — extra/overlapping legs, feet without clearly connected bodies, and a legless-looking runner behind the front sprinter; starting blocks appear oddly detached from the athletes' feet." Item 2 (no text/numerals) PASS. |
| fphys-6-2-clock.webp | PASS | 3/3. Hourglass + fading flasks clean; bokeh judged intentional blur, not artifact. |
| fphys-6-3-tungsten.webp | PASS | 3/3. Machinery/beam/smoke "render plausibly … within normal photographic ambiguity". |
| fphys-6-4-sugar.webp | **FAIL** (item 3) | Items 1–2 PASS. Item 3: "the object in the tea (a honey dipper-like item) appears garbled/anomalous, with an unnatural red fuzzy texture and ambiguous form." |
| fphys-6-5-matches.webp | PASS | 3/3. Matches, smoke, asphalt texture natural. |
| fphys-6-6-chain.webp | PASS | 3/3. Domino pips correctly judged non-text. |
| fphys-6-7-catalyst.webp | PASS | 3/3. Mesh, tongs, flame clean. |

Raster watermark/logo/credit column: **7/7 clean** (race's item-1 FAIL refuted above). Rendering
defects claimed: **2** (race anatomy, sugar tea-object).

## PART B — the 28 body SVGs, light + dark (7 lessons × 4 figures per page)

| lesson | light verdict | dark verdict | defect list (figure numbers, source-audited) |
|---|---|---|---|
| 6.1 The Rate-Law Census | PASS | PASS | none. (Light item 4 answered on a light page — model volunteered a conditional "would remain visible" instead of N/A; harmless.) |
| 6.2 Integrated Equations | PASS | PASS | none. |
| 6.3 Zeroth, First and the Reverse Problems | PASS | PASS | none. Dark notes Fig 1's red "34.6 min" annotation sits close to the right edge but fully rendered (matches source: inside the 680 canvas). |
| 6.4 Pseudo-First Order: Inverting Cane Sugar | **FAIL** (fig 3, item 1) | **FAIL** (figs 1–3, item 1) | Light/fig3 claim "9.00 h → 0.125" and "8 h → 0.1575" stacked/colliding: **source refutes the text-text collision** (bands y 282–292 vs 310–322 → 18 px vertical gap) **but confirms** the vertical guide line (360,340)→(360,275) crosses the left edge of the "9.00 h → 0.125" label (label span x≈354–440); the 3 px white halo (paint-order=stroke) is the designed mitigation. Dark claim that bottom captions straddle panel borders: **fig 1 CONFIRMED** — caption baseline y=404 vs frame bottom y=400, glyph band 392–406 crosses the edge (invisible on light because frame fill == page paper #fffdf5; visible on dark). **Figs 2–3 REFUTED** — captions at y=392 and y=396 sit wholly **below** their y=380 frames (bands ≈380–394 / 384–398), no crossing; they are dark-teal #0f766e on the dark page, kept legible by the white halo (model itself passed legibility). |
| 6.5 Arrhenius's Activation | **FAIL** (fig 1, item 1) | **FAIL** (fig 3, item 1) | Light/fig1 claim the trend line strikes through "700 K · −2.659" and "500 K · −3.912": **CONFIRMED** — line (90,195)→(630,307) passes through the left of label A (line y 210–219 across label band x 163–253 / y 206–218) and the right of label B (line y ≈295 at x≈573 vs label band y 292–304); white halo mitigates. Dark/fig3 claim caption reads "ntext3.9": **CONFIRMED** — the "doubling register · 300 K · 52.9 kJ" and "intext 3.9 · 581 K · 209.5 kJ" captions share baseline y=350 and their spans collide at x≈423–448; a browser-faithful crop (Playwright element shot; the cairosvg crop attempt was discarded because cairosvg does not honour paint-order and rendered halo-over-fill blobs) transcribed them flush-adjacent: "…2.9 kJ intext 3.9 · 581 K · 209.5 kJ" — at page scale the leading "i" is what the model lost. |
| 6.6 Steady-State and Chain Reactions | PASS | PASS | none. Benign dark note: Figs 1/3 wide summary lines extend slightly past their amber chip borders but collide with nothing and are uncut. |
| 6.7 Catalysis: Homogeneous, Heterogeneous and Enzymatic | **FAIL** (fig 3, item 1) | **FAIL** (fig 1, item 1) | Light/fig3 claim "gas B" crossed by the green stick line: **CONFIRMED** — stick (250,126)→(300,240) passes x≈259–264 inside the label band (y 146–158, span x≈236–264), i.e. through the "B" glyph area; halo mitigates. Dark/fig1 claim right-edge labels "reactants 6"/"products 2" truncated mid-character: **PARTIAL** — both labels (x=600, anchor=start) do run onto the amber frame's right border at x=660 ("reactants 6" ends ≈662, "products 2" ≈660), but the viewBox edge is at 680 (18–20 px slack), so **no mid-character truncation** — the "card edge" is the frame line, not clipping. The dark pass also flags fig 1's bottom caption "barriers 26 → 14 kJ…" clipped at the bottom edge: **CONFIRMED straddle** — baseline y=404 vs frame bottom y=400 (same pattern as 6.4 fig 1). |

## SUMMARY

**SUMMARY: 9 vision FAIL flags across the sweep — after source-level audit: 5 confirmed, 2 partially confirmed, 2 refuted (1 hallucinated watermark label on fphys-6-1-race, refuted by the model's own description and a targeted re-check PASS; 1 straddle claim on l64-dark figs 2–3, refuted by caption geometry). Confirmed defects: 2 raster rendering defects (6-1-race runner anatomy, 6-4-sugar tea object), 5 SVG layout defects (l64 fig3 guide-line-through-label [partial], l64-dark fig1 + l67-dark fig1 caption straddles [confirmed], l65 fig1 trend-line-through-labels, l65-dark fig3 caption collision, l67 fig3 stick-line-through-label). 0 watermark/logo/credit-text findings anywhere in the chapter. Chapter NOT clean — 4/7 lessons' SVG pages fully clean both modes, 5/7 rasters clean.**

Follow-up ownership (fixes belong to a future run; this sweep is audit-only):
1. SVG layout (ch-06.ts, body figures): l64 fig3, l64 fig1 caption, l65 fig1 labels, l65 fig3 caption spacing, l67 fig1 right-edge labels + bottom caption, l67 fig3 "gas B".
2. Raster regeneration candidates: fphys-6-1-race.webp (limb garbling), fphys-6-4-sugar.webp (tea object).

## RUN 24 (2026-12-19) — DEBT SETTLEMENT RECORD

The ch.6 VLM debt was ridden DEBT-FIRST this fire, per the pointer's close-chain recipe:

1. **SVG layout (all 6 confirmed/partial flags PATCHED at source in ch-06.ts):** l64 fig1 + l67 fig1 bottom captions lifted 404 → 414 (fully below their y=400 frame bottoms, inside the 420 canvases); l64 fig3's 6.00 h guide shortened (360,275 → 360,296) clearing the 9.00 h label band; l65 fig1's two point labels lifted clear of the trend line (700 K 216 → 186, 500 K 302 → 278, both now on the line's upper side); l65 fig3's middle caption shortened ('doubling register' → 'doubling') + the intext-3.9 pair shifted 510 → 518 — the caption collision is gone; l67 fig1's right-edge labels moved 600 → 592 (inside the 660 frame border, clear of the dashed guides); l67 fig3's 'gas B' label dropped to gas A's baseline (156 → 176), out of the arrow's path. **RE-AUDIT: scripts/reaudit_fphys6_debt.ts + scripts/fphys6_debt_probe.py — real-browser geometry probe over all six patched figures, light + dark: 10 PASS / 0 FAIL** (caption straddles, line-through-label crossings, label-label collisions, frame-edge overruns, amendment-16 tiny-text sweep all clean).

2. **Rasters (1 of 2 FIXED, 1 DEFERRED honestly):**
   - fphys-6-4-sugar.webp REGENERATED (attempt 1): still-life scene (glass mug of amber tea + sugar-cube bowl + spoon, no hands), z-ai image 1344x768 → PIL webp q88 → swapped in at the same path; z-ai vision strict pass **3/3 PASS** (no watermark/logo/credit, no text, no garbled objects); alt rewritten at source to describe the new composition honestly; caption adjusted ('a spoon beside its sugar and tea…').
   - fphys-6-1-race.webp: TWO AI regenerations attempted per the ≤2-retry law — v2 (two sprinters from the blocks) FAILED item 3 (garbled duplicate shoes/feet at the blocks, ambiguous background limbs); v3 (single sprinter, full-body side view) FAILED item 3 (trailing foot unresolved at frame edge). The human-anatomy render plane is fighting — **DEFERRED to the figures lane under the pointer's sanctioned escape hatch** (the figures lane owns Pass-B raster work and has the broader time budget); both rejected candidates deleted, the shipped raster is untouched, no watermark ever shipped.
