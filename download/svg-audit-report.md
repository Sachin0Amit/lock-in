# LockIn Library — SVG Deep Audit Report

Generated 2026-12-07 16:38 · detector: root-space (CTM-mapped), house halo law (paint-order stroke + white stroke = clean), clip tolerance 1.5u, intentional strike / box / ring seatings exempt.

## Scope

- Lessons audited: **436 / 436** registered written lessons
- Figures audited: **1511** (body figures + solution figures rendered in-page)
- Error-figures: **9** across 6 lessons
- Issue census: CLIP/text ×3, TEXT/TEXT ×3, TEXT/RECT ×3, CLIP/circle ×2, TEXT/CIRCLE ×1, TEXT/POLYGON ×1

## Autofixes applied this cycle (6)

- `dld-flip-flops-triggering` fig#3 — viewBox '0 0 680 576' -> '0 0 702 576'
- `fecon-supply-demand-and-government-policies` fig#2 — halo on «Tax = ₹10» (TEXT/CIRCLE)
- `fecon-adam-smith-would-have-loved-uber` fig#0 — halo on «rain shifts demand right» (TEXT/POLYGON)
- `fecon-adam-smith-would-have-loved-uber` fig#1 — halo on «6:00 PM» (TEXT/RECT)
- `fecon-adam-smith-would-have-loved-uber` fig#1 — halo on «7:00 PM» (TEXT/RECT)
- `fecon-adam-smith-would-have-loved-uber` fig#1 — halo on «8:00 PM» (TEXT/RECT)

## Flagged lessons

| lesson | book | error-figs | types |
|---|---|---|---|
| `dld-analysis-sequential-circuits` | Digital Logic Design | 2 | TEXT/TEXT×2 |
| `fecon-supply-demand-and-government-policies` | Foundation Economics | 2 | CLIP/text×2, TEXT/CIRCLE×1 |
| `fecon-adam-smith-would-have-loved-uber` | Foundation Economics | 2 | TEXT/RECT×3, TEXT/POLYGON×1 |
| `dld-flip-flops-triggering` | Digital Logic Design | 1 | CLIP/text×1 |
| `pf-the-chapter-in-one-register` | Foundation Physics | 1 | TEXT/TEXT×1 |
| `pf-the-universal-law` | Foundation Physics | 1 | CLIP/circle×2 |

## Unresolved issues needing judgment

Every remaining flag below needs a source-level decision in `src/data/library/books/**` (labels repositioned or haloed, viewBox/layout math adjusted in factories). Exact location: book / lesson / figure index (0-based, in page order) / type / label.

### `dld-analysis-sequential-circuits` — Digital Logic Design ()

- **fig#0** `0 0 480 330` — «Figure 1 — The double-1 detector: the AND gate computing xB drives both the D in»
  - `TEXT/TEXT` «CP rail (both flip-flops)» × «one gate, two jobs: xB drives D of A AND» — text box [24, 21.3, 113.2, 13.4]
- **fig#1** `0 0 560 336` — «Figure 2 — The state diagram: from reset, states 00, 01 and 11 are reachable (so»
  - `TEXT/TEXT` «1/1» × «solid = reachable from reset 00» — text box [250.3, 307.4, 15.3, 13.1]

### `fecon-supply-demand-and-government-policies` — Foundation Economics ()

- **fig#2** `0 0 590 410` — «Figure 3 — The tax wedge. The ₹10 per-unit tax on sellers lifts the supply curve»
  - `TEXT/CIRCLE` «Tax = ₹10» vs circle#13 — text box [273, 163.5, 51.4, 13.2]; geo attrs «cx="290" cy="170" r="4"»
  - `CLIP/text` «Supply after ₹10 tax» — text box [498, 14.8, 109.7, 13.8]; viewBox 0 0 590 410
- **fig#3** `0 0 590 410` — «Figure 4 — The subsidy wedge. The ₹10 per-unit subsidy to sellers lowers the sup»
  - `CLIP/text` «Supply after ₹10 subsidy» — text box [498, 76.8, 133.4, 13.8]; viewBox 0 0 590 410

### `fecon-adam-smith-would-have-loved-uber` — Foundation Economics ()

- **fig#0** `0 0 720 470` — «Figure 1 — The mechanism in one picture (assumed numbers). Rain shifts demand fr»
  - `TEXT/POLYGON` «rain shifts demand right» vs polygon#19 — text box [267.7, 166.4, 104.8, 12.1]; geo attrs «points="348,160 336,154.5 336,165.5"»
- **fig#1** `0 0 720 514` — «Figure 2 — One assumed rainy evening, hour by hour: rides wanted per hour at the»
  - `TEXT/RECT` «6:00 PM» vs rect#3 — text box [250.9, 468.4, 38.2, 12.1]; geo attrs «x="216" y="36" width="352" height="440" rx="8"»
  - `TEXT/RECT` «7:00 PM» vs rect#3 — text box [370.9, 468.4, 38.2, 12.1]; geo attrs «x="216" y="36" width="352" height="440" rx="8"»
  - `TEXT/RECT` «8:00 PM» vs rect#3 — text box [490.9, 468.4, 38.2, 12.1]; geo attrs «x="216" y="36" width="352" height="440" rx="8"»

### `dld-flip-flops-triggering` — Digital Logic Design ()

- **fig#3** `0 0 680 576` — «Figure 4 — The triggering triptych, one clock story in three stacked panels. Top»
  - `CLIP/text` «the transition is the whole event: Q samples D once, at the edge — mid» — text box [104, 550.1, 591.7, 12.1]; viewBox 0 0 680 576

### `pf-the-chapter-in-one-register` — Foundation Physics ()

- **fig#1** `0 0 900 270` — «Figure 2 — The classic five on one strip: train, lift, braking car, rocket and p»
  - `TEXT/TEXT` «The crate» × «60 N» — text box [779.6, 52, 48.9, 12.1]

### `pf-the-universal-law` — Foundation Physics ()

- **fig#1** `0 0 680 340` — «Figure 2 — The inverse-square ladder: a source mass M sends its pull across ring»
  - `CLIP/circle` «» vs circle#2 — geo box [80, 135, 240, 240]; viewBox 0 0 680 340; geo attrs «cx="200" cy="255" r="120"»
  - `CLIP/circle` «» vs circle#3 — geo box [20, 75, 360, 360]; viewBox 0 0 680 340; geo attrs «cx="200" cy="255" r="180"»

