import type { Lesson } from '../../../src/data/library/types'

/* SEAT 5.1 STAGE B — the Lesson object. Tags (5.1)-(5.10) partitioned to this
 * seat; quiz key 34012; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN). Orchestrator-written at source after
 * the RUN 159 gateway wall (6 empty agent deaths) — the RUN 158 precedent. */

export const lessonCg501: Lesson = {
  id: 'cg-focus-directrix-standard-parabola',
  number: '5.1',
  title: 'Focus, Directrix and the Standard Parabola',
  concepts: ['the equidistance definition', 'the derivation of y² = 4ax', 'the four standard forms', 'the latus rectum', 'shifted-axis forms', 'position of a point S₁', 'the bisected chord T = S₁'],
  objectives: [
    'State the conic definition — the locus of points whose distance to a fixed focus equals their distance to a fixed directrix — and explain why e = 1 picks out the parabola from the four plane cuts of the double cone',
    'Derive y² = 4ax from SP = PM with focus (a, 0) and directrix x = −a, and certify the identity SP = x + a on the chapter workhorse y² = 12x with the pinned witnesses P(3, 6) and Q(12, 12), whose focal distances are 6 and 15',
    'Read focus, directrix and latus-rectum ends straight off each of the four standard forms — y² = 4ax, y² = −4ax, x² = 4ay, x² = −4ay — and rebuild the equation from a given focus and directrix, as in the pinned constructions x² = −12y, y² = 20x and x² = 8y',
    'Shift the vertex anywhere on the plane: convert vertex (2, 1) with focus (5, 1) into (y − 1)² = 12(x − 2) with directrix x = −1, and certify the witness point (5, 7) by SP = PM = 6',
    'Locate any point relative to the parabola by one evaluation of S₁ = y₁² − 4ax₁ — the pinned probes (1, 3), (0, 5) and (10, 4) on y² = 12x land inside, outside and inside again',
    'Write down the chord of y² = 4ax bisected at a given midpoint via T = S₁, and verify the pinned chord 2y − 3x = 2 through the symmetric ends (2 ± 4√2/3, 4 ± 2√2) whose midpoint is exactly (2, 4)',
  ],
  prerequisites: ['cg-homogenization-curves-through-origin', 'cg-orthogonal-coaxal-systems'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 4 closed with the circle — the most symmetric conic, the one whose general equation surrendered its centre and radius almost without being asked. This chapter meets the opposite temperament. The parabola has no centre: it is an open curve with one focus, one directrix and one axis, and every one of its properties is a consequence of a single balancing act — the point of the curve stands exactly as far from a fixed point as it stands from a fixed line. That equidistance is the whole theory. From it we will derive the standard equation $y^2 = 4ax$ in one line of algebra, read off the four standard costumes the curve wears depending on which way it opens, shift its vertex anywhere on the plane, classify every point of the plane by one sign, and bisect chords with a formula so clean it feels like a gift. Throughout the chapter, one workhorse carries the numbers: the parabola $y^2 = 12x$, for which $a = 3$, the focus sits at (3, 0), the directrix is the line $x = -3$, and the latus rectum measures 12. Every witness we meet this chapter is read off that one curve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the chapter buys',
      text: 'The circle needed two data — a centre and a radius — and gave back perfect symmetry. The parabola needs a focus and a directrix, and gives back something more useful to physics and engineering: a curve that turns parallel rays into converging ones, that appears wherever a quantity grows as the square of another, and that sits at the heart of every projectile path. The equation $y^2 = 4ax$ is not just algebra; it is the shape of a thrown ball and the profile of a satellite dish.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'What a Conic Section Is',
    },
    {
      kind: 'para',
      text: 'Take a fixed vertical line $\\ell$ and another line $m$ crossing it at a point V at some angle. Rotating $m$ around $\\ell$ while keeping the angle fixed sweeps out a double-napped right circular cone — two cones joined at their common apex V. Now slice this surface with a flat plane. Depending on the tilt of the cutting plane, the slice is a circle, an ellipse, a parabola or a hyperbola: the four conic sections. When the cut runs parallel to one slant line of the cone — parallel to the generator, as the classical texts say — exactly one nappe is opened up and the slice is the parabola. Cut more steeply than the generator and the plane closes the curve into an ellipse (or its perfect case, the circle). Cut less steeply and the plane escapes through both nappes, handing you the two branches of a hyperbola.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the four plane cuts of the double cone, tagged by eccentricity: the circle (e = 0), the parabola (e = 1), the ellipse (e < 1) and the hyperbola (e > 1). The parabola is the boundary case — the cut exactly parallel to the generator.',
      svg: cg501ConeCutsSvg('The four conic sections as plane cuts of a double cone', 'Four small panels each showing a stylized double cone with a cutting line: the circle cut horizontal, the parabola cut parallel to the generator, the ellipse cut at a shallower angle, the hyperbola cutting both nappes. Labels carry the eccentricity of each curve.'),
    },
    {
      kind: 'para',
      text: 'The classical census of these cuts is one number, the eccentricity $e$: the constant ratio of a point’s distance to the focus to its distance to a fixed directrix. The circle is the degenerate $e = 0$ — every point equidistant from a centre, no directrix worth naming. The ellipse keeps $0 < e < 1$: closer to the focus than to the directrix. The hyperbola runs $e > 1$, nearer the directrix than the focus. And exactly at $e = 1$ — distance to focus equals distance to directrix, with equality — sits the parabola. That boundary position is why the parabola has no centre: the two families it separates, the closed ellipses and the open hyperbolas, each carry a centre of symmetry, and the parabola is the knife-edge between them. The next section turns this single ratio into an equation.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Equidistance Definition',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The parabola as a locus',
      text: 'A parabola is the set of all points in a plane whose distance from a fixed point S (the focus) equals their distance from a fixed line l (the directrix), with S not on l. The line through S perpendicular to l is the axis of the parabola; the point where the axis meets the curve is the vertex.',
    },
    {
      kind: 'para',
      text: 'Two features of this definition repay attention before any algebra. First, the focus must not lie on the directrix — if it did, the locus collapses to the line through the focus perpendicular to the directrix, and no curve results. Second, the axis is forced: it is the perpendicular from the focus to the directrix, and the curve is symmetric about it. The vertex sits halfway between focus and directrix — a fact we will not assume but recover from the algebra in a moment, as the constant term of a completed square. In every picture this chapter draws, the directrix is dashed and the focus is a filled dot, so you can always re-derive the definition from the drawing itself: any point on the curve carries a segment to the focus and a segment to the directrix of equal length.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Deriving y² = 4ax',
    },
    {
      kind: 'para',
      text: 'Put the vertex — whatever it turns out to be — at the origin, and let the axis be the x-axis with the curve opening to the right. Say the focus is S(a, 0) with $a > 0$; then the directrix is the vertical line $x = -a$. (Why symmetric placements? Because the vertex, by the definition, sits midway between focus and directrix, and the cleanest coordinates put it at the origin; the algebra will confirm the placement rather than assume it.) For a general point P(x, y) on the curve, the definition reads SP = PM, where M is the foot of the perpendicular from P to the directrix.',
    },
    {
      kind: 'derivation',
      title: 'The standard equation from SP = PM',
      statement: 'Focus S(a, 0), directrix x = −a, locus of P(x, y) with SP = PM.',
      steps: [
        { label: 'Write both distances', formula: 'SP^2 = (x - a)^2 + y^2, \\qquad PM^2 = (x + a)^2', explanation: 'The squared distance from P to the focus, and the squared distance from P to the vertical line x = −a (the horizontal gap from x to −a).' },
        { label: 'Impose the definition', formula: '(x - a)^2 + y^2 = (x + a)^2', explanation: 'SP = PM is equivalent to SP² = PM² — both sides are non-negative, so squaring loses nothing.' },
        { label: 'Expand both squares', formula: 'x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2', explanation: 'The x² and a² terms cancel in pairs — the equation is about to become linear in x.' },
        { label: 'Cancel and solve', formula: 'y^2 = 4ax', explanation: 'Moving −2ax to the right side doubles it: 4ax. This is Equation (5.1), the standard form.' },
      ],
      result: 'y² = 4ax — the standard equation of the parabola opening right, vertex at the origin, Equation (5.1).',
    },
    {
      kind: 'para',
      text: 'Notice what the derivation certified on the way: the vertex really is at the origin. Setting $y = 0$ in $y^2 = 4ax$ forces $x = 0$, so the axis meets the curve exactly at (0, 0) — the midpoint between S(a, 0) and the directrix $x = -a$, exactly as the definition promised. Notice also the bonus identity hiding in the second step: $SP^2 = (x - a)^2 + y^2 = (x-a)^2 + 4ax = (x + a)^2$, so for every point of the curve the focal distance is $SP = x + a$. Equation (5.2) records it. This is the working form of the definition — focal distance without any square roots.',
    },
    {
      kind: 'equation',
      latex: 'SP \\;=\\; PM \\;=\\; x + a \\tag{5.2}',
      note: 'the focal distance identity: on y² = 4ax the distance from P(x₁, y₁) to the focus is x₁ + a, never a square root.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the construction on the workhorse y² = 12x (a = 3): focus S(3, 0), directrix x = −3, and the two pinned witnesses P(3, 6) and Q(12, 12), each drawn with its equal focal and directrix segments (SP = 6 = PM and SP = 15 = PM).',
      svg: cg501ConstructionSvg('The focus-directrix construction of y squared equals 12x', 'The parabola y² = 12x with focus (3, 0) and dashed directrix x = −3. Witness point P(3, 6) carries a green vertical segment to the axis foot (SP = 6) and an amber horizontal segment to the directrix (PM = 6). Witness Q(12, 12) carries the same pair with SP = 15 = PM.'),
    },
    {
      kind: 'para',
      text: 'The workhorse parabola $y^2 = 12x$ puts $a = 3$, and the witnesses in Figure 2 are worth checking by hand because they are the certification the rest of the chapter stands on. At P(3, 6): the curve test is $6^2 = 36 = 12 \\cdot 3$ — the point lies on the parabola. The focal distance is $SP = \\sqrt{(3-3)^2 + 6^2} = 6$, and the directrix distance is $PM = |3 - (-3)| = 6$: equal, as the definition demands. At Q(12, 12): the curve test is $12^2 = 144 = 12 \\cdot 12$; the focal distance is $\\sqrt{(12-3)^2 + 144} = \\sqrt{225} = 15$, and the directrix distance is $|12 + 3| = 15$. Both witnesses also confirm Equation (5.2) in its no-square-root form: $SP = x + a = 3 + 3 = 6$ and $12 + 3 = 15$. From here on, a point is on the workhorse if and only if its $y$-coordinate squared equals twelve times its $x$-coordinate — a one-line test you should apply to every number this chapter quotes.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Four Standard Forms',
    },
    {
      kind: 'para',
      text: 'The derivation chose the x-axis for the axis of symmetry and the rightward direction for the opening. Both choices were free. Keeping the vertex at the origin but flipping either choice produces three sibling equations, and the four together are the standard forms of the parabola. They are worth memorizing as a table — not as four unrelated formulas but as one formula, $y^2 = 4ax$ or $x^2 = 4ay$, with a sign that points the opening.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the four standard forms with vertex at the origin; a > 0 throughout.',
      head: ['equation', 'opens', 'focus', 'directrix', 'latus-rectum ends'],
      rows: [
        ['y² = 4ax', 'right', '(a, 0)', 'x = −a', '(a, ±2a)'],
        ['y² = −4ax', 'left', '(−a, 0)', 'x = a', '(−a, ±2a)'],
        ['x² = 4ay', 'up', '(0, a)', 'y = −a', '(±2a, a)'],
        ['x² = −4ay', 'down', '(0, −a)', 'y = a', '(±2a, −a)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the four costumes around one vertex. Each standard form is the same curve rotated: the coefficient sign aims the opening, and the focus always sits a units inside the curve along the axis while the directrix sits a units behind the vertex.',
      svg: cg501FourFormsSvg('The four standard parabola forms around one vertex', 'A 2x2 quadrant arrangement around a common origin: y² = 4ax opening right in blue with focus (a, 0); y² = −4ax opening left in green with focus (−a, 0); x² = 4ay opening up in violet with focus (0, a); x² = −4ay opening down in amber with focus (0, −a).'),
    },
    {
      kind: 'para',
      text: 'Every row of Table 1 carries the same anatomy. The length $4a$ — the coefficient on the squared-free side — is the latus rectum, the focal chord perpendicular to the axis: the chord through the focus parallel to the directrix. Its endpoints sit at (a, ±2a) on the rightward form because at $x = a$ the equation gives $y^2 = 4a^2$. The quantity $a$ itself is the vertex-to-focus distance, and also the vertex-to-directrix distance — the two halves of the definition meet at the vertex. Two parabolas are called equal parabolas when they share the same latus-rectum length $4a$, regardless of orientation: equal $a$ means the same focal pull, the same optical shape, merely aimed differently.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The sign is the steering',
      text: 'The single most common examination slip is reading the direction backwards: y² = −4ax opens LEFT (negative x), not down, and x² = −4ay opens DOWN, not left. The rule: the squared variable tells you which axis is the transverse one (y² spreads along y, so the curve runs along x), and the sign on the linear side tells you which way. Check with a witness point whenever in doubt: (a, 2a) satisfies y² = 4ax only when both coordinates are positive together.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Latus Rectum',
    },
    {
      kind: 'para',
      text: 'The latus rectum deserves its own paragraph because it will return in lesson 5.2 as the calibration stick of focal chords. It is the chord through the focus perpendicular to the axis — on $y^2 = 4ax$ the vertical segment from (a, −2a) to (a, 2a). Its length is $4a$, its midpoint is the focus itself, and each half — a focus-to-endpoint segment of length $2a$ — is the semi-latus rectum. On the workhorse $y^2 = 12x$: latus rectum from (3, −6) to (3, 6), length 12, semi-latus rectum 6. Figure 4 draws the anatomy; keep the numbers attached to the picture, because lesson 5.2 will prove that this $2a$ is the harmonic mean of the two segments of ANY focal chord, and the latus rectum is the special focal chord whose two segments are already equal.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the latus-rectum anatomy of y² = 12x: the focal chord perpendicular to the axis runs from A(3, 6) to B(3, −6) through the focus S(3, 0); length AB = 4a = 12; each half SA = 2a = 6.',
      svg: cg501LatusRectumSvg('The latus rectum anatomy of y squared equals 12x', 'The parabola y² = 12x with the vertical teal chord from (3, 6) to (3, −6) through the focus (3, 0). Labels give the latus rectum length 4a = 12, the semi-latus rectum 2a = 6, and note that this is the focal chord perpendicular to the axis.'),
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Shifted Axes: the Vertex Form',
    },
    {
      kind: 'para',
      text: 'Nothing in the derivation cared that the vertex sat at the origin — that was a coordinate convenience. Translate the whole picture by a vector (h, k): the vertex moves to (h, k), the focus to (h + a, k), the directrix to $x = h - a$, and the equation, by the substitution $x \\to x - h$, $y \\to y - k$, becomes $(y - k)^2 = 4a(x - h)$. The vertical-axis twins shift the same way: $(x - h)^2 = 4a(y - k)$. These are the vertex forms. Reading one is a two-step ritual: the squared-and-shifted variable names the axis, the sign aims the opening, and the constants (h, k) carry the vertex.',
    },
    {
      kind: 'equation',
      latex: '(y - k)^2 = 4a(x - h), \\qquad (x - h)^2 = 4a(y - k) \\tag{5.3}',
      note: 'the vertex forms: vertex (h, k), focus (h + a, k) or (h, k + a) as the axis is horizontal or vertical, directrix x = h − a or y = k − a.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the pinned shifted parabola: vertex (2, 1), focus (5, 1), directrix x = −1, equation (y − 1)² = 12(x − 2); the witness point (5, 7) carries SP = 6 = PM. The grey ghost shows the untranslated workhorse y² = 12x for contrast.',
      svg: cg501ShiftedSvg('The shifted parabola with vertex at two comma one', 'The violet curve is (y − 1)² = 12(x − 2) with vertex (2, 1), focus (5, 1) and dashed red directrix x = −1. Witness point (5, 7) carries a green segment to the focus and an amber segment to the directrix, both of length 6. The untranslated y² = 12x is drawn as a light grey ghost.'),
    },
    {
      kind: 'para',
      text: 'The pinned shifted witness certifies the ritual. Vertex (2, 1) with focus (5, 1): the focus sits 3 units right of the vertex, so $a = 3$, the axis is horizontal, the opening is rightward, and the equation is $(y - 1)^2 = 12(x - 2)$ with directrix $x = 2 - 3 = -1$. Now check the witness P(5, 7) against BOTH authorities. The curve: $(7 - 1)^2 = 36 = 12 \\cdot (5 - 2) = 36$ — the point lies on the shifted parabola. The definition: $SP = \\sqrt{(5 - 5)^2 + (7 - 1)^2} = 6$ and $PM = |5 - (-1)| = 6$ — equal, as promised. The witness sits directly above the focus, which makes SP a clean vertical segment; the directrix segment is horizontal, and the two meet at the witness in a right angle. Any point of this curve passes the same double test, and any claimed point that fails either half is simply not on the curve — the test is the definition.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'From Focus and Directrix to the Equation',
    },
    {
      kind: 'para',
      text: 'The reverse construction — equation from focus and directrix — is the form most examination questions take, and it is pure recipe once you see that the data always pin down three things: which way the axis runs, which way the curve opens, and how big $a$ is. The axis is the perpendicular from focus to directrix; the opening points away from the directrix; and $a$ is half the distance between focus and directrix (the vertex sits midway). Three pinned constructions show the recipe at three orientations.',
    },
    {
      kind: 'example',
      title: 'Focus (0, −3), directrix y = 3 — the downward form',
      steps: [
        'Split: the focus and the directrix are equidistant from the origin (both 3 units), so the vertex is the origin.',
        'Take: the axis is the y-axis and the focus lies BELOW the directrix — the curve opens downward, the x² = −4ay costume.',
        'Read: focus (0, −3) = (0, −a) gives a = 3, so 4a = 12.',
        'Hence: the equation is x² = −12y.',
        'Check: the witness (−6, −3) satisfies (−6)² = 36 = −12·(−3); its distance to the focus (0, −3) is 6 and to the directrix y = 3 is |−3 − 3| = 6 — SP = PM.',
      ],
      answer: 'x² = −12y, opening down, vertex at the origin.',
    },
    {
      kind: 'example',
      title: 'Latus-rectum ends (5, 10) and (5, −10), opening rightward',
      steps: [
        'Split: the latus rectum is the focal chord ⊥ to the axis, so its midpoint IS the focus: S = ((5+5)/2, (10−10)/2) = (5, 0).',
        'Take: the ends are (5, ±10) = (a, ±2a), so a = 5 and the latus rectum 4a = 20.',
        'Read: opening right means the y² = 4ax costume.',
        'Hence: the equation is y² = 20x, focus (5, 0), directrix x = −5.',
        'Check: the witness (20, 20) satisfies 20² = 400 = 20·20; its focal distance is √((20−5)² + 20²) = √625 = 25 and its directrix distance is |20 − (−5)| = 25 — SP = PM = 25 = x + a.',
      ],
      answer: 'y² = 20x with focus (5, 0) and directrix x = −5.',
    },
    {
      kind: 'example',
      title: 'Vertex at the origin, focus (0, 2)',
      steps: [
        'Split: the vertex is given at the origin and the focus sits 2 units up the y-axis, so a = 2 and the axis is vertical.',
        'Take: the focus (0, 2) = (0, a) is ABOVE the vertex, so the curve opens upward — the x² = 4ay costume with 4a = 8.',
        'Hence: the equation is x² = 8y, and the directrix is y = −2.',
        'Check: the witness (4, 2) satisfies 4² = 16 = 8·2; its focal distance is √((4−0)² + (2−2)²) = 4 and its directrix distance is |2 − (−2)| = 4 — SP = PM.',
      ],
      answer: 'x² = 8y with directrix y = −2.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Position of a Point: the Sign of S₁',
    },
    {
      kind: 'para',
      text: 'A parabola cuts its plane into two regions — the concave interior that holds the focus, and the convex exterior beyond the curve. For the circle, chapter 4 located a point by completing the square; for the parabola the test is a single evaluation. Define $S_1$ as the value the parabola’s rearranged expression takes at the point: for $y^2 = 4ax$,',
    },
    {
      kind: 'equation',
      latex: 'S_1 \\;=\\; y_1^2 - 4a x_1 \\tag{5.4}',
      note: 'S₁ < 0: the point is on the concave side (inside, with the focus); S₁ > 0: outside; S₁ = 0: on the curve itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the three pinned probes on y² = 12x: (1, 3) evaluates to S₁ = −3 (inside, on the focus side), (0, 5) to S₁ = 25 (outside) and (10, 4) to S₁ = −104 (inside again — deep in the concave region even though its x is large).',
      svg: cg501RegionsSvg('Position of a point by the sign of S one', 'The parabola y² = 12x with the concave region lightly tinted. Three probe dots: (1, 3) green labelled S₁ = −3 inside; (0, 5) red labelled S₁ = 25 outside; (10, 4) green labelled S₁ = −104 inside. The focus dot marks the interior.'),
    },
    {
      kind: 'para',
      text: 'The three pinned probes walk the whole sign logic. At (1, 3): $S_1 = 9 - 12 = -3 < 0$, inside — and visually right, because the parabola at $y = 3$ has $x = 9/12 = 0.75$, so the point with $x = 1$ sits beyond it, on the focus side. At (0, 5): $S_1 = 25 - 0 = 25 > 0$, outside — at $y = 5$ the curve has $x = 25/12 \\approx 2.08$, so a point at $x = 0$ sits behind the curve, away from the focus. At (10, 4): $S_1 = 16 - 120 = -104 < 0$, inside — and here is the trap the sign test catches that the eye misses: $x = 10$ looks far along the axis, but at $y = 4$ the curve has only reached $x = 16/12 \\approx 1.33$, so the point is deep inside the concave region. The sign of $S_1$ is pure bookkeeping — no picture needed, no square roots, one multiplication and one subtraction.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Why examinations love S₁',
      text: 'The same evaluation returns three answers examiners ask for: the region verdict (the sign), the tangent length from an external point (the square root — lesson 4.2’s circle story reborn), and the position of a chord’s midpoint (the next section). Keep S₁ as a number, not a verdict: the sign is the position, the magnitude is the geometry.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Bisected Chord: T = S₁',
    },
    {
      kind: 'para',
      text: 'Chapter 4’s circle carried a beautiful bisector formula: the chord of a circle bisected at M is perpendicular to the radius through M. The parabola carries a different but equally clean one. Write T for the tangent-expression — the expression $yy_1 - 2a(x + x_1)$ obtained from $y^2 = 4ax$ by the replacements $y^2 \\to yy_1$, $x \\to (x + x_1)/2$ — and S₁ for the position value of the previous section. Then the chord of the parabola whose MIDPOINT is (x₁, y₁) has the equation',
    },
    {
      kind: 'equation',
      latex: 'T \\;=\\; S_1 \\qquad\\Longleftrightarrow\\qquad y\\,y_1 \\;=\\; 2a\\,(x + x_1) \\;+\\; (y_1^2 - 4a x_1) \\;-\\; 2a\\,(x + x_1) \\quad\\text{reads}\\quad y\\,y_1 - 2a\\,(x + x_1) \\;=\\; y_1^2 - 4a x_1 \\tag{5.5}',
      note: 'the bisected-chord formula: T = S₁. The tangent expression evaluated as an equation equals the position value at the midpoint.',
    },
    {
      kind: 'derivation',
      title: 'Why T = S₁ bisects',
      statement: 'The line L through the midpoint M(x₁, y₁) of a chord of y² = 4ax has equation yy₁ − 2a(x + x₁) = y₁² − 4ax₁.',
      steps: [
        { label: 'Parametrize the chord ends', formula: 'P = (x_1 + u,\\, y_1 + v), \\quad Q = (x_1 - u,\\, y_1 - v)', explanation: 'A chord bisected at M has endpoints placed symmetrically about M — one vector u, v out and the same vector back.' },
        { label: 'Both ends satisfy the curve', formula: '(y_1+v)^2 = 4a(x_1+u) \\quad\\text{and}\\quad (y_1-v)^2 = 4a(x_1-u)', explanation: 'Membership in the parabola, one equation per endpoint.' },
        { label: 'Subtract the two', formula: '4 y_1 v = 8 a u \\quad\\Rightarrow\\quad v = \\frac{2a\\,u}{y_1}', explanation: 'The cross-terms survive the subtraction; the squares cancel. This is the direction condition of every chord through M.' },
        { label: 'Add the two', formula: '2 y_1^2 + 2 v^2 = 8 a x_1 \\quad\\Rightarrow\\quad v^2 = 4a x_1 - y_1^2 = -S_1', explanation: 'The squares survive the addition; this fixes the half-length — a real chord needs v² > 0, i.e. S₁ < 0: the midpoint must be INSIDE.' },
        { label: 'Assemble the line', formula: 'y - y_1 = \\frac{v}{u}(x - x_1) = \\frac{2a}{y_1}(x - x_1) \\quad\\Longleftrightarrow\\quad y\\,y_1 - 2a\\,x = y_1\\,y_1 - 2a\\,x_1', explanation: 'Substituting v/u and clearing the denominator rearranges exactly into the T = S₁ form.' },
      ],
      result: 'The chord bisected at (x₁, y₁) is yy₁ − 2a(x + x₁) = S₁ — and only interior midpoints (S₁ < 0) own a real chord, Equation (5.5).',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the pinned bisected chord on y² = 12x: midpoint (2, 4) with S₁ = −8, chord 2y − 3x = 2, symmetric ends (2 ± 4√2/3, 4 ± 2√2) ≈ (3.89, 6.83) and (0.11, 1.17).',
      svg: cg501BisectedSvg('The chord bisected at two comma four on y squared equals 12x', 'The parabola y² = 12x with the amber chord 2y − 3x = 2 through the endpoints (3.89, 6.83) and (0.11, 1.17), bisected at the blue midpoint dot (2, 4). Labels carry the T = S₁ computation and the end coordinates.'),
    },
    {
      kind: 'para',
      text: 'The pinned witness runs the machine end to end on the workhorse. Midpoint (2, 4) on $y^2 = 12x$: the position value is $S_1 = 4^2 - 12 \\cdot 2 = 16 - 24 = -8$ — negative, so a real chord exists. The bisected-chord formula reads $4y - 6(x + 2) = -8$, which simplifies to $2y - 3x = 2$. Where does this line cut the parabola? Substitute $y = (3x + 2)/2$ into $y^2 = 12x$: the quadratic $9x^2 - 36x + 4 = 0$ has roots $x = 2 \\pm 4\\sqrt{2}/3 \\approx 3.8856$ and $0.1144$, with $y$-values $4 \\pm 2\\sqrt{2} \\approx 6.8284$ and $1.1716$. The two ends are symmetric about (2, 4) to the last decimal — their average is exactly (2, 4), which was the whole point. Note the honest structure the derivation surfaced: the half-chord length squared is $-S_1 = 8$, so a midpoint with $S_1 > 0$ would own no real chord at all — the formula would return a line that misses the curve.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Distance and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'One fact from the derivation deserves its own card before the chapter moves on: the focal distance identity $SP = x + a$. It converted two square-root computations into two additions at the pinned witnesses — (3, 6) needs $3 + 3$ and (12, 12) needs $12 + 3$ — and it is the reason the parametric form of lesson 5.2 works so cleanly: at the parametric point $(at^2, 2at)$ the focal distance becomes $a(1 + t^2)$, a polynomial in the parameter. The identity also explains the latus rectum’s length with no computation: the latus-rectum endpoints (a, ±2a) sit at focal distance $a + a = 2a$ from the focus, top and bottom, so the chord measures $4a$.',
    },
    {
      kind: 'para',
      text: 'Lesson 5.2 now picks up the parameter idea in earnest. The point $(at^2, 2at)$ sweeps the whole parabola as $t$ runs over the reals; chords through two parameters $t_1$ and $t_2$ get one-line equations; and the focal chord — the chord through the focus — acquires the startlingly simple condition $t_1 t_2 = -1$, the same condition that will make two tangents perpendicular in lesson 5.3. The workhorse $y^2 = 12x$ stays with us: its parametric point is $(3t^2, 6t)$, and its pinned focal chord joins $P(2) = (12, 12)$ to $P(-1/2) = (3/4, -3)$ straight through the focus (3, 0).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'conic section', def: 'The plane slice of a double right circular cone: circle, ellipse, parabola or hyperbola, classified by the eccentricity e.' },
        { term: 'focus', def: 'The fixed point S of the equidistance definition; on y² = 4ax it sits at (a, 0), inside the concave region.' },
        { term: 'directrix', def: 'The fixed line l of the definition, a units behind the vertex; never touched by the curve itself.' },
        { term: 'eccentricity', def: 'The constant ratio (distance to focus)/(distance to directrix); e = 1 defines the parabola.' },
        { term: 'axis', def: 'The line through the focus perpendicular to the directrix — the parabola’s only line of symmetry.' },
        { term: 'vertex', def: 'The midpoint between focus and directrix, where the axis meets the curve; the origin of every standard form.' },
        { term: 'latus rectum', def: 'The focal chord perpendicular to the axis: length 4a, endpoints (a, ±2a), midpoint at the focus.' },
        { term: 'S₁ (position value)', def: 'The evaluation y₁² − 4ax₁; its sign locates the point (inside/outside/on) and its magnitude prices the chord through it.' },
        { term: 'T = S₁', def: 'The bisected-chord formula: the chord with midpoint (x₁, y₁) is yy₁ − 2a(x + x₁) = y₁² − 4ax₁.' },
      ],
    },
    { kind: 'formula', name: 'Standard form (rightward)', latex: 'y^2 = 4ax', note: 'focus (a, 0), directrix x = −a, latus rectum 4a with ends (a, ±2a); the workhorse y² = 12x is the case a = 3.' },
    { kind: 'formula', name: 'Focal distance identity', latex: 'SP = x_1 + a', note: 'no square roots: the distance from P(x₁, y₁) on the curve to the focus is the x-coordinate plus a. Witness: (12, 12) on y² = 12x has SP = 15.' },
    { kind: 'formula', name: 'The four costumes', latex: 'y^2 = 4ax,\\; y^2 = -4ax,\\; x^2 = 4ay,\\; x^2 = -4ay', note: 'the squared variable names the axis, the sign aims the opening; focus and directrix always a units apart around the vertex.' },
    { kind: 'formula', name: 'Vertex forms', latex: '(y-k)^2 = 4a(x-h), \\qquad (x-h)^2 = 4a(y-k)', note: 'vertex (h, k); focus (h + a, k) or (h, k + a); directrix x = h − a or y = k − a. Witness: (y − 1)² = 12(x − 2) has vertex (2, 1), focus (5, 1), directrix x = −1.' },
    { kind: 'formula', name: 'Position value', latex: 'S_1 = y_1^2 - 4a x_1', note: 'S₁ < 0 inside (concave side), S₁ > 0 outside, S₁ = 0 on the curve. Probes on y² = 12x: (1, 3) → −3; (0, 5) → 25; (10, 4) → −104.' },
    { kind: 'formula', name: 'Bisected chord', latex: 'y\\,y_1 - 2a(x + x_1) = y_1^2 - 4a x_1 \\quad (T = S_1)', note: 'real only when S₁ < 0. Witness: midpoint (2, 4) on y² = 12x gives 2y − 3x = 2 with ends (2 ± 4√2/3, 4 ± 2√2).' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.1',
      items: [
        {
          q: 'For every point P(x₁, y₁) on the parabola y² = 4ax, the focal distance SP equals',
          options: ['y₁ + 2a', 'x₁ − a', '2x₁', 'x₁ + a', '√(x₁² + y₁²)'],
          answer: 3,
          explain: 'Squaring SP and substituting y₁² = 4ax₁ gives SP² = (x₁ − a)² + 4ax₁ = (x₁ + a)², so SP = x₁ + a — the focal distance identity (5.2), certified at (12, 12) on the workhorse where 12 + 3 = 15. x₁ − a is the gap to the focus measured along x but with the wrong sign (it would vanish at the vertex, where SP = a); 2x₁ doubles nothing real; √(x₁² + y₁²) is the distance to the VERTEX, not the focus — at (12, 12) it reads √288 ≈ 16.97, not 15; and y₁ + 2a is a coordinate mash with no geometric meaning.',
        },
        {
          q: 'The parabola with focus (0, −a) and directrix y = a has standard equation',
          options: ['y² = 4ax', 'y² = −4ax', 'x² = 4ay', 'y² = 4ay', 'x² = −4ay'],
          answer: 4,
          explain: 'The axis is the y-axis (focus and directrix both sit on it) and the focus lies BELOW the directrix, so the curve opens downward — the x² = −4ay row of Table 1. The pinned construction ran exactly this recipe with a = 3: focus (0, −3), directrix y = 3, equation x² = −12y, witness (−6, −3) with SP = PM = 6. y² = 4ax and y² = −4ax have their axes along x (the directrix would be vertical, not horizontal); x² = 4ay opens UP with focus (0, a) — the sign steers; y² = 4ay is not a standard form at all (both variables squared on the wrong sides).',
        },
        {
          q: 'The shifted parabola with vertex (2, 1) and focus (5, 1) sends its witness point (5, 7) to focal and directrix distances',
          options: ['6 and 6', '5 and 6', '7 and 7', '3 and 3', '12 and 12'],
          answer: 0,
          explain: 'The equation is (y − 1)² = 12(x − 2) with a = 3 and directrix x = −1. The point (5, 7) passes the curve test ((7 − 1)² = 36 = 12·3) and then the definition: SP = √((5−5)² + (7−1)²) = 6 vertically to the focus (5, 1), and PM = |5 − (−1)| = 6 horizontally to the directrix — Figure 5 draws both segments. 5 and 6 forgets that the witness sits directly above the FOCUS (not 5 units but 6); 7 and 7 reads the y-coordinate twice; 3 and 3 is the vertex-to-focus and vertex-to-directrix distance (true AT the vertex, not at the witness); 12 and 12 borrows the workhorse latus rectum.',
        },
        {
          q: 'On y² = 12x the position value S₁ = y₁² − 4ax₁ at the point (10, 4) reads',
          options: ['+104, so the point is outside', '−104, so the point is inside', '−104, so the point is outside', '+104, so the point is inside', '0, so the point is on the curve'],
          answer: 1,
          explain: 'S₁ = 4² − 12·10 = 16 − 120 = −104. The sign is negative, which places (10, 4) on the concave side WITH the focus — inside (Figure 6). This is the pinned trap: x = 10 looks far along the axis, but at height y = 4 the curve has only reached x = 16/12 ≈ 1.33, so the point is deep in the interior. +104 gets the arithmetic backwards (120 − 16); either sign paired with the wrong region reverses the rule of (5.4); and 0 would mean the point sits exactly ON the curve — but 16 ≠ 120.',
        },
        {
          q: 'The chord of y² = 12x bisected at (2, 4) has equation',
          options: ['y = x', '3y − 2x = 4', '2y − 3x = 2', 'y = 2x − 4', 'x = 2'],
          answer: 2,
          explain: 'T = S₁: the position value is S₁ = 16 − 24 = −8, the tangent expression is 4y − 6(x + 2), and the chord reads 4y − 6(x + 2) = −8, which simplifies to 2y − 3x = 2 (Figure 7). Its ends (2 ± 4√2/3, 4 ± 2√2) average to exactly (2, 4). y = x is the chord bisected at (6, 6) — its ends (0, 0) and (12, 12) average to (6, 6), not (2, 4); 3y − 2x = 4 and y = 2x − 4 pass near (2, 4) but their intersection chords do not bisect there (run the T = S₁ machine and the constants disagree); x = 2 is the vertical line through the midpoint, which cuts the curve at (2, ±√24) averaging to (2, 0).',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.1',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Read the focus, directrix and latus-rectum ends of y² = 20x, and state the length of the latus rectum.',
              solution: [
                'Split: y² = 20x is the rightward costume y² = 4ax with 4a = 20, so a = 5.',
                'Take: focus (a, 0) = (5, 0); directrix x = −a = −5.',
                'Now: latus-rectum ends (a, ±2a) = (5, ±10), and the length is 4a = 20.',
                'Check: (5, 10) on the curve reads 10² = 100 = 20·5 — both ends certified.',
              ],
              answer: 'focus (5, 0), directrix x = −5, ends (5, ±10), latus rectum 20.',
            },
            {
              q: 'Read the focus, directrix and latus-rectum ends of x² = −16y, and name the direction of opening.',
              solution: [
                'Split: x² = −16y is the downward costume x² = −4ay with −4a = −16, so a = 4.',
                'Take: focus (0, −a) = (0, −4); directrix y = a = 4; the curve opens DOWN.',
                'Now: latus-rectum ends (±2a, −a) = (±8, −4), length 16.',
                'Check: (8, −4) on the curve reads 8² = 64 = −16·(−4) — certified.',
              ],
              answer: 'focus (0, −4), directrix y = 4, ends (±8, −4), opens down, latus rectum 16.',
            },
            {
              q: 'Read the focus, directrix and latus-rectum ends of y² = −24x.',
              solution: [
                'Split: y² = −24x is the leftward costume y² = −4ax with −4a = −24, so a = 6.',
                'Take: focus (−a, 0) = (−6, 0); directrix x = a = 6.',
                'Now: ends (−a, ±2a) = (−6, ±12), latus rectum 24.',
                'Check: (−6, 12) on the curve reads 12² = 144 = −24·(−6) — certified.',
              ],
              answer: 'focus (−6, 0), directrix x = 6, ends (−6, ±12), latus rectum 24.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the equation of the parabola with focus (6, 0) and directrix x = −6, and verify a witness point.',
              solution: [
                'Split: the focus sits on the x-axis and the directrix is vertical, so the axis is the x-axis and the curve opens right: y² = 4ax.',
                'Take: focus (6, 0) = (a, 0) gives a = 6, so the equation is y² = 24x.',
                'Now: pick the witness (6, 12): the curve test reads 12² = 144 = 24·6 — on the curve.',
                'Hence: SP = √((6−6)² + 12²) = 12 and PM = |6 − (−6)| = 12 — SP = PM, the definition certified.',
              ],
              answer: 'y² = 24x, witness (6, 12) with SP = PM = 12.',
            },
            {
              q: 'Find the equation of the parabola with vertex (−1, 3) and focus (−1, 6), with its directrix.',
              solution: [
                'Split: the focus sits 3 units ABOVE the vertex on the vertical line x = −1, so a = 3, the axis is vertical, and the curve opens up.',
                'Take: the vertex form is (x − h)² = 4a(y − k) with (h, k) = (−1, 3) and 4a = 12: (x + 1)² = 12(y − 3).',
                'Now: the directrix is y = k − a = 0 — the x-axis itself.',
                'Hence: witness (5, 6): curve test (5+1)² = 36 = 12·(6−3); SP = √((5+1)² + (6−6)²) = 6 and PM = |6 − 0| = 6 — SP = PM.',
              ],
              answer: '(x + 1)² = 12(y − 3) with directrix y = 0; witness (5, 6) with SP = PM = 6.',
            },
            {
              q: 'Find the equation of the parabola with focus (−2, −5) and directrix y = −1, and verify a witness point.',
              solution: [
                'Split: the focus lies BELOW the directrix, so the curve opens down; the vertex sits midway: (−2, (−5 + (−1))/2) = (−2, −3).',
                'Take: a = half the focus-directrix gap = |−5 − (−1)|/2 = 2, so 4a = 8 and the form is (x + 2)² = −8(y + 3).',
                'Now: witness (6, −5): curve test (6+2)² = 64 = −8·(−5 − 3) = 64 — on the curve.',
                'Hence: SP = √((6+2)² + (−5+5)²) = 4 and PM = |−5 − (−1)| = 4 — SP = PM certified.',
              ],
              answer: '(x + 2)² = −8(y + 3), vertex (−2, −3), witness (6, −5) with SP = PM = 4.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Locate the points (1, 3), (0, 5) and (10, 4) relative to y² = 12x using S₁.',
              solution: [
                'Split: S₁ = y₁² − 12x₁ on the workhorse (4a = 12).',
                'Take: (1, 3): S₁ = 9 − 12 = −3 < 0 — inside, on the focus side.',
                'Now: (0, 5): S₁ = 25 − 0 = 25 > 0 — outside.',
                'Now: (10, 4): S₁ = 16 − 120 = −104 < 0 — inside, deep in the concave region.',
                'Hence: the figure shows all three probes; the sign alone carries the verdict.',
              ],
              answer: '(1, 3) inside (S₁ = −3); (0, 5) outside (S₁ = 25); (10, 4) inside (S₁ = −104).',
              figures: [
                {
                  caption: 'The three probes on y² = 12x with their S₁ verdicts — negative inside the tinted concave region, positive outside.',
                  svg: cg501RegionsSvg('Exercise probe figure: three points judged by S one on y squared equals 12x', 'The parabola y² = 12x with probes (1, 3) labelled S₁ = −3 inside, (0, 5) labelled S₁ = 25 outside and (10, 4) labelled S₁ = −104 inside; the concave region tinted and the focus marked.'),
                },
              ],
            },
            {
              q: 'Write down the chord of y² = 16x bisected at (5, 4), and find its endpoints.',
              solution: [
                'Split: on y² = 16x (a = 4), the midpoint (5, 4) has S₁ = 16 − 16·5 = −64 < 0 — a real chord exists.',
                'Take: T = S₁ reads 4y − 8(x + 5) = −64, which simplifies to y = 2x − 6.',
                'Now: substitute into y² = 16x: (2x − 6)² = 16x gives 4x² − 40x + 36 = 0, i.e. x² − 10x + 9 = 0, so x = 1 and x = 9.',
                'Hence: the ends are (1, −4) and (9, 12); check the curve: 16 = 16 and 144 = 144.',
                'Check: midpoint ((1+9)/2, (−4+12)/2) = (5, 4) — the bisection certified.',
              ],
              answer: 'chord y = 2x − 6 with ends (1, −4) and (9, 12), bisected at (5, 4).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A parabola opens rightward and its latus rectum has endpoints (3, 6) and (3, −6). Recover the equation, the focus and the directrix, then verify that (12, 12) lies on the curve with SP = PM.',
              solution: [
                'Split: the latus-rectum midpoint IS the focus: S = ((3+3)/2, (6−6)/2) = (3, 0).',
                'Take: the ends (3, ±6) = (a, ±2a) give a = 3, so the equation is y² = 12x and the directrix is x = −3.',
                'Now: witness (12, 12): curve test 12² = 144 = 12·12 — on the curve.',
                'Hence: SP = √((12−3)² + 12²) = √(81 + 144) = √225 = 15 and PM = |12 + 3| = 15 — SP = PM = x + a.',
                'Check: the focal distance identity (5.2) predicted 12 + 3 = 15 without any square root.',
              ],
              answer: 'y² = 12x, focus (3, 0), directrix x = −3; witness (12, 12) with SP = PM = 15.',
              figures: [
                {
                  caption: 'The recovered workhorse y² = 12x with its latus rectum from (3, 6) to (3, −6) through the focus (3, 0), and the witness (12, 12) whose SP = PM = 15.',
                  svg: cg501LatusRectumSvg('Exercise figure: the latus rectum of y squared equals 12x and the witness at twelve comma twelve', 'The parabola y² = 12x with the teal latus rectum chord from (3, 6) to (3, −6) through the focus (3, 0); labels give the length 4a = 12 and the semi-latus rectum 2a = 6.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Show that every point P(x₁, y₁) on y² = 4ax satisfies SP = x₁ + a. (ii) Use the identity to find the focal distances of the pinned witnesses (3, 6) and (12, 12) on y² = 12x without square roots, and (iii) explain why the latus rectum must measure 4a.',
              solution: [
                'Split: square the definition. SP² = (x₁ − a)² + y₁² by the distance formula.',
                'Take: membership gives y₁² = 4ax₁, so SP² = (x₁ − a)² + 4ax₁.',
                'Now: expand: SP² = x₁² − 2ax₁ + a² + 4ax₁ = x₁² + 2ax₁ + a² = (x₁ + a)².',
                'Hence: SP = x₁ + a — both sides positive, so the square root returns exactly this (i).',
                'Now: on y² = 12x (a = 3): (3, 6) has SP = 3 + 3 = 6 and (12, 12) has SP = 12 + 3 = 15 (ii) — matching the direct computations √36 = 6 and √225 = 15.',
                'Hence: the latus-rectum ends (a, ±2a) sit at focal distance a + a = 2a each, so the chord measures 2a + 2a = 4a (iii).',
                'Check: the directrix distances at both witnesses (|3 + 3| and |12 + 3|) agree — SP = PM throughout.',
              ],
              answer: 'SP = x₁ + a proven; witnesses carry SP = 6 and 15; latus rectum = 4a follows.',
              figures: [
                {
                  caption: 'The construction the proof reads from: the two witnesses of y² = 12x with equal focal (green) and directrix (amber) segments, SP = x + a on both.',
                  svg: cg501ConstructionSvg('Proof figure: the focal distance identity on y squared equals 12x', 'The parabola y² = 12x with focus (3, 0) and dashed directrix x = −3; witnesses (3, 6) and (12, 12) each carrying equal green and amber segments labelled SP = 6 = PM and SP = 15 = PM.'),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
