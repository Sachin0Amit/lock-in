# SPEC — MATHS RUN 158, SEAT 4.5 STAGE 2 ONLY (cg405 body)

You are authoring the BODY FILE ONLY for seat 4.5 of chapter 4 "The Circle"
(LockIn Library, Coordinate Geometry). A sibling agent authors the helpers
file in parallel — you CONSUME its API by the pinned contract below (write
the calls; the helpers will exist at stitch time). This is a WRITING task:
read the reference files, then WRITE ONE TypeScript file. Do NOT run builds,
servers, lint, git or tests. Do NOT touch any file except your output file.

OUTPUT FILE (write it, exactly):
/home/z/my-project/docs/research/cg-ch04-wip/part-cg405-body.ts

READ FIRST:
1. /home/z/my-project/docs/research/cg-ch04-wip/part-cg403-body.ts — the
   FORMAT TEMPLATE from sibling seat 4.3: the header comment, `import type
   { Lesson } from '../../../src/data/library/types'`, `export const
   lessonCg405: Lesson = { ... }` with id/number/title/concepts/objectives/
   prerequisites/sources/blocks; the block vocabulary (para, heading,
   callout with tone definition|insight|warning, equation with latex+note,
   derivation, figure with svg+caption, quiz, exercises) and the
   quiz/exercises shapes there.
2. /home/z/my-project/docs/research/CG_CH04_MASTER_PLAN.md — section
   "### 4.5 Orthogonal and Coaxal Systems of Circles (seat cg405)" holds ALL
   your pinned numbers (W1-W6, E1-E6, quiz key [4,1,4,3,3]). Every number
   must come from those pins or be arithmetic you recompute and show. NEVER
   invent a number.

PINNED FIGURE API (the helpers agent is building these RIGHT NOW; call them
exactly like this):
- Body figures: cg405F1('title','desc') .. cg405F6('title','desc') — F1 the
  orthogonal pair x^2+y^2=25 & x^2+y^2-10x-10y+25=0 with intersections
  (0,5),(5,0); F2 the orthogonal family through the origin (members
  x^2+y^2-5y=0, x^2+y^2-5x=0, x^2+y^2+5x+5y=0); F3 the canonical coaxal
  family x^2+y^2+2*lambda*x+9=0 with radical axis x=0 and limiting points
  (+-3,0); F4 real (c=+16, (+-4,0)) vs imaginary (c=-16) limiting points;
  F5 the membership ratio read (schematic panel; the pinned member
  x^2+y^2-8x-6y+28=0 is an algebraic member with r^2=-3 — imaginary, say
  so honestly) + the inverse-point construction on x^2+y^2+10x+16=0
  (inverse of (4,0) is (-4,0)); F6 the smallest circle cutting C and C7
  orthogonally (foot (49/10,24/5)=(4.9,4.8), rho^2=341/20~=17.05).
- Solution figures: cg405QF1('title','desc') (E2 circle through (1,2),(3,4)
  orthogonal to the unit circle: g=-8, f=3, x^2+y^2-16x+6y-1=0),
  cg405QF2('title','desc') (E3 smallest orthogonal circle), cg405QF3(
  'title','desc') (W5 limiting points of the C,C2 system: lambda=(12+-
  sqrt19)/20 ~= 0.8180/0.3820, points ~= (5.2721,5.5446) and
  (3.5279,2.0554)).
- Write title/desc strings that describe what the figure draws (matching
  the descriptions above) and an accurate HTML caption per figure block.
- Workhorse circle C = x^2+y^2-4x+2y-20=0 (centre (2,-1), r=5); C2 =
  x^2+y^2-12x-14y+76 (centre (6,7), r=3); C7 = x^2+y^2-6x-2y+9 (centre
  (3,1), r=1).

REQUIRED LESSON SHAPE:
- id: 'cg-orthogonal-coaxal-systems'; number: '4.5'; title: 'Orthogonal and
  Coaxal Systems of Circles'.
- concepts: 6 short chips (e.g. 'the orthogonality condition 2g₁g₂ + 2f₁f₂
  = c₁ + c₂', 'orthogonal families through a point', 'the coaxal system and
  its common radical axis', 'limiting points, real and imaginary',
  'membership by the constant-ratio read', 'the S + λL family and inverse
  points').
- objectives: 6 DETAILED objective strings naming the pinned witnesses they
  land (W1..W6, E-numbers), KaTeX only inside $...$ spans, Unicode
  superscripts elsewhere.
- prerequisites: ['cg-tangents-normals-chord-of-contact',
  'cg-two-circles-radical-axis-contact', 'cg-circle-equation-all-forms']
- sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground']
- blocks: opening handoff from 4.4 (the radical centre and orthogonal circle
  W2b were the teaser — this lesson generalizes); ~8 sections with headings:
  (1) what orthogonal circles mean (tangents at the crossings meet at 90°)
      and the condition 2g1g2+2f1f2=c1+c2 derived from d^2=r1^2+r2^2
      (expand and cancel) — W1 lands it: d^2=50=25+25 with the witness
      intersections (0,5),(5,0) and the tangent-perpendicularity check there;
  (2) the orthogonal family through a point (W2: c=0 + g+f=-2.5, the member
      census x^2+y^2-5y=0 / x^2+y^2-5x=0, one-parameter freedom);
  (3) the canonical coaxal system W3: centres collinear, ONE shared radical
      axis, the family x^2+y^2+2*lambda*x+9=0, limiting points as
      zero-radius members (±3,0), the orthogonal system x^2+y^2+2*mu*y-9=0
      with the condition 0=9+(-9) holding for ALL lambda,mu;
  (4) the two coaxal types: real limiting points (E1, c=+16 -> (±4,0)) vs
      imaginary (E1, c=-16 — no real point circles; the honest MathWorld
      register);
  (5) membership W4: (M-C)/(C2-C)=1/2 constant on every coefficient — the
      affine read that certifies membership without solving; the pinned
      member x^2+y^2-8x-6y+28=0 with the honest r^2=-3 note (an algebraic
      member that is not a real circle);
  (6) the C,C2 system's own limiting points W5 (the quadratic
      80*lambda^2-96*lambda+25=0, lambda=(12+-sqrt19)/20 ~= 0.8180/0.3820,
      the two points ~= (5.2721,5.5446) and (3.5279,2.0554));
  (7) the S+lambda-L family W6: C+lambda(x+y-8)=0, the member through (0,0)
      at lambda=-5/2 giving 2x^2+2y^2-13x-y=0, plus E6's inverse-point read
      (the inverse of (4,0) in x^2+y^2+10x+16=0 is (-4,0) — limiting points
      pair by inversion);
  (8) E3's optimization (the smallest orthogonal circle, centre on
      h+2k=14.5, foot (49/10,24/5), rho^2=341/20) as an Illustration + the
      CHAPTER SYNTHESIS para: what the five lessons of ch.4 built, from one
      circle to systems of them, and the handoff to ch.5 'The Parabola'
      (the first conic).
  Insert ONE figure block per F1..F6 after the prose that references it
  (exactly 6 body figure blocks, in order, each with an accurate caption).
- quiz: 5 items, key [4,1,4,3,3] — answers at indices 4,1,4,3,3 in order;
  each with 5 options and a full explain that proves the key option from
  pinned numbers and kills every wrong option concretely. Quiz drawn from
  W1/W3/W5/E1/E3.
- exercises: 11 questions on the ladder L1:3, L2:3, L3:2, L4:2, L5:1, every
  question with a 5-line solution array + one-line 'answer'. Ground them in
  E1-E6 (E1 canonical c=+16 limiting points (+-4,0) and the c=-16 honest
  negative; E2 the orthogonal circle through (1,2),(3,4) to the unit circle
  x^2+y^2-16x+6y-1=0 — carries cg405QF1; E3 the smallest circle cutting C
  and C7 orthogonally (49/10,24/5), rho^2=341/20~=17.05, rho~=4.1294,
  centre on h+2k=14.5 — carries cg405QF2; E4 the honest negative:
  x^2+y^2-6x-6y+5=0 is NOT a member of the C,C2 system — its radical axis
  with C is 2x+8y-25=0, normals (1,4) vs (1,2), different directions; E5
  the S1+lambda*S2 family on C and C6 at lambda=1: 2x^2+2y^2-14x-2y-7=0
  passing both intersections x=(17+-sqrt(119))/4; E6 the inverse points on
  canonical c=16 member x^2+y^2+10x+16=0). An L4/L5 question computes the
  C,C2 limiting points (lambda=(12+-sqrt19)/20, the two points) — carries
  cg405QF3. figures field shape: figures: [ { svg: cg405QF1('...','...'),
  caption: '...' } ]. Total solution figures = 3.
- Word floor: counted words must clear 6,000 (siblings run 8,000-10,500);
  ~35-40 substantive paras. Depth beats padding: every para develops one
  idea in 3-5 sentences.

BINDING LAWS (verbatim discipline):
- KaTeX ONLY inside dollar-delimited spans like $x^2 + y^2$; never a raw $
  outside a KaTeX span; NO ^ characters in plain text anywhere (Unicode
  superscripts: x², λ², r², 10⁻³; move complex powers into $...$);
  plain-text square roots use √.
- NEVER a ^ or $ character inside any SVG string (your svg values come from
  the helpers' builders — never write raw SVG yourself). Captions are HTML:
  Unicode superscripts fine, raw $ never.
- No markdown syntax in strings. Quiz explains kill every wrong option with
  a concrete check.
- Every figure is referenced by the prose BEFORE it and carries an accurate
  caption; nothing decoration-only.
- Study-never-reproduce: all content original.

WRITE-EARLY-OFTEN: you may write the file with everything through the
synthesis first, then re-open and append quiz+exercises in a second write,
as long as the final file is complete TypeScript.

FINAL REPLY: the output path, byte size, word-census estimate, quiz key
shipped, figure counts (6 body + 3 solution expected), and a 5-line
summary. WRITE THE FILE EVEN IF YOUR REPLY GETS CUT — the file on disk is
the deliverable.
