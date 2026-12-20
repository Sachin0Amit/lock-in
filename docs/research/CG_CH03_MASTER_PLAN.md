# COORDINATE GEOMETRY — CHAPTER 3 MASTER PLAN (RUN 155 staging, maths lane)

Pair of Straight Lines (slug `pair-of-straight-lines`), the THIRD chapter of book 6 of
the Mathematics shelf. THREE planned lessons (book.ts plannedLessons — the plan calls
NO separate unit-review seat; the ch.1/ch.2 precedent: the last lesson carries the
chapter synthesis). Whole-chapter swarm at RUN 156, one authoring agent per lesson,
staged per the v9.1 law. No fold obligations: TOC_FOLD_LEDGER.json carries no m3-03
entry (m3-01/02/04/05/06/07 present; verified this run).

## Lesson map (ids, numbers, titles, quiz keys — keys probed FREE vs the LIVE census)

| # | id | number | title | quiz key | tuple |
|---|----|--------|-------|----------|-------|
| 3.1 | cg-one-equation-two-lines | 3.1 | One Equation, Two Lines | 20441 | [2,0,4,4,1] |
| 3.2 | cg-angle-bisectors-of-a-pair | 3.2 | Angle Bisectors of a Pair | 43114 | [4,3,1,1,4] |
| 3.3 | cg-homogenization-curves-through-origin | 3.3 | Homogenization: Curves through the Origin | 40233 | [4,0,2,3,3] |

Pairwise distinct; the distinct-digit pool was exhausted (all 36 distinct-digit
candidates probed TAKEN vs the live library census, scripts/cg148_key_census2.ts) —
the honest repeated-digit fallback class per the RUN 151 re-key precedent. All three
verified FREE against the whole shipped library this run.

## PINS (scripts/pin_check_cg3.py — 77/77 ALL GREEN; every number below is engine-verified)

### 3.1 One Equation, Two Lines (seat cg301)
- W1 split: 2x^2+xy-3y^2+5x+5y+2 = (2x+3y+1)(x-y+2) [point-verified]; angle: a=2,b=-3,h=1/2 =>
  h^2-ab=25/4 => tan(theta)=2*(5/2)/1 = 5.
- W2 lambda/condition: 2x^2+5xy+2y^2+x+5y-3=(x+2y-1)(2x+y+3); condition abc+2fgh-af^2-bg^2-ch^2=0
  exactly 0 at (a,b,h,g,f,c)=(2,2,5/2,1/2,5/2,-3); intersection ((bg-hf)/(h^2-ab),(af-gh)/(h^2-ab)) = (-7/3,5/3).
- W3 parallel distance: (x+2y)^2-5(x+2y)+6=0 => x+2y=2, x+2y=3 => d=1/sqrt(5).
- E1 split: 6x^2+5xy-4y^2+7x+13y-3=(2x-y+3)(3x+4y-1); tan(theta)=2*sqrt(121/4)/2=11/2.
- E2 lambda: 3x^2+10xy+3y^2+6x+10y+k=0 pair iff k=3 (cond -16k+48).
- E3 through (2,3) parallel to 2x^2-7xy+5y^2=(2x-5y)(x-y): joint (2x-5y+11)(x-y+1)=2x^2-7xy+5y^2+13x-16y+11.
- E4 intersection of 6x^2+5xy-21y^2+13x+38y-5: (-32/23, 17/23) [the book's printed 17/32 is a typo].
- E5 distance: 9x^2-24xy+16y^2-12x+16y-12=(3x-4y+2)(3x-4y-6) => d=8/5.
- E6 x=1 with 2x^2-6y^2+xy-2x+17y-12: y^2-3y+2=0 => (1,1),(1,2).
- Quiz key [2,0,4,4,1].

### 3.2 Angle Bisectors of a Pair (seat cg302)
- W1 bisectors of x^2-4y^2=0: a=1,b=-4,h=0 => (x^2-y^2)/(1+4)=xy/0 => xy=0 — the axes.
- W2 angle of 2x^2+5xy+2y^2+3x+4y-1: h^2-ab=9/4 => tan=2*(3/2)/4=3/4; a=b=2 => bisectors x^2-y^2=0
  (verified: pair slopes -2, -1/2 each 18.435 deg off -45 deg).
- W3 bisectors of 7x^2-2xy-y^2=0 (a=7,b=-1,h=-1): (x^2-y^2)/8=xy/(-1) => x^2-y^2+8xy=0
  (verified: bisector slope 4-sqrt(17) equidistant from the pair slopes -1±2sqrt(2)).
- W4 mutually bisecting: x^2-2pxy-y^2 and x^2-2qxy-y^2 bisect each other iff pq=-1
  (verified p=2, q=-1/2: bisector of pair1 = x^2+xy-y^2 = pair2).
- E1 angle of 6x^2-xy-y^2=0: tan=2*(5/2)/5=1 => theta=45 deg.
- E2 perpendicular param: ax^2+5xy-3y^2=0 => a=3 (a+b=0).
- E4 same-bisectors: 2x^2+6xy+y^2 and 4x^2+18xy+y^2 both bisected by 3x^2-3y^2-xy=0.
- E5 bisector-of-bisectors: (a-b)(x^2-y^2)+4hxy=0.
- Quiz key [4,3,1,1,4].

### 3.3 Homogenization: Curves through the Origin (seat cg303)
- W1 line y=3x+2 with x^2+2xy+3y^2+4x+8y-11=0: 1=(y-3x)/2 => 119x^2-34xy-17y^2=0 = 17*(7x^2-2xy-y^2);
  angle: a=7,b=-1,h=-1 => tan=2*sqrt(8)/6=2sqrt(2)/3.
- W2 line 2x+y=2 with circle x^2+y^2-2x-2y=0: 1=(2x+y)/2 => x^2+3xy=0 => x=0, x+3y=0;
  angle = 90deg - atan(1/3) = 71.565... deg (NOT perpendicular: a+b != 0).
- W3 line x+y=5 with circle x^2+y^2=25: homogenized xy=0 — the axes (O-centre radius endpoints);
  general condition for circle x^2+y^2=r^2 cut by lx+my+n=0: perpendicular iff r^2(l^2+m^2)=2n^2
  (25*2=2*25 verified).
- W4 parabola y^2=4x cut by x+y-1=0: 1=(x+y) => y^2-4x^2-4xy=0; roots x=3±2sqrt(2);
  angle: a=-4,b=1,h=-2 => tan=2*sqrt(8)/3.
- E1 miss case: line x+y=2 with 4x^2+y^2-8x-2y+4=0 => homogenized 4x^2+3xy+4y^2, h^2-ab<0 => NOT a real
  pair (the line misses the curve) — the honest teaching counterexample.
- E2 circle x^2+y^2-2=0 cut by y=x+1: pair x^2-4xy+y^2=0, tan=sqrt(3) => 60 deg, bisectors x^2-y^2=0.
- E4 area: y^2-9xy+18x^2=0 (slopes 3,6) with y=6 => triangle O,(1,6),(2,6), area 3.
- E5 line x=1 with circle x^2+y^2-5x=0: homogenized y^2-4x^2=0 => y=±2x through the intersection points.
- Quiz key [4,0,2,3,3].

## Reference ground
docs/research/cg-ch03-wip/ref-m3-03.txt (Cengage M3-03 vision-extracted whole + the internet
syllabus ground; SOURCE_LOG logged). BOOK-THEORY notes: book misprints flagged (Illustr. 3.8's
"(3x+y+A)" vs consistent "(3x+4y+A)"; answer 17/32 typo; Numerical-3 key inconsistency) — we ship
OUR OWN numbers only, all engine-verified above.

## RUN 156 execution order (whole-chapter cadence, the 35-minute law absolute)
1. Launch the 3-seat swarm from docs/research/cg-ch03-wip/SPEC-CG3-SEATS.md (one agent per
   lesson, staged parts, 6,000+ word floor, 6-8 body figures + 2-3 solution figures each,
   part-cg301/302/303.ts into docs/research/cg-ch03-wip/, template = part-cg201.ts).
2. Close chain: assemble_cg3.py (clone assemble_run148.py) -> ch-03.ts + book.ts swap
   (import chapter3, STATUS 3 written) -> verify-book6-ch03.ts (clone verify-book6-ch02.ts;
   pin subprocess 77, per-seat word floors, keys vs LIVE census + ch.1/ch.2 11-key bank,
   figure floors, prereq chain, id uniqueness, caret law 0, integration) -> scoped tsc
   (tsconfig.cg-ch03.json) -> esbuild syntax -> lint -> lib:pack + lib:check (+3 lessons)
   -> build + prod-standalone routes 200 x4 -> audit-svg-overlaps-expanded to 0 -> e2e-cg3.sh
   (keys 20441/43114/40233) -> ledgers -> push.
