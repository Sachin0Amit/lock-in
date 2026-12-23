# SPEC — MATHS RUN 158, SEAT 4.5 (cg405 full staged seat)

You are authoring seat 4.5 of chapter 4 "The Circle" of the LockIn Library's
Coordinate Geometry book — a FULL STAGED SEAT (helpers file first, then body
file). This is a WRITING task: read the reference files, then WRITE TWO
TypeScript files. Do NOT run builds, servers, lint, git or tests. Do NOT
touch any file except your two output files.

OUTPUT FILES (write both, exactly, in this staged order):
STAGE 1: /home/z/my-project/docs/research/cg-ch04-wip/part-cg405-helpers.ts
STAGE 2: /home/z/my-project/docs/research/cg-ch04-wip/part-cg405-body.ts

READ FIRST (in this order):
1. /home/z/my-project/docs/research/cg-ch04-wip/part-cg403-helpers.ts — the
   HELPERS TEMPLATE from sibling seat 4.3. Copy its architecture exactly,
   renaming every prefix cg403* to cg405*: palette const cg405C (same slate
   palette keys), font const, small builders (Txt, Halo, Line, Dot, Ring,
   Circ, Rect, Arrow, RightAngle, Tick, Badge, Svg), mappers X45(OX,u,x)/
   Y45(OY,u,y), axis-frame builder, and the shape: SIX body-figure builders
   cg405F1..cg405F6(title,desc) and THREE solution-figure builders
   cg405QF1..cg405QF3(title,desc), each returning a full <svg> string via
   cg405Svg(w,h,title,desc,p) with aria-label and viewBox. Every drawn
   number must be TRUE TO SCALE — compute pixel coordinates from the pinned
   values.
2. /home/z/my-project/docs/research/cg-ch04-wip/part-cg404-helpers.ts — the
   SECOND template (seat 4.4's banked helpers): note how its figures carry
   pinned-census base panels (cg404Rect + cg404Txt) and how labels avoid
   self-halo (the Halo helper draws a light plate + dark ink). Note the
   numbering-visibility law in action: circled badges >= 10.5 units with
   dark digits on light discs, pill widths computed from their labels, no
   white-on-white text.
3. /home/z/my-project/docs/research/CG_CH04_MASTER_PLAN.md — section
   "### 4.5 Orthogonal and Coaxal Systems of Circles (seat cg405)" holds ALL
   your pinned numbers (W1-W6, E1-E6, quiz key [4,1,4,3,3]). Every number
   you write must come from those pins or be arithmetic you recompute and
   show. NEVER invent a number.
4. /home/z/my-project/docs/research/cg-ch04-wip/part-cg403-body.ts — the
   BODY FORMAT TEMPLATE: header comment, `import type { Lesson } from
   '../../../src/data/library/types'`, `export const lessonCg405: Lesson =
   {...}` with id/number/title/concepts/objectives/prerequisites/sources/
   blocks; the block vocabulary (para, heading, callout with tone
   definition|insight|warning, equation with latex+note, derivation, figure
   with svg+caption, quiz, exercises) and the quiz/exercises shapes there.

YOUR SIX BODY FIGURES (each a builder in the helpers file, consumed as ONE
figure block in the body in order F1..F6, each prose-referenced BEFORE it):
- cg405F1 (W1): the orthogonal pair x^2+y^2=25 (centre (0,0), r=5) and
  x^2+y^2-10x-10y+25=0 (centre (5,5), r=5): d^2=50=25+25, a red right-angle
  mark at an intersection, intersections (0,5) and (5,0) ringed and labelled.
- cg405F2 (W2): the orthogonal family through the origin to that circle —
  the condition c=0, g+f=-2.5 — the member x^2+y^2-5y=0 (centre (0,2.5),
  r=2.5) through (0,0) and (0,5) alongside the base circle, plus 2-3 more
  family members (e.g. x^2+y^2-5x=0, centre (2.5,0), r=2.5 — verify
  g+f=-2.5 for every member you draw).
- cg405F3 (W3): the canonical coaxal family x^2+y^2+2*lambda*x+9=0 — a strip
  of members for lambda = -4,-2,0,2,4 (centres (-lambda,0), radii
  sqrt(lambda^2-9)), the common radical axis x=0 dashed, and the two
  limiting points (+-3,0) ringed as the zero-radius members at lambda=+-3.
- cg405F4 (E1): real vs imaginary limiting points — left panel the c=+16
  family x^2+y^2+2*lambda*x+16=0 with limiting points (+-4,0) ringed; right
  panel the c=-16 cousin with NO real point circles (radii
  sqrt(lambda^2+16) never vanish), drawn with an honest "no real limiting
  points" plate.
- cg405F5 (W4 + E6): membership by the constant-ratio read — the circle
  x^2+y^2-8x-6y+28=0 between C (workhorse, centre (2,-1), r=5) and C2
  (centre (6,7), r=3) with the ratio read (M-C)/(C2-C)=1/2 constant on every
  coefficient; PLUS the inverse-point construction on the member
  x^2+y^2+10x+16=0 (centre (-5,0), r=3) where the inverse of (4,0) is
  (-4,0) — limiting points pair by inversion. Two sub-panels if cleaner.
- cg405F6 (E3): the smallest circle cutting C and C7 (centre (3,1), r=1)
  orthogonally — its centre rides the radical axis x+2y=14.5; the foot of
  the perpendicular from (2,-1) lands at (49/10,24/5)=(4.9,4.8);
  rho^2=341/20~=17.05, rho~=4.1294; draw C, C7, the radical axis, the dashed
  perpendicular, and the minimal circle.

YOUR THREE SOLUTION FIGURES:
- cg405QF1 (E2): the circle through (1,2) and (3,4) orthogonal to the unit
  circle — pinned solve c=-1, 2g+4f=-4, 6g+8f=-24 -> g=-8, f=3:
  x^2+y^2-16x+6y-1=0, centre (8,-3), r^2=74; draw the unit circle, the two
  pinned points, the big orthogonal circle, the orthogonality census.
- cg405QF2 (E3): the smallest orthogonal circle of F6 as a solution diagram
  (same geometry, solution-panel framing with the optimization story).
- cg405QF3 (W5): the limiting points of the C,C2 system — point-circle
  members solve 80*lambda^2-96*lambda+25=0, lambda=(12+-sqrt(19))/20 ~=
  0.8180/0.3820; limiting points ((22+-sqrt19)/5, (19+-2sqrt19)/5) ~=
  (5.2721,5.5446) and (3.5279,2.0554); draw C, C2, the radical axis
  x+2y-12=0, and the two ringed limiting points at their computed
  coordinates.

REQUIRED LESSON SHAPE (body file):
- id: 'cg-orthogonal-coaxal-systems'; number: '4.5'; title: 'Orthogonal and
  Coaxal Systems of Circles'.
- concepts: 6 short chips (e.g. 'the orthogonality condition 2g₁g₂ + 2f₁f₂
  = c₁ + c₂', 'orthogonal families through a point', 'the coaxal system and
  its common radical axis', 'limiting points, real and imaginary',
  'membership by the constant-ratio read', 'the S + λL family and inverse
  points').
- objectives: 6 DETAILED objective strings naming the pinned witnesses they
  land, KaTeX only inside $...$, Unicode superscripts elsewhere.
- prerequisites: ['cg-tangents-normals-chord-of-contact',
  'cg-two-circles-radical-axis-contact', 'cg-circle-equation-all-forms']
- sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground']
- blocks: opening handoff from 4.4 (the radical centre and orthogonal circle
  W2b were the teaser — this lesson generalizes); ~8 sections with headings:
  (1) what orthogonal circles mean (tangents at the crossings meet at 90°)
      and the condition 2g1g2+2f1f2=c1+c2 derived from d^2=r1^2+r2^2
      (expand and cancel);
  (2) the orthogonal family through a point (W2: c=0 + g+f=-2.5, the member
      census, one-parameter freedom);
  (3) the canonical coaxal system W3: centres collinear, ONE shared radical
      axis, the family x^2+y^2+2*lambda*x+9=0, limiting points as
      zero-radius members;
  (4) the two coaxal types: real limiting points (E1, c=+16) vs imaginary
      (E1, c=-16 — the honest MathWorld register, no real point circles);
  (5) membership W4: (M-C)/(C2-C)=1/2 constant on every coefficient — the
      affine read that certifies membership without solving;
  (6) the C,C2 system's own limiting points W5 (the quadratic in lambda,
      the two points);
  (7) the S+lambda-L family W6: C+lambda(x+y-8)=0, the member through (0,0)
      at lambda=-5/2 giving 2x^2+2y^2-13x-y=0, plus E6's inverse-point read
      (the inverse of (4,0) in x^2+y^2+10x+16=0 is (-4,0) — limiting points
      pair by inversion);
  (8) E3's optimization (the smallest orthogonal circle) as an Illustration
      + the CHAPTER SYNTHESIS para: what the five lessons of ch.4 built,
      from one circle to systems of them, and the handoff to ch.5 'The
      Parabola' (the first conic).
  Insert ONE figure block per F1..F6 after the prose that references it
  (6 body figures).
- quiz: 5 items, key [4,1,4,3,3] — answers at indices 4,1,4,3,3 in order;
  each with 5 options and a full explain that proves the key option from
  pinned numbers and kills every wrong option concretely. Quiz drawn from
  W1/W3/W5/E1/E3.
- exercises: 11 questions on the ladder L1:3, L2:3, L3:2, L4:2, L5:1, every
  question with a 5-line solution array + one-line 'answer'. Ground them in
  E1-E6 (E1 canonical c=+16 limiting points (+-4,0) and the c=-16 honest
  negative; E2 the orthogonal circle through (1,2),(3,4) to the unit circle
  x^2+y^2-16x+6y-1=0; E3 the smallest circle cutting C and C7 orthogonally
  (49/10,24/5), rho^2=341/20~=17.05, rho~=4.1294, centre on h+2k=14.5; E4
  the honest negative: x^2+y^2-6x-6y+5=0 is NOT a member of the C,C2 system
  — its radical axis with C is 2x+8y-25=0, normals (1,4) vs (1,2), different
  directions; E5 the S1+lambda*S2 family on C and C6 at lambda=1:
  2x^2+2y^2-14x-2y-7=0 passing both intersections x=(17+-sqrt(119))/4; E6
  the inverse points on canonical c=16 member x^2+y^2+10x+16=0). The figure
  questions: attach cg405QF1 to the E2 question, cg405QF2 to the E3
  question, cg405QF3 to a W5-class question on the C,C2 limiting points (an
  L4/L5 question computing lambda=(12+-sqrt19)/20 and the two points).
  figures field shape: figures: [ { svg: cg405QF1('...','...'), caption:
  '...' } ]. Total solution figures = 3.
- Word floor: counted words must clear 6,000 (siblings run 8,000-10,500);
  ~35-40 substantive paras. Depth beats padding.

BINDING LAWS (verbatim discipline):
- KaTeX ONLY inside dollar-delimited spans like $x^2 + y^2$; never a raw $
  outside a KaTeX span; NO ^ characters in plain text anywhere (Unicode
  superscripts: x², λ², r², 10⁻³; move complex powers into $...$); plain-
  text square roots use √.
- NEVER a ^ or $ character inside any SVG string — all helper-built strings
  must be clean (Unicode superscripts inside SVG <text> are fine and
  REQUIRED; KaTeX never inside SVG).
- No markdown syntax in strings. Quiz explains kill every wrong option with
  a concrete check.
- Every figure is referenced by the prose BEFORE it and carries an accurate
  caption; nothing decoration-only; dark-mode safe (the slate palette).
- Study-never-reproduce: all content original; the Cengage module and
  MathWorld informed method shapes only.

STAGE DISCIPLINE: write part-cg405-helpers.ts FIRST (complete, parses), then
the body — write-early-often; land the body in two writes if needed (open +
append) as long as the final file is complete TypeScript.

FINAL REPLY: both output paths + byte sizes, word-census estimate, quiz key
shipped, figure counts (6 body + 3 solution expected), and a 5-line summary.
