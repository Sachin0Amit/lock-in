# MD_CH04_MASTER_PLAN — machine-design ch.4 'Joints: Bolted, Riveted and Welded' (ENG RUN 57)

## Shape
4 seats, one per planned lesson (book.ts order, prereq chain 3.3 -> 4.1 -> 4.2 -> 4.3 -> 4.4):

| seat | id | number | title | prereq | helper family | palette | key |
|---|---|---|---|---|---|---|---|
| A | md-bolt-preloaded-spring | 4.1 | The Bolt as a Preloaded Spring | md-miners-rule-cumulative | mdM | c772 | [0,3,3,2,1] |
| B | md-riveted-joints-efficiency | 4.2 | Riveted Joints and Their Efficiency | md-bolt-preloaded-spring | mdN | c782 | [4,1,4,2,3] |
| C | md-fillet-butt-welds | 4.3 | Fillet and Butt Welds Priced | md-bolt-preloaded-spring | mdO | c792 | [1,0,3,0,2] |
| D | md-eccentric-weld-groups | 4.4 | Eccentric Loads on Weld Groups | md-fillet-butt-welds | mdP | c802 | [4,2,1,0,1] |

## Registers (scripts/pin_check_md4.py 81/81 ALL GREEN — write EXACTLY these strings)
- **M17 (4.1)** OUR bolt: d 12, A_t 84.3 declared; grade 8.8-style S_p 600 / S_ut 800 / S_y 640 EXACT; E 200000, grip 40 -> k_b = 421500 EXACT; k_m = 4*k_b = 1686000 EXACT (declared steel-joint share, the 3-6 band named); **C = 0.2 EXACT**; F_i = 0.75*S_p*A_t = 37935 EXACT (sigma_i 450 EXACT); the 0.2*S_p preload floor = 10116 EXACT (sigma_floor 120 EXACT — OUR shop's discipline); P 16000 -> C*P 3200 EXACT, (1-C)*P 12800 EXACT, **F_b 41135 EXACT, F_c 25135 EXACT**; sigma_b 487.959668; n_y 1.311584; separation P_sep = 47418.75 EXACT; floor walk 34773.75 EXACT; amplitude law sigma_a pre = 37.959668 vs unpreloaded 189.798339, ratio = C EXACT (preload raises the mean, never the amplitude); torque rule T = K*F_i*d, K 0.2 dry nut factor -> 91044 N.mm = 91.044 N.m EXACT.
- **M18 (4.2)** allowables declared sigma_t 120 / tau_r 90 / sigma_b 180; lap t 10 / p 56 / d 16: solid p*t*sigma_t = 67200 EXACT; tearing 48000 EXACT (eta 5/7 = 0.714286); single shear 5760*pi = 18095.573685 (eta 0.269279); bearing 28800 EXACT (eta 3/7 = 0.428571); **lap governing = shear, eta 0.269279**; butt double shear 11520*pi = 36191.147369 (eta 0.538559 = 2x lap EXACT) — **the governing mode FLIPS to bearing (3/7)**; margin m = 1.5*d = 24 EXACT.
- **M19 (4.3)** h 8 -> throat 0.707*h = 5.656 EXACT (shop pricing); true h/sqrt(2) = 5.656854 (the honesty line); tau_w 96 / sigma_w 120 declared; single fillet 54297.6 EXACT; lap pair 108595.2 EXACT; true-throat pair 108611.601590 (gap < 0.02 percent); transverse pair 135744 EXACT; butt 12x100x120 = 144000 EXACT (full thickness); required-length walk at P 96000: total 176.803395, per side 88.401697.
- **M20 (4.4)** group: two vertical fillets L 120, b 100, h 6 -> throat 4.242 EXACT; A = 1018.08 EXACT; P 24000 at e 150: tau' = 23.573786; J = L*b^2/2 + L^3/6 = 888000 EXACT; r_max = sqrt(6100) = 78.102497; M = 3,600,000 EXACT; tau'' = 74.642089; tau_max = sqrt(tau'^2 + tau''^2) = 78.276209 (perpendicular composition at the top point); n = 96/78.276209 = 1.226426 (SAFE but thin); size walk to h 10 (throat 7.07 EXACT): tau'' 44.785254, tau' 14.144272, tau_max 46.965725, n 2.044044; load walk P_max = 29434.230747.

## Key law (seated_keys.json, probe_md4_keys.py vs the FRESH LIVE census)
census 1,208 lessons / 856 distinct keys, dumped 2026-12-31T02:15:09.268Z; md bank 9 keys; 28 carried seated keys excluded; pairwise spreads 4/4/4/5/4/4; each key >= 4 distinct digits; disjoint from LIVE + banks.

## Born-ELI5 (amendment 17) + hard laws per seat
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/Hence/(therefore) step-array solutions (no step numbers), >= 2 with solution figures; >= 6 body figures in the seat's own design system; aria-label on every svg; fontSize >= 9.5; in-viewBox; labels on plates/haloed; NO caret (unicode superscripts only); no raw $; quiz 5x5 on the seated key with explains >= 60 chars; formal definition callouts carry 'In five-year-old words: ...' glosses; warm coach voice; name-and-gloss at first use; home-first analogies.

## Sources (SOURCE_LOG keys)
- eng-md-ch4-shigley-ch89 — Shigley's Mechanical Engineering Design (Budynas & Nisbett, REAL BOOK): ch.8 'Screws, Fasteners, and the Design of Nonpermanent Joints' 8.1-8.15 + ch.9 'Welding, Bonding, and the Design of Permanent Joints' 9.1-9.10, the EXACT live section register via the LoC ECIP TOC catdir.loc.gov/catdir/toc/ecip0618/2006024364.html, fetched live 2026-12-31 (8.4-8.9 the joint-stiffness/preload register; 8.11 fatigue loading of tension joints; 9.2 butt and fillet welds; 9.3-9.5 weld stresses/strength; 9.9 bolted and riveted joints loaded in shear).
- eng-md-ch4-khurmi-rivets — Khurmi & Gupta, A Textbook of Machine Design (REAL BOOK, the Indian pole): the riveted-joint chapter's structure (rivet heads, lap/butt forms, the tearing/shear/bearing failure census, efficiency) corroborated live via the MRCET Machine Design-I digital notes TOC + the S. Chand LPSPE bibliographic record, 2026-12-31.
- eng-md-ch4-boltjoint-web — Bolt Science 'Joint Diagrams with External Forces Applied' + University of Portland ME401 FastenerNotes (C = k_b/(k_b+k_m), the clamp/bolt force split, separation) + RoyMech preloading table, fetched 2026-12-31.
- eng-md-ch4-weld-web — the throat pricing band (t = 0.707*leg for equal-leg 90-degree fillets; the electrode allowable named) corroborated across weld engineering references, 2026-12-31.
- gate-2026-me-syllabus — the GATE ME design-of-joints line (already in the registry).

STUDY-NEVER-REPRODUCE absolute: registers, exposition, every figure OURS; no book figure/example/number-table reproduced.
