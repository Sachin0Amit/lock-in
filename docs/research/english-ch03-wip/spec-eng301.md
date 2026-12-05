# spec-eng301 — seat 3.1 "The Modals' Register" (LANG RUN 5; rebuilt post-rollback)

Write `docs/research/english-ch03-wip/part-eng301.ts` per SPEC_CORE.md + this spec.
Export `lessonEng301`, id `eng-modals-register`, number '3.1', title `The Modals' Register`.
sources: `['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3']`. prerequisites: `['eng-first-drills-craft']`.
Quiz key digits: `[2,0,1,3,2]` (pin-checker-asserted; engineer the option order so the
correct answers sit exactly there). Exercises split: L1×3, L2×3, L3×3, L4×2, L5×2, L6×2.

## Pinned numbers (pin_check_eng301.py 59/59 GREEN — print exactly these)

- Nine modals: can, could, may, might, must, shall, should, will, would (the closed class;
  need/have to named as the semi-modal beside, never counted in the nine).
- Politeness ladder, four rungs rising: can → could → would → might (each rung further
  from the speaker's own want = more polite). Worked asks (OUR OWN): "Can you pass the
  salt?" → "Could you open the window?" → "Would you mind helping me?" → "Might I borrow
  your pen?"
- Speaker-commitment scale, six rungs falling: will 100 → must 95 → should 75 → may 50 →
  might 30 → can't 0. HONESTY LAW: the scale is OUR teaching scale of the speaker's
  commitment, not an oracle probability — say so in prose AND in the figure caption.
- Negation trap: mustn't = prohibition; needn't / don't have to = release. can't on the
  scale = certainty of the negative. Never print mustn't ≈ don't have to.
- Two-job honesty: could = past ability AND present polite ask; may = permission AND
  possibility; shall = offers/suggestions (Shall we?) and legal duty.
- Three functions the register prices: permission, obligation, probability.

## Section plan (≈ 6,500 words; blocks per SPEC_CORE)

1. Open paras (3): ch.2's grid named the verbs by time; this lesson prices the verbs by
   COMMITMENT. The nine-modal census; the register idea (the same fact said at three
   commitments: "He will be home" / "He should be home" / "He might be home").
2. Section "The politeness ladder" (heading + 3 paras + F1 + callout insight): distance
   = politeness; the four rungs with the four worked asks; the Indian classroom honesty
   (the bare "Give me the book" vs the rungs).
3. Section "The probability scale" (heading + 3 paras + F2 + table of the six rungs with
   an example sentence each + exam callout: IELTS/TOEFL writing rewards hedged claims —
   should/may/might are the writer's damping tools).
4. Section "Obligation and its two negations" (heading + 3 paras + F3 twin-panel figure:
   mustn't forbids vs needn't releases; school-rules examples; the must→had to past note).
5. Section "The two-job words" (heading + 3 paras + F4 three-function map with modal
   chips; could/may/shall's double readings; context picks the reading).
6. Image block: raster `/figures/english/eng-3-1-modals-desk.webp` after the politeness
   section (caption ties the enquiry-desk scene to the register: the clerk's answer
   chooses a commitment; the picture carries no words).
7. terms (9): modal auxiliary, the register, commitment scale, politeness ladder,
   semi-modal, prohibition, release, hedge, two-job word.
8. formula (4): `politeness \\uparrow = distance \\uparrow`; `mustn't \\neq needn't`;
   `will(100) > must(95) > should(75) > may(50) > might(30) > can't(0)`; `past \\ of \\ can = could`
   (all latex with DOUBLED backslashes, notes plain).
9. quiz: 5 items, key digits `[2,0,1,3,2]`, explains ≥ 60 chars.
10. exercises: 15 per the split; ≥3 carry solution figures — L3Q1 the commitment-scale
    bar re-drawn for an exam sentence; L4Q1 the mustn't/needn't decision flow; L5Q1 the
    ladder re-drawn for a request rewrite. Solution voice: `Sol. — ...` first line, then
    `Now, ...`, `Then, ...`, `So, ...`, `Hence, ...`.
11. close paras (2-3): the register owned; bridge to 3.2 (the conditional ladder climbs
    distance-from-reality the way this ladder climbed politeness).

## Figure plan (4 body SVGs + 3 solution SVGs — computed, no overlaps, amendment-16 safe)

- F1 (720×300) the ladder: four ascending rungs, each a rounded box with the modal + its
  worked ask; rung numbers as light discs with dark digits ≥10.5px.
- F2 (720×280) the commitment scale: vertical 100→0, six tick rows with the modal chip +
  example sentence; the can't row visually distinct (red ring).
- F3 (760×300) twin panels: MUSTN'T panel (prohibition, red ring) vs NEEDN'T panel
  (release, green) — light plates, dark ink.
- F4 (720×320) three-function map: three columns (permission/obligation/probability),
  the nine modal chips distributed, two-job chips with a small "×2" badge (dark digit on
  light disc).
- Solution figs: L3Q1 scale bars (720×240); L4Q1 decision flow (700×260, computed
  arrowheads, labels clear of strokes); L5Q1 ladder rewrite panel (720×260).
