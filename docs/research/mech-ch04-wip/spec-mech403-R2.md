# SPEC mech403-R2 — COMPLETION RETRY (the staged part is incomplete; finish it)

You are the completion retry for agent mech403 (ENG RUN 5). The prior seat staged:
- `docs/research/mech-ch04-wip/v-mech403.ts` — engine, 87 pass / 11 fail — ALL 11 FAILS ARE PART-SIDE (the part is incomplete); the engine pins themselves are green
- `docs/research/mech-ch04-wip/part-mech403.ts` — 634 lines, 3,911 counted words, ends with `/* >>>APPEND<<< */` inside the blocks array, `],\n}` closing

YOUR ONLY JOB: complete `docs/research/mech-ch04-wip/part-mech403.ts` so the engine harness exits 0 (0 fails). Do NOT touch v-mech403.ts (you may READ it to see exactly what the checks want).

READ FIRST:
1. `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/spec-mech403.md` (the content contract — sections 5-11, the exercise register, quiz key [0,2,1,3,3])
2. `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/part-mech403.ts` (the staged part — study its voice, the c41 palette, the mech4C* helper style, what sections already exist)
3. `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/v-mech403.ts` (the failing checks P12-P20: read their exact messages)
4. `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/part-mech303.ts` (exemplar for the tail sections: exercises sets shape, quiz shape, solution-figure pattern)

RUN: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech403.ts` — iterate until `mech403 TOTAL: 98 pass, 0 fail` (or all-green under the harness's own count) and exit 0.

THE REMAINING DELIVERABLES (replace the `/* >>>APPEND<<< */` marker by appending, in order):
1. >= 3 `example` blocks (>= 4 steps each, `kind: 'example'` with `steps` arrays, Sol.-first Cengage voice): (a) the capstan derivation + dock hold (500 N → 8451.012086 N at 3 wraps, μ = 0.15); (b) the band brake end to end (T2 = 964.255950, T1 = 3964.255950, F_act = 792.851190 N); (c) the clutch both assumptions (40 N·m wear vs 40.833333 N·m pressure).
2. An exam `callout` (tone 'exam') — T1 is the tight side; β in radians; the smaller wrap governs; torque = (T1−T2)r; uniform wear for run-in faces.
3. The `exercises` block: 15 questions in 3 levels (L1×5, L2×5, L3+×5 — follow part-mech303's sets/level shape), EVERY question carrying a full `solution` steps array (Sol.-first, clause-wise `$...$` math, terminal ∴ line). Answers PINNED (engine-verified): Ex1 ratio 1.874460; Ex2 43.376212; Ex3 hold 1168.983412 N; Ex4 T2 1497.875443 (ΔT 3000, ratio 3.002837); Ex5 792.851190 N; Ex6 31.5 N·m; Ex7 32.357143 N·m; Ex8 ×3 = 94.5 N·m; Ex9 P = 6135.795478 W; Ex10 wraps 160.811864°/199.188136°; Ex11 0.772736; Ex12 ratio 20.408040 → 6122.412040 N; Ex13 366.203318 N·m; Ex14 T_max = 2200/12.566371·(ratio... engine-derive: P = ΔT·v with v = 12.566371 m/s → ΔT = 175.06 N → T_max = T2·ratio engine-pins); Ex15 the scope read (idlers/creep/multi-stage → theory-of-machines, cross-referenced). Compute Ex14's exact value yourself with code before writing it (the engine recomputes it).
4. >= 3 SOLUTION figures (computed SVG via the existing mech4C* helpers' style, kind 'figure' placed INSIDE exercise solutions): a drum with the tension arc + T1/T2 labels; the band-brake lever geometry; the clutch annulus. Labels >= 30 px from every stroke (the engine's P16i check measures this — fix any reported collision by moving the label or the stroke, never by deleting the check).
5. The quiz block (5 MCQs, `answer` indices PINNED [0,2,1,3,3], 4 options each, discriminating distractors).
6. A witness-census `table` block carrying the pinned magnitudes: 2.566332, 2279.690639, 680.077340, 3964.255950, 792.851190, 40.833333, 10255.324685, 160.811864, 0.730951, 8451.012086 (check P20's exact expectation in the engine).
7. Bring countLessonWords >= 6,000 (target 9,500+): the exercises' full solutions + the new examples carry most of it. Do NOT pad with filler — real Cengage steps.

FORMAT LAW: double-backslashed TeX in TS strings (`\\Sigma`, `\\times`, `\\mu`, `\\beta`); no `\qquad` in `$...$`; no `$$`; SVG text PLAIN (U+2212 minus, no `$` inside SVG text); no hyphen-minus before a digit inside SVG text; no lone backslash-letter TeX commands (scan with regex `(?<!\\)\\[a-zA-Z]` excluding `\uXXXX`).

Report: final engine score, word count, what you appended, any engine-vs-spec reconciliations.
