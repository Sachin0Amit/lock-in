# SPEC — MATHS RUN 158, SEAT 4.4 (cg404 body-only)

You are authoring seat 4.4 of chapter 4 "The Circle" of the LockIn Library's
Coordinate Geometry book. This is a WRITING task: read the reference files,
then WRITE ONE TypeScript file. Do NOT run builds, servers, lint, git or
tests. Do NOT touch any file except your output file.

OUTPUT FILE (write it, exactly):
/home/z/my-project/docs/research/cg-ch04-wip/part-cg404-body.ts

READ FIRST (in this order):
1. /home/z/my-project/docs/research/cg-ch04-wip/part-cg404-helpers.ts — your
   figure API. It defines: palette const cg404C; helpers cg404Txt/cg404Halo/
   cg404Line/cg404Dot/cg404Ring/cg404Circ/cg404Rect/cg404Arrow/cg404RightAngle/
   cg404Tick/cg404Contact/cg404Badge/cg404Svg; mappers X44(OX,u,x)/Y44(OY,u,y);
   axis frame cg404Axes; SIX pre-built body figures cg404F1(title,desc)..
   cg404F6(title,desc) and THREE pre-built solution figures
   cg404QF1(title,desc)..cg404QF3(title,desc), each returning a full <svg>
   string.
2. /home/z/my-project/docs/research/CG_CH04_MASTER_PLAN.md — section
   "### 4.4 Two Circles: the Radical Axis and Contact Cases (seat cg404)"
   holds ALL your pinned numbers (W1-W6, E1-E5, quiz key [4,3,3,1,0]). Every
   number you write must come from those pins or be arithmetic you recompute
   in-line and show. NEVER invent a number.
3. /home/z/my-project/docs/research/cg-ch04-wip/part-cg403-body.ts — the
   FORMAT TEMPLATE from sibling seat 4.3. Copy its structure exactly: the
   header comment, `import type { Lesson } from
   '../../../src/data/library/types'`, `export const lessonCg404: Lesson =
   { ... }` with id/number/title/concepts/objectives/prerequisites/sources/
   blocks; the block vocabulary (para, heading, callout with tone
   definition|insight|warning, equation with latex+note, derivation, figure
   with svg+caption, quiz, exercises) and the quiz/exercises shapes there.

WHAT THE FIGURES DRAW (your prose must match them exactly):
- cg404F1: the radical axis of the workhorse C (centre (2,-1), r=5) and C2
  (centre (6,7), r=3) standing perpendicular to the line of centres; the foot
  of the perpendicular from C marked at (4.4,3.8).
- cg404F2: the five contact cases composite (DISJOINT / EXTERNAL TOUCH /
  INTERNAL TOUCH / INTERSECTING / CONTAINED) sorted by one distance
  comparison.
- cg404F3: three circles C, C2, C3 (centre (4,1), r=sqrt(5)) meeting at the
  radical centre (4,4), with the orthogonal circle x^2+y^2-8x-8y+28=0
  (centre (4,4), r=2) cutting all three.
- cg404F4: four common tangents for the disjoint pair (C and C2), meeting at
  the external and internal homothety centres; transverse length 4, direct
  length 2sqrt(19)~=8.7178.
- cg404F5: the intersecting case C and C6 (centre (5,2), r=4) where the
  radical axis IS the common chord; intersections x=(17+-sqrt(119))/4.
- cg404F6: zoom at the touch point (7,-1) of the external-touch pair C and
  C4 (centre (10,-1), r=3) where the radical axis x=7 IS the common tangent.
- cg404QF1 (solution figure): trio A: x^2+y^2-9=0 (centre (0,0), r=3),
  B: x^2+y^2-12x+15=0 (centre (6,0), r=sqrt(21)), C: x^2+y^2-12y+27=0
  (centre (0,6), r=3); radical axes x=2 and y=3; radical centre (2,3) with
  power 4 to ALL THREE; the orthogonal circle x^2+y^2-4x-6y+9=0 (centre
  (2,3), r=2); orthogonality census 0=-9+9, 24=15+9, 36=27+9 via
  2g1g2+2f1f2=c1+c2.
- cg404QF2 (solution figure): the equal-radii intersecting pair x^2+y^2=25
  (centre (0,0)) and x^2+y^2-8x-6y=0 (centre (4,3), r=5); radical axis
  8x+6y-25=0; CM=2.5; common chord P1P2=5sqrt(3)~=8.6603; the chord's
  midpoint (2,1.5) = the centres' midpoint; perpendicular feet coincide there.
- cg404QF3 (solution figure): the smallest circle cutting C and C2
  orthogonally — its centre rides the radical axis x+2y-12=0 at the foot of
  the perpendicular from (2,-1): (22/5,19/5)=(4.4,3.8); r^2=19/5~=3.8,
  r~=1.9494; also orthogonal to C2 (d^2=1.6^2+3.2^2=12.8=9+3.8=r2^2+r^2).

REQUIRED LESSON SHAPE:
- id: 'cg-two-circles-radical-axis-contact'; number: '4.4'; title: 'Two
  Circles: the Radical Axis and Contact Cases'.
- concepts: 6 short chips (e.g. 'the radical axis S − S₂ = 0',
  'perpendicularity to the line of centres', 'the five contact cases priced',
  'the radical centre', 'common tangents: direct and transverse',
  'equal radii and the midpoint read').
- objectives: 6 DETAILED objective strings (like cg403's), each naming the
  pinned witnesses it lands (W1..W6, E-numbers), KaTeX only inside $...$
  spans, Unicode superscripts elsewhere.
- prerequisites: ['cg-circle-equation-all-forms',
  'cg-position-intersection-tangent-length', 'cg-tangents-normals-chord-of-contact']
- sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground']
- blocks: an opening handoff from 4.3 (2 paras naming the workhorse circle
  $x^2 + y^2 - 4x + 2y - 20 = 0$, centre (2,-1), r=5 and the partner circles
  by name); then ~8 sections with headings:
  (1) the radical axis from S − S₂ = 0 and why it is a LINE (derive: the
      quadratic terms cancel);
  (2) perpendicularity to the line of centres (prove via direction vectors,
      W1: RA x + 2y − 12 = 0 of C and C2, normal (1,2) parallel to the
      centres' direction (6,7)-(2,-1)=(4,8));
  (3) the five contact cases priced by d vs r1+r2 and |r1−r2| with W3/W4/
      W5/W6 and the common-tangent census 4/3/1/2/0;
  (4) common tangent constructions for the disjoint pair (F4): direct and
      transverse lengths sqrt(d^2-(r1+r2)^2) and sqrt(d^2-(r1-r2)^2) with
      the pinned 2sqrt(19) and 4;
  (5) the radical centre of three circles (W2: C, C2, C3 meet at (4,4),
      power 4 to all three) + the orthogonal circle W2b x^2+y^2-8x-8y+28=0
      verified pairwise by 2g1g2+2f1f2=c1+c2 (census 8/104/40 vs -20+28,
      76+28, 12+28);
  (6) the intersecting case W5 where the radical axis is the common chord
      (2x+2y-11=0, chord 2sqrt(119/8)~=7.7139);
  (7) equal radii: the radical axis bisects the line of centres (the QF2
      pair as an Illustration);
  (8) Illustrations (pinned exercises as callouts, cg403 style:
      'Illustration N (pinned E#)') for E1 6x-8y+15=0 with equal powers
      -6.5 at (-0.5,1.5), E2 external touch pair (4,3) r=5 / (13,3) r=4
      touching at (9,3), E5 the honest intersecting-band read — plus a
      chapter-so-far synthesis para.
  Insert ONE figure block after the prose that references it (F1..F6 in
  order, each with an accurate caption naming the drawn objects and the
  pinned numbers). Exactly 6 figure blocks.
- quiz: 5 items, key [4,3,3,1,0] — answers at indices 4,3,3,1,0 in order.
  Each item: question, 5 options, answer index, explain (a paragraph that
  (a) proves the key option from pinned numbers and (b) kills EACH wrong
  option with a concrete check — cg403's explains are the model). Quiz
  content drawn from W1/W2/W3/W5 and the equal-radii read.
- exercises: 11 questions on the ladder L1:3, L2:3, L3:2, L4:2, L5:1. Every
  question carries a 5-line solution array (each line a string, KaTeX only
  inside $...$) and a one-line 'answer' string. Ground them in the pinned
  exercises E1-E5 (E1 radical axis of x^2+y^2-9=0 and x^2+y^2-6x+8y-24=0:
  6x-8y+15=0, equal powers -6.5 at (-0.5,1.5); E2 external touch pair
  x^2+y^2-8x-6y=0 (4,3) r=5 and x^2+y^2-26x-6y+162=0 (13,3) r=4: d=9,
  touch (9,3); E3 the equal-radius trio r=2 at (0,0),(6,0),(0,8) with
  radical centre (3,4), power 21 — figureless, its own question; E4
  intersecting x^2+y^2=25 & x^2+y^2-14x-8y+40=0 (7,4) r=5: RA 14x+8y-65=0,
  CM=sqrt(65)/2~=4.0311, chord 2sqrt(25-65/4)~=5.9161; E5 C vs
  x^2+y^2+2x-6y+5=0 ((-1,3), r^2=5): d=5 in (5-sqrt5, 5+sqrt5) intersecting,
  RA -6x+8y-25=0, equal powers 1065/64 at (3,43/8)). PLUS three questions
  that carry the solution figures:
  * The QF1 question: the trio A/B/C above — radical centre (2,3), power 4,
    orthogonal circle x^2+y^2-4x-6y+9=0 with the orthogonality census.
    figures: [ { svg: cg404QF1('<title>','<desc>'), caption: '<caption>' } ]
  * The QF2 question: the equal-radii pair x^2+y^2=25 & x^2+y^2-8x-6y=0 —
    RA 8x+6y-25=0, CM=2.5, chord 5sqrt(3)~=8.6603, midpoint (2,1.5).
  * The QF3 question: the smallest circle cutting C and C2 orthogonally —
    centre (22/5,19/5)=(4.4,3.8) on x+2y-12=0, r^2=19/5, r~=1.9494,
    orthogonal to both (verify both conditions).
  Put the three figure questions in L3/L4/L5 so the ladder's top carries the
  diagrams. Total solution figures = 3 (>= 2 required).
- Word floor: the counted total must clear 6,000 (siblings run 8,000-10,500);
  ~35-40 substantive paras across sections. Depth beats padding: every para
  develops one idea in 3-5 sentences.

BINDING LAWS (verbatim discipline):
- KaTeX appears ONLY inside dollar-delimited spans like $x^2 + y^2$; never a
  raw $ outside a KaTeX span; no ^ characters ANYWHERE in plain text (write
  x², 2ⁿ, r², 10⁻³ with Unicode superscripts, or move the power into a
  $...$ span); plain-text square roots use √.
- NEVER a ^ or $ character inside any SVG string. Captions are HTML, not
  SVG: they may use Unicode superscripts but never a raw $.
- No markdown syntax anywhere in strings.
- Quiz explains must kill every wrong option concretely (a check that
  fails, not a shrug).
- Honest negatives preserved (W6: the contained pair has 0 common tangents).
- Study-never-reproduce: all content is original; the reference informed
  method shapes only.

WRITE-EARLY-OFTEN: you may write the file with everything through the
synthesis first, then re-open and append quiz+exercises in a second write,
as long as the final file is complete and parses as TypeScript.

FINAL REPLY: the output file path, its byte size, a word-census estimate,
the quiz key shipped, figure counts (6 body + 3 solution expected), and a
5-line summary of the lesson's argument.
