import type { Lesson } from '../../../src/data/library/types'

/* SEAT 5.3 STAGE B — the Lesson object. Equation tags (5.21)-(5.30) partitioned
 * to this seat; quiz key 20431; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN, the 53xx block). Orchestrator-written
 * at source after the staged fast-tier agent returned empty — the RUN 158/159
 * fallback. VOICE: the owner's 2026-12-28 ELI5 law (docs/project/ELI5_PEDAGOGY.md)
 * — tiny sentences, home-first, name-and-gloss — with the Cengage anchors kept
 * (formal definitions, solution chains, no step numbers). */

export const lessonCg503: Lesson = {
  id: 'cg-tangents-normals-parabola',
  number: '5.3',
  title: 'Tangents and Normals to the Parabola',
  concepts: ['the tangent point form yy₁ = 2a(x + x₁)', 'the slope form y = mx + a/m', 'the pair of tangents T² = SS₁', 'the chord of contact T = 0', 'the normal and its slope form', 'three normals and conormal points'],
  objectives: [
    'Write the tangent at any point (x₁, y₁) of y² = 4ax as yy₁ = 2a(x + x₁), certify it on the pinned (3, 6) of the workhorse — 6y = 6(x + 3), the line y = x + 3 of slope 1 — and read the parametric tangent ty = x + at² at t = 2 as 2y = x + 12 with slope 1/t = 1/2',
    'Use the slope form y = mx + a/m with contact (a/m², 2a/m): the pinned m = 4/3 gives y = (4/3)x + 9/4 touching at (27/16, 9/2), and the double-root check 256x² − 864x + 729 = 0 proves the touch honestly',
    'Locate the meeting point of the tangents at parameters t₁ and t₂ as (at₁t₂, a(t₁ + t₂)) — the pinned focal chord t₁ = 2, t₂ = −½ meets at (−3, 9/2), ON the directrix x = −3, and the same product t₁t₂ = −1 makes the two tangents perpendicular',
    'Build the pair of tangents from an outside point by T² = SS₁: from (−1, 2) with S₁ = 16 and T = 2y − 6x + 6 the machine yields y² + 2xy − 3x² − 2y − 10x − 3 = 0, factors (y − x − 3)(y + 3x + 1), and the chord of contact T = 0 reads y = 3x − 3',
    'Write the normal in point, parametric and slope forms — at (3, 6) the line y + x = 9 with axis foot (9, 0); the parametric y + tx = 2at + at³; the slope form y = mx − 2am − am³ with contact (am², −2am), the pinned m = √2 normal from (12, 0) touching (6, −6√2)',
    'Solve the normal cubic from an outside point — from (12, 0) it is 3m(m² − 2) = 0 with roots m = 0, ±√2, contacts (0, 0) and (6, ±6√2), conormal parameters summing to 0 — and carry home the two constants: subtangent 2x₁ and subnormal 2a',
  ],
  prerequisites: ['cg-focal-chords-parametric-form'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Hold a spoon under a lamp. Look at the shiny back of the spoon. The light lands on it and bounces off in one clean direction. A curve can do the same trick — if you know the one line that acts like the flat mirror at each point. That line is called the **tangent**. It is the straight line that just kisses the curve at one point and matches its direction there. The line that stands perpendicular — at a right angle — to the tangent at that same point is called the **normal**. In five-year-old words: the tangent is the mirror line, the normal is the poke-you-straight-in-the-eye line behind it. This lesson builds both, for our old friend the parabola. Lesson 5.2 handed us the baton: the tangent at the parameter-$t$ point has slope $1/t$. Now we grow that seed into a whole garden — point form, slope form, the pair of tangents, the chord of contact, and the three normals from an outside point. The workhorse stays $y^2 = 12x$ with $a = 3$: focus $(3, 0)$, directrix $x = -3$, latus rectum 12.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the tangent is the star of the chapter',
      text: 'A tangent is said to be a line meeting a curve at a point and matching its direction there, touching at that point without crossing the curve locally. In five-year-old words: roll a tiny wheel along the curve. At every spot, the wheel sits flat on some straight line. That flat line is the tangent. For the parabola it is the mirror of a headlight, the rim of a satellite dish, the slide rail of the bouncing ball. Every reflection gadget you own leans on this one line.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Tangent at a Point: the Point Form',
    },
    {
      kind: 'para',
      text: 'Start small. One point on the curve. One line through it. How steep should the line be? The curve itself tells us. On $y^2 = 4ax$ we can ask: as you slide along the curve, how fast does $y$ grow compared with $x$? Differentiate both sides of $y^2 = 4ax$ with respect to $x$: the left side grows at rate $2y\\,y\\prime$, the right side at rate $4a$. So $2y\\,y\\prime = 4a$, which gives $y\\prime = 2a/y$. At the point $(x_1, y_1)$ the slope is therefore $2a/y_1$. Now draw the line through $(x_1, y_1)$ with exactly that slope. Its equation is $y - y_1 = \\frac{2a}{y_1}(x - x_1)$. Multiply both sides by $y_1$: the left becomes $y\\,y_1 - y_1^2$, and moving $y_1^2 = 4ax_1$ (the point sits on the curve!) to the right gives $y\\,y_1 = 2a(x + x_1)$. That tiny cleanup is the whole formula — one line of algebra, and the curve\'s own equation does the tidying.',
    },
    {
      kind: 'equation',
      latex: 'y\\,y_1 \\;=\\; 2a\\,(x + x_1) \\qquad \\text{the tangent to } y^2 = 4ax \\text{ at } (x_1, y_1) \\tag{5.21}',
      note: 'the point form: swap y² → yy₁ and 4ax → 2a(x + x₁), same letters. On the workhorse (a = 3): yy₁ = 6(x + x₁).',
    },
    {
      kind: 'para',
      text: 'Try it on the workhorse at the pinned point $(3, 6)$. Here $x_1 = 3$ and $y_1 = 6$, so (5.21) reads $6y = 6(x + 3)$. Divide by 6: $y = x + 3$. Slope 1. Does the point sit on its own tangent? Yes: $6 = 3 + 3$. Does the slope match the derivative? $2a/y_1 = 6/6 = 1$ — the same 1. Two roads, one line. Figure 1 draws it: the amber mirror line kissing the curve at $(3, 6)$ and running down to meet the axis at $(-3, 0)$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the point-form tangent at (3, 6) on y² = 12x: yy₁ = 2a(x + x₁) reads 6y = 6(x + 3), the line y = x + 3 of slope 1, meeting the axis at (−3, 0). The dashed teal line is the directrix x = −3.',
      svg: cg503TangentPointSvg('The tangent at the point (3, 6) on y squared equals 12x', 'The parabola y² = 12x with the amber tangent line y = x + 3 touching at the violet contact point (3, 6) and meeting the axis at the green dot (−3, 0). The teal focus (3, 0) and the dashed directrix x = −3 are marked, with the point-form label yy₁ = 2a(x + x₁).'),
    },
    {
      kind: 'para',
      text: 'Lesson 5.2 left us a parting gift: the parametric point $P(t) = (at^2, 2at)$ carries tangent slope $1/t$. Push it through the same line-building and the tangent at $P(t)$ reads $t\\,y = x + a t^2$ — check it against (5.21) at $t = 1$, where $(at^2, 2at) = (3, 6)$ on the workhorse: $1 \\cdot y = x + 3$, exactly the line we just built. At $t = 2$ the contact is $(12, 12)$ and the tangent is $2y = x + 12$ — slope $1/2$, which is $1/t$ doing its job. One letter $t$, one short line, no square roots anywhere. The exercises will send you to $P(3)$ with the same recipe.',
    },
    {
      kind: 'equation',
      latex: 't\\,y \\;=\\; x + a t^2 \\qquad \\text{the tangent at } P(t) = (a t^2,\\, 2 a t) \\tag{5.22}',
      note: 'the parametric tangent: slope 1/t, axis foot at x = −at². Witness: t = 2 gives 2y = x + 12 on the workhorse.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Slope Form',
    },
    {
      kind: 'para',
      text: 'Sometimes you do not know the point — you only know the direction. Think of a ball flying toward the curve on a fixed ramp of slope $m$. Which spot does it graze? Write any line of slope $m$ as $y = mx + c$ and ask: when does such a line touch $y^2 = 4ax$ at exactly one point? Substitute $y = mx + c$ into the curve: $(mx + c)^2 = 4ax$ becomes $m^2x^2 + (2mc - 4a)x + c^2 = 0$. A tangent touches at ONE point, and one point means a double root — the discriminant must be zero. Compute it: $(2mc - 4a)^2 - 4m^2c^2 = 4m^2c^2 - 16amc + 16a^2 - 4m^2c^2 = -16amc + 16a^2$. Setting this to zero forces $c = a/m$. So the whole family of tangents is ONE formula: $y = mx + a/m$. In five-year-old words: pick a steepness $m$, and the parabola hands you the exact height $a/m$ that makes the line kiss the curve instead of crashing through it.',
    },
    {
      kind: 'equation',
      latex: 'y \\;=\\; m x + \\frac{a}{m}, \\qquad \\text{contact point } \\left( \\frac{a}{m^2},\\; \\frac{2a}{m} \\right) \\tag{5.23}',
      note: 'the slope form: every m ≠ 0 owns exactly one tangent line and one contact point. Workhorse (a = 3): y = mx + 3/m touching at (3/m², 6/m).',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the slope-form contact map on y² = 12x: the m = 4/3 tangent y = (4/3)x + 9/4 touching at (27/16, 9/2), and the t = 2 tangent 2y = x + 12 of slope 1/2 touching at (12, 12) — every slope owns exactly one kiss.',
      svg: cg503SlopeFormSvg('The slope-form tangents of y squared equals 12x', 'The parabola y² = 12x with two tangent lines: the amber line y = (4/3)x + 9/4 touching at (27/16, 9/2) and the violet line 2y = x + 12 touching at (12, 12). The focus (3, 0) is marked and the labels carry both lines and their contacts.'),
    },
    {
      kind: 'para',
      text: 'Certify the pinned slope $m = \\tfrac{4}{3}$ on the workhorse, honestly and twice. First the contact formula: $(a/m^2,\\, 2a/m) = \\left(3/\\tfrac{16}{9},\\; 6/\\tfrac{4}{3}\\right) = \\left(\\tfrac{27}{16},\\; \\tfrac{9}{2}\\right)$. On the curve? $\\left(\\tfrac{9}{2}\\right)^2 = \\tfrac{81}{4}$ and $12 \\cdot \\tfrac{27}{16} = \\tfrac{81}{4}$ — equal, so the contact point really sits on the parabola. On the line? $\\tfrac{4}{3} \\cdot \\tfrac{27}{16} + \\tfrac{9}{4} = \\tfrac{9}{4} + \\tfrac{9}{4} = \\tfrac{9}{2}$ — equal again. Now the double-root road, the one the derivation promised: substituting $y = \\tfrac{4}{3}x + \\tfrac{9}{4}$ into $y^2 = 12x$ and clearing denominators gives $256x^2 - 864x + 729 = 0$, whose discriminant is $864^2 - 4 \\cdot 256 \\cdot 729 = 746496 - 746496 = 0$. One repeated root, at $x = 864/512 = \\tfrac{27}{16}$ — the same contact from the third direction. Three roads, one kiss. That is what a verified formula feels like.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Where Tangents Meet: the Directrix Theorem',
    },
    {
      kind: 'para',
      text: 'Two tangents, two parameters $t_1$ and $t_2$ — where do the two lines cross? Solve $t_1 y = x + a t_1^2$ and $t_2 y = x + a t_2^2$ together. Subtract: $(t_1 - t_2)y = a(t_1^2 - t_2^2) = a(t_1 - t_2)(t_1 + t_2)$. For two different tangents $t_1 \\ne t_2$, so divide it out: $y = a(t_1 + t_2)$. Back-substitute: $x = t_1 y - a t_1^2 = a t_1(t_1 + t_2) - a t_1^2 = a t_1 t_2$. Clean as a whistle: the tangents at $P(t_1)$ and $P(t_2)$ meet at $(a t_1 t_2,\\; a(t_1 + t_2))$. Now feed it the magic product from lesson 5.2. A focal chord has $t_1 t_2 = -1$, so the meeting point sits at $x = -a$ — exactly the directrix! Every focal chord\'s two tangents cross on the directrix, no exceptions. And flip it around: the tangent slopes are $1/t_1$ and $1/t_2$, whose product is $1/(t_1 t_2)$, so the tangents are perpendicular exactly when $t_1 t_2 = -1$ — the same condition. In five-year-old words: the two mirrors at the ends of any through-the-focus chord stand at right angles, and their lines always shake hands on the directrix wall.',
    },
    {
      kind: 'equation',
      latex: '\\text{tangents at } P(t_1),\\, P(t_2) \\text{ meet at } \\left( a t_1 t_2,\\; a (t_1 + t_2) \\right) \\tag{5.24}',
      note: 'focal chord ends (t₁t₂ = −1) meet on the directrix x = −a; the same product makes the tangents perpendicular. Witness: t₁ = 2, t₂ = −½ meet at (−3, 9/2).',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the directrix theorem on the pinned focal chord: the tangents at P(2) = (12, 12) (line 2y = x + 12) and at P(−½) = (0.75, −3) (line y = −2x − 1.5) meet at (−3, 9/2), which sits ON the directrix x = −3, and their slopes 1/2 and −2 multiply to −1.',
      svg: cg503DirectrixMeetSvg('Focal-chord tangents meeting on the directrix', 'The parabola y² = 12x with the amber focal chord from (12, 12) to (0.75, −3) through the focus. The blue tangent at P(2) and the green tangent at P(−½) cross at the red meeting point (−3, 9/2), which lies on the dashed teal directrix x = −3.'),
    },
    {
      kind: 'para',
      text: 'Run the pinned witness once more, number by number, because this figure carries two theorems at once. The tangents are $2y = x + 12$ (at $t_1 = 2$) and $y = -2x - 1.5$ (at $t_2 = -\\tfrac12$: $t\\,y = x + at^2$ reads $-\\tfrac{y}{2} = x + \\tfrac34$). Solve the pair: $\\tfrac{x}{2} + 6 = -2x - \\tfrac32$ gives $\\tfrac{5x}{2} = -\\tfrac{15}{2}$, so $x = -3$ and $y = -\\tfrac{3}{2} + 6 = \\tfrac{9}{2}$. The meeting point $(-3, \\tfrac{9}{2})$ sits on the directrix $x = -3$ — check it against (5.24): $(a t_1 t_2,\\, a(t_1 + t_2)) = (3 \\cdot (-1),\\, 3 \\cdot \\tfrac{3}{2}) = (-3, \\tfrac{9}{2})$. And the slopes $\\tfrac{1}{2}$ and $-2$ multiply to $-1$: perpendicular, exactly as the product law promised. One dot, two theorems, zero surprises.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Pair of Tangents and the Chord of Contact',
    },
    {
      kind: 'para',
      text: 'Now stand OUTSIDE the curve, at a point the parabola does not own. From there you can lean two straight straws against the curve — two tangents, one from each side. How do you write BOTH lines with one equation? The machine is called $T^2 = S S_1$. Here $S$ is the curve\'s own equation $y^2 - 4ax = 0$, $S_1$ is that expression priced at your outside point, and $T$ is the "halved" blend $y y_1 - 2a(x + x_1)$ — the same blend that made the chord bisected at a point in lesson 5.1. Square the blend, multiply the rest. The result is a single quadratic equation whose TWO lines hide inside, ready to be factored out. In five-year-old words: $T^2 = SS_1$ is a recipe that pours two straws from one cup.',
    },
    {
      kind: 'equation',
      latex: 'T^2 \\;=\\; S\\,S_1 \\qquad T = y y_1 - 2a(x + x_1), \\quad S = y^2 - 4ax, \\quad S_1 = y_1^2 - 4a x_1 \\tag{5.25}',
      note: 'the pair of tangents from (x₁, y₁): one quadratic equation carrying two lines. Works only from outside or on the curve (S₁ ≥ 0).',
    },
    {
      kind: 'para',
      text: 'Run the pinned outside point $(-1, 2)$ on the workhorse. First price $S_1$: $y_1^2 - 4a x_1 = 4 - 12(-1) = 16$ — positive, so two real tangents exist. Next write $T$: $y y_1 - 2a(x + x_1) = 2y - 6(x + (-1))$… careful with the sign: $x + x_1 = x - 1$, so $T = 2y - 6x + 6$. Now the machine, $(2y - 6x + 6)^2 = 16(y^2 - 12x)$: expand the left square to $4y^2 + 36x^2 + 36 - 24xy + 24y - 72x$ and the right to $16y^2 - 192x$, bring everything over, divide by 4: $y^2 + 2xy - 3x^2 - 2y - 10x - 3 = 0$. Factor it — and the factorization is the payoff: $(y - x - 3)(y + 3x + 1) = 0$. Two straws, as promised. Straw one: $y = x + 3$ — our old friend the tangent at $(3, 6)$, and it passes through $(-1, 2)$ since $2 = -1 + 3$. Straw two: $y = -3x - 1$, through $(-1, 2)$ since $2 = 3 - 1$, touching at $(1/3, -2)$ — check the contact on the curve: $(-2)^2 = 4 = 12 \\cdot \\tfrac{1}{3}$; check it in parametric language with $t = -\\tfrac13$: $t\\,y = x + at^2$ reads $-\\tfrac13(-2) = \\tfrac13 + 3 \\cdot \\tfrac19 = \\tfrac23$ — equal.',
    },
    {
      kind: 'para',
      text: 'The two touch points $(3, 6)$ and $(1/3, -2)$ deserve a line of their own — the string that ties the two straws at their tips. It is called the **chord of contact**, and it has the shortest recipe in the lesson: set $T = 0$. Why? The chord of contact is the polar idea wearing boots: the same blend $T$ that built the pair, set to zero, joins the two contact points. On the pinned point: $2y - 6x + 6 = 0$ tidies to $y = 3x - 3$. Verify both ends: at $(3, 6)$ — $6 = 9 - 3$; at $(1/3, -2)$ — $-2 = 1 - 3$. Both on the line. Notice the quiet pattern: the pair (5.25) FACTORS into two tangents; the chord of contact $T = 0$ joins their feet; same letters $x_1, y_1$, two different jobs.',
    },
    {
      kind: 'equation',
      latex: 'T \\;=\\; 0 \\quad\\Longleftrightarrow\\quad y y_1 = 2a(x + x_1) \\;\\text{ joins the two touch points} \\tag{5.26}',
      note: 'the chord of contact from (x₁, y₁): the line through the two contact points of the pair. Witness: from (−1, 2) on the workhorse it reads y = 3x − 3.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the pair of tangents from (−1, 2): the machine T² = SS₁ with S₁ = 16 and T = 2y − 6x + 6 factors into y = x + 3 (touching at (3, 6)) and y = −3x − 1 (touching at (1/3, −2)); the dashed amber chord of contact T = 0 reads y = 3x − 3 through both touch points.',
      svg: cg503PairTangentsSvg('The pair of tangents from minus one comma two', 'The parabola y² = 12x with the red outside point (−1, 2), the blue tangent y = x + 3 touching at (3, 6), the green tangent y = −3x − 1 touching at (1/3, −2), and the dashed amber chord of contact y = 3x − 3 joining the two touch points.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'In five-year-old words: the pair and its string',
      text: 'Stand on a hill outside a curved fence. Push two long straws from where you stand, each one just grazing the fence — never cutting in. Those are your pair of tangents. Now tie a string between the two spots where the straws graze. The string is the chord of contact. The recipe T² = SS₁ writes both straws at once; the recipe T = 0 writes the string. Same letters, two different pictures — and both checked at (−1, 2) above.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Normal: Point and Parametric Forms',
    },
    {
      kind: 'para',
      text: 'The normal is the tangent\'s shy twin — the line that stands at a right angle to the tangent, at the very same point of contact. Why care? Because a mirror\'s bounce is ruled by the normal: light comes in, bounces off, and the normal sits exactly in the middle of the two directions. So if the tangent is the mirror, the normal is the referee. Build it the plain way. The tangent at $(x_1, y_1)$ has slope $2a/y_1$, so the normal has slope $-y_1/2a$ — the negative reciprocal, the perpendicular rule. The line through $(x_1, y_1)$ with that slope is $y - y_1 = -\\tfrac{y_1}{2a}(x - x_1)$; multiply by $2a$ and tidy, and it reads $x\\,y_1 + 2a\\,y = y_1(x_1 + 2a)$. In parametric dress, at $P(t)$ the tangent slope is $1/t$ so the normal slope is $-t$, and the line reads $y + t x = 2at + a t^3$ — the cubic on the right is the honest price of that perpendicular turn.',
    },
    {
      kind: 'equation',
      latex: 'x\\,y_1 + 2a\\,y \\;=\\; y_1(x_1 + 2a), \\qquad y + t\\,x \\;=\\; 2 a t + a t^3 \\tag{5.27}',
      note: 'the normal in point form (left) and parametric form (right). Witness on the workhorse: at (3, 6) with t = 1 both read y + x = 9.',
    },
    {
      kind: 'para',
      text: 'Certify at the pinned $(3, 6)$. Tangent slope 1, so normal slope $-1$ — product $-1$, perpendicular as demanded. Point form: $6x + 6y = 6(3 + 6) = 54$, divide by 6: $x + y = 9$. Parametric form at $t = 1$: $6 + 1 \\cdot 3 = 6 \\cdot 1 + 3 \\cdot 1^3$, that is $9 = 9$. Both roads land on $y + x = 9$. Now the two axis feet — the little strip the figures love. Where does the TANGENT meet the axis ($y = 0$)? From (5.21): $0 = 2a(x + x_1)$ forces $x = -x_1$; on our witness, $(-3, 0)$. Where does the NORMAL meet the axis? From (5.27) point form at $y = 0$: $x\\,y_1 = y_1(x_1 + 2a)$, so $x = x_1 + 2a$; on our witness, $(9, 0)$. The axis strip from the tangent foot to the contact\'s own foot measures $x_1 - (-x_1) = 2x_1 = 6$ — the **subtangent**. From the contact foot to the normal foot it measures $(x_1 + 2a) - x_1 = 2a = 6$ — the **subnormal**. And here is the quiet wonder: $2x_1$ slides around with the point, but $2a$ NEVER moves. Every point of the parabola, same subnormal. On the workhorse: always 6. In five-year-old words: the tangent\'s shadow wiggles, the normal\'s shadow is nailed to the wall at length $2a$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the normal anatomy at P(1) = (3, 6): tangent y = x + 3 meeting the axis at (−3, 0) with subtangent 6 = 2x₁; normal y + x = 9 meeting the axis at (9, 0) with subnormal 6 = 2a; both lengths from P to their feet measure 6√2.',
      svg: cg503NormalAnatomySvg('The normal anatomy at the point (3, 6)', 'The parabola y² = 12x with the blue tangent y = x + 3 from (−3, 0) through the violet contact point (3, 6), and the amber normal y + x = 9 continuing to the axis foot (9, 0). Brackets under the axis mark the subtangent 2x₁ = 6 and the constant subnormal 2a = 6.'),
    },
    {
      kind: 'derivation',
      title: 'The slope form of the normal',
      statement: 'For the normal to y² = 4ax of given slope m, the line is y = mx − 2am − am³ touching at (am², −2am); on the workhorse a = 3 it reads y = mx − 6m − 3m³.',
      steps: [
        {
          label: 'Start from the parametric normal',
          formula: 'y + t x = 2 a t + a t^3',
          explanation: 'The normal at P(t) stands perpendicular to the tangent of slope 1/t, so its own slope is −t; the line through (at², 2at) with that slope tidies to this form.',
        },
        {
          label: 'Solve for y and rename the slope',
          formula: 'y = -t x + 2 a t + a t^3, \\qquad m = -t \\;\\Longleftrightarrow\\; t = -m',
          explanation: 'We want the "given slope" dress, like the tangent\'s y = mx + a/m: solve for y, then call the slope m — which just means t = −m.',
        },
        {
          label: 'Substitute t = −m and tidy',
          formula: 'y = m x - 2 a m - a m^3, \\qquad \\text{contact } (a m^2,\\, -2 a m)',
          explanation: 'Substituting flips every t: 2at becomes −2am and at³ becomes −am³. The contact point (at², 2at) becomes (am², −2am) — the y-coordinate gains the minus sign that surprises everyone exactly once.',
        },
      ],
      result: 'y = mx − 2am − am³ with contact (am², −2am) — witness: m = √2 on the workhorse touches (6, −6√2) and passes through (12, 0), Equation (5.28).',
    },
    {
      kind: 'equation',
      latex: 'y \\;=\\; m x - 2 a m - a m^3, \\qquad \\text{contact } \\left( a m^2,\\; -2 a m \\right) \\tag{5.28}',
      note: 'the slope form of the normal. Workhorse (a = 3): y = mx − 6m − 3m³. Witness: m = √2 touches at (6, −6√2) and passes through (12, 0).',
    },
    {
      kind: 'para',
      text: 'Run the pinned witness $m = \\sqrt2$ on the workhorse. The contact formula hands over $(am^2, -2am) = (3 \\cdot 2,\\, -6\\sqrt2) = (6, -6\\sqrt2)$. On the curve? $(-6\\sqrt2)^2 = 72 = 12 \\cdot 6$ — yes. Through $(12, 0)$? The line reads $y = \\sqrt2 x - 6\\sqrt2 - 3 \\cdot 2\\sqrt2 = \\sqrt2(x - 12)$, and at $x = 12$ it gives $0$ — yes. Notice what the line did: it started at the contact $(6, -6\\sqrt2)$, climbed with slope $\\sqrt2$, and landed exactly on the point $(12, 0)$ sitting out on the axis. That landing is not luck — it is the next section\'s whole story: which outside points own which normals, and how many.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Three Normals from an Outside Point',
    },
    {
      kind: 'para',
      text: 'From an outside point, TWO tangents lean on the parabola — but NORMALS are more generous. Ask which normal-slope lines pass through a given point $(x_1, y_1)$: drop the point into the slope form (5.28), $y_1 = m x_1 - 2am - am^3$, and the unknown $m$ lands in a CUBIC equation — degree three, so three roots (counting complex ones; the real roots are the real normals). For our pinned axis point $(12, 0)$ on the workhorse: $0 = 12m - 6m - 3m^3$ tidies to $3m(m^2 - 2) = 0$, with roots $m = 0$ and $m = \\pm\\sqrt2$ — all three real. The contacts, by $(am^2, -2am)$: $(0, 0)$ for the flat slope, and $(6, -6\\sqrt2)$, $(6, 6\\sqrt2)$ for the twin slopes. The normal parameters are $t = -m$: they read $0$, $-\\sqrt2$, $\\sqrt2$, and they SUM TO ZERO. That is the **conormal** law: the three feet of the normals from any one point carry parameters $t_1 + t_2 + t_3 = 0$. Three roads from one dot, and their addresses always balance to nothing.',
    },
    {
      kind: 'equation',
      latex: 'a m^3 + (2a - x_1)\\,m - y_1 \\;=\\; 0, \\qquad t_1 + t_2 + t_3 \\;=\\; 0 \\;\\text{ (conormal)} \\tag{5.29}',
      note: 'the normal cubic from (x₁, y₁) in m, and the conormal condition on the parameters of the three feet. Witness: from (12, 0) on the workhorse the cubic is 3m(m² − 2) = 0 with t-roots 0, ∓√2 summing to 0.',
    },
    {
      kind: 'example',
      title: 'A full three-normals workup: from (12, 0) on the workhorse',
      steps: [
        'Split: the slope-form normal y = mx − 6m − 3m³ (a = 3) must pass through (12, 0): substitute and demand 0 = 12m − 6m − 3m³.',
        'Take: tidy the cubic: 6m − 3m³ = 0, that is 3m(2 − m²) = 0, or with the sign flipped honestly, 3m(m² − 2) = 0.',
        'Now: the roots are m = 0, m = √2, m = −√2 — three real slopes, three normals from one dot.',
        'Hence: the contacts by (am², −2am): m = 0 gives (0, 0); m = √2 gives (3·2, −2·3√2) = (6, −6√2); m = −√2 gives (6, 6√2).',
        'Now: the normal parameters t = −m read 0, −√2, √2 — the conormal points — and 0 + (−√2) + √2 = 0: the sum law holds exactly.',
        'Check: the m = √2 normal is y = √2(x − 12): at its contact, √2(6 − 12) = −6√2 — on the line — and (−6√2)² = 72 = 12·6 — on the curve. Every road agrees.',
      ],
      answer: 'three normals from (12, 0): slopes 0, ±√2, contacts (0, 0), (6, ±6√2), conormal sum 0.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the three normals from (12, 0): the axis itself (slope 0) touching at the vertex (0, 0), and the twin lines of slopes ±√2 touching at (6, 6√2) and (6, −6√2); the conormal parameters 0, ∓√2 sum to 0.',
      svg: cg503ThreeNormalsSvg('The three normals from the point (12, 0)', 'The parabola y² = 12x with the red outside point (12, 0) on the axis, the blue contact at the vertex (0, 0) for the flat normal, and the twin amber and green normal lines of slopes −√2 and √2 touching at (6, 6√2) and (6, −6√2).'),
    },
    {
      kind: 'para',
      text: 'One honesty note, because this lesson never over-sells. The cubic of (5.29) ALWAYS has three roots counting the complex ones, but for a general outside point one or two of them can go complex — the real normals are exactly the real roots. Our pinned point $(12, 0)$ got lucky: all three roots real, all three roads visible in Figure 6. Points far off the axis can own just one real normal. What survives at EVERY point is the sum law: real or complex, the three parameter-roots add to zero, because the cubic\'s $m^2$ coefficient is zero. A cubic with no $m^2$ term always splits into roots whose sum vanishes — that quiet algebraic fact is the conormal theorem\'s engine.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Reflection Property and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'Time to cash the chapter\'s oldest promise — the headlight. Shine a ray parallel to the axis at any point of the parabola. Where does it bounce? Straight through the focus. Every time, every point, no exceptions. The honest geometry sits in a picture you can check at home: by the focus-directrix definition, the segment $SP$ from focus to point and the perpendicular $PM$ to the directrix have EQUAL length, and the tangent at $P$ turns out to bisect the angle between them — the classic proof leans on the two right triangles sharing the side to $M$\'s foot. If the tangent cuts that angle in half, it cuts the outside angle in half too, and the bounce law (angle in equals angle out, measured from the normal) sends the axis-parallel ray straight through $S$. And notice the deep support beam under the trick: the subnormal $2a$ is constant — the normal foot never drifts — which is the same fact wearing work clothes. Headlights, satellite dishes, radio telescopes: all of them are just this theorem, built at scale.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the reflection property: an amber ray parallel to the axis lands on P(1) = (3, 6), the dashed tangent there acts as the mirror, and the violet reflected ray runs straight through the focus (3, 0); a second ray at height −3 bounces to the focus the same way.',
      svg: cg503ReflectionSvg('Rays parallel to the axis reflect through the focus', 'The parabola y² = 12x with an amber horizontal ray from the left landing on P(1) = (3, 6) and reflecting as a violet vertical ray down through the teal focus (3, 0). The dashed grey tangent y = x + 3 is drawn as the mirror line at the contact point.'),
    },
    {
      kind: 'equation',
      latex: '\\text{subtangent} \\;=\\; 2 x_1, \\qquad \\text{subnormal} \\;=\\; 2a \\;\\; \\text{(constant)} \\tag{5.30}',
      note: 'the two axis-strip constants of every tangent-normal pair. Witness at (3, 6) on the workhorse: subtangent 6 = 2·3, subnormal 6 = 2a, and both line lengths measure 6√2.',
    },
    {
      kind: 'para',
      text: 'The chapter closes with the ledger you came for. Lesson 5.1 defined the curve and dressed it in four standard forms. Lesson 5.2 gave it a moving part, the parameter, and priced every chord through the focus. This lesson hung the mirrors: the tangent in point form $yy_1 = 2a(x + x_1)$, slope form $y = mx + a/m$, parametric dress $ty = x + at^2$; the pair from outside by $T^2 = SS_1$ and the chord of contact by $T = 0$; the normal in all three dresses, its cubic from an outside point, the constant subnormal $2a$, and the reflection that makes the curve famous. The workhorse carried every witness: $y^2 = 12x$, focus $(3, 0)$, directrix $x = -3$, latus rectum 12 — five numbers, three lessons, one curve. Next chapter the ellipse borrows the whole toolbox and pays it back with interest.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'tangent (to a parabola)', def: 'The mirror line at a point of the curve: yy₁ = 2a(x + x₁) at (x₁, y₁), slope 2a/y₁; touches without crossing locally.' },
        { term: 'normal', def: 'The line perpendicular to the tangent at the same contact: xy₁ + 2ay = y₁(x₁ + 2a); slope −y₁/2a.' },
        { term: 'subtangent', def: 'The axis length from the tangent foot (−x₁, 0) to the contact\'s foot (x₁, 0): measures 2x₁.' },
        { term: 'subnormal', def: 'The axis length from the contact\'s foot to the normal foot (x₁ + 2a, 0): measures 2a, the SAME for every point of the curve.' },
        { term: 'chord of contact', def: 'The line T = 0 joining the two touch points of the tangents drawn from an outside point; from (−1, 2) on the workhorse it reads y = 3x − 3.' },
        { term: 'pair of tangents (T² = SS₁)', def: 'One quadratic equation carrying the two tangents from (x₁, y₁); from (−1, 2) it factors as (y − x − 3)(y + 3x + 1) = 0.' },
        { term: 'conormal points', def: 'The parameters t₁, t₂, t₃ of the three normal feet from one outside point; their sum is always 0.' },
        { term: 'reflection property', def: 'A ray parallel to the axis reflects off the parabola straight through the focus; the engine of headlights and satellite dishes.' },
      ],
    },
    { kind: 'formula', name: 'Tangent point form', latex: 'y y_1 = 2a(x + x_1)', note: 'the mirror line at (x₁, y₁). Witness: at (3, 6) on y² = 12x it reads 6y = 6(x + 3), the line y = x + 3.' },
    { kind: 'formula', name: 'Parametric tangent', latex: 't y = x + a t^2', note: 'slope 1/t, axis foot −at². Witness: t = 2 gives 2y = x + 12 touching (12, 12).' },
    { kind: 'formula', name: 'Tangent slope form', latex: 'y = m x + a/m', note: 'contact (a/m², 2a/m). Witness: m = 4/3 gives y = (4/3)x + 9/4 touching (27/16, 9/2), double root 256x² − 864x + 729 = 0.' },
    { kind: 'formula', name: 'Tangent intersection', latex: '(a t_1 t_2,\\; a(t_1 + t_2))', note: 'focal-chord ends meet on the directrix and stand perpendicular. Witness: (−3, 9/2) for t₁ = 2, t₂ = −½.' },
    { kind: 'formula', name: 'Pair of tangents', latex: 'T^2 = S S_1', note: 'from (−1, 2) on the workhorse: S₁ = 16, T = 2y − 6x + 6, expanding to (y − x − 3)(y + 3x + 1) = 0.' },
    { kind: 'formula', name: 'Chord of contact', latex: 'T = 0', note: 'joins the two touch points. Witness: from (−1, 2) it reads y = 3x − 3 through (3, 6) and (1/3, −2).' },
    { kind: 'formula', name: 'Normal, all dresses', latex: 'x y_1 + 2 a y = y_1(x_1 + 2a); \\quad y + t x = 2at + at^3; \\quad y = m x - 2am - am^3', note: 'contact (am², −2am) in the slope dress. Witness: y + x = 9 at (3, 6); m = √2 passes through (12, 0).' },
    { kind: 'formula', name: 'Subtangent and subnormal', latex: '2 x_1 \\;\\text{ and }\\; 2 a', note: 'the axis strip of any tangent-normal pair; the subnormal never moves. Witness: 6 and 6 at (3, 6), lengths 6√2 each.' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.3',
      items: [
        {
          q: 'On y² = 12x, the tangent at the point (3, 6) is the line',
          options: ['y = 3x', 'y = x + 3', '2y = x + 12', 'y = 6x + 3', 'y = x − 3'],
          answer: 1,
          explain: 'The point form (5.21) reads yy₁ = 2a(x + x₁): at (3, 6) with a = 3 that is 6y = 6(x + 3), which divides down to y = x + 3 — slope 2a/y₁ = 6/6 = 1 (Figure 1). 2y = x + 12 is a REAL tangent too, but it touches at (12, 12) (t = 2), not at (3, 6); y = 3x and y = 6x + 3 have the wrong slopes (6 and 6 swapped for 1); and y = x − 3 is the parallel line through the vertex — it crosses the curve at (0, 0) and again at (12, 12), so it cuts instead of kissing.',
        },
        {
          q: 'A line of slope m = 2 touches y² = 12x. Its y-intercept c must be',
          options: ['3/2', '3', '6', '2/3', '12'],
          answer: 0,
          explain: 'The slope form (5.23) fixes the intercept: c = a/m = 3/2 — pick the steepness, and the parabola hands you the height (the body\'s double-root argument is the proof). c = 3 would be right for m = 1; c = 6 belongs to the t = 2 tangent whose slope is 1/2, not 2; 2/3 flips the fraction; and 12 is 4a, the latus rectum, which no intercept formula produces. For m = 2 the contact is (a/m², 2a/m) = (3/4, 3).',
        },
        {
          q: 'The tangents at the two ends of any focal chord of y² = 12x meet',
          options: ['on the directrix x = −3', 'at the focus (3, 0)', 'at the vertex (0, 0)', 'on the axis y = 0', 'on the latus rectum x = 3'],
          answer: 0,
          explain: 'The meeting point of the tangents at t₁ and t₂ is (at₁t₂, a(t₁ + t₂)) by (5.24), and a focal chord forces t₁t₂ = −1 (lesson 5.2), so the x-coordinate is 3·(−1) = −3 — exactly the directrix (Figure 3). The pinned pair t₁ = 2, t₂ = −½ meets at (−3, 9/2), and the same product makes the slopes 1/2 and −2 perpendicular. The focus, vertex and axis are ON the meeting line\'s journey but never host the meeting itself; the latus rectum is the special focal chord whose own tangents meet at (−3, 0) — still the directrix.',
        },
        {
          q: 'From (−1, 2) the pair of tangents to y² = 12x, built by T² = SS₁, factors as',
          options: ['(y − x)(y + x + 1) = 0', '(y + x)(y − x − 3) = 0', '(y − 2x)(y + 2x − 1) = 0', '(y − 3x)(y + x + 3) = 0', '(y − x − 3)(y + 3x + 1) = 0'],
          answer: 4,
          explain: 'S₁ = y₁² − 4ax₁ = 4 − 12(−1) = 16 and T = 2y − 6x + 6, so (2y − 6x + 6)² = 16(y² − 12x) expands and tidies to y² + 2xy − 3x² − 2y − 10x − 3 = 0 — which factors as (y − x − 3)(y + 3x + 1) = 0 (Figure 4). The first line y = x + 3 touches at (3, 6), the second y = −3x − 1 touches at (1/3, −2), and BOTH pass through (−1, 2): 2 = −1 + 3 and 2 = 3 − 1. The other factorizations either miss the point or produce lines that cut the curve; only the pinned pair grazes twice.',
        },
        {
          q: 'For EVERY point of y² = 12x, the subnormal — the axis strip from the contact\'s foot to the normal\'s foot — measures',
          options: ['2x₁, it slides with the point', '3', '12', '6', 'x₁ + 3'],
          answer: 3,
          explain: 'The normal meets the axis at x₁ + 2a, so the subnormal is (x₁ + 2a) − x₁ = 2a = 6 on the workhorse — CONSTANT for every point of the curve (5.30 and Figure 5). It is 2x₁ that slides with the point — that is the SUBTANGENT, the neighbouring strip from the tangent foot (−x₁, 0); 3 is a itself (the vertex-focus distance, half the subnormal); 12 is 4a, the latus rectum; and x₁ + 3 is the normal foot\'s coordinate, not the strip. At the pinned (3, 6): subtangent 6, subnormal 6 — equal HERE, unequal almost everywhere else.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.3',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the equation of the tangent to y² = 12x at the point (3, 6), and state its slope.',
              solution: [
                'Split: the point form (5.21) with a = 3: yy₁ = 6(x + x₁).',
                'Take: at (3, 6) this reads 6y = 6(x + 3).',
                'Now: divide by 6: y = x + 3; verify the point: 6 = 3 + 3 — on the line.',
                'Hence: the slope is 1, which matches the derivative 2a/y₁ = 6/6 = 1.',
              ],
              answer: 'tangent y = x + 3, slope 1.',
            },
            {
              q: 'Find where the tangent y = x + 3 meets the axis of y² = 12x, and state the subtangent of the contact point (3, 6).',
              solution: [
                'Split: the axis is y = 0; put y = 0 in y = x + 3.',
                'Take: 0 = x + 3 gives x = −3 — the tangent foot (−3, 0).',
                'Now: the contact\'s own foot is (3, 0), so the strip between the feet measures 3 − (−3) = 6.',
                'Hence: the subtangent is 2x₁ = 2·3 = 6 — Figure 1\'s strip, as (5.30) says.',
              ],
              answer: 'axis foot (−3, 0); subtangent 6 = 2x₁.',
            },
            {
              q: 'The line y = x + c touches y² = 12x. Find c and the contact point.',
              solution: [
                'Split: the slope form (5.23) demands c = a/m with m = 1.',
                'Take: c = 3/1 = 3 — the line is exactly the pinned tangent y = x + 3.',
                'Now: the contact is (a/m², 2a/m) = (3/1, 6/1) = (3, 6).',
                'Hence: verify on the curve: 6² = 36 = 12·3 — the contact sits on the parabola.',
              ],
              answer: 'c = 3; the contact is (3, 6).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Write the tangent to y² = 12x at P(2) = (12, 12) in parametric form, verify P(2) lies on it, and find its axis foot.',
              figures: [
                {
                  caption: 'The solution diagram: the tangent 2y = x + 12 of slope 1/2 at P(2) = (12, 12), meeting the axis at (−12, 0); the focus (3, 0) marked for scale.',
                  svg: cg503SolTangentSvg('The tangent at P(2) equals (12, 12)', 'The parabola y² = 12x with the blue tangent line 2y = x + 12 touching at the violet point (12, 12) and meeting the axis at the green foot (−12, 0). The teal focus (3, 0) is marked, with the slope label 1/t = 1/2.'),
                },
              ],
              solution: [
                'Split: the parametric tangent (5.22): ty = x + at² with a = 3, t = 2.',
                'Take: 2y = x + 3·4, that is 2y = x + 12 — slope 1/t = 1/2.',
                'Now: verify P(2): 2·12 = 24 and 12 + 12 = 24 — on the line; and (12, 12) is on the curve since 12² = 144 = 12·12.',
                'Hence: the axis foot (y = 0) is x = −at² = −12 — matching the point-form foot −x₁ at (−12, 0).',
              ],
              answer: '2y = x + 12, verified 24 = 24; the axis foot is (−12, 0).',
            },
            {
              q: 'At (3, 6) on y² = 12x, write the normal, find its axis foot, and state the subtangent and subnormal.',
              figures: [
                {
                  caption: 'The solution diagram: the axis strip at (3, 6) — tangent foot (−3, 0), contact foot (3, 0), normal foot (9, 0) — with subtangent 2x₁ = 6 and subnormal 2a = 6.',
                  svg: cg503SolSubnormalSvg('The subtangent and subnormal strip at (3, 6)', 'A strip diagram of the axis with four marked feet: the blue tangent foot at −3, the vertex 0, the violet contact foot at 3, and the amber normal foot at 9. Brackets below label the subtangent 2x₁ = 6 and the constant subnormal 2a = 6.'),
                },
              ],
              solution: [
                'Split: the tangent at (3, 6) has slope 1, so the normal has slope −1 (perpendicular).',
                'Take: through (3, 6): y − 6 = −(x − 3), which tidies to y + x = 9 — matching (5.27) point form: 6x + 6y = 54.',
                'Now: the axis foot (y = 0) is x = 9 — the point (9, 0) = (x₁ + 2a, 0).',
                'Hence: subtangent 3 − (−3) = 6 = 2x₁; subnormal 9 − 3 = 6 = 2a; the line lengths to both feet measure √(36 + 36) = 6√2 each.',
              ],
              answer: 'normal y + x = 9 with axis foot (9, 0); subtangent 6, subnormal 6 = 2a.',
            },
            {
              q: 'Is the line y = 2x + 3 a tangent to y² = 12x? Justify with the slope form, then with a direct substitution.',
              solution: [
                'Split: the slope form (5.23) demands the intercept c = a/m = 3/2 for slope m = 2.',
                'Take: here c = 3 ≠ 3/2 — the line fails the tangency test already.',
                'Now: substitute honestly: (2x + 3)² = 12x gives 4x² + 12x + 9 = 12x, that is 4x² + 9 = 0 — no real solution.',
                'Hence: not a tangent; the line misses the curve entirely (a tangent would leave a double root, like the pinned 256x² − 864x + 729 = 0).',
              ],
              answer: 'no — c = 3 ≠ a/m = 3/2; the substitution gives 4x² + 9 = 0 with no real point.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Build the pair of tangents from (−1, 2) to y² = 12x by T² = SS₁, factor it, and write the chord of contact.',
              solution: [
                'Split: S₁ = y₁² − 4ax₁ = 4 − 12(−1) = 16, and T = yy₁ − 2a(x + x₁) = 2y − 6x + 6.',
                'Take: the machine (5.25): (2y − 6x + 6)² = 16(y² − 12x).',
                'Now: expand and tidy: y² + 2xy − 3x² − 2y − 10x − 3 = 0, which factors as (y − x − 3)(y + 3x + 1) = 0.',
                'Hence: the straws y = x + 3 (touching (3, 6), t = 1) and y = −3x − 1 (touching (1/3, −2), t = −1/3); the chord of contact T = 0 reads y = 3x − 3, through (3, 6): 6 = 9 − 3, and (1/3, −2): −2 = 1 − 3.',
              ],
              answer: '(y − x − 3)(y + 3x + 1) = 0; contacts (3, 6) and (1/3, −2); chord of contact y = 3x − 3.',
            },
            {
              q: 'Find every normal from (12, 0) to y² = 12x: the cubic, its roots, the contact points, and the conormal sum.',
              figures: [
                {
                  caption: 'The solution diagram: the normal-slope cubic 3m³ − 6m for normals from (12, 0), crossing zero at m = 0 and m = ±√2 — the three real slopes.',
                  svg: cg503SolCubicSvg('The normal cubic for normals from (12, 0)', 'A graph of 3m cubed minus 6m against m, crossing the m-axis at the three roots m = 0 (violet), m = −√2 (amber) and m = √2 (green). The plate reads 3m(m² − 2) = 0 and the caption row names the normals from (12, 0).'),
                },
              ],
              solution: [
                'Split: the cubic (5.29) with a = 3, (x₁, y₁) = (12, 0): 3m³ + (6 − 12)m − 0 = 0.',
                'Take: tidy to 3m³ − 6m = 0, that is 3m(m² − 2) = 0 — roots m = 0, m = ±√2.',
                'Now: the contacts by (am², −2am): (0, 0), (6, −6√2), (6, 6√2); curve checks (±6√2)² = 72 = 12·6.',
                'Hence: the normal parameters t = −m read 0, ∓√2, and 0 + (−√2) + √2 = 0 — the conormal sum law exactly.',
              ],
              answer: '3m(m² − 2) = 0; slopes 0, ±√2; contacts (0, 0), (6, ±6√2); conormal sum 0.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'On y² = 4x (a = 1), find the tangent of slope m = 2, verify its contact point on BOTH the line and the curve, and write the normal at that contact.',
              solution: [
                'Split: the slope form (5.23) with a = 1, m = 2: y = 2x + 1/2.',
                'Take: the contact is (a/m², 2a/m) = (1/4, 1).',
                'Now: verify on the curve: 1² = 1 = 4·(1/4) — yes; verify on the line: 2·(1/4) + 1/2 = 1 — yes.',
                'Now: the normal has slope −1/m = −1/2: y − 1 = −(1/2)(x − 1/4), which tidies to x + 2y = 9/4.',
                'Hence: the axis strip checks: tangent foot (−1/4, 0), normal foot (1 + 1/4, 0) = (5/4, 0); subtangent 1/2 = 2x₁, subnormal 1 = 2a.',
              ],
              answer: 'tangent y = 2x + 1/2 touching (1/4, 1); normal x + 2y = 9/4; subnormal 1 = 2a.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Derive the slope form y = mx + a/m from the double-root condition. (ii) Derive the meeting point (at₁t₂, a(t₁ + t₂)) of the tangents at two parameters. (iii) Hence prove that the tangents at the ends of a focal chord meet on the directrix and are perpendicular.',
              solution: [
                'Split: substitute y = mx + c into y² = 4ax: m²x² + (2mc − 4a)x + c² = 0.',
                'Take: tangency = one repeated root = zero discriminant: (2mc − 4a)² − 4m²c² = 16a² − 16amc = 0, so c = a/m — (i) done.',
                'Now: for (ii), solve t₁y = x + at₁² and t₂y = x + at₂² by subtraction: (t₁ − t₂)y = a(t₁ − t₂)(t₁ + t₂) gives y = a(t₁ + t₂), then x = t₁y − at₁² = at₁t₂.',
                'Hence: for (iii), a focal chord has t₁t₂ = −1 (lesson 5.2), so the meeting point sits at x = −a — the directrix; and the tangent slopes 1/t₁, 1/t₂ have product 1/(t₁t₂) = −1 — perpendicular.',
                'Check: the pinned chord t₁ = 2, t₂ = −½ ran the whole chain numerically: meeting (−3, 9/2), slopes 1/2 and −2.',
              ],
              answer: 'the three-step proof: slope form, intersection point, directrix meeting + perpendicularity.',
            },
          ],
        },
      ],
    },
  ],
}
