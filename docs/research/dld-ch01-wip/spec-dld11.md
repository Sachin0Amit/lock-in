# spec-dld11 — seat 1.1 'The Digital Idea: Why Two Levels' (agent DLD11)

- id: `dld-why-two-levels` · number: `1.1` · title: `The Digital Idea: Why Two Levels`
- concepts: two-level signals, noise margin, the 2^n ladder, bits per decimal digit, ADC resolution, binary vs decimal wires, the digital idea
- objectives: explain why hardware prices two levels over ten; compute state counts and noise margins; place an ADC's resolution
- sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2']
- quiz key (pinned): `[2,4,1,0,3]` · word floor 7,000
- prerequisites: [] (the book's first lesson — state that plainly in the opening)

ARC (7 sections; write them as headings in this order):
1. 'The Question the Whole Shelf Answers' — two levels price better than ten; the opening frames the chapter (name the seven siblings that follow); the 2^n ladder table from pins (2,4,8,16,32,64,256,1024,4096,65536); figure 1: the 2^n state ladder (doubling staircase SVG).
2. 'What a Signal Costs: the Noise-Margin Argument' — a 5 V swing split into 2 levels = 2.5 V spacing vs 10 levels = 0.5 V spacing (5:1 margin ratio); the illustrative misread model (sigma = 0.30 V): binary ~3.1e-05 vs ten-level ~4.0e-01 per boundary — roughly four orders of magnitude; definition callout 'noise margin'; figure 2: two voltage rails vs ten crowding levels (label the margins).
3. 'Counting States: the Ladder That Doubles' — 8 wires x 2 states = 256 combinations vs 8 x 10 = 100,000,000 for a decimal-symbol wire; log2(10) = 3.321928 bits per decimal digit; why 3 decimal digits need 10 bits (9.9658 -> 10).
4. 'From Analog to Digital: the Sampling Idea' — an ADC quantizes; resolution ladder over 5 V from pins (4-bit 312.5 mV, 8-bit 19.531 mV, 12-bit 1.221 mV, 16-bit 76.3 uV); example: the 8-bit step; figure 3: ADC staircase (input voltage vs code).
5. 'Why Engineers Chose Two' — the historical+insight callouts: reliability economics, binary circuits need only distinguish 'low/high'; names the doorstep: Boolean Algebra (ch.2) builds the algebra on this choice.
6. 'The Digital Idea in One Table' — summary table: property, analog/decimal view, binary view; terms block (bit, two-level signal, noise margin, ADC, resolution).
7. 'Check yourself' quiz (keys [2,4,1,0,3]) + Exercises (5-6 Qs, sets L1/L2, 2 solution figures: the margin diagram + an ADC step computation).

PIN RULES: only pin-table numbers; the erfc model must be described as an honest illustrative Gaussian-noise model, not a hardware claim. One 'historical' callout allowed (bit/byte naming folklore as folklore).
