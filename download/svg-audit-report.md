# LockIn Library — SVG Deep Audit Report

Generated 2026-12-08 00:35 · detector: root-space (CTM-mapped), house halo law (paint-order stroke + white stroke = clean), clip tolerance 1.5u, intentional strike / box / ring seatings exempt.

## Scope

- Lessons audited: **482 / 482** registered written lessons
- Figures audited: **1608** (body figures + solution figures rendered in-page)
- Error-figures: **15** across 14 lessons
- Issue census: TEXT/LINE ×13, TEXT/POLYGON ×7, TEXT/RECT ×4, TEXT/TEXT ×2, TEXT/PATH ×2, TEXT/CIRCLE ×1

## Autofixes applied this cycle (10)

- `fecon-income-and-cross-registers` fig#1 — halo on «more demanded at every price (normal goo» (TEXT/POLYGON)
- `fecon-the-time-honesty` fig#0 — halo on «D long run» (TEXT/LINE)
- `fecon-the-time-honesty` fig#1 — halo on «habits re-formed, durables replaced,» (TEXT/POLYGON)
- `fecon-percentage-changes-and-elasticities` fig#1 — halo on «bottom: E ≈ 0.18» (TEXT/CIRCLE)
- `fecon-elasticity-and-its-applications` fig#1 — halo on «Year one — the short run» (TEXT/RECT)
- `fecon-externalities-public-goods-and-common-resources` fig#0 — halo on «Q = 20 · P = ₹70» (TEXT/LINE)
- `fecon-the-twin-worries` fig#1 — halo on «seeking work, output lost» (TEXT/PATH)
- `fecon-globalisations-register` fig#0 — halo on «medicines and gems go out» (TEXT/RECT)
- `fecon-globalisations-register` fig#0 — halo on «crude oil and machinery come in» (TEXT/RECT)
- `micro-the-budget-line` fig#0 — halo on «slope = −PF/PE = −2» (TEXT/POLYGON)

## Flagged lessons

| lesson | book | error-figs | types |
|---|---|---|---|
| `fecon-the-time-honesty` | Foundation Economics | 2 | TEXT/LINE×2, TEXT/TEXT×1, TEXT/POLYGON×1 |
| `pf-simple-machines-and-the-lever` | Foundation Physics | 1 | TEXT/POLYGON×3 |
| `fecon-income-and-cross-registers` | Foundation Economics | 1 | TEXT/POLYGON×1 |
| `fecon-percentage-changes-and-elasticities` | Foundation Economics | 1 | TEXT/CIRCLE×1 |
| `fecon-elasticity-and-its-applications` | Foundation Economics | 1 | TEXT/RECT×1 |
| `fecon-the-surplus-ledger` | Foundation Economics | 1 | TEXT/POLYGON×1 |
| `fecon-the-deadweight-arithmetic` | Foundation Economics | 1 | TEXT/LINE×4 |
| `fecon-externalities-public-goods-and-common-resources` | Foundation Economics | 1 | TEXT/LINE×1 |
| `fecon-the-expenditure-map` | Foundation Economics | 1 | TEXT/PATH×1 |
| `fecon-the-twin-worries` | Foundation Economics | 1 | TEXT/PATH×1 |
| `fecon-the-rbi-named` | Foundation Economics | 1 | TEXT/TEXT×1 |
| `fecon-globalisations-register` | Foundation Economics | 1 | TEXT/RECT×2 |
| `micro-the-budget-line` | Microeconomics | 1 | TEXT/LINE×4, TEXT/POLYGON×1 |
| `micro-introductory-microeconomics-introduction-theory-of-consumer-behaviour` | Microeconomics | 1 | TEXT/LINE×2, TEXT/RECT×1 |

## Unresolved issues needing judgment

Every remaining flag below needs a source-level decision in `src/data/library/books/**` (labels repositioned or haloed, viewBox/layout math adjusted in factories). Exact location: book / lesson / figure index (0-based, in page order) / type / label.

### `fecon-the-time-honesty` — Foundation Economics ()

- **fig#0** `0 0 700 330` — «Figure 1 — The same price rise on two horizons. In both panels the price rises f»
  - `TEXT/TEXT` «Quantity (units)» × «D long run» — text box [504.5, 279.8, 73.1, 13.3]
  - `TEXT/LINE` «Quantity (units)» vs line#13 — text box [504.5, 279.8, 73.1, 13.3]; geo attrs «x1="414" y1="90" x2="504" y2="290"»
  - `TEXT/LINE` «D long run» vs line#13 — text box [502, 277.1, 55.7, 13.3]; geo attrs «x1="414" y1="90" x2="504" y2="290"»
- **fig#1** `0 0 720 300` — «Figure 2 — A market's answer to a price rise, week by week and year by year. In »
  - `TEXT/POLYGON` «habits re-formed, durables replaced,» vs polygon#7 — text box [559.5, 90.4, 151.1, 12.1]; geo attrs «points="560,90 550,85 550,95"»

### `pf-simple-machines-and-the-lever` — Foundation Physics ()

- **fig#1** `0 0 680 360` — «Figure 2 — The three lever classes on one strip: Class I puts the fulcrum betwee»
  - `TEXT/POLYGON` «F» vs polygon#18 — text box [116.9, 144.9, 6.1, 11.4]; geo attrs «points="120,150 108,172 132,172"»
  - `TEXT/POLYGON` «F» vs polygon#19 — text box [286.9, 144.9, 6.1, 11.4]; geo attrs «points="290,150 278,172 302,172"»
  - `TEXT/POLYGON` «F» vs polygon#20 — text box [506.9, 144.9, 6.1, 11.4]; geo attrs «points="510,150 498,172 522,172"»

### `fecon-income-and-cross-registers` — Foundation Economics ()

- **fig#1** `0 0 700 330` — «Figure 2 — What a 10% rise in income does to two demand curves. Left panel, the »
  - `TEXT/POLYGON` «more demanded at every price (normal good)» vs polygon#12 — text box [83.1, 68.6, 189.8, 11.7]; geo attrs «points="127,83 118,80 123,89"»

### `fecon-percentage-changes-and-elasticities` — Foundation Economics ()

- **fig#1** `0 0 620 400` — «Figure 2 — The demand curve P = 100 − 2Q, one constant slope, three elasticities»
  - `TEXT/CIRCLE` «bottom: E ≈ 0.18» vs circle#11 — text box [384.8, 277.6, 85.4, 13.1]; geo attrs «cx="420" cy="280" r="5"»

### `fecon-elasticity-and-its-applications` — Foundation Economics ()

- **fig#1** `0 0 700 300` — «Figure 2 — The two-horizon ledger of a 30% price rise on demand with short-run e»
  - `TEXT/RECT` «Year one — the short run» vs rect#4 — text box [103.2, 25.1, 135.6, 13.3]; geo attrs «x="160" y="32" width="70" height="218" rx="6"»

### `fecon-the-surplus-ledger` — Foundation Economics ()

- **fig#0** `0 0 640 480` — «Figure 1 — The surplus ledger of the standing market at equilibrium. Demand P = »
  - `TEXT/POLYGON` «Consumer surplus» vs polygon#14 — text box [104.9, 154, 90.2, 12.9]; geo attrs «points="80,100 320,220 80,220"»

### `fecon-the-deadweight-arithmetic` — Foundation Economics ()

- **fig#0** `0 0 700 385` — «Figure 1 — A binding ceiling at ₹50 (panel A) and a binding floor at ₹70 (panel »
  - `TEXT/LINE` «15» vs line#14 — text box [214.8, 320.6, 10.7, 11.7]; geo attrs «x1="220" y1="332" x2="220" y2="340"»
  - `TEXT/LINE` «20» vs line#15 — text box [264.8, 320.6, 10.7, 11.7]; geo attrs «x1="270" y1="332" x2="270" y2="340"»
  - `TEXT/LINE` «15» vs line#30 — text box [594.8, 320.6, 10.7, 11.7]; geo attrs «x1="600" y1="332" x2="600" y2="340"»
  - `TEXT/LINE` «20» vs line#31 — text box [644.8, 320.6, 10.7, 11.7]; geo attrs «x1="650" y1="332" x2="650" y2="340"»

### `fecon-externalities-public-goods-and-common-resources` — Foundation Economics ()

- **fig#0** `0 0 760 460` — «Figure 1 — The workshop's two costs and one triangle. Demand crosses private cos»
  - `TEXT/LINE` «Q = 20 · P = ₹70» vs line#12 — text box [312, 180.7, 88.9, 11.9]; geo attrs «x1="390" y1="183" x2="466" y2="178"»

### `fecon-the-expenditure-map` — Foundation Economics ()

- **fig#0** `0 0 920 520` — «Figure 1 — The expenditure map. Four buyers — households (C), firms (I), governm»
  - `TEXT/PATH` «NX» vs path#3 — text box [432, 429.7, 18.8, 14.4]; geo attrs «d="M 404 452 Q 486 452 552 320"»

### `fecon-the-twin-worries` — Foundation Economics ()

- **fig#1** `0 0 760 450` — «Figure 2 — Figure 2 · The labour-force map. Of 200 adults, 100 are in the labour»
  - `TEXT/PATH` «seeking work, output lost» vs path#8 — text box [277, 292.7, 106.5, 11.9]; geo attrs «d="M330,284 L330,318"»

### `fecon-the-rbi-named` — Foundation Economics ()

- **fig#0** `0 0 800 500` — «Figure 1 — The RBI at the centre. The government and the banks bank with the RBI»
  - `TEXT/TEXT` «(accounts and payments)» × «currency out» — text box [414, 146.2, 117.9, 11.6]

### `fecon-globalisations-register` — Foundation Economics ()

- **fig#0** `0 0 880 500` — «Figure 1 — The four crossings of globalisation, each with an Indian example, dra»
  - `TEXT/RECT` «medicines and gems go out» vs rect#11 — text box [507.9, 94.2, 114.3, 11.8]; geo attrs «x="520" y="70" width="340" height="370" rx="10"»
  - `TEXT/RECT` «crude oil and machinery come in» vs rect#10 — text box [246.1, 162.2, 138.5, 11.8]; geo attrs «x="20" y="70" width="340" height="370" rx="10"»

### `micro-the-budget-line` — Microeconomics ()

- **fig#0** `0 0 640 420` — «Figure 1 — The budget line for income ₹1,000 with prices ₹100 and ₹50: it runs f»
  - `TEXT/LINE` «20» vs line#19 — text box [68, 89, 11.2, 12.1]; geo attrs «x1="85" y1="95" x2="80" y2="95"»
  - `TEXT/LINE` «15» vs line#18 — text box [68, 154, 11.2, 12.1]; geo attrs «x1="85" y1="160" x2="80" y2="160"»
  - `TEXT/LINE` «10» vs line#17 — text box [68, 219, 11.2, 12.1]; geo attrs «x1="85" y1="225" x2="80" y2="225"»
  - `TEXT/LINE` «5» vs line#16 — text box [73.5, 284, 5.7, 12.1]; geo attrs «x1="85" y1="290" x2="80" y2="290"»
  - `TEXT/POLYGON` «slope = −PF/PE = −2» vs polygon#29 — text box [373.7, 298.5, 92.6, 12.1]; geo attrs «points="85,355 525,355 85,95"»

### `micro-introductory-microeconomics-introduction-theory-of-consumer-behaviour` — Microeconomics ()

- **fig#1** `0 0 660 512` — «Figure 2 — The four shapes of consumer-theory questions, one worked cue per shap»
  - `TEXT/LINE` «E» vs line#9 — text box [347, 89.4, 6.4, 11.8]; geo attrs «x1="354" y1="92" x2="354" y2="172"»
  - `TEXT/LINE` «E» vs line#13 — text box [495, 89.4, 6.4, 11.8]; geo attrs «x1="502" y1="92" x2="502" y2="172"»
  - `TEXT/RECT` «12» vs rect#32 — text box [27.5, 334.4, 10.5, 11.8]; geo attrs «x="30" y="312" width="284" height="112"»

