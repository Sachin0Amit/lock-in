# LockIn Library — SVG Deep Audit Report

Generated 2026-12-04 12:56 · detector: root-space (CTM-mapped), house halo law (paint-order stroke + white stroke = clean), clip tolerance 1.5u, intentional strike / box / ring seatings exempt.

## Scope

- Lessons audited: **394 / 390** registered written lessons (43 nav/parse failures excluded — re-run them)
- Figures audited: **1370** (body figures + solution figures rendered in-page)
- Error-figures: **31** across 14 lessons
- Issue census: TEXT/CIRCLE ×36, TEXT/PATH ×30, TEXT/TEXT ×22, TEXT/LINE ×14, TEXT/POLYGON ×4, CLIP/text ×4, TEXT/RECT ×1

## Autofixes applied this cycle (4)

- `dld-design-procedure-discipline` fig#1 — viewBox '0 0 270 226' -> '-25 0 310 226'
- `dld-design-procedure-discipline` fig#2 — viewBox '0 0 268 234' -> '-34 0 328 234'
- `dld-design-procedure-discipline` fig#3 — viewBox '0 0 240 238' -> '-43 0 326 238'
- `dld-design-procedure-discipline` fig#4 — viewBox '0 0 278 274' -> '-62 0 384 274'

## Flagged lessons

| lesson | book | error-figs | types |
|---|---|---|---|
| `geo-the-non-euclidean-door-when-parallel-lines-misbehave` | Geometry | 7 | TEXT/CIRCLE×18, TEXT/PATH×15, TEXT/LINE×7, TEXT/POLYGON×2 |
| `geo-the-non-euclidean-door-when-parallel-lines-misbehave` | Geometry | 7 | TEXT/CIRCLE×18, TEXT/PATH×15, TEXT/LINE×7, TEXT/POLYGON×2 |
| `dld-design-procedure-discipline` | Digital Logic Design | 5 | CLIP/text×4, TEXT/TEXT×3 |
| `dld-nand-nor-implementation` | Digital Logic Design | 2 | TEXT/TEXT×8 |
| `geo-tangents-and-similar-figures-by-construction` | Geometry | 1 | TEXT/TEXT×1 |
| `geo-inscribed-circumscribed-and-the-regular-polygons` | Geometry | 1 | TEXT/TEXT×1 |
| `dld-number-base-conversions` | Digital Logic Design | 1 | TEXT/TEXT×2 |
| `dld-unit-3-completion-review` | Digital Logic Design | 1 | TEXT/TEXT×2 |
| `dld-multiplication-division-shift-add` | Digital Logic Design | 1 | TEXT/TEXT×1 |
| `dld-unit-4-completion-review` | Digital Logic Design | 1 | TEXT/TEXT×1 |
| `wh-sources-literary-and-archaeological` | World History | 1 | TEXT/TEXT×1 |
| `wh-ming-qing-tribute-world` | World History | 1 | TEXT/TEXT×1 |
| `eng-voice-and-agreement-traps` | English | 1 | TEXT/RECT×1 |
| `pf-motion-graphs-read-honestly` | Foundation Physics | 1 | TEXT/TEXT×1 |

## Unresolved issues needing judgment

Every remaining flag below needs a source-level decision in `src/data/library/books/**` (labels repositioned or haloed, viewBox/layout math adjusted in factories). Exact location: book / lesson / figure index (0-based, in page order) / type / label.

### `geo-the-non-euclidean-door-when-parallel-lines-misbehave` — Geometry ()

- **fig#0** `0 0 640 468` — «Figure 1 — The parallel fan, drawn true to scale in the Poincaré disk. The line »
  - `TEXT/CIRCLE` «ideal point» vs circle#8 — text box [103.8, 208.7, 52.5, 11.4]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «ideal point» vs circle#8 — text box [483.8, 208.7, 52.5, 11.4]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/PATH` «meets ℓ» vs path#4 — text box [199.2, 206, 40.2, 12.1]; geo attrs «d="M 320.0 125.5 A 225.0 225.0 0 0 1 130.0 230.0"»
  - `TEXT/PATH` «P (off ℓ)» vs path#2 — text box [332, 104.8, 43.6, 13.6]; geo attrs «d="M 320.0 125.5 A 120.5 120.5 0 0 0 421.7 69.5"»
  - `TEXT/CIRCLE` «the two boundary» vs circle#8 — text box [452, 85.3, 95.7, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «parallels — they only» vs circle#8 — text box [452, 101.3, 114.9, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «reach ℓ at its ideal» vs circle#8 — text box [452, 117.3, 98.8, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «points, never inside» vs circle#8 — text box [452, 133.3, 107.9, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «HYPERBOLIC PARALLEL AXIOM: through P pass INFINITELY many parallels — » vs circle#8 — text box [73.4, 417.3, 493.1, 13.6]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
- **fig#1** `0 0 640 446` — «Figure 2 — What counts as straight in the Poincaré disk: geodesic 1 is the verti»
  - `TEXT/PATH` «an arc orthogonal to the boundary — geodesic 2» vs path#0 — text box [187.9, 126.5, 264.2, 12.9]; geo attrs «d="M 442.6 97.2 A 190.7 190.7 0 0 1 197.4 97.2"»
- **fig#2** `0 0 640 464` — «Figure 3 — The disk distance census along one radius, true to scale at 175 px pe»
  - `TEXT/LINE` «d = arccosh 1.5 = 0.9624237» vs line#2 — text box [326.3, 156, 144.1, 12.1]; geo attrs «x1="398.3" y1="200.0" x2="398.3" y2="158.0"»
  - `TEXT/LINE` «cosh d = 5/3» vs line#4 — text box [377.3, 260.7, 60.4, 11.4]; geo attrs «x1="407.5" y1="220.0" x2="407.5" y2="264.0"»
  - `TEXT/LINE` «d = arccosh 2.62 = 1.6177339» vs line#6 — text box [362, 124, 150.2, 12.1]; geo attrs «x1="437.1" y1="200.0" x2="437.1" y2="126.0"»
  - `TEXT/CIRCLE` «d = arccosh 2.62 = 1.6177339» vs circle#16 — text box [362, 124, 150.2, 12.1]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/CIRCLE` «d = arccosh(9.5263158) = ln 19 = 2.9444390» vs circle#16 — text box [366.2, 276, 222.5, 12.1]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/LINE` «cosh d = 9.5263158» vs line#8 — text box [429.8, 290.7, 95.4, 11.4]; geo attrs «x1="477.5" y1="220.0" x2="477.5" y2="294.0"»
  - `TEXT/CIRCLE` «cosh d = 9.5263158» vs circle#16 — text box [429.8, 290.7, 95.4, 11.4]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/LINE` «boundary (infinite)» vs line#2 — text box [394.6, 188, 96.4, 12.1]; geo attrs «x1="398.3" y1="200.0" x2="398.3" y2="158.0"»
  - `TEXT/LINE` «boundary (infinite)» vs line#6 — text box [394.6, 188, 96.4, 12.1]; geo attrs «x1="437.1" y1="200.0" x2="437.1" y2="126.0"»
- **fig#3** `0 0 640 366` — «Figure 4 — The angle-sum census — one question, three doors, each panel drawn tr»
  - `TEXT/PATH` «60°» vs path#2 — text box [97.7, 106.1, 16.6, 12.1]; geo attrs «d="M 98.0 105.9 A 16.0 16.0 0 0 0 114.0 105.9"»
  - `TEXT/POLYGON` «60°» vs polygon#21 — text box [97.7, 106.1, 16.6, 12.1]; geo attrs «points="46.0,196.0 166.0,196.0 106.0,92.1"»
  - `TEXT/PATH` «90°» vs path#3 — text box [333.7, 138, 16.6, 12.1]; geo attrs «d="M 356.0 156.0 A 105.0 105.0 0 0 1 320.0 120.0"»
  - `TEXT/POLYGON` «90°» vs polygon#22 — text box [333.7, 138, 16.6, 12.1]; geo attrs «points="320.0,156.0 356.0,156.0 320.0,120.0"»
  - `TEXT/CIRCLE` «30.96°» vs circle#15 — text box [382, 148, 31.9, 12.1]; geo attrs «cx="320.0" cy="156.0" r="72.0"»
  - `TEXT/CIRCLE` «90°» vs circle#19 — text box [593.7, 164, 16.6, 12.1]; geo attrs «cx="534.0" cy="156.0" r="72.0"»
  - `TEXT/PATH` «90°» vs path#5 — text box [551.7, 82, 16.6, 12.1]; geo attrs «d="M 534 156 L 606.0 156.0 A 72.0 72.0 0 0 0 534.0 84.0 Z"»
  - `TEXT/PATH` «90°» vs path#6 — text box [551.7, 82, 16.6, 12.1]; geo attrs «d="M 606.0 156.0 A 72.0 72.0 0 0 0 534.0 84.0"»
  - `TEXT/CIRCLE` «90°» vs circle#19 — text box [551.7, 82, 16.6, 12.1]; geo attrs «cx="534.0" cy="156.0" r="72.0"»
- **fig#4** `0 0 640 388` — «Figure 5 — The octant triangle, drawn true to scale in two views. Left: the sphe»
  - `TEXT/CIRCLE` «90°» vs circle#12 — text box [237.7, 184, 16.6, 12.1]; geo attrs «cx="160.0" cy="176.0" r="88.0"»
  - `TEXT/PATH` «90°» vs path#0 — text box [177.7, 88, 16.6, 12.1]; geo attrs «d="M 160 176 L 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0 Z"»
  - `TEXT/PATH` «90°» vs path#1 — text box [177.7, 88, 16.6, 12.1]; geo attrs «d="M 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0"»
  - `TEXT/CIRCLE` «90°» vs circle#12 — text box [177.7, 88, 16.6, 12.1]; geo attrs «cx="160.0" cy="176.0" r="88.0"»
  - `TEXT/PATH` «90°» vs path#0 — text box [143.7, 152, 16.6, 12.1]; geo attrs «d="M 160 176 L 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0 Z"»
  - `TEXT/PATH` «90°» vs path#2 — text box [143.7, 152, 16.6, 12.1]; geo attrs «d="M 172.0 176.0 L 172.0 164.0 L 160.0 164.0"»
  - `TEXT/CIRCLE` «N» vs circle#13 — text box [465.7, 74.9, 8.7, 13.6]; geo attrs «cx="470.0" cy="176.0" r="96.0"»
- **fig#5** `0 0 640 410` — «Figure 6 — The scaling census, drawn to a common scale: the same octant triangle»
  - `TEXT/PATH` «90°» vs path#0 — text box [224, 112.7, 16, 11.4]; geo attrs «d="M 200 178 L 264.0 178.0 A 64.0 64.0 0 0 0 200.0 114.0 Z"»
  - `TEXT/PATH` «90°» vs path#1 — text box [224, 112.7, 16, 11.4]; geo attrs «d="M 264.0 178.0 A 64.0 64.0 0 0 0 200.0 114.0"»
  - `TEXT/CIRCLE` «90°» vs circle#15 — text box [224, 112.7, 16, 11.4]; geo attrs «cx="200.0" cy="178.0" r="64.0"»
  - `TEXT/PATH` «90°» vs path#5 — text box [480, 88, 16.6, 12.1]; geo attrs «d="M 452 214 L 580.0 214.0 A 128.0 128.0 0 0 0 452.0 86.0 Z"»
  - `TEXT/PATH` «90°» vs path#6 — text box [480, 88, 16.6, 12.1]; geo attrs «d="M 580.0 214.0 A 128.0 128.0 0 0 0 452.0 86.0"»
  - `TEXT/CIRCLE` «area = 2π ≈ 6.2831853 — exactly ×4» vs circle#16 — text box [351.8, 339.3, 200.8, 13.6]; geo attrs «cx="452.0" cy="214.0" r="128.0"»
- **fig#6** `0 0 640 372` — «Figure 7 — The timeline of the door: 1733, Saccheri publishes the hunt’s greates»
  - `TEXT/LINE` «1840» vs line#9 — text box [455.2, 200.6, 27.8, 14.3]; geo attrs «x1="463.2" y1="198.0" x2="463.2" y2="206.0"»

### `geo-the-non-euclidean-door-when-parallel-lines-misbehave` — Geometry ()

- **fig#0** `0 0 640 468` — «Figure 1 — The parallel fan, drawn true to scale in the Poincaré disk. The line »
  - `TEXT/CIRCLE` «ideal point» vs circle#8 — text box [103.8, 208.7, 52.5, 11.4]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «ideal point» vs circle#8 — text box [483.8, 208.7, 52.5, 11.4]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/PATH` «meets ℓ» vs path#4 — text box [199.2, 206, 40.2, 12.1]; geo attrs «d="M 320.0 125.5 A 225.0 225.0 0 0 1 130.0 230.0"»
  - `TEXT/PATH` «P (off ℓ)» vs path#2 — text box [332, 104.8, 43.6, 13.6]; geo attrs «d="M 320.0 125.5 A 120.5 120.5 0 0 0 421.7 69.5"»
  - `TEXT/CIRCLE` «the two boundary» vs circle#8 — text box [452, 85.3, 95.7, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «parallels — they only» vs circle#8 — text box [452, 101.3, 114.9, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «reach ℓ at its ideal» vs circle#8 — text box [452, 117.3, 98.8, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «points, never inside» vs circle#8 — text box [452, 133.3, 107.9, 12.9]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
  - `TEXT/CIRCLE` «HYPERBOLIC PARALLEL AXIOM: through P pass INFINITELY many parallels — » vs circle#8 — text box [73.4, 417.3, 493.1, 13.6]; geo attrs «cx="320.0" cy="230.0" r="190.0"»
- **fig#1** `0 0 640 446` — «Figure 2 — What counts as straight in the Poincaré disk: geodesic 1 is the verti»
  - `TEXT/PATH` «an arc orthogonal to the boundary — geodesic 2» vs path#0 — text box [187.9, 126.5, 264.2, 12.9]; geo attrs «d="M 442.6 97.2 A 190.7 190.7 0 0 1 197.4 97.2"»
- **fig#2** `0 0 640 464` — «Figure 3 — The disk distance census along one radius, true to scale at 175 px pe»
  - `TEXT/LINE` «d = arccosh 1.5 = 0.9624237» vs line#2 — text box [326.3, 156, 144.1, 12.1]; geo attrs «x1="398.3" y1="200.0" x2="398.3" y2="158.0"»
  - `TEXT/LINE` «cosh d = 5/3» vs line#4 — text box [377.3, 260.7, 60.4, 11.4]; geo attrs «x1="407.5" y1="220.0" x2="407.5" y2="264.0"»
  - `TEXT/LINE` «d = arccosh 2.62 = 1.6177339» vs line#6 — text box [362, 124, 150.2, 12.1]; geo attrs «x1="437.1" y1="200.0" x2="437.1" y2="126.0"»
  - `TEXT/CIRCLE` «d = arccosh 2.62 = 1.6177339» vs circle#16 — text box [362, 124, 150.2, 12.1]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/CIRCLE` «d = arccosh(9.5263158) = ln 19 = 2.9444390» vs circle#16 — text box [366.2, 276, 222.5, 12.1]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/LINE` «cosh d = 9.5263158» vs line#8 — text box [429.8, 290.7, 95.4, 11.4]; geo attrs «x1="477.5" y1="220.0" x2="477.5" y2="294.0"»
  - `TEXT/CIRCLE` «cosh d = 9.5263158» vs circle#16 — text box [429.8, 290.7, 95.4, 11.4]; geo attrs «cx="320.0" cy="210.0" r="175.0"»
  - `TEXT/LINE` «boundary (infinite)» vs line#2 — text box [394.6, 188, 96.4, 12.1]; geo attrs «x1="398.3" y1="200.0" x2="398.3" y2="158.0"»
  - `TEXT/LINE` «boundary (infinite)» vs line#6 — text box [394.6, 188, 96.4, 12.1]; geo attrs «x1="437.1" y1="200.0" x2="437.1" y2="126.0"»
- **fig#3** `0 0 640 366` — «Figure 4 — The angle-sum census — one question, three doors, each panel drawn tr»
  - `TEXT/PATH` «60°» vs path#2 — text box [97.7, 106.1, 16.6, 12.1]; geo attrs «d="M 98.0 105.9 A 16.0 16.0 0 0 0 114.0 105.9"»
  - `TEXT/POLYGON` «60°» vs polygon#21 — text box [97.7, 106.1, 16.6, 12.1]; geo attrs «points="46.0,196.0 166.0,196.0 106.0,92.1"»
  - `TEXT/PATH` «90°» vs path#3 — text box [333.7, 138, 16.6, 12.1]; geo attrs «d="M 356.0 156.0 A 105.0 105.0 0 0 1 320.0 120.0"»
  - `TEXT/POLYGON` «90°» vs polygon#22 — text box [333.7, 138, 16.6, 12.1]; geo attrs «points="320.0,156.0 356.0,156.0 320.0,120.0"»
  - `TEXT/CIRCLE` «30.96°» vs circle#15 — text box [382, 148, 31.9, 12.1]; geo attrs «cx="320.0" cy="156.0" r="72.0"»
  - `TEXT/CIRCLE` «90°» vs circle#19 — text box [593.7, 164, 16.6, 12.1]; geo attrs «cx="534.0" cy="156.0" r="72.0"»
  - `TEXT/PATH` «90°» vs path#5 — text box [551.7, 82, 16.6, 12.1]; geo attrs «d="M 534 156 L 606.0 156.0 A 72.0 72.0 0 0 0 534.0 84.0 Z"»
  - `TEXT/PATH` «90°» vs path#6 — text box [551.7, 82, 16.6, 12.1]; geo attrs «d="M 606.0 156.0 A 72.0 72.0 0 0 0 534.0 84.0"»
  - `TEXT/CIRCLE` «90°» vs circle#19 — text box [551.7, 82, 16.6, 12.1]; geo attrs «cx="534.0" cy="156.0" r="72.0"»
- **fig#4** `0 0 640 388` — «Figure 5 — The octant triangle, drawn true to scale in two views. Left: the sphe»
  - `TEXT/CIRCLE` «90°» vs circle#12 — text box [237.7, 184, 16.6, 12.1]; geo attrs «cx="160.0" cy="176.0" r="88.0"»
  - `TEXT/PATH` «90°» vs path#0 — text box [177.7, 88, 16.6, 12.1]; geo attrs «d="M 160 176 L 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0 Z"»
  - `TEXT/PATH` «90°» vs path#1 — text box [177.7, 88, 16.6, 12.1]; geo attrs «d="M 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0"»
  - `TEXT/CIRCLE` «90°» vs circle#12 — text box [177.7, 88, 16.6, 12.1]; geo attrs «cx="160.0" cy="176.0" r="88.0"»
  - `TEXT/PATH` «90°» vs path#0 — text box [143.7, 152, 16.6, 12.1]; geo attrs «d="M 160 176 L 248.0 176.0 A 88.0 88.0 0 0 0 160.0 88.0 Z"»
  - `TEXT/PATH` «90°» vs path#2 — text box [143.7, 152, 16.6, 12.1]; geo attrs «d="M 172.0 176.0 L 172.0 164.0 L 160.0 164.0"»
  - `TEXT/CIRCLE` «N» vs circle#13 — text box [465.7, 74.9, 8.7, 13.6]; geo attrs «cx="470.0" cy="176.0" r="96.0"»
- **fig#5** `0 0 640 410` — «Figure 6 — The scaling census, drawn to a common scale: the same octant triangle»
  - `TEXT/PATH` «90°» vs path#0 — text box [224, 112.7, 16, 11.4]; geo attrs «d="M 200 178 L 264.0 178.0 A 64.0 64.0 0 0 0 200.0 114.0 Z"»
  - `TEXT/PATH` «90°» vs path#1 — text box [224, 112.7, 16, 11.4]; geo attrs «d="M 264.0 178.0 A 64.0 64.0 0 0 0 200.0 114.0"»
  - `TEXT/CIRCLE` «90°» vs circle#15 — text box [224, 112.7, 16, 11.4]; geo attrs «cx="200.0" cy="178.0" r="64.0"»
  - `TEXT/PATH` «90°» vs path#5 — text box [480, 88, 16.6, 12.1]; geo attrs «d="M 452 214 L 580.0 214.0 A 128.0 128.0 0 0 0 452.0 86.0 Z"»
  - `TEXT/PATH` «90°» vs path#6 — text box [480, 88, 16.6, 12.1]; geo attrs «d="M 580.0 214.0 A 128.0 128.0 0 0 0 452.0 86.0"»
  - `TEXT/CIRCLE` «area = 2π ≈ 6.2831853 — exactly ×4» vs circle#16 — text box [351.8, 339.3, 200.8, 13.6]; geo attrs «cx="452.0" cy="214.0" r="128.0"»
- **fig#6** `0 0 640 372` — «Figure 7 — The timeline of the door: 1733, Saccheri publishes the hunt’s greates»
  - `TEXT/LINE` «1840» vs line#9 — text box [455.2, 200.6, 27.8, 14.3]; geo attrs «x1="463.2" y1="198.0" x2="463.2" y2="206.0"»

### `dld-design-procedure-discipline` — Digital Logic Design ()

- **fig#0** `0 0 640 226` — «Figure 1 — The design pipeline for the voter: verbal specification, the eight-ro»
  - `TEXT/TEXT` «2 · Tabulate it» × «0 0 0» — text box [191.5, 44.6, 97.1, 14.3]
  - `TEXT/TEXT` «2 · Tabulate it» × «0» — text box [191.5, 44.6, 97.1, 14.3]
- **fig#1** `0 0 270 226` — «Figure 2 — The voter circuit itself: wires a, b, c branch to three 2-input AND g»
  - `CLIP/text` «M = ab + ac + bc — three 2-input ANDs, one 3-input OR» — text box [-18.4, 202.4, 296.7, 12.1]; viewBox 0 0 270 226
- **fig#2** `0 0 268 234` — «Figure 3 — The guard on the map: the six invalid words shaded, covered by the AB»
  - `CLIP/text` «D = Σ(10…15) = AB + AC — the six invalid rows, two quads» — text box [-27.3, 212.1, 314.5, 12.3]; viewBox 0 0 268 234
- **fig#3** `0 0 240 238` — «Figure 4 — The guard as drawn in its factored form: A meets B+C in one AND, and »
  - `CLIP/text` «D = A(B + C) = AB + AC — the invalid-BCD guard, 4 literals» — text box [-36.5, 216.4, 313, 12.1]; viewBox 0 0 240 238
- **fig#4** `0 0 278 274` — «Figure 5 — The analysis flagship as drawn: two inverters, the disagreement ANDs »
  - `TEXT/TEXT` «g1 = a′b» × «g3 = g1 + g2» — text box [70.9, 35.4, 44.3, 12.1]
  - `CLIP/text` «F = (a′b + ab′)(a + b) — 7 drawn elements: 2 inverters, 3 ANDs, 2 ORs» — text box [-55.8, 252.4, 371.6, 12.1]; viewBox 0 0 278 274

### `dld-nand-nor-implementation` — Digital Logic Design ()

- **fig#1** `0 0 560 384` — «Figure 2 — The alternate-symbol panel. Row 1: one NAND drawn both ways — an AND »
  - `TEXT/TEXT` «NAND» × «a» — text box [36, 88.1, 40.9, 15]
  - `TEXT/TEXT` «NAND» × «b» — text box [36, 88.1, 40.9, 15]
  - `TEXT/TEXT` «≡» × «a» — text box [251.3, 84, 13.4, 18.8]
  - `TEXT/TEXT` «≡» × «b» — text box [251.3, 84, 13.4, 18.8]
  - `TEXT/TEXT` «≡» × «a» — text box [251.3, 206, 13.4, 18.8]
  - `TEXT/TEXT` «≡» × «b» — text box [251.3, 206, 13.4, 18.8]
- **fig#2** `0 0 560 488` — «Figure 3 — The multilevel bubble-push walk in three panels. Panel 1: the origina»
  - `TEXT/TEXT` «1 · the original mixed circuit — 6 gates, 3 types (NOT, AND, OR)» × «y» — text box [36, 52.7, 428.8, 14.4]
  - `TEXT/TEXT` «2 · the rewrite — y′z = (y + z′)′: complement the second product» × «x» — text box [36, 198.7, 431.9, 14.4]

### `geo-tangents-and-similar-figures-by-construction` — Geometry ()

- **fig#4** `0 0 640 470` — «Figure 5 — Figure F8 — the angle census dial for the standing witness: the red h»
  - `TEXT/TEXT` «A (1.8, 2.4)» × «90°» — text box [219.2, 97.3, 59.5, 13.6]

### `geo-inscribed-circumscribed-and-the-regular-polygons` — Geometry ()

- **fig#0** `0 0 640 452` — «Figure 1 — Figure F1 — the dual witness plate. The 3-4-5 right triangle A(0,0), »
  - `TEXT/TEXT` «O (2, 1.5)» × «BC = 5» — text box [352, 307.3, 50.6, 13.6]

### `dld-number-base-conversions` — Digital Logic Design ()

- **fig#1** `0 0 620 210` — «Figure 2 — The grouping board: one 16-bit word 1101001011110101, split into trip»
  - `TEXT/TEXT` «groups of 4 -> hex» × «1» — text box [60, 136.9, 111.7, 13.8]
  - `TEXT/TEXT` «groups of 4 -> hex» × «5» — text box [60, 136.9, 111.7, 13.8]

### `dld-unit-3-completion-review` — Digital Logic Design ()

- **fig#0** `2 5.7 702 354.6` — «Figure 1 — The Unit 3 concept map: chapter 1's and chapter 2's supplies rain dow»
  - `TEXT/TEXT` «NAND/NOR Wiring» × «POS→NOR» — text box [361.6, 143.2, 126.8, 14.9]
  - `TEXT/TEXT` «AND-OR → NAND-NAND» × «POS→NOR» — text box [360.2, 163.8, 129.7, 12.5]

### `dld-multiplication-division-shift-add` — Digital Logic Design ()

- **fig#2** `0 0 520 314` — «Figure 3 — The restoring-division loop for 13÷4: load, shift left, trial subtrac»
  - `TEXT/TEXT` «keep new R» × «q ← 1» — text box [210.7, 154.4, 72.5, 14.5]

### `dld-unit-4-completion-review` — Digital Logic Design ()

- **fig#0** `0 0 710 580` — «Figure 1 — The unit 4 concept map: the five seats inside the dashed container, c»
  - `TEXT/TEXT` «Unit 4 — combinational design» × «the procedure» — text box [285, 23.7, 169.9, 12.7]

### `wh-sources-literary-and-archaeological` — World History ()

- **fig#2** `0 0 620 396` — «Figure 3 — Figure 3. The radiocarbon decay curve, computed point by point: the r»
  - `TEXT/TEXT` «1» × «half‑life = 5730 years» — text box [74.5, 34.9, 7, 13.8]

### `wh-ming-qing-tribute-world` — World History ()

- **fig#0** `0 0 640 264` — «Figure 1 — The Ming-Qing timeline, true to scale. Ming 1368–1644 = 276 years; Qi»
  - `TEXT/TEXT` «Ming seat 1420–1644 = 224 years» × «Ming = 276 years» — text box [142.3, 199.3, 186.9, 13.6]

### `eng-voice-and-agreement-traps` — English ()

- **fig#1** `0 0 700 420` — «Figure 2 — The passive across eight cells: be conjugates, the participle never c»
  - `TEXT/RECT` «eight strings, one participle — the whole passive supply chain» vs rect#3 — text box [180.2, 383.8, 339.6, 12.5]; geo attrs «x="30" y="296" width="640" height="88" rx="8"»

### `pf-motion-graphs-read-honestly` — Foundation Physics ()

- **fig#0** `0 0 640 400` — «Figure 1 — The trapezoid day trip: a 4-second ramp to 8 m/s, a 6-second cruise, »
  - `TEXT/TEXT` «4» × «+2 m/s2» — text box [60.4, 228.7, 5.7, 11.4]

