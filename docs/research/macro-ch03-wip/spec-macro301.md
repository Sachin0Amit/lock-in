# SPEC seat 33-a — lesson 3.1 "The MPC Ledger"
Part: docs/research/macro-ch03-wip/part-macro301.ts | Engine: v-macro301.ts
Palette prefix macro3A. Export `lessonMacro301`.

- id: `macro-kc-mpc-ledger` | number: `3.1` | title: `The MPC Ledger`
- prerequisites: `['macro-mon-ncert-money-banking']`
- sources: `['ncert-macro-income-determination', 'mankiw-macro-arc']`
- quiz key (EXACT): `answer` = [0,0,0,1,4]

World W: C = 120 + 0.75Y; MPC 0.75; MPS 0.25; break-even Y_B = 480.

PINNED NUMBERS (engine recomputes from primitives):
- Schedule (income Y, consumption C, saving S):
  0 -> 120 / −120;  200 -> 270 / −70;  400 -> 420 / −20;  480 -> 480 / 0;
  600 -> 570 / 30;  800 -> 720 / 80;  1000 -> 870 / 130.
- APC ladder: 200 -> 1.35; 400 -> 1.05; 480 -> 1.00 (break-even);
  600 -> 0.95; 800 -> 0.90; 1000 -> 0.87. APS = 1 − APC: −0.35 / −0.05 / 0 / 0.05 / 0.10 / 0.13.
- MPC from any consecutive pair = 0.75 exactly (ΔC/ΔY = 150/200 = 0.75).
- Break-even Y_B = a/(1−b) = 120/0.25 = 480 (C crosses the 45° line; S = 0).
- MPC + MPS = 1 identity; MPC in (0,1); saving can be negative below Y_B
  (dissaving funded from past wealth), never below −a at Y = 0.

OUTLINE (headings):
1. Why households need a ledger (consumption as the largest AD component;
   the consumption function's two parameters — the autonomous intercept a
   and the slope b; our a = 120, b = 0.75).
2. The schedule and the 45° geometry (the table above; C line vs the 45°
   line; the break-even crossing at 480; dissaving region left of it).
3. MPC, MPS and the two propensities (definitions; the ladder read from the
   schedule; MPC+MPS = 1 derivation; MPC between 0 and 1 — the Keynesian
   fundamental psychological law named honestly).
4. APC and APS: the averages drift (the APC ladder; why APC falls with Y —
   the fixed intercept spread over a growing denominator; APC > 1 below
   break-even; APC + APS = 1).
5. The exam corner (CUET/UGC-NET unit 2/IES/CBSE ch.4-style numericals;
   the schedule-to-propensities drill).

BLOCK CONTRACT: 4 body figures (captions `Figure 1 · ` … `Figure 5 · `),
each with aria-label; table (the schedule); >= 1 derivation (MPC+MPS = 1);
>= 1 terms; >= 1 formula; >= 1 example (a worked schedule read); callouts
including definition + insight + exam tones; >= 6 of the 15 exercises carry
solution figures. Word floor 6000, aim 6,400–7,000.

FIGURE PLAN (SVG, palette macro3A only):
- F1 the consumption cross: axes 0..1000, 45° line, C line from (0,120) to
  (1000,870), break-even dot at (480,480) with badge, dissaving region tinted.
- F2 the MPC staircase: ΔY 200 steps vs ΔC 150 steps, the ratio read 150/200
  = 0.75 carried beside each rung.
- F3 the APC glide: Y on x, APC on y from 1.35 down to 0.87, break-even 1.00
  line dashed, the 480 crossing marked.
- F4 the savings schedule: S line from (0,−120) to (1000,130), zero crossing
  at 480, negative region shaded light.
- Solution figures (3-4): a saving-read bar pair at Y=600 (C 570 + S 30 = Y),
  the APC arrow read at Y=800 (720/800 = 0.90), the break-even geometry zoom.

15 EXERCISES L1..L6 = 2/3/3/3/2/2 (every solution a steps array):
worlds allowed: W plus variant V1 (a=100, b=0.8: break-even 500; C(250)=300,
APC 1.2; S(600)=20). Recompute every answer in the engine. L6 = the APC
monotonicity proof + a schedule-construction question.
