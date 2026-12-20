# RUN 156 SEAT SPECS — coordinate-geometry ch.3 (three staged authoring seats)
Template: READ docs/research/cg-ch02-wip/part-cg201.ts FIRST for the exact exported shape
(lesson object fields, block kinds, DerivationStep/statement-result shapes, ExerciseQuestion
sets, quiz block shape, terms/formula blocks, the DLD palette object naming, the SVG helper
pattern). Palette/typography identical. Caret law: ZERO '^' characters anywhere in SVG
strings; minus is U+2212 in SVG text; &lt;-escape any '<' inside SVG text; KaTeX in prose may
use ^ freely. No book text/numbers copied — every number comes from CG_CH03_MASTER_PLAN.md
pins (scripts/pin_check_cg3.py 77/77) and the spec below.

## SEAT 1 — part-cg301.ts, lesson id cg-one-equation-two-lines, number 3.1,
title 'One Equation, Two Lines', quiz key [2,0,4,4,1]
Arc: joint equation (product of two lines) -> the general second-degree equation ->
the pair condition abc+2fgh-af^2-bg^2-ch^2=0 + the 3x3 determinant form -> NECESSARY-not-
sufficient caution (a condition-satisfying equation that collapses to a point: x^2+2y^2-
2sqrt(3)x-4y+5=0=(x-sqrt(3))^2+2(y-1)^2, the single point (sqrt(3),1)) -> splitting a pair
(quadratic-in-x and matching-constants methods) -> point of intersection ((bg-hf)/(h^2-ab),
(af-gh)/(h^2-ab)) + the partial-derivative shortcut ax+hy+g=0, hx+by+f=0 (NOT the component
lines) -> the parallel case and distance. Worked examples EXACTLY the pins: W1 2x^2+xy-3y^2+
5x+5y+2 (tan theta=5), W2 2x^2+5xy+2y^2+x+5y-3 (intersection (-7/3,5/3)), W3 (x+2y)^2-5(x+2y)+6
(d=1/sqrt(5)); exercises E1-E6 as pinned. 10-13 exercises on the L1-L5 ladder, quiz 5 items
keyed [2,0,4,4,1]. 6-8 body figures (the product-of-lines picture; the two-splitting-methods
card; the point-of-intersection construction; the parallel-band distance figure; the condition
flowchart; the degenerate-point caution card) + 2-3 solution figures. 6,000+ words.

## SEAT 2 — part-cg302.ts, lesson id cg-angle-bisectors-of-a-pair, number 3.2,
title 'Angle Bisectors of a Pair', quiz key [4,3,1,1,4]
Arc: slopes m1+m2=-2h/b, m1m2=a/b -> angle between pair tan(theta)=2sqrt(h^2-ab)/|a+b| ->
h^2=ab (parallel/coincident), a+b=0 (perpendicular) -> the bisector equation
(x^2-y^2)/(a-b)=xy/h with the h=0 and a=b special cases -> bisector-of-bisectors
(a-b)(x^2-y^2)+4hxy=0 -> mutually-bisecting pairs pq=-1. Worked examples EXACTLY the pins:
W1 bisectors of x^2-4y^2=0 are xy=0; W2 tan=3/4 + bisectors x^2-y^2=0; W3 bisectors of
7x^2-2xy-y^2 are x^2-y^2+8xy=0; W4 pq=-1 at p=2,q=-1/2; exercises E1-E5 as pinned. 10-13
exercises L1-L5, quiz keyed [4,3,1,1,4]. 6-8 body figures (the angle-between-pair figure;
the two special-case cards; the bisector construction with equidistant rays; the
bisector-of-bisectors symmetry figure) + 2-3 solution figures. 6,000+ words.

## SEAT 3 — part-cg303.ts, lesson id cg-homogenization-curves-through-origin, number 3.3,
title 'Homogenization: Curves through the Origin', quiz key [4,0,2,3,3]
Arc: the OA-OB idea (line cuts curve at A,B; the pair through O to A,B) -> the homogenization
technique (1=(lx+my)/(-n) substituted into the linear+constant parts) -> angle of the
homogenized pair -> perpendicularity of the homogenized pair (a+b of the HOMOGENIZED
equation; for circle x^2+y^2=r^2 the condition r^2(l^2+m^2)=2n^2) -> the miss case
(h^2<ab of the homogenized pair means the line never meets the curve) -> the chapter
synthesis (3.1 condition + 3.2 bisectors + 3.3 homogenization = the second-degree toolkit
the conic chapters inherit). Worked examples EXACTLY the pins: W1 119x^2-34xy-17y^2=0
(=17*(7x^2-2xy-y^2)), tan=2sqrt(2)/3; W2 x(x+3y)=0, 71.57 deg; W3 xy=0 + the r^2(l^2+m^2)=2n^2
condition; W4 y^2-4x^2-4xy=0; exercises E1-E5 as pinned. 10-13 exercises L1-L5, quiz keyed
[4,0,2,3,3]. 6-8 body figures (the OA-OB construction on a curve; the substitution-machine
card; the perpendicular-condition card; the miss-case figure; the synthesis map) + 2-3
solution figures. 6,000+ words.

ALL SEATS: export const lessonCg301/302/303: Lesson; import type from
'../../../src/data/library/types'; file self-contained (own palette object + helpers named
cg30N*). Staged delivery: write the file complete in ONE save if it fits, else two staged
saves (helpers+builders first, then body+exercises) — the assembler consumes the complete file.
