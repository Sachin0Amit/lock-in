# SPEC — MATHS RUN 158, SEAT 4.5 STAGE 1 ONLY (cg405 helpers)

You are authoring the HELPERS FILE ONLY for seat 4.5 of chapter 4 "The
Circle" (LockIn Library, Coordinate Geometry). A sibling agent authors the
body file in parallel — it will call EXACTLY this API, so the names and
signatures below are a pinned contract: deviate from nothing.

OUTPUT FILE (write it, exactly):
/home/z/my-project/docs/research/cg-ch04-wip/part-cg405-helpers.ts

READ FIRST:
1. /home/z/my-project/docs/research/cg-ch04-wip/part-cg403-helpers.ts — the
   TEMPLATE. Copy its architecture exactly with every prefix renamed
   cg403* -> cg405*.
2. /home/z/my-project/docs/research/cg-ch04-wip/part-cg404-helpers.ts — the
   second template (pinned-census base panels via Rect+Txt; Halo = light
   plate + dark ink, no self-halo; badges >= 10.5 units, dark digits on
   light discs; pill widths computed from labels).
3. /home/z/my-project/docs/research/CG_CH04_MASTER_PLAN.md — section 4.5
   holds ALL pinned numbers. Every drawn value must be one of those pins or
   arithmetic you recompute and show in a comment. NEVER invent a number.

PINNED API CONTRACT (the body agent depends on these EXACT names):
- const cg405C = { ... } — the same slate palette keys as cg403C/cg404C
  (copy the key set verbatim).
- const cg405Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'
- small builders: cg405Txt, cg405Halo, cg405Line, cg405Dot, cg405Ring,
  cg405Circ, cg405Rect, cg405Arrow, cg405RightAngle, cg405Tick, cg405Badge,
  cg405Svg — same signatures as the cg403/cg404 counterparts.
- const X45 = (OX: number, u: number, x: number): number => OX + x * u
- const Y45 = (OY: number, u: number, y: number): number => OY - y * u
- cg405Axes(p, OX, OY, u, W, H, xmin, xmax, ymin, ymax) — same shape as the
  templates' axes builder.
- SIX body figures: cg405F1..cg405F6, each `(title: string, desc: string):
  string`, returning cg405Svg(w, h, title, desc, p) with aria-label +
  viewBox (via cg405Svg, which must include role="img" + aria-label + the
  viewBox attribute exactly like cg403Svg).
- THREE solution figures: cg405QF1..cg405QF3, same signature.

THE NINE FIGURES (true-to-scale; every pixel coordinate computed from the
pinned values; every figure carries a title strip at the top, a light
base-panel census strip at the bottom via cg405Rect + cg405Txt, labels via
cg405Halo only — light plate + dark ink, NEVER white-on-white):
- F1 (W1): the orthogonal pair x^2+y^2=25 (centre (0,0), r=5) and
  x^2+y^2-10x-10y+25=0 (centre (5,5), r=5); d^2=50=25+25; a red right-angle
  mark where the radii meet at an intersection; intersections (0,5) and
  (5,0) ringed and labelled; base panel: '2g₁g₂ + 2f₁f₂ = 0 = c₁ + c₂ —
  the orthogonality condition lands'.
- F2 (W2): the orthogonal family through the origin — base circle
  x^2+y^2-10x-10y+25=0 plus three members through (0,0): x^2+y^2-5y=0
  (centre (0,2.5), r=2.5), x^2+y^2-5x=0 (centre (2.5,0), r=2.5), and
  x^2+y^2+5x+5y=0 (centre (-2.5,-2.5), r=3.5355) — verify each member
  satisfies c=0 and g+f=-2.5 (third member: g+f=-2.5 too) before drawing;
  base panel: 'c = 0 and g + f = −2.5 — one condition, a one-parameter
  family'.
- F3 (W3): the canonical coaxal family x^2+y^2+2*lambda*x+9=0 — draw
  members for lambda = -4,-2,0,2,4 (centres (-lambda,0), radii
  sqrt(lambda^2-9) = sqrt7, sqrt3... compute: lambda=+-4 -> r=sqrt(7)~=2.6458;
  lambda=+-2 -> r=sqrt(3)~=1.7321; lambda=0 -> imaginary — SKIP or draw as
  a dashed imaginary slot honestly: lambda=0 gives r^2=-9, no real circle;
  use lambda=-5,-4,-3,-2,2,3,4 instead so every drawn member is real);
  the common radical axis x=0 dashed; the two limiting points (+-3,0)
  ringed as the zero-radius members at lambda=+-3; base panel: 'centres
  collinear, ONE radical axis x = 0, limiting points (±3, 0)'.
- F4 (E1): real vs imaginary limiting points — left panel the c=+16 family
  x^2+y^2+2*lambda*x+16=0 with lambda=-6,-5,-4,-5... (radii
  sqrt(lambda^2-16): lambda=+-5 -> r=3; lambda=+-6 -> r=sqrt(20)~=4.4721;
  lambda=+-4 is the zero-radius point circle (±4,0)) with (+-4,0) ringed;
  right panel the c=-16 cousin (radii sqrt(lambda^2+16), never zero) drawn
  as a nested family with an honest plate 'no real limiting points — the
  imaginary type'; base panel: 'c = +16: real limiting points (±4, 0); c =
  −16: none — the two coaxal types'.
- F5 (W4 + E6): two sub-panels — LEFT: the membership ratio read drawn as a
  SCHEMATIC coefficient-table panel (NOT circles): column headers C and C2,
  rows for the x coefficient (-4 vs -12), the y coefficient (2 vs -14), the
  constant (-20 vs 84), and the member row at ratio 1/2 (-8, -6, +28) —
  i.e. the pinned member x^2+y^2-8x-6y+28=0; include the honest note that
  this member has r^2 = g^2+f^2-c = 16+9-28 = -3 < 0, so it is an ALGEBRAIC
  member of the pencil that is not a real circle — membership is an
  affine statement about coefficients, not about drawable disks; base
  panel: 'the ratio read (M − C)/(C₂ − C) = 1/2 on every coefficient
  certifies membership — here an imaginary member (r² = −3)'.
  RIGHT sub-panel (E6): the inverse-point construction on the REAL member
  x^2+y^2+10x+16=0 (centre (-5,0), r=3): draw it, mark (4,0) outside
  (OP=9, r=3), the inverse point (-4,0) INSIDE at OP'=1 = r^2/OP, both
  ringed; base panel: 'OP · OP′ = r² = 9 — the limiting points (±4, 0)
  pair by inversion'.
- F6 (E3): the smallest circle cutting C (centre (2,-1), r=5) and C7
  (centre (3,1), r=1) orthogonally — the radical axis x+2y=14.5 solid, the
  dashed perpendicular from (2,-1) landing at (49/10,24/5)=(4.9,4.8), the
  minimal circle centre (4.9,4.8) radius rho=sqrt(341/20)~=4.1294 drawn
  true to scale, C and C7 both drawn; base panel: 'power minimized at the
  foot — rho² = 341/20 ≈ 17.05, rho ≈ 4.1294'.

THE THREE SOLUTION FIGURES:
- QF1 (E2): the circle through (1,2) and (3,4) orthogonal to the unit
  circle — unit circle centred origin r=1; the two pinned points ringed;
  the big circle x^2+y^2-16x+6y-1=0 (centre (8,-3), r^2=74, r~=8.6023)
  through both points (verify: 1+4-16+12-1=0 yes; 9+16-48+24-1=0 yes);
  base panel: 'c = −1, 2g + 4f = −4, 6g + 8f = −24 → g = −8, f = 3'.
- QF2 (E3): the smallest orthogonal circle of F6 as a solution diagram with
  the optimization framing (foot of the perpendicular = the minimizer).
- QF3 (W5): the C,C2 system's limiting points — C (centre (2,-1), r=5) and
  C2 (centre (6,7), r=3) drawn, radical axis x+2y-12=0, the two ringed
  limiting points at ((22+-sqrt19)/5, (19+-2sqrt19)/5) ~= (5.2721,5.5446)
  and (3.5279,2.0554) at their true positions; base panel: '80λ² − 96λ + 25
  = 0 → λ = (12 ± √19)/20 ≈ 0.8180 / 0.3820'.

BINDING LAWS:
- NO ^ and NO $ character anywhere inside any SVG string. Unicode
  superscripts inside <text> are REQUIRED (x², λ², r², ², ⁻); √ for roots;
  the fraction slash or the ⁄ form for rationals.
- Every <svg> from cg405Svg carries role="img", aria-label=title,
  viewBox, and the design-system font; dark-mode safe (the slate palette
  from the templates, light plates under dark ink).
- No markdown anywhere. Add a header comment block like the templates'
  (SEAT 4.5 STAGE A — helpers; the orchestrator stitches helpers + body).

FINAL REPLY: the output path, byte size, the count of const definitions,
and a 3-line confirmation that all nine builders exist with the pinned
names/signatures. WRITE THE FILE EVEN IF YOUR REPLY GETS CUT — the file on
disk is the deliverable.
