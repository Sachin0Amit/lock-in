import type { Lesson } from '../../../src/data/library/types'

/* SEAT 5.2 STAGE B — the Lesson object. Tags (5.11)-(5.20) partitioned to this
 * seat; quiz key 41203; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN). Orchestrator-written at source after
 * the RUN 159 gateway wall (6 empty agent deaths) — the RUN 158 precedent. */

export const lessonCg502: Lesson = {
  id: 'cg-focal-chords-parametric-form',
  number: '5.2',
  title: 'Focal Chords and the Parametric Form',
  concepts: ['the parametric point (at², 2at)', 'the focal chord condition t₁t₂ = −1', 'focal segments and the harmonic mean', 'the focal chord length formula', 'perpendicular focal chords', 'the chord through two parameters'],
  objectives: [
    'Parametrize the parabola y² = 4ax as P(t) = (at², 2at), read the workhorse parametrization P(t) = (3t², 6t) on y² = 12x, and certify the pinned point P(2) = (12, 12) whose focal distance is SP = a(1 + t²) = 15',
    'Write the chord through P(t₁) and P(t₂) as (t₁ + t₂)y = 2x + 2at₁t₂, verify it on the pinned pair t₁ = 1, t₂ = 2 of the workhorse — (1 + 2)·6 = 2·3 + 6·2 and (1 + 2)·12 = 2·12 + 6·2 — and locate its midpoint at (a(t₁² + t₂²)/2, a(t₁ + t₂))',
    'Prove and apply the focal chord condition t₁t₂ = −1 on the pinned chord joining P(2) = (12, 12) to P(−½) = (0.75, −3): slope 4/3, line y = (4/3)(x − 3) through the focus (3, 0), chord equation (3/2)y = 2x − 6',
    'Read the focal segments SP(t) = a(1 + t²) off any focal chord and price them by the harmonic mean: the pinned 15 and 15/4 give 1/15 + 4/15 = 1/3 = 1/a, so the semi-latus rectum 6 = 2a is the harmonic mean',
    'Compute focal chord lengths two ways — directly and by L = 4a(1 + m²)/m² — with the pinned slope m = 4/3 giving L = 75/4 = 18.75 both ways, and the perpendicular pair m = 4/3, m′ = −3/4 giving 1/L + 1/L′ = 4/75 + 3/100 = 1/12 = 1/(4a)',
    'Handle the slope-1 focal chord exactly: parameters t = 1 ± √2, ends (9 ± 6√2, 6 ± 6√2), length 24 = 4a(1 + 1)/1 — every coordinate verified on y² = 12x',
  ],
  prerequisites: ['cg-focus-directrix-standard-parabola', 'cg-orthogonal-coaxal-systems'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.1 built the parabola from its definition and left it standing in four standard costumes. This lesson gives the curve a moving part: a parameter. Instead of addressing points by their coordinates — with square roots lurking in every y² = 4ax — we address them by a single letter t, through the pair (at², 2at). The parameter does three jobs at once. It sweeps the whole curve with no square roots; it turns chords into one-line equations; and it hands the focal chord — the chord through the focus — a condition so clean it borders on a joke: the product of the two parameters is −1. Everything else in the lesson, the harmonic mean of focal segments, the length formula, the perpendicular-pair identity, falls out of that one product. The workhorse stays y² = 12x with a = 3: its parametric point is (3t², 6t), its focus (3, 0), its latus rectum 12.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a parameter at all',
      text: 'The circle accepted (h + r cos θ, k + r sin θ) and paid us back with chord theorems that read like geometry. The parabola accepts (at², 2at) for the same reason: curves with a natural parameter let us do algebra on points instead of algebra on coordinates. Every focal-chord fact in this lesson is one substitution away from trivial — which is exactly the standard a conic chapter should aim for.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Parametric Point',
    },
    {
      kind: 'para',
      text: 'The construction is a direct solve. Set $y = 2at$ — any real number $t$ names a height on the curve — and substitute into $y^2 = 4ax$: the left side becomes $4a^2t^2$, so $x = at^2$. Conversely, every point of $y^2 = 4ax$ with $x \\ge 0$ arises this way (given (x, y) on the curve, $t = y/2a$ returns it). So the map $t \\mapsto (at^2, 2at)$ sweeps the entire parabola, vertex included at $t = 0$, upper branch for $t > 0$, lower for $t < 0$. Equation (5.11) records the parametrization.',
    },
    {
      kind: 'equation',
      latex: 'P(t) \\;=\\; (a t^2,\\; 2 a t), \\qquad y^2 = 4ax \\;\\Longleftrightarrow\\; (x, y) = (a t^2, 2 a t) \\text{ for some } t \\in \\mathbb{R} \\tag{5.11}',
      note: 'the parametric point: one letter t addresses the whole curve. On the workhorse y² = 12x: P(t) = (3t², 6t).',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the parametric sweep of the workhorse: P(½) = (0.75, 3), P(1) = (3, 6) and P(2) = (12, 12) marked on y² = 12x, with the focal segment SP(2) = a(1 + t²) = 15 drawn from P(2) to the focus (3, 0).',
      svg: cg502ParametricSvg('The parametric point on y squared equals 12x', 'The parabola y² = 12x with three parametric points marked: P(½) = (0.75, 3), P(1) = (3, 6) and P(2) = (12, 12). The amber segment from P(2) to the focus (3, 0) carries the label SP(2) = a(1 + t²) = 3·5 = 15.'),
    },
    {
      kind: 'para',
      text: 'The pinned witness certifies the machinery. At $P(2)$ on the workhorse: the parametric formula gives $(3 \\cdot 4, 6 \\cdot 2) = (12, 12)$, and the curve test confirms $12^2 = 144 = 12 \\cdot 12$. The focal distance, which cost a square root in lesson 5.1, is now polynomial: $SP = x + a = at^2 + a = a(1 + t^2) = 3(1 + 4) = 15$, and the direct check $\\sqrt{(12-3)^2 + 12^2} = \\sqrt{225} = 15$ agrees. Equation (5.12) promotes this to a law: the focal segment of the parameter-$t$ point measures $a(1 + t^2)$. The formula will price every focal chord in this lesson — the harmonic mean identity is two lines away from it.',
    },
    {
      kind: 'equation',
      latex: 'SP(t) \\;=\\; x + a \\;=\\; a\\,(1 + t^2) \\tag{5.12}',
      note: 'the focal distance of the parametric point: polynomial in t, never a square root. Witness: P(2) on y² = 12x carries SP = 3·5 = 15.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Chord Through Two Parameters',
    },
    {
      kind: 'para',
      text: 'Two parameters name two points, and the line through them collapses to one equation. The slope of the chord $P(t_1)P(t_2)$ is $\\frac{2at_2 - 2at_1}{at_2^2 - at_1^2} = \\frac{2a(t_2 - t_1)}{a(t_2 - t_1)(t_2 + t_1)} = \\frac{2}{t_1 + t_2}$ — the parameter sum alone, provided $t_1 \\ne t_2$. Point-slope form through $P(t_1)$ then rearranges into the symmetric equation (5.13).',
    },
    {
      kind: 'equation',
      latex: '(t_1 + t_2)\\,y \\;=\\; 2x \\;+\\; 2a\\,t_1 t_2 \\tag{5.13}',
      note: 'the chord through P(t₁) and P(t₂): slope 2/(t₁ + t₂). On the workhorse (a = 3): (t₁ + t₂)y = 2x + 6t₁t₂.',
    },
    {
      kind: 'para',
      text: 'The pinned pair $t_1 = 1$, $t_2 = 2$ runs the check on the workhorse. The two points are $P(1) = (3, 6)$ and $P(2) = (12, 12)$. The chord equation reads $(1 + 2)y = 2x + 6 \\cdot 1 \\cdot 2$: at $P(1)$ the left side is $3 \\cdot 6 = 18$ and the right is $2 \\cdot 3 + 12 = 18$; at $P(2)$ the left is $3 \\cdot 12 = 36$ and the right is $24 + 12 = 36$. Both points sit on the line the formula predicted — the formula is certified as an identity, not an observation. The chord’s slope is $2/(1 + 2) = 2/3$, which the two points confirm directly: $(12 - 6)/(12 - 3) = 6/9 = 2/3$.',
    },
    {
      kind: 'para',
      text: 'The midpoint of the chord is equally clean: average the two parametric points and the coordinates split — $\\frac{a(t_1^2 + t_2^2)}{2}$ on the $x$-axis and $a(t_1 + t_2)$ on the $y$. The formula will earn its keep in the exercises, and Figure 7 draws it on the pinned focal chord: ends $t_1 = 2$ and $t_2 = -\\tfrac12$ average to $\\left(\\tfrac{3(4 + 1/4)}{2}, 3 \\cdot \\tfrac{3}{2}\\right) = \\left(\\tfrac{51}{8}, \\tfrac{9}{2}\\right) = (6.375, 4.5)$, which the direct average $\\left(\\tfrac{12 + 0.75}{2}, \\tfrac{12 - 3}{2}\\right)$ confirms coordinate for coordinate.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Focal Chord Condition',
    },
    {
      kind: 'para',
      text: 'A focal chord is a chord through the focus (a, 0). Plug the focus into the chord equation (5.13): the left side is $(t_1 + t_2) \\cdot 0 = 0$, so the condition is $2a + 2at_1t_2 = 0$ — and after dividing by $2a$, Equation (5.14) remains. One product, one condition.',
    },
    {
      kind: 'equation',
      latex: 'P(t_1)P(t_2) \\text{ passes through the focus} \\;\\Longleftrightarrow\\; t_1 t_2 = -1 \\tag{5.14}',
      note: 'the focal chord condition. On the workhorse: every chord with t₁t₂ = −1 passes through (3, 0).',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the pinned focal chord: P(2) = (12, 12) and P(−½) = (0.75, −3) joined by the line y = (4/3)(x − 3), which passes through the focus (3, 0) because 2·(−½) = −1. The focal segments SP₁ = 15 and SP₂ = 15/4 are marked.',
      svg: cg502FocalChordSvg('The focal chord with parameters two and minus one half', 'The parabola y² = 12x with the amber chord through P(2) = (12, 12) and P(−½) = (0.75, −3), passing through the focus (3, 0). Segment labels give the focal distances SP₁ = 15 and SP₂ = 15/4, and the condition t₁t₂ = −1.'),
    },
    {
      kind: 'para',
      text: 'The pinned focal chord runs the condition at full weight. Take $t_1 = 2$ and $t_2 = -\\tfrac12$: the product is $2 \\cdot (-\\tfrac12) = -1$, so the chord MUST pass through the focus. The two points: $P(2) = (12, 12)$ and $P(-\\tfrac12) = (3 \\cdot \\tfrac14, 6 \\cdot (-\\tfrac12)) = (\\tfrac34, -3)$. The chord equation (5.13) on the workhorse reads $(2 - \\tfrac12)y = 2x + 6 \\cdot (-1)$, i.e. $\\tfrac32 y = 2x - 6$, i.e. $y = \\tfrac43 (x - 3)$: slope $\\tfrac43$, x-intercept exactly 3 — the line hits the axis AT the focus $(3, 0)$. Direct verification on both points: at $(12, 12)$ the line gives $\\tfrac43 (12 - 3) = 12$; at $(\\tfrac34, -3)$ it gives $\\tfrac43 (\\tfrac34 - 3) = \\tfrac43 \\cdot (-\\tfrac94) = -3$. Both sit on it, and the focus sits on it trivially. The focal segments price out as $SP_1 = 3(1 + 4) = 15$ and $SP_2 = 3(1 + \\tfrac14) = \\tfrac{15}{4}$ — the numbers the next section feeds to the harmonic mean.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'One line through the focus per parameter',
      text: 'For each t there is exactly ONE focal chord partner t′ = −1/t. The condition t₁t₂ = −1 is a bijection between the parameters of the two ends of a focal chord: pick one end, and the other end is forced. The latus rectum is the special pair t = 1 and t = −1 (product −1), the chord perpendicular to the axis.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Segments and the Harmonic Mean',
    },
    {
      kind: 'para',
      text: 'A focal chord cuts off two focal segments — from the focus to each end. By Equation (5.12) they measure $SP_1 = a(1 + t_1^2)$ and $SP_2 = a(1 + t_2^2)$, and on a focal chord $t_2 = -1/t_1$, so $t_2^2 = 1/t_1^2$. The reciprocal sum is then forced:',
    },
    {
      kind: 'derivation',
      title: 'The harmonic mean of the focal segments',
      statement: 'For a focal chord with parameters t₁ and t₂ = −1/t₁ on y² = 4ax, the segments SP₁ = a(1 + t₁²) and SP₂ = a(1 + t₂²) satisfy 1/SP₁ + 1/SP₂ = 1/a.',
      steps: [
        { label: 'Write both reciprocals', formula: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a}\\left(\\frac{1}{1 + t_1^2} + \\frac{1}{1 + 1/t_1^2}\\right)', explanation: 'Substituting SP = a(1 + t²) for both ends and factoring out 1/a.' },
        { label: 'Common denominator', formula: '\\frac{1}{1 + t_1^2} + \\frac{t_1^2}{t_1^2 + 1} = \\frac{1 + t_1^2}{1 + t_1^2} = 1', explanation: 'The second fraction multiplied top and bottom by t₁²; the sum collapses to 1.' },
        { label: 'Conclude', formula: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a}', explanation: 'The reciprocal sum is the reciprocal of a — so a·(harmonic structure) prices every focal chord by the same constant.' },
      ],
      result: '1/SP₁ + 1/SP₂ = 1/a on every focal chord — the semi-latus rectum 2a is their harmonic mean, Equation (5.15).',
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a} \\qquad\\Longrightarrow\\qquad \\text{harmonic mean}(SP_1, SP_2) = \\frac{2\\,SP_1\\,SP_2}{SP_1 + SP_2} = 2a \\tag{5.15}',
      note: 'the semi-latus rectum 2a is the harmonic mean of the two focal segments — for ANY focal chord, however steep.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the pinned harmonic mean as a bar: the focal segments 15 and 15/4 of Figure 2, whose reciprocal sum 1/15 + 4/15 = 1/3 = 1/a forces the harmonic mean 2·15·(15/4)/(15 + 15/4) = 6 = 2a, exactly the semi-latus rectum.',
      svg: cg502HarmonicSvg('The harmonic mean of the focal segments as a bar diagram', 'A horizontal bar split into a blue segment of length 15 and a green segment of length 3.75 (the pinned SP₁ and SP₂); below, an amber bar of length 6 marks the harmonic mean 2a, with the computation 2·15·(15/4)/(15 + 15/4) = 6 and the reciprocal sum 1/15 + 4/15 = 1/3 = 1/a written out.'),
    },
    {
      kind: 'para',
      text: 'The pinned chord prices the theorem. Its segments are $SP_1 = 15$ and $SP_2 = \\tfrac{15}{4}$: the reciprocal sum is $\\tfrac{1}{15} + \\tfrac{4}{15} = \\tfrac{5}{15} = \\tfrac13 = \\tfrac1a$ — the identity, exactly. The harmonic mean follows: $\\tfrac{2 \\cdot 15 \\cdot (15/4)}{15 + 15/4} = \\tfrac{450/4}{75/4} = \\tfrac{450}{75} = 6 = 2a$, the semi-latus rectum to the digit. Figure 3 draws the two segments and their mean as bars to scale. Notice what the theorem really says: however steep a focal chord is drawn, the two segments it cuts are ALWAYS in harmonic balance around $2a$ — one longer than $2a$ forces the other shorter, in exactly the proportion that keeps the reciprocal sum at $1/a$. The latus rectum is the balance point itself, where both segments equal $2a$.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Length of a Focal Chord',
    },
    {
      kind: 'para',
      text: 'Parametrize a focal chord by its slope instead of its ends: the line $y = m(x - a)$ through the focus meets the parabola where $2at = m(at^2 - a)$, i.e. $mt^2 - 2t - m = 0$. The quadratic’s roots are the chord’s two parameters, and they oblige: their product is $-m/m = -1$ (the focal condition, recovered) and their sum is $2/m$. The roots themselves are $t = \\frac{1 \\pm \\sqrt{1 + m^2}}{m}$. The chord length — the distance between the two roots’ points — collapses to the strikingly simple formula (5.16).',
    },
    {
      kind: 'equation',
      latex: 'L(m) \\;=\\; \\frac{4a\\,(1 + m^2)}{m^2} \\;=\\; 4a + \\frac{4a}{m^2} \\tag{5.16}',
      note: 'the focal chord of slope m ≠ 0 has length 4a(1 + m²)/m². As m → ∞ (the chord straightens toward the axis-perpendicular latus rectum... note the limit reads L → 4a from above) and as m → 0 the length diverges.',
    },
    {
      kind: 'para',
      text: 'The derivation is a short exercise in the parametric distance. The ends sit at $(at_1^2, 2at_1)$ and $(at_2^2, 2at_2)$, so the squared length is $a^2(t_1^2 - t_2^2)^2 + 4a^2(t_1 - t_2)^2 = a^2(t_1 - t_2)^2\\left[(t_1 + t_2)^2 + 4\\right]$. On a focal chord $t_1 + t_2 = 2/m$ and $(t_1 - t_2)^2 = (t_1 + t_2)^2 - 4t_1t_2 = 4/m^2 + 4 = 4(1 + m^2)/m^2$, while $(t_1 + t_2)^2 + 4 = 4/m^2 + 4 = 4(1 + m^2)/m^2$ as well. The two equal factors multiply and square-root to $L = 4a(1 + m^2)/m^2$. The formula has an honest degenerate edge: $m = 0$ — the axis itself — is not a chord at all (the axis touches the curve only at the vertex), and the formula’s divergence as $m \\to 0$ says exactly that.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the length family L(m) = 4a(1 + m²)/m² on the workhorse: the curve dives from infinity near m = 0 toward the dashed asymptote L = 4a = 12, with the pinned slope m = 4/3 marked at L = 75/4 = 18.75.',
      svg: cg502LengthCurveSvg('The focal chord length as a function of slope', 'The curve L(m) = 12(1 + m²)/m² plotted for m from 0.4 to 3, descending toward the dashed teal asymptote at L = 12 labelled 4a. The violet dot at m = 4/3 sits at L = 18.75 with a labelled plate. Axes labelled m and L.'),
    },
    {
      kind: 'para',
      text: 'The pinned slope $m = \\tfrac43$ certifies the formula twice over. By (5.16): $L = 12 \\cdot \\tfrac{1 + 16/9}{16/9} = 12 \\cdot \\tfrac{25/9}{16/9} = 12 \\cdot \\tfrac{25}{16} = \\tfrac{75}{4} = 18.75$. Directly, from the pinned ends $(12, 12)$ and $(\\tfrac34, -3)$: the distance is $\\sqrt{(12 - \\tfrac34)^2 + (12 + 3)^2} = \\sqrt{(\\tfrac{45}{4})^2 + 15^2} = \\sqrt{\\tfrac{2025}{16} + 225} = \\sqrt{\\tfrac{5625}{16}} = \\tfrac{75}{4}$. Same number, two roads — the parametric algebra and the honest Euclidean distance agree to the last digit. Figure 4 places this point on the length family: the curve of $L(m)$ descends from unbounded near $m = 0$ (chords nearly parallel to the axis are nearly tangent and enormously long) toward the asymptote $L = 4a$, which is the latus rectum reached as the chord steepens toward vertical.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Perpendicular Focal Chords',
    },
    {
      kind: 'para',
      text: 'Draw TWO focal chords through the focus at right angles — slopes $m$ and $-1/m$. Their lengths by (5.16) are $L(m) = 4a(1 + m^2)/m^2$ and $L(-1/m) = 4a\\left(1 + \\tfrac{1}{m^2}\\right) \\Big/ \\tfrac{1}{m^2} = 4a(1 + m^2)$. The reciprocal sum is a small miracle:',
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{L(m)} + \\frac{1}{L(-1/m)} \\;=\\; \\frac{m^2}{4a(1 + m^2)} + \\frac{1}{4a(1 + m^2)} \\;=\\; \\frac{1}{4a} \\tag{5.17}',
      note: 'perpendicular focal chords always satisfy 1/L + 1/L′ = 1/(4a). The latus rectum (L = L′ = 4a) is the self-pair case: 1/4a + 1/4a = 1/(2a)... for the PAIR identity, one chord of the pair is the latus rectum only when m → ∞; the identity holds for every perpendicular pair.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the pinned perpendicular pair through the focus (3, 0): the blue chord of slope 4/3 (length 75/4) and the green chord of slope −3/4 (length 100/3); 1/L + 1/L′ = 4/75 + 3/100 = 1/12 = 1/(4a).',
      svg: cg502PerpPairSvg('Two perpendicular focal chords through the focus', 'The parabola y² = 12x with the blue focal chord of slope 4/3 through P(2) and P(−½) and the green focal chord of slope −3/4 through P(1/3) and its partner, both through the focus (3, 0). Labels give L(4/3) = 75/4, L(−3/4) = 100/3 and the reciprocal identity 1/L + 1/L′ = 1/12 = 1/(4a).'),
    },
    {
      kind: 'para',
      text: 'The pinned pair verifies the identity in exact fractions. The blue chord has slope $m = \\tfrac43$ and length $\\tfrac{75}{4}$ (certified above). The green chord has slope $-\\tfrac34$; its length by (5.16) is $12 \\cdot \\tfrac{1 + 9/16}{9/16} = 12 \\cdot \\tfrac{25/16}{9/16} = 12 \\cdot \\tfrac{25}{9} = \\tfrac{100}{3}$. The reciprocal sum: $\\tfrac{4}{75} + \\tfrac{3}{100} = \\tfrac{16}{300} + \\tfrac{9}{300} = \\tfrac{25}{300} = \\tfrac{1}{12} = \\tfrac{1}{4a}$ — the identity, in exact rationals. The green chord’s ends are worth naming: its parameters are $t = \\tfrac{1 \\pm \\sqrt{1 + 9/16}}{-3/4} = \\tfrac{1 \\pm 5/4}{-3/4}$, giving $t = -3$ and $t = \\tfrac13$; the point $P(\\tfrac13) = (\\tfrac13, 2)$ is the near end drawn in Figure 5, and its product with $-3$ is $-1$ — the focal condition holding on the second chord too.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The examination pattern',
      text: 'Perpendicular focal chord questions come in exactly two shapes: given one length, find the other (apply 1/L + 1/L′ = 1/(4a) — one subtraction), or given a slope, compute both lengths by (5.16) and verify the sum. Both are one-line finishes once the identities are in hand; the arithmetic is the whole battle.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Slope-1 Focal Chord',
    },
    {
      kind: 'para',
      text: 'The friendliest non-trivial focal chord has slope 1 — the line $y = x - 3$ through the workhorse focus. Its parameters come from $t^2 - 2t - 1 = 0$: $t = 1 \\pm \\sqrt{2}$. The ends are $P(1 + \\sqrt2) = (3(3 + 2\\sqrt2),\\, 6 + 6\\sqrt2) = (9 + 6\\sqrt2,\\, 6 + 6\\sqrt2) \\approx (17.49,\\, 14.49)$ and $P(1 - \\sqrt2) = (9 - 6\\sqrt2,\\, 6 - 6\\sqrt2) \\approx (0.51,\\, -2.49)$. Curve tests: $(6 + 6\\sqrt2)^2 = 72 + 72\\sqrt2$ and $12(9 + 6\\sqrt2) = 108 + 72\\sqrt2$… these differ by the constant 36 — because the first square also carries the $36$ from $6^2$: expanding properly, $(6 + 6\\sqrt2)^2 = 36 + 72\\sqrt2 + 72 = 108 + 72\\sqrt2 = 12(9 + 6\\sqrt2)$. Exact equality, certified. The length: by (5.16) with $m = 1$, $L = 12 \\cdot 2 = 24$; directly, $\\Delta x = 12\\sqrt2$ and $\\Delta y = 12\\sqrt2$, so the distance is $\\sqrt{2 \\cdot 288} = \\sqrt{576} = 24$. Both roads agree — and note the honest structure: the chord $y = x - 3$ makes a 45° angle with the axis, and its length 24 is exactly twice the latus rectum 12.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the slope-1 focal chord: the line y = x − 3 through the focus (3, 0), ends (9 ± 6√2, 6 ± 6√2) ≈ (17.49, 14.49) and (0.51, −2.49), length 24 = 4a(1 + 1)/1 — twice the latus rectum.',
      svg: cg502SlopeOneSvg('The slope-one focal chord of length twenty-four', 'The parabola y² = 12x with the violet chord y = x − 3 through the focus (3, 0), its ends at (17.49, 14.49) and (0.51, −2.49) marked with coordinates, and labels t = 1 ± √2 and L = 4a(1+1)/1 = 24.'),
    },
    {
      kind: 'example',
      title: 'A full focal-chord workup: slope ½ on the workhorse',
      steps: [
        'Split: the line y = ½(x − 3) through the focus (3, 0) — slope m = ½, so by (5.16) the length will be L = 12·(1 + ¼)/(¼) = 12·5 = 60.',
        'Take: the parameters come from mt² − 2t − m = 0 with m = ½: t² − 4t − 1 = 0, so t = 2 ± √5.',
        'Now: the ends are P(2 + √5) = (3(2 + √5)², 6(2 + √5)) = (3(9 + 4√5), 12 + 6√5) = (27 + 12√5, 12 + 6√5) ≈ (53.83, 25.42) and P(2 − √5) = (27 − 12√5, 12 − 6√5) ≈ (0.17, −1.42).',
        'Now: the parameter product is (2 + √5)(2 − √5) = 4 − 5 = −1 — the focal condition holds exactly, as it must for any slope.',
        'Hence: direct length check: Δx = 24√5 and Δy = 12√5, so the squared distance is (24√5)² + (12√5)² = 2880 + 720 = 3600, and the length is √3600 = 60 — matching (5.16) exactly.',
        'Check: the segments SP₁ = 3(1 + (2 + √5)²) = 3(10 + 4√5) = 30 + 12√5 ≈ 56.83 and SP₂ = 3(1 + (2 − √5)²) = 3(10 − 4√5) = 30 − 12√5 ≈ 3.17; their sum is 60 — the whole chord, as it must be — and their product is 30² − (12√5)² = 900 − 720 = 180, so the reciprocal sum is 60/180 = 1/3 = 1/a: the harmonic identity (5.15) certified on an irrational chord.',
      ],
      answer: 'the slope-½ focal chord has ends (27 ± 12√5, 12 ± 6√5), length 60, segments summing to 60 with product 180 — the harmonic mean 6 = 2a again.',
    },
    {
      kind: 'para',
      text: 'The worked example is worth a second look because of what it certifies about the WHOLE family at once. The end coordinates carried irrational parts ($\\pm 12\\sqrt5$) yet every aggregate came out rational: the length 60, the segment sum 60, the segment product 180, the reciprocal sum 1/3. That is the deep pattern of this lesson — the parameter algebra packages the irrationality into the coordinates while the chord’s global quantities stay rational functions of the slope. The sum of the two focal segments is $a(2 + t_1^2 + t_2^2)$ with $t_1 + t_2 = 2/m$ and $t_1t_2 = -1$, so $t_1^2 + t_2^2 = 4/m^2 + 2$ and the sum reads $a(4/m^2 + 4) = 4a(1 + m^2)/m^2$ — which is exactly the chord length (5.16). The focal chord’s length IS the sum of its focal segments, a fact so natural it hides in plain sight, The segment product then follows from the two identities together: $SP_1 + SP_2 = L$ and $2SP_1SP_2/(SP_1 + SP_2) = 2a$ together force $SP_1SP_2 = aL$. On the worked example: $aL = 3 \\cdot 60 = 180$ — the product computed directly. Every focal chord is thus priced by two numbers, its slope and its length, and both come from the same quadratic $mt^2 - 2t - m = 0$.',
    },
    {
      kind: 'para',
      text: 'The two pinned lengths deserve one more walk, because their SUM and PRODUCT are worth pricing too. The perpendicular pair ran $L = 75/4$ and $L\prime = 100/3$: the sum is $75/4 + 100/3 = 225/12 + 400/12 = 625/12$, and the product is $75/4 \cdot 100/3 = 7500/12 = 625$ — a perfect square, and no accident: $L L\prime = 16 a^2 (1 + m^2)^2 / m^2$ for partners $m$ and $-1/m$, so on the pinned pair $16 \cdot 9 \cdot (25/9)^2 / (16/9) = 144 \cdot 625/144 = 625$. The reciprocal identity (5.17) then reads $1/L + 1/L\prime = L + L\prime$ over the product: $(625/12)/625 = 1/12$ — the same $1/(4a)$, recovered from two aggregates the formula never mentioned. Every road through the pinned pair lands on the same twelve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the parameter beats the coordinates',
      text: 'Try pricing the slope-4/3 focal chord in raw coordinates: solve the line against the curve, extract two square-root-bearing points, subtract, simplify. The parameter road: $t_1 = 2$, $t_2 = -1/2$, done in one line. That is the whole argument of this lesson in miniature — a good parametrization turns chord geometry into polynomial algebra, and polynomial algebra never surprises you. Keep both skills: coordinates for pictures, parameters for pricing.',
    },
    {
      kind: 'para',
      text: 'The slope-1 focal chord\'s focal segments carry the harmonic identity into irrational territory, exactly as the worked example promised. The ends are $t = 1 \pm \sqrt2$, so $SP_1 = 3(1 + (1 + \sqrt2)^2) = 3(4 + 2\sqrt2) = 12 + 6\sqrt2 \approx 20.49$ and $SP_2 = 3(1 + (1 - \sqrt2)^2) = 3(4 - 2\sqrt2) = 12 - 6\sqrt2 \approx 3.51$. Their sum: $24$ — the whole chord, as the worked example certified. Their product: $(12 + 6\sqrt2)(12 - 6\sqrt2) = 144 - 72 = 72$, the irrationality annihilated. The harmonic mean: $2 \cdot 72 / 24 = 6 = 2a$ — the semi-latus rectum, reached through a chord whose ends carry $\sqrt2$ in every coordinate. The reciprocal identity also holds: $1/(12 + 6\sqrt2) + 1/(12 - 6\sqrt2) = 24/72 = 1/3 = 1/a$. Every aggregate of this chord is rational even though the chord is not.',
    },
    {
      kind: 'para',
      text: 'One more honest reading, of the LADDER the family climbs. As the slope $m$ grows from 0 toward infinity, $L(m) = 4a(1 + m^2)/m^2$ falls from infinity toward the floor $4a = 12$: a shallow grazing chord is enormous, a steep chord approaches the latus rectum, and NO focal chord is ever shorter than $4a$. The pinned pair sits on the ladder at $18.75$ and $33.33$, the slope-1 chord at $24$, the latus rectum at the floor itself. The perpendicular-pair identity (5.17) is the ladder\'s bookkeeping law: two rungs whose slopes multiply to $-1$ must together satisfy $1/L + 1/L\prime = 1/12$, so a short rung forces its perpendicular partner to be long — $18.75$ pairs with $33.33$, never two short rungs at once. Figure 5 shows the pair; the formula shows the law.',
    },
    {
      kind: 'para',
      text: 'A caution the exercises will make you earn: the focal chord condition $t_1 t_2 = -1$ is a TEST, not a construction. Given two parameters, multiply them — if the product is $-1$ the chord passes through the focus, and if not it misses, and the miss can be expensive. The pinned non-focal chord joined $P(2) = (12, 12)$ to $P(3) = (27, 18)$: the product is $6$, so the chord $5y = 2x + 36$ misses the focus by a wide margin (at $(3, 0)$ the line reads $0$ on the left and $42$ on the right). The lesson\'s exercises ran this test in both directions — the chord through $P(2)$ and $P(3)$ fails, the chord through $P(3)$ and $P(-1/3)$ passes with product $-1$ and lands exactly on $4y = 3x - 9$ through the focus. One multiplication, one verdict.',
    },
    {
      kind: 'para',
      text: 'The pinned slope-4/3 chord hides one more identity worth naming: its length EQUALS the sum of its focal segments. The segments are $SP_1 = 15$ and $SP_2 = 15/4$, and their sum is $15 + 15/4 = 75/4 = 18.75$ — exactly the length (5.16) delivered, and exactly the direct distance the body certified. That is no coincidence: the two ends of a focal chord lie on OPPOSITE sides of the focus, so walking the chord from end to end walks $SP_1$ and then $SP_2$, and the length formula $4a(1 + m^2)/m^2$ is just that walk algebraized — $a(2 + t_1^2 + t_2^2)$ with $t_1 + t_2 = 2/m$, $t_1 t_2 = -1$. The same walk runs on the perpendicular partner: its parameters are $t = 1/3$ and $t = -3$, so its segments are $SP(1/3) = 3(1 + 1/9) = 10/3$ and $SP(-3) = 3(1 + 9) = 30$, summing to $100/3$ — the partner\'s length again. Every focal chord is two focal segments laid nose to tail, and (5.16) prices the walk.',
    },
    {
      kind: 'para',
      text: 'The midpoint formula earns a final promotion. On the pinned focal chord the midpoint read $(51/8, 9/2)$, and its y-coordinate $a(t_1 + t_2) = 3 \cdot 3/2 = 9/2$ needed only the PARAMETER SUM — no square roots, no coordinate averaging. On the slope-1 chord the parameters are $1 \pm \sqrt2$, so the midpoint arrives instantly: $a(t_1 + t_2) = 3 \cdot 2 = 6$ and $a(t_1^2 + t_2^2)/2 = 3 \cdot 6 / 2 = 9$ — the point $(9, 6)$, sitting on the line $y = x - 3$ as it must ($6 = 9 - 3$). For the general focal chord the midpoint lives at $\left(a(t_1^2 + t_2^2)/2,\, a(t_1 + t_2)\right) = \left(a(4/m^2 + 2)/2,\, 2a/m\right)$ — the y-coordinate reads the slope directly, $2a/m$, and the whole family of midpoints traces the curve $y^2 = 2a x$ … the DIGRESSION the next chapter\'s ellipse will polish. For now, keep the habit: midpoints from parameter sums, lengths from (5.16), verdicts from the product $t_1 t_2$.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Chord Machinery and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'Three loose ends tie the lesson shut. First, the midpoint formula on the pinned focal chord: ends $t_1 = 2$, $t_2 = -\\tfrac12$ average to $\\left(\\tfrac{3(4 + \\tfrac14)}{2}, 3(\\tfrac32)\\right) = (\\tfrac{51}{8}, \\tfrac92) = (6.375, 4.5)$ — Figure 7 marks it on the chord, half-way between $(12, 12)$ and $(\\tfrac34, -3)$. Second, the degenerate member of the family: the axis $y = 0$ passes through the focus but meets the parabola only at the vertex — it is the $m \\to 0$ limit of (5.16) in the same sense a segment of zero width is a rectangle: honest to name, useless to measure. Every NON-horizontal line through the focus is a genuine focal chord, and (5.14)–(5.16) price them all. Third, the vocabulary the next lesson needs: the tangent at $P(t)$ has slope $1/t$ (differentiate $y^2 = 4ax$ implicitly: $2y\\,y\\prime = 4a$ gives $y\\prime = 2a/y = 1/t$), so the tangents at the two ends of a focal chord — slopes $1/t_1$ and $1/t_2$ with $t_1t_2 = -1$ — are PERPENDICULAR. The same product that aims the chord aims its tangents.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the pinned focal chord and its midpoint: ends P(2) = (12, 12) and P(−½) = (0.75, −3) with the midpoint (51/8, 9/2) = (6.375, 4.5) marked on the chord through the focus.',
      svg: cg502MidpointSvg('The focal chord and its midpoint', 'The parabola y² = 12x with the amber focal chord from (12, 12) to (0.75, −3) through the focus, and the blue midpoint dot at (6.375, 4.5) labelled with the midpoint formula a(t₁² + t₂²)/2, a(t₁ + t₂) = (51/8, 9/2).'),
    },
    {
      kind: 'para',
      text: 'Lesson 5.3 collects the tangent-side ledger: the point form $yy_1 = 2a(x + x_1)$, the slope form $y = mx + a/m$ with its contact point $(a/m^2, 2a/m)$, the parametric tangent $ty = x + at^2$, and the pair-of-tangents machine $T^2 = SS_1$ — then the normals, whose slope form $y = mx - 2am - am^3$ and constant subnormal $2a$ close the chapter. The workhorse stays: $a = 3$, focus $(3, 0)$, directrix $x = -3$, latus rectum 12, semi-latus rectum 6 — the same five numbers this lesson just finished pricing.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'parametric point', def: 'The address P(t) = (at², 2at): one real number t names a point of y² = 4ax with no square roots; on y² = 12x it is (3t², 6t).' },
        { term: 'focal chord', def: 'A chord through the focus; equivalently a chord whose end parameters multiply to −1.' },
        { term: 't₁t₂ = −1', def: 'The focal chord condition: the product of the parameters of the ends of any chord through the focus.' },
        { term: 'focal segment', def: 'The distance from the focus to one end of a focal chord: SP(t) = a(1 + t²).' },
        { term: 'semi-latus rectum', def: 'The half focal chord ⊥ to the axis: length 2a; the harmonic mean of the two segments of ANY focal chord.' },
        { term: 'harmonic mean', def: 'For segments x, y: 2xy/(x + y); the value 2a that every focal chord’s segments average to in the harmonic sense.' },
        { term: 'chord of two parameters', def: 'The line (t₁ + t₂)y = 2x + 2at₁t₂ through P(t₁) and P(t₂), slope 2/(t₁ + t₂).' },
        { term: 'perpendicular focal chords', def: 'A pair through the focus with slopes m and −1/m; their lengths satisfy 1/L + 1/L′ = 1/(4a).' },
      ],
    },
    { kind: 'formula', name: 'Parametric point', latex: 'P(t) = (a t^2,\\; 2 a t)', note: 'sweeps y² = 4ax entirely; the workhorse version is (3t², 6t). Witness: P(2) = (12, 12).' },
    { kind: 'formula', name: 'Focal distance of P(t)', latex: 'SP(t) = a(1 + t^2)', note: 'polynomial, no square roots. Witness: SP(2) = 3·5 = 15 on the workhorse.' },
    { kind: 'formula', name: 'Chord through two parameters', latex: '(t_1 + t_2) y = 2x + 2a\\,t_1 t_2', note: 'slope 2/(t₁ + t₂); midpoint (a(t₁² + t₂²)/2, a(t₁ + t₂)). Witness: t₁ = 1, t₂ = 2 gives 3y = 2x + 12.' },
    { kind: 'formula', name: 'Focal chord condition', latex: 't_1 t_2 = -1', note: 'exactly the chords through the focus; the partner of t is −1/t. Witness: t = 2 pairs with −½.' },
    { kind: 'formula', name: 'Focal chord length', latex: 'L(m) = 4a(1 + m^2)/m^2', note: 'slope m ≠ 0; tends to 4a as the chord steepens, diverges as m → 0. Witness: m = 4/3 gives 75/4 = 18.75, confirmed by direct distance.' },
    { kind: 'formula', name: 'Perpendicular focal chords', latex: '1/L + 1/L\' = 1/(4a)', note: 'slopes m and −1/m. Witness: 4/75 + 3/100 = 1/12 exactly, for the pinned pair 75/4 and 100/3.' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.2',
      items: [
        {
          q: 'On y² = 12x, the parametric point P(2) has coordinates and focal distance',
          options: ['(6, 12) and 9', '(12, 12) and 15', '(12, 6) and 15', '(9, 12) and 12', '(12, 12) and 12'],
          answer: 1,
          explain: 'P(t) = (3t², 6t) gives P(2) = (12, 12), and SP = a(1 + t²) = 3(1 + 4) = 15 — or straight from the identity SP = x + a = 12 + 3 = 15 (Figure 1). (6, 12) swaps the formula’s roles (that is 3t, 6t… not the parametrization); (12, 6) halves the y; (9, 12) is not on the curve at all (144 ≠ 108); and focal distance 12 confuses the latus rectum with the segment — the latus rectum is the whole chord through (3, ±6), while SP(2) is one focal segment measuring 15.',
        },
        {
          q: 'A chord of y² = 4ax joins P(t₁) and P(t₂). It passes through the focus if and only if',
          options: ['t₁ + t₂ = 0', 't₁t₂ = 1', 't₁ − t₂ = 1', 't₁t₂ = −1', 't₁ + t₂ = 1'],
          answer: 3,
          explain: 'Plugging the focus (a, 0) into the chord equation (t₁ + t₂)y = 2x + 2at₁t₂ forces 0 = 2a + 2at₁t₂, i.e. t₁t₂ = −1 (5.14) — the pinned chord t₁ = 2, t₂ = −½ passes through (3, 0) exactly because 2·(−½) = −1. t₁ + t₂ = 0 makes the chord VERTICAL (slope 2/0), the latus rectum’s direction — but a vertical chord through a general point misses the focus; t₁t₂ = +1 is the sign slip; and the sum conditions have no focal meaning.',
        },
        {
          q: 'The focal segments of the pinned chord (t₁ = 2, t₂ = −½) on y² = 12x have harmonic mean',
          options: ['3', '15/2', '6', '15', '12'],
          answer: 2,
          explain: 'SP₁ = 15 and SP₂ = 15/4, so the harmonic mean is 2·15·(15/4)/(15 + 15/4) = (450/4)/(75/4) = 6 = 2a — the semi-latus rectum, per (5.15) and Figure 3. 3 is a (the vertex-focus distance, not the harmonic mean of these segments); 15/2 is the ARITHMETIC mean ((15 + 15/4)/2 = 75/8 ≈ 9.375… actually not 7.5 — the arithmetic mean is 75/8, so 15/2 matches nothing); 15 is just SP₁; and 12 is the latus rectum 4a — the whole chord, not the mean of its segments.',
        },
        {
          q: 'The focal chord of y² = 12x with slope m = 4/3 has length',
          options: ['12', '18.75', '24', '33.33', '75'],
          answer: 1,
          explain: 'L = 4a(1 + m²)/m² = 12·(1 + 16/9)/(16/9) = 12·(25/16) = 75/4 = 18.75 — confirmed by the direct distance √((45/4)² + 15²) = √(5625/16) = 75/4 between (12, 12) and (0.75, −3) (Figure 4). 12 is the latus rectum (the m → ∞ limit); 24 is the slope-1 chord’s length; 100/3 ≈ 33.33 is the PERPENDICULAR partner m = −3/4; and 75 forgot to divide by 4.',
        },
        {
          q: 'Two focal chords of y² = 12x cross at right angles. Their lengths L and L′ always satisfy',
          options: ['L + L′ = 24', 'LL′ = 144', '1/L + 1/L′ = 1/12', 'L = L′', 'L² + L′² = 576'],
          answer: 2,
          explain: 'Perpendicular focal chords satisfy 1/L + 1/L′ = 1/(4a) = 1/12 (5.17) — the pinned pair 75/4 and 100/3 checks it exactly: 4/75 + 3/100 = 16/300 + 9/300 = 25/300 = 1/12 (Figure 5). L + L′ = 24 would force both to be the latus rectum pair — false in general (the pinned pair sums to 75/4 + 100/3 ≈ 52.1); LL′ = (4a)²(1 + m²)²/m² varies with m; L = L′ only for the latus rectum pair itself; and L² + L′² has no constant value.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.2',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the parametric coordinates of P(3) on y² = 12x and its focal distance.',
              solution: [
                'Split: P(t) = (3t², 6t) on the workhorse.',
                'Take: P(3) = (3·9, 6·3) = (27, 18).',
                'Now: the curve test: 18² = 324 = 12·27 — on the parabola.',
                'Hence: SP = a(1 + t²) = 3(1 + 9) = 30; equally x + a = 27 + 3 = 30.',
              ],
              answer: 'P(3) = (27, 18) with SP = 30.',
            },
            {
              q: 'Show that the chord joining P(1) and P(−1) of y² = 12x is the latus rectum.',
              solution: [
                'Split: P(1) = (3, 6) and P(−1) = (3, −6).',
                'Take: the product t₁t₂ = 1·(−1) = −1 — the focal condition (5.14), so the chord passes through the focus.',
                'Now: both ends share x = 3, so the chord is the vertical segment x = 3 through the focus (3, 0) — perpendicular to the axis.',
                'Hence: length |6 − (−6)| = 12 = 4a — exactly the latus rectum of lesson 5.1.',
              ],
              answer: 'the chord x = 3 through (3, ±6): the latus rectum, length 12.',
            },
            {
              q: 'Is the chord of y² = 12x joining P(2) and P(3) a focal chord? Justify.',
              solution: [
                'Split: the focal condition is t₁t₂ = −1.',
                'Take: here t₁t₂ = 2·3 = 6 ≠ −1.',
                'Now: the chord equation (2 + 3)y = 2x + 6·6 reads 5y = 2x + 36; at the focus (3, 0) the left side is 0 and the right is 42 — the focus is NOT on it.',
                'Hence: not a focal chord; its slope is 2/5 and it misses the focus by a wide margin.',
              ],
              answer: 'no — t₁t₂ = 6 ≠ −1; the chord 5y = 2x + 36 misses the focus.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Write the equation of the chord of y² = 12x joining P(1) and P(2), and verify both endpoints.',
              solution: [
                'Split: the chord formula (5.13) with a = 3: (t₁ + t₂)y = 2x + 6t₁t₂.',
                'Take: t₁ = 1, t₂ = 2 gives 3y = 2x + 12.',
                'Now: at P(1) = (3, 6): 3·6 = 18 and 2·3 + 12 = 18 — on the line.',
                'Hence: at P(2) = (12, 12): 3·12 = 36 and 2·12 + 12 = 36 — on the line too; the chord is 3y = 2x + 12, slope 2/3.',
              ],
              answer: 'chord 3y = 2x + 12 through (3, 6) and (12, 12).',
            },
            {
              q: 'Find the focal chord of y² = 12x whose one end is P(3), and write its equation.',
              solution: [
                'Split: the partner parameter is t₂ = −1/t₁ = −1/3 (5.14).',
                'Take: P(3) = (27, 18) and P(−1/3) = (3·(1/9), 6·(−1/3)) = (1/3, −2).',
                'Now: the chord through them: (3 − 1/3)y = 2x + 6·3·(−1/3), i.e. (8/3)y = 2x − 6, i.e. 4y = 3x − 9.',
                'Hence: verify the focus: at (3, 0) the line gives 0 = 9 − 9 — through the focus; verify P(−1/3): 4·(−2) = −8 and 3·(1/3) − 9 = −8.',
              ],
              answer: 'the focal chord 4y = 3x − 9 joins (27, 18) to (1/3, −2) through the focus.',
            },
            {
              q: 'Compute the midpoint of the focal chord of y² = 12x with ends t₁ = 2 and t₂ = −½, two ways.',
              solution: [
                'Split: way one — average the ends (12, 12) and (0.75, −3): ((12 + 0.75)/2, (12 − 3)/2) = (6.375, 4.5).',
                'Take: way two — the formula (a(t₁² + t₂²)/2, a(t₁ + t₂)) = (3(4 + 1/4)/2, 3·(3/2)) = (3·(17/4)/2, 9/2) = (51/8, 9/2).',
                'Now: 51/8 = 6.375 and 9/2 = 4.5 — the two roads agree exactly.',
                'Hence: the midpoint (Figure 7) is (6.375, 4.5), with the y-coordinate reading the parameter sum directly.',
              ],
              answer: 'midpoint (51/8, 9/2) = (6.375, 4.5) by both routes.',
            },
            {
              q: 'For the focal chord of y² = 12x with slope m = 3/4, find its length by (5.16) and the length of its perpendicular partner, then verify 1/L + 1/L′ = 1/12.',
              solution: [
                'Split: (5.16) with a = 3, m = 3/4: L = 12(1 + 9/16)/(9/16) = 12·(25/16)·(16/9) = 100/3.',
                'Take: the partner has m′ = −4/3, so L′ = 12(1 + 16/9)/(16/9) = 12·(25/9)·(9/16) = 75/4.',
                'Now: verify the pinned chord directly: the parameters solve (3/4)t² − 2t − 3/4 = 0, i.e. 3t² − 8t − 3 = 0, so t = 3 and t = −1/3 — ends (27, 18) and (1/3, −2), the pinned focal chord 4y = 3x − 9.',
                'Now: direct length: √((27 − 1/3)² + (18 + 2)²) = √(6400/9 + 400) = √(10000/9) = 100/3 — the formula certified.',
                'Hence: 1/L + 1/L′ = 3/100 + 4/75 = 9/300 + 16/300 = 25/300 = 1/12 = 1/(4a) — the identity (5.17) holds.',
              ],
              answer: 'L = 100/3, L′ = 75/4; 3/100 + 4/75 = 1/12 = 1/(4a).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the focal chord of y² = 12x with ends t₁ = 2, t₂ = −½, verify the reciprocal identity 1/SP₁ + 1/SP₂ = 1/a and state the harmonic mean.',
              solution: [
                'Split: the segments are SP₁ = 3(1 + 4) = 15 and SP₂ = 3(1 + 1/4) = 15/4.',
                'Take: the reciprocal sum: 1/15 + 4/15 = 5/15 = 1/3.',
                'Now: 1/a = 1/3 since a = 3 — the identity (5.15) holds exactly.',
                'Hence: the harmonic mean is 2/(1/SP₁ + 1/SP₂) = 2·3 = 6 = 2a, the semi-latus rectum — Figure 3’s bar.',
              ],
              answer: '1/15 + 4/15 = 1/3 = 1/a; harmonic mean 6 = 2a.',
            },
            {
              q: 'Compute the length of the focal chord of y² = 12x with slope m = 4/3 by the formula, and verify it directly from the endpoints.',
              solution: [
                'Split: the formula (5.16): L = 4a(1 + m²)/m² with a = 3, m = 4/3.',
                'Take: L = 12·(1 + 16/9)/(16/9) = 12·(25/9)·(9/16) = 12·25/16 = 75/4 = 18.75.',
                'Now: the endpoints are P(2) = (12, 12) and P(−½) = (3/4, −3); the direct distance is √((12 − 3/4)² + (12 + 3)²) = √((45/4)² + 15²).',
                'Hence: √(2025/16 + 225) = √(5625/16) = 75/4 — both roads give 18.75 exactly.',
              ],
              answer: 'L = 75/4 = 18.75 by formula and by direct distance.',
            },
            {
              q: 'Compute the two focal segments of the slope-1 focal chord of y² = 12x and verify their harmonic mean is the semi-latus rectum.',
              solution: [
                'Split: the ends are t = 1 ± √2, so SP(t) = 3(1 + t²) with t² = 3 ± 2√2.',
                'Take: SP₁ = 3(4 + 2√2) = 12 + 6√2 ≈ 20.49 and SP₂ = 3(4 − 2√2) = 12 − 6√2 ≈ 3.51.',
                'Now: the sum 24 is the whole chord (5.16 at m = 1); the product (12 + 6√2)(12 − 6√2) = 144 − 72 = 72.',
                'Hence: harmonic mean 2·72/24 = 6 = 2a; and 1/SP₁ + 1/SP₂ = 24/72 = 1/3 = 1/a — rational aggregates from an irrational chord.',
              ],
              answer: 'segments 12 ± 6√2; harmonic mean 2·72/24 = 6 = 2a.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'On y² = 8x (a = 2), a focal chord has slope 1. Find its ends, its length, and the length of the perpendicular focal chord; verify the reciprocal identity.',
              solution: [
                'Split: the slope-1 chord has parameters t = 1 ± √(1 + 1)/1 = 1 ± √2 (from mt² − 2t − m = 0).',
                'Take: ends P(1 + √2) = (2(3 + 2√2), 2 + 2√2)·… compute honestly: (2(1 + √2)², 4(1 + √2)) = (2(3 + 2√2), 4 + 4√2) = (6 + 4√2, 4 + 4√2) ≈ (11.66, 9.66) and (6 − 4√2, 4 − 4√2) ≈ (0.34, −1.66).',
                'Now: curve check: (4 + 4√2)² = 16(1 + √2)² = 16(3 + 2√2) = 48 + 32√2 and 8(6 + 4√2) = 48 + 32√2 — equal; on the curve.',
                'Hence: length by (5.16): L = 8·(1 + 1)/1 = 16 = 2·(latus rectum 8).',
                'Now: the perpendicular chord has slope −1: L′ = 8·(1 + 1)/1 = 16 as well — by symmetry m = ±1 give the same length.',
                'Check: 1/L + 1/L′ = 1/16 + 1/16 = 1/8 = 1/(4a) with 4a = 8 — the identity (5.17) holds.',
              ],
              answer: 'ends (6 ± 4√2, 4 ± 4√2); L = L′ = 16; 1/16 + 1/16 = 1/8 = 1/(4a).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Derive the chord equation (t₁ + t₂)y = 2x + 2at₁t₂. (ii) Deduce the focal condition t₁t₂ = −1. (iii) Hence prove 1/SP₁ + 1/SP₂ = 1/a on every focal chord.',
              solution: [
                'Split: the slope of P(t₁)P(t₂) is (2at₂ − 2at₁)/(at₂² − at₁²) = 2/(t₁ + t₂) — the difference of squares factors.',
                'Take: point-slope through P(t₁): y − 2at₁ = (2/(t₁ + t₂))(x − at₁²).',
                'Now: multiply through by (t₁ + t₂): (t₁ + t₂)y − 2at₁(t₁ + t₂) = 2x − 2at₁², and −2at₁(t₁ + t₂) + 2at₁² = −2at₁t₂ moved to the right gives (t₁ + t₂)y = 2x + 2at₁t₂ (i).',
                'Hence: the focus (a, 0) lies on it iff 0 = 2a + 2at₁t₂ iff t₁t₂ = −1 (ii).',
                'Now: on a focal chord t₂ = −1/t₁, so SP₂ = a(1 + 1/t₁²); then 1/SP₁ + 1/SP₂ = (1/a)[1/(1 + t₁²) + t₁²/(t₁² + 1)] = (1/a)·1 = 1/a (iii).',
                'Check: the pinned chord of the lesson ran the whole chain with a = 3: 1/15 + 4/15 = 1/3.',
              ],
              answer: 'the three-step proof: chord equation, focal condition, reciprocal identity.',
            },
          ],
        },
      ],
    },
  ],
}
