# LockIn Library — SVG Deep Audit Report

Generated 2026-12-05 00:28 · detector: root-space (CTM-mapped), house halo law (paint-order stroke + white stroke = clean), clip tolerance 1.5u, intentional strike / box / ring seatings exempt.

## Scope

- Lessons audited: **394 / 394** registered written lessons
- Figures audited: **1371** (body figures + solution figures rendered in-page)
- Error-figures: **3** across 1 lessons
- Issue census: CLIP/rect ×8, CLIP/text ×3, TEXT/TEXT ×2

## Autofixes applied this cycle (2)

- `dld-decoders-encoders` fig#3 — viewBox '0 0 470 330' -> '0 0 491 330'
- `dld-decoders-encoders` fig#4 — viewBox '0 0 460 340' -> '0 0 460 415'

## Flagged lessons

| lesson | book | error-figs | types |
|---|---|---|---|
| `dld-decoders-encoders` | Digital Logic Design | 3 | CLIP/rect×8, CLIP/text×3, TEXT/TEXT×2 |

## Unresolved issues needing judgment

Every remaining flag below needs a source-level decision in `src/data/library/books/**` (labels repositioned or haloed, viewBox/layout math adjusted in factories). Exact location: book / lesson / figure index (0-based, in page order) / type / label.

### `dld-decoders-encoders` — Digital Logic Design ()

- **fig#3** `0 0 470 330` — «Figure 4 — The decoder + OR realization of f = Σm(1,2,4,7) = x ⊕ y ⊕ z. The deco»
  - `CLIP/text` «(odd parity, Σm 1,2,4,7)» — text box [380, 248, 104.9, 12.6]; viewBox 0 0 470 330
- **fig#4** `0 0 460 340` — «Figure 5 — The BCD space as a four-variable grid: ten valid digit cells D0–D9 an»
  - `CLIP/text` «D8 = wz′ · D9 = wz — two-literal wins» — text box [252, 377.2, 189, 13.3]; viewBox 0 0 460 340
  - `CLIP/text` «six X cells: the invalid BCD patterns 10-15» — text box [252, 396.2, 190.2, 12.3]; viewBox 0 0 460 340
  - `CLIP/rect` «» vs rect#24 — geo box [108, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="108" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#25 — geo box [108, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="108" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#26 — geo box [180, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="180" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#27 — geo box [180, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="180" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#28 — geo box [252, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="252" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#29 — geo box [252, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="252" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#30 — geo box [324, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="324" y="282" width="72" height="72"»
  - `CLIP/rect` «» vs rect#31 — geo box [324, 282, 72, 72]; viewBox 0 0 460 340; geo attrs «x="324" y="282" width="72" height="72"»
- **fig#6** `0 0 480 240` — «Figure 7 — The demux = decoder + enable equivalence. Left: the 1-to-4 demux rout»
  - `TEXT/TEXT` «Y1 = D·m1» × «=» — text box [196, 99.3, 55.4, 13.4]
  - `TEXT/TEXT` «Y2 = D·m2» × «=» — text box [196, 129.3, 55.4, 13.4]

