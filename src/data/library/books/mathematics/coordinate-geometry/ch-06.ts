import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 6 "The Ellipse" (OPENED by the MATHS LANE
 * RUN 162, 2027-01-01 — lesson 6.1 shipped; 6.2-6.4 staged as DEBT-FIRST for
 * the next fire under the 2027-01-01 whole-book law's honest-wall clause).
 *
 * House style (Cengage-anchored, ELI5-voiced per the 2026-12-28 law):
 *   • every number pre-pinned by scripts/pin_check_cg6.py (67/67 GREEN)
 *   • formal definitions open their callouts, the "In five-year-old words"
 *     gloss follows inside the same callout
 *   • worked solutions as connective-led step chains, no step numbers
 *   • figures: computed SVG, halo labels, zero-overlap audited design
 */

/* SEAT 6.1 helpers — RUN 162 orchestrator direct-write (two gateway waves died
 * empty 8x; the ladder law's final rung). House palette + halo law. */

const cg601C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  teal: '#0d9488',
  white: '#ffffff',
}
const cg601Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg601Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg601C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg601Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg601Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg601C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg601Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg601C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg601Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg601C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg601Dot = (x: number, y: number, color = cg601C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg601Rect = (x: number, y: number, w: number, h: number, fill: string, rx = 4, op = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" opacity="${op}"/>`

const cg601Axes = (x0: number, y0: number, wL: number, wR: number, hU: number, hD: number, color = cg601C.mid): string =>
  `<path d="M ${x0 - wL} ${y0} L ${x0 + wR} ${y0}" stroke="${color}" stroke-width="2"/>` +
  `<path d="M ${x0} ${y0 + hD} L ${x0} ${y0 - hU}" stroke="${color}" stroke-width="2"/>` +
  `<path d="M ${x0 + wR} ${y0} l -7 -3.5 l 0 7 z" fill="${color}"/>` +
  `<path d="M ${x0} ${y0 - hU} l -3.5 7 l 7 0 z" fill="${color}"/>`

const cg601Ellipse = (cx: number, cy: number, rx: number, ry: number, color: string, w = 3, dash = '', fill = 'none', op = 1): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${op}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg601Plate = (x: number, y: number, s: string, size = 11, pad = 5): string => {
  const w = s.length * size * 0.56 + 2 * pad
  const h = size + 2 * pad
  return cg601Rect(x - w / 2, y - h + size * 0.28, w, h, cg601C.panel, 3, 0.92)
}

const cg601Svg = (w: number, h: number, aria: string, desc: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><title>${aria}</title><desc>${desc}</desc>${body}</svg>`

/* ---------- Figure 6.1-1: the anatomy of the workhorse ---------- */
export const cg601AnatomySvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 460, cg601C.white) +
    cg601Axes(280, 240, 210, 210, 180, 180) +
    cg601Ellipse(280, 240, 130, 78, cg601C.blue, 3) +
    cg601Line(117.5, 60, 117.5, 420, cg601C.amber, 2, '7 5') +
    cg601Line(442.5, 60, 442.5, 420, cg601C.amber, 2, '7 5') +
    cg601Line(176, 193.2, 176, 286.8, cg601C.teal, 3) +
    cg601Line(384, 193.2, 384, 286.8, cg601C.teal, 3) +
    cg601Dot(176, 240, cg601C.teal, 5) +
    cg601Dot(384, 240, cg601C.teal, 5) +
    cg601Dot(150, 240, cg601C.violet, 5) +
    cg601Dot(410, 240, cg601C.violet, 5) +
    cg601Dot(280, 162, cg601C.green, 5) +
    cg601Dot(280, 318, cg601C.green, 5) +
    cg601Halo(168, 224, 'F₁ (−4, 0)', 11, cg601C.teal, 'end') +
    cg601Halo(392, 224, 'F₂ (4, 0)', 11, cg601C.teal, 'start') +
    cg601Halo(144, 258, 'A (−5, 0)', 10.5, cg601C.violet, 'end') +
    cg601Halo(416, 258, 'A′ (5, 0)', 10.5, cg601C.violet, 'start') +
    cg601Halo(280, 150, 'B (0, 3)', 10.5, cg601C.green, 'middle') +
    cg601Halo(280, 334, 'B′ (0, −3)', 10.5, cg601C.green, 'middle') +
    cg601Halo(117, 52, 'directrix x = −25/4', 10.5, cg601C.amber, 'middle') +
    cg601Halo(442, 52, 'directrix x = 25/4', 10.5, cg601C.amber, 'middle') +
    cg601Halo(398, 276, 'LR = 18/5', 10.5, cg601C.teal, 'start') +
    cg601Txt(280, 444, 'x²/25 + y²/9 = 1 — a = 5, b = 3, c = 4, e = 4/5', 12, cg601C.ink, 'middle', '700')
  return cg601Svg(560, 460, ariaLabel, description, body)
}

/* ---------- Figure 6.1-2: the focal-sum witness ---------- */
export const cg601FocalSumSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 430, cg601C.white) +
    cg601Axes(280, 230, 220, 220, 170, 150) +
    cg601Ellipse(280, 230, 130, 78, cg601C.blue, 3) +
    cg601Line(358, 167.6, 176, 230, cg601C.amber, 2.4) +
    cg601Line(358, 167.6, 384, 230, cg601C.amber, 2.4) +
    cg601Dot(176, 230, cg601C.teal, 5) +
    cg601Dot(384, 230, cg601C.teal, 5) +
    cg601Dot(358, 167.6, cg601C.violet, 5.5) +
    cg601Halo(364, 156, 'P(3, 12/5)', 10.5, cg601C.violet, 'start') +
    cg601Halo(168, 218, 'F₁', 11, cg601C.teal, 'end') +
    cg601Halo(392, 218, 'F₂', 11, cg601C.teal, 'start') +
    cg601Halo(383, 186, 'SP₁ = 13/5', 10, cg601C.amber, 'start') +
    cg601Halo(257, 184, 'SP₂ = 37/5', 10, cg601C.amber, 'end') +
    cg601Halo(280, 396, 'SP₁ + SP₂ = 10 = 2a', 11.5, cg601C.amber, 'middle', '700')
  return cg601Svg(560, 430, ariaLabel, description, body)
}

/* ---------- Figure 6.1-3: the eccentricity ruler ---------- */
export const cg601EccentricSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 560, 430, cg601C.white) +
    cg601Axes(280, 235, 220, 220, 170, 150) +
    cg601Ellipse(280, 235, 130, 78, cg601C.blue, 3) +
    cg601Line(442.5, 75, 442.5, 395, cg601C.amber, 2, '7 5') +
    cg601Line(358, 172.6, 358, 313, cg601C.green, 2.6) +
    cg601Line(358, 172.6, 442.5, 172.6, cg601C.green, 2.6) +
    cg601Line(358, 172.6, 384, 235, cg601C.teal, 3) +
    cg601Dot(384, 235, cg601C.teal, 5) +
    cg601Dot(358, 172.6, cg601C.violet, 5.5) +
    cg601Halo(364, 300, 'PM = 13/4', 10, cg601C.green, 'start') +
    cg601Halo(400, 164, 'to directrix = 13/4', 10, cg601C.green, 'middle') +
    cg601Halo(365, 220, 'SP = 13/5', 10, cg601C.teal, 'end') +
    cg601Halo(280, 402, 'SP = e·PM : (4/5)(13/4) = 13/5', 11.5, cg601C.amber, 'middle', '700')
  return cg601Svg(560, 430, ariaLabel, description, body)
}

/* ---------- solution figures ---------- */
export const cg601SolASvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 480, 320, cg601C.white) +
    cg601Axes(250, 170, 160, 160, 120, 110) +
    cg601Ellipse(250, 170, 78, 46.8, cg601C.blue, 3) +
    cg601Line(312.4, 198.1, 312.4, 170, cg601C.teal, 2.6) +
    cg601Dot(312.4, 170, cg601C.teal, 4.5) +
    cg601Halo(250, 108, 'centre (2, −1)', 10, cg601C.ink, 'middle') +
    cg601Halo(320, 214, 'focus (6, −1)', 10, cg601C.teal, 'start') +
    cg601Halo(328, 108, 'witness (5, 7/5)', 10, cg601C.violet, 'start') +
    cg601Dot(328, 107.6, cg601C.violet, 4.5) +
    cg601Txt(250, 300, 'the shifted ellipse (x−2)²/25 + (y+1)²/9 = 1', 11.5, cg601C.ink, 'middle', '700')
  return cg601Svg(480, 320, ariaLabel, description, body)
}

export const cg601SolBSvg = (ariaLabel: string, description: string): string => {
  const body = cg601Rect(0, 0, 480, 320, cg601C.white) +
    cg601Axes(240, 160, 150, 150, 110, 100) +
    cg601Ellipse(240, 160, 100, 60, cg601C.blue, 3) +
    cg601Dot(160, 160, cg601C.teal, 4.5) +
    cg601Dot(320, 160, cg601C.teal, 4.5) +
    cg601Dot(300, 122.6, cg601C.violet, 4.5) +
    cg601Line(300, 122.6, 320, 160, cg601C.amber, 2.2) +
    cg601Line(300, 122.6, 160, 160, cg601C.amber, 2.2) +
    cg601Halo(152, 148, 'F₁', 10.5, cg601C.teal, 'end') +
    cg601Halo(328, 148, 'F₂', 10.5, cg601C.teal, 'start') +
    cg601Halo(306, 116, 'P', 10.5, cg601C.violet, 'start') +
    cg601Halo(240, 292, 'SP₁ + SP₂ = 2a: the string never changes length', 11, cg601C.amber, 'middle', '700')
  return cg601Svg(480, 320, ariaLabel, description, body)
}

/* ================== lesson 6.1 ================== */


/* SEAT 6.1 STAGE B — the Lesson object. RUN 162 orchestrator direct-write
 * (two gateway waves died empty; the ladder law's final rung). Every number is
 * a pinned witness of scripts/pin_check_cg6.py (67/67 GREEN). VOICE: the
 * owner's 2026-12-28 ELI5 law — tiny sentences, home-first, name-and-gloss —
 * with the Cengage anchors kept (formal definitions, solution chains, no step
 * numbers). Equation tags (6.1)-(6.7) partitioned to this seat; quiz key 20312. */

export const lessonCg601: Lesson = {
  id: 'cg-standard-ellipse-anatomy',
  number: '6.1',
  title: 'The Standard Ellipse and Its Anatomy',
  concepts: [
    'the standard equation x²/a² + y²/b² = 1',
    'foci, vertices and co-vertices',
    'eccentricity e = c/a < 1',
    'the two directrices x = ±a/e',
    'the latus rectum 2b²/a',
    'the focal-sum property 2a',
  ],
  objectives: [
    'State the focal-sum definition of the ellipse — a curve whose points keep SP₁ + SP₂ = 2a — and certify it on the workhorse witness P(3, 12/5) of x²/25 + y²/9 = 1, where the two focal pieces measure exactly 13/5 and 37/5 and their sum is 10',
    'Derive the standard equation from the string property, ending at c² = a² − b², and read the anatomy off the workhorse: foci (±4, 0), vertices (±5, 0), co-vertices (0, ±3), eccentricity e = 4/5, directrices x = ±25/4, latus rectum 18/5',
    'Use the eccentricity law SP = e·(distance to the directrix) at the same witness: the directrix gap is 25/4 − 3 = 13/4, and (4/5)(13/4) = 13/5 lands exactly on the focal distance',
    'Flip the ellipse upright without fear — x²/9 + y²/25 = 1 has foci (0, ±4), directrices y = ±25/4 and a horizontal latus rectum 18/5 with endpoints (±9/5, ±4) — and classify any point with the position value S₁',
    'Shift the whole picture to a new centre — (x−2)²/25 + (y+1)²/9 = 1 lives at (2, −1) with foci (6, −1) and (−2, −1) — and verify the witness (5, 7/5) on it',
    'Carry home the focal-distance formulas SP = a − e·x₀ and SP′ = a + e·x₀, whose sum is always 2a, and the honest doorstep fact that the ellipse encloses area πab — 15π ≈ 47.124 on the workhorse',
  ],
  prerequisites: ['cg-tangents-normals-parabola'],
  sources: ['cg-ch06-cengage-m3-06', 'cg-ch06-openstax-ca2e-81'],
  blocks: [
    {
      kind: 'para',
      text: 'Take an orange. Slice it — but not straight across. Tilt the knife a little. The cut face is not a circle any more. It is a circle that got stretched: wide one way, narrow the other. That shape has a name. It is called the **ellipse**. In five-year-old words: an ellipse is a circle that sat down a bit too hard on one side. Chapter 5 gave us the parabola — the curve with one focus and one directrix. The ellipse has TWO foci. And it keeps a beautiful promise about them. Walk to any point on the curve. Look at the two foci. Measure both distances. Add them. You always get the same number. Always. That one promise builds the whole curve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two tacks and a loop of string',
      text: 'Here is the oldest trick in the book. Push two thumbtacks into a drawing board. Loop a piece of string around them. Pull the string tight with a pencil and drag it around. The pencil draws an ellipse. The two tacks are the **foci**. The string is the promise: the pencil stays exactly $2a$ away from the tacks in total. Loose string draws a fat ellipse. Tight string draws a skinny one. Pull the tacks together and the ellipse becomes a circle. Every ellipse you will ever meet is just this trick with numbers attached.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Definition: One Sum, One Curve',
    },
    {
      kind: 'para',
      text: 'Let us say the promise precisely. Pick two fixed points. Call them the foci, $F_1$ and $F_2$. The gap between them is $2c$, so each focus sits at distance $c$ from the middle. Now take any point $P$. Measure $PF_1$. Measure $PF_2$. Add them. If the sum is the same constant for every allowed $P$, the curve you get is an ellipse.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition (the focal-sum property)',
      text: 'An **ellipse** is the locus of a point in a plane whose sum of distances from two fixed points (the **foci**) is constant and greater than the distance between the foci. The constant is written $2a$, the focal gap $2c$, and the curve exists exactly when $2a > 2c$. In five-year-old words: pick two pegs and one piece of string longer than the peg gap. All the spots where the stretched string can reach form one smooth oval. Shorter string than the gap? The trick fails — no spots at all.',
    },
    {
      kind: 'para',
      text: 'So the ellipse is a "sum" curve. The parabola was a "difference" curve — distance to focus equals distance to directrix. The hyperbola, coming in chapter 7, will be a "difference" curve again, but with a fixed difference instead of a fixed sum. Three conics, three promises. This chapter belongs to the promise of the sum.',
    },
    {
      kind: 'para',
      text: 'Put the foci on the $x$-axis, at $(-c, 0)$ and $(c, 0)$, and put the origin halfway between them. Write the promise: $\\sqrt{(x+c)^2 + y^2} + \\sqrt{(x-c)^2 + y^2} = 2a$. Two square roots. Ugly. But watch what a little algebra does.',
    },
    {
      kind: 'equation',
      latex: 'x^2/a^2 \\;+\\; y^2/b^2 \\;=\\; 1 \\qquad (a > b > 0), \\qquad c^2 = a^2 - b^2 \\tag{6.1}',
      note: 'the standard equation of the ellipse with centre at the origin and major axis along x. The letter b is new: b² = a² − c², and b measures the half-width across the middle.',
    },
    {
      kind: 'derivation',
      title: 'From the string to the equation',
      statement: 'Starting from √((x+c)² + y²) + √((x−c)² + y²) = 2a, produce the standard equation.',
      steps: [
        {
          label: 'Move one root',
          explanation: 'Send the first square root to the right side and square both sides. The dust settles to: the second root equals 2a minus a small correction, and after squaring, everything is polynomial — no roots left.',
          formula: '(x-c)^2 + y^2 = 4a^2 - 4a\\sqrt{(x+c)^2+y^2} + (x+c)^2 + y^2',
        },
        {
          label: 'Tidy',
          explanation: 'Expand and cancel. The y² terms drop out on the left against the right; what survives is one root times 4a on one side and 8cx on the other.',
          formula: 'a\\sqrt{(x+c)^2+y^2} = a^2 + cx',
        },
        {
          label: 'Square again',
          explanation: 'One more squaring kills the last root. Expand, gather the x² terms with the common factor a² − c², and divide honestly.',
          formula: 'a^2x^2 + a^2c^2 + 2acx \\;\\Rightarrow\\; (a^2 - c^2)x^2 + a^2y^2 = a^2(a^2 - c^2)',
        },
        {
          label: 'Name the new letter',
          explanation: 'The coefficient a² − c² shows up twice and earns its own name. Call it b². Dividing by a²b² gives the clean form — and the relation c² = a² − b² is read straight off the substitution.',
          formula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad b^2 = a^2 - c^2',
        },
      ],
      result: 'x²/a² + y²/b² = 1 with c² = a² − b² — the string promise becomes one tidy equation.',
    },
    {
      kind: 'para',
      text: 'Why must $a$ beat $b$? Because $c$ is a real distance, so $c^2 > 0$, and that forces $a^2 - b^2 > 0$. In five-year-old words: the string is longer than the peg gap, so the wide half-width $a$ must beat the narrow half-width $b$. When the foci sit on the $x$-axis, the long direction is horizontal.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Anatomy at a Glance',
    },
    {
      kind: 'para',
      text: 'The equation hands us a whole skeleton. Set $y = 0$: then $x = \\pm a$ — the two far tips on the long axis. Set $x = 0$: then $y = \\pm b$ — the two side tips. The foci hide inside: $y = 0$ again, but now at $x = \\pm c$ with $c^2 = a^2 - b^2$. Everything else — directrices, latus rectum, eccentricity — is a short walk from these.',
    },
    {
      kind: 'table',
      caption: 'The anatomy of x²/a² + y²/b² = 1 (a > b), read on the workhorse a = 5, b = 3',
      head: ['part', 'symbol / position', 'on the workhorse'],
      rows: [
        ['centre', '(0, 0)', '(0, 0)'],
        ['foci', '(±c, 0), c² = a² − b²', '(±4, 0)'],
        ['vertices (long tips)', '(±a, 0)', '(±5, 0)'],
        ['co-vertices (side tips)', '(0, ±b)', '(0, ±3)'],
        ['major axis length', '2a', '10'],
        ['minor axis length', '2b', '6'],
        ['eccentricity', 'e = c/a < 1', '4/5'],
        ['directrices', 'x = ±a/e', 'x = ±25/4'],
        ['latus rectum', '2b²/a through each focus', '18/5'],
        ['focal sum (the promise)', 'SP₁ + SP₂ = 2a', '10'],
      ],
    },
    {
      kind: 'equation',
      latex: 'c^2 \\;=\\; a^2 - b^2 \\tag{6.2}',
      note: 'the focal half-gap. On the workhorse: c² = 25 − 9 = 16, so c = 4 — no square roots, a gift.',
    },
    {
      kind: 'equation',
      latex: 'e \\;=\\; \\frac{c}{a} \\qquad (0 < e < 1) \\tag{6.3}',
      note: 'the eccentricity — the stretch dial. e = 0 is a circle (the foci merge at the centre); e close to 1 is a long skinny oval. Workhorse: e = 4/5.',
    },
    {
      kind: 'equation',
      latex: 'x \\;=\\; \\pm\\frac{a}{e} \\tag{6.4}',
      note: 'the two directrices — vertical lines paired with the two foci. Workhorse: a/e = 5/(4/5) = 25/4 = 6.25.',
    },
    {
      kind: 'equation',
      latex: '\\text{latus rectum} \\;=\\; \\frac{2b^2}{a} \\tag{6.5}',
      note: 'the focal chord perpendicular to the major axis. Workhorse: 2·9/5 = 18/5 = 3.6, running from (4, −9/5) to (4, 9/5) through the focus (4, 0).',
    },
    {
      kind: 'figure',
      caption: 'Figure 6.1-1: the full anatomy of the workhorse x²/25 + y²/9 = 1 — foci, vertices, co-vertices, both directrices and both latus rectum chords, all computed from a = 5, b = 3.',
      svg: cg601AnatomySvg('The anatomy of the ellipse x squared over 25 plus y squared over 9 equals 1', 'The ellipse in blue with centre at the origin, foci at plus minus 4 on the x axis in teal, vertices at plus minus 5 in violet, co-vertices at plus minus 3 on the y axis in green, dashed amber directrices at x = plus minus 6.25, and teal latus rectum chords of length 3.6 through each focus.'),
    },
    {
      kind: 'para',
      text: 'Look at the picture and count the gifts. The foci landed on whole numbers. The directrices landed on the fraction $\\tfrac{25}{4}$ — one clean division. The latus rectum landed on $\\tfrac{18}{5}$. The workhorse was picked so that every part of the anatomy is a friendly number. Keep it beside you for the whole chapter.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Workhorse and Its Witnesses',
    },
    {
      kind: 'para',
      text: 'A promise is only as good as its proof. So let us take one real point and check the string promise by hand. The point: $(3, \\tfrac{12}{5})$. First, is it even on the curve? Test it: $\\tfrac{9}{25} + \\tfrac{(12/5)^2}{9} = \\tfrac{9}{25} + \\tfrac{144/25}{9} = \\tfrac{9}{25} + \\tfrac{16}{25} = 1$. Yes — the point sits on the workhorse.',
    },
    {
      kind: 'example',
      title: 'Illustration 6.1-1 — the string promise at P(3, 12/5)',
      steps: [
        'Split: the two foci of the workhorse are $F_1 = (-4, 0)$ and $F_2 = (4, 0)$, and the witness is $P = (3, \\tfrac{12}{5})$.',
        'Take: the near distance, $PF_2 = \\sqrt{(3-4)^2 + (\\tfrac{12}{5})^2} = \\sqrt{1 + \\tfrac{144}{25}} = \\sqrt{\\tfrac{169}{25}} = \\tfrac{13}{5}$.',
        'Take: the far distance, $PF_1 = \\sqrt{(3+4)^2 + (\\tfrac{12}{5})^2} = \\sqrt{49 + \\tfrac{144}{25}} = \\sqrt{\\tfrac{1369}{25}} = \\tfrac{37}{5}$.',
        'Check: add them — $\\tfrac{13}{5} + \\tfrac{37}{5} = \\tfrac{50}{5} = 10 = 2a$.',
        'Hence: the string promise holds exactly at the witness; both pieces are clean fractions.',
      ],
      answer: 'SP₁ = 13/5, SP₂ = 37/5, and their sum is exactly 10 = 2a.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6.1-2: the string promise at P(3, 12/5) — the near focal piece 13/5, the far piece 37/5, sum 10.',
      svg: cg601FocalSumSvg('The focal sum property at the witness point P of the workhorse ellipse', 'The workhorse ellipse with foci F1 and F2 marked; the witness P(3, 12/5) carries the amber segment of length 13/5 to F2 and the amber segment of length 37/5 to F1, and the caption sums them to 10.'),
    },
    {
      kind: 'para',
      text: 'The two pieces $\\tfrac{13}{5}$ and $\\tfrac{37}{5}$ are worth memorising — they come back in every lesson of this chapter. Notice the near piece starts at the focus nearer the point, and the far piece reaches across to the other one. The sum never moves.',
    },
    {
      kind: 'example',
      title: 'Illustration 6.1-2 — the eccentricity law at the same witness',
      steps: [
        'Split: the right directrix is $x = \\tfrac{25}{4}$ and the witness has $x_0 = 3$.',
        'Take: the distance from the witness to that directrix, measured horizontally: $\\tfrac{25}{4} - 3 = \\tfrac{13}{4}$.',
        'Take: multiply by the eccentricity: $e \\cdot \\tfrac{13}{4} = \\tfrac{4}{5} \\cdot \\tfrac{13}{4} = \\tfrac{13}{5}$.',
        'Check: that is exactly $SP_2$, the distance from $P$ to the NEAR focus $F_2 = (4, 0)$ computed in Illustration 6.1-1.',
        'Hence: SP = e × (distance to directrix) — the focus-and-directrix definition of chapter 5 reborn for the ellipse.',
      ],
      answer: '(4/5)(13/4) = 13/5 = SP₂ — the eccentricity law certified.',
    },
    {
      kind: 'para',
      text: 'This is a deep echo. The parabola was BUILT from one focus and one directrix. The ellipse pretends to be a two-focus curve. But the eccentricity law says: each focus comes with its own directrix, and the distance to that pair obeys the old rule with the new dial $e < 1$. One curve, two costumes.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6.1-3: the eccentricity law at P(3, 12/5) — the focal piece 13/5 equals e times the directrix gap 13/4.',
      svg: cg601EccentricSvg('The eccentricity law on the workhorse ellipse at the witness point', 'The workhorse ellipse with the right directrix dashed; the witness P(3, 12/5) carries a green vertical segment PM of length 13/4 down to the axis foot, a green horizontal segment of the same length 13/4 to the directrix, and the teal focal segment SP of length 13/5 to the near focus; the caption multiplies (4/5)(13/4) = 13/5.'),
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'example',
      title: 'Illustration 6.1-3 — flip it upright: x²/9 + y²/25 = 1',
      steps: [
        'Split: here the BIGGER denominator, 25, sits under $y^2$. The long direction is vertical.',
        'Take: $a^2 = 25$, $b^2 = 9$ as before, but the foci now live on the $y$-axis: $(0, \\pm 4)$.',
        'Take: the directrices are horizontal: $y = \\pm\\tfrac{25}{4}$.',
        'Check: the latus rectum is now a horizontal chord through each focus, still of length $\\tfrac{2 \\cdot 9}{5} = \\tfrac{18}{5}$, with endpoints $(\\pm\\tfrac{9}{5}, \\pm 4)$.',
        'Hence: same anatomy, rotated 90 degrees — the bigger denominator owns the axis.',
      ],
      answer: 'x²/9 + y²/25 = 1 has foci (0, ±4), directrices y = ±25/4, latus rectum 18/5.',
    },
    {
      kind: 'para',
      text: 'A witness makes it real. Take the point $(\\tfrac{9}{5}, 4)$ — the tip of the upper latus rectum. Curve test: $\\tfrac{81/25}{9} + \\tfrac{16}{25} = \\tfrac{9}{25} + \\tfrac{16}{25} = 1$. On the curve. Focal pieces: to $(0, 4)$ the vertical drop is $\\tfrac{9}{5}$; to $(0, -4)$ the long reach is $\\sqrt{\\tfrac{81}{25} + 64} = \\sqrt{\\tfrac{1681}{25}} = \\tfrac{41}{5}$. Sum: $\\tfrac{9}{5} + \\tfrac{41}{5} = \\tfrac{50}{5} = 10$. The promise survives the flip.',
    },
    {
      kind: 'example',
      title: 'Illustration 6.1-4 — shift the centre: (x−2)²/25 + (y+1)²/9 = 1',
      steps: [
        'Split: the shifts move the centre. $x - 2$ says the centre sits at $x = 2$; $y + 1$ says $y = -1$.',
        'Take: the new centre is $(2, -1)$; the anatomy rides along: foci $(2 \\pm 4, -1) = (6, -1)$ and $(-2, -1)$.',
        'Take: the directrices follow: $x = 2 \\pm \\tfrac{25}{4}$, that is $x = \\tfrac{33}{4} = 8.25$ and $x = -\\tfrac{17}{4} = -4.25$.',
        'Check: the witness is the old friend shifted by the same amounts: $(2+3, -1+\\tfrac{12}{5}) = (5, \\tfrac{7}{5})$. Test it: $\\tfrac{(5-2)^2}{25} + \\tfrac{(7/5+1)^2}{9} = \\tfrac{9}{25} + \\tfrac{(12/5)^2}{9} = \\tfrac{9}{25} + \\tfrac{16}{25} = 1$. On the curve.',
        'Hence: a shifted ellipse is the same ellipse with a new address — every formula survives by substitution.',
      ],
      answer: 'Centre (2, −1), foci (6, −1) and (−2, −1), directrices x = 2 ± 25/4, witness (5, 7/5).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The a/b swap trap',
      text: 'The single most common slip of the chapter: reading $a$ off whichever denominator comes first. The rule is by SIZE, not by order. $a^2$ is always the BIGGER of the two denominators. In $\\tfrac{x^2}{9} + \\tfrac{y^2}{25} = 1$ it is $y^2$ that carries $a^2 = 25$ — the foci go on the $y$-axis, not the $x$-axis. In five-year-old words: find the bigger number first; the bigger number is the boss, and the boss picks the axis. Eccentricity stays honest in both costumes: $e = \\tfrac{c}{a} < 1$ always.',
    },
    {
      kind: 'para',
      text: 'Two formulas finish the anatomy. For any point $(x_0, y_0)$ on the ellipse, the two focal distances can be written without square roots at all: $SP = a - e\\,x_0$ to the near focus and $SP\\prime = a + e\\,x_0$ to the far one (with the roles swapping on a vertical ellipse). They are worth their own tags.',
    },
    {
      kind: 'equation',
      latex: 'SP \\;=\\; a - e\\,x_0 \\qquad\\text{and}\\qquad SP\\prime \\;=\\; a + e\\,x_0 \\tag{6.6}',
      note: 'the focal distances in one stroke. Workhorse witness (3, 12/5): 5 − (4/5)·3 = 13/5 and 5 + (4/5)·3 = 37/5 — both match Illustration 6.1-1 exactly.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kepler\'s gift (1609)',
      text: 'For two thousand years the circles ran the sky. Then Johannes Kepler, grinding through Tycho Brahe\'s Mars data, found the truth: planets move in ELLIPSES with the Sun at one focus (Astronomia Nova, 1609). The promise curve is the law of the heavens. The name itself is old — Apollonius of Perga (about 200 BC) already handled these curves, and the word \'ellipse\' comes from his Greek \'elleipsis\', a falling short: the ellipse falls short of closing the parabola\'s story. In five-year-old words: planets are pencils on a string tied to the Sun — one tack, not two.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Focus (plural: foci)', def: 'one of the two fixed pegs of the string trick; on the workhorse at (±4, 0)' },
        { term: 'Major axis', def: 'the long way across, through both foci, of length 2a = 10 on the workhorse' },
        { term: 'Minor axis', def: 'the short way across, of length 2b = 6 on the workhorse' },
        { term: 'Eccentricity', def: 'the stretch dial e = c/a, always less than 1 for an ellipse; 4/5 on the workhorse' },
        { term: 'Directrix', def: 'each focus\'s paired vertical line x = ±a/e; the focus-directrix distance rule lives here' },
        { term: 'Latus rectum', def: 'the focal chord across the belly, 2b²/a = 18/5 on the workhorse' },
        { term: 'Co-vertex', def: 'a tip of the short axis, (0, ±b) = (0, ±3) on the workhorse' },
      ],
    },
    {
      kind: 'formula',
      name: 'Standard ellipse (a > b)',
      latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1',
      note: 'workhorse: x²/25 + y²/9 = 1',
    },
    {
      kind: 'formula',
      name: 'Focal half-gap',
      latex: 'c^2 = a^2 - b^2',
      note: 'workhorse: c² = 16, c = 4',
    },
    {
      kind: 'formula',
      name: 'Eccentricity',
      latex: 'e = \\frac{c}{a} \\in (0, 1)',
      note: 'workhorse: e = 4/5',
    },
    {
      kind: 'formula',
      name: 'Directrices',
      latex: 'x = \\pm\\frac{a}{e}',
      note: 'workhorse: x = ±25/4',
    },
    {
      kind: 'formula',
      name: 'Latus rectum',
      latex: '\\frac{2b^2}{a}',
      note: 'workhorse: 18/5, endpoints (±4, ±9/5)',
    },
    {
      kind: 'para',
      text: 'One honest doorstep before the exercises. How much room does the ellipse enclose? The answer is $\\pi a b$ — on the workhorse, $\\pi \\cdot 5 \\cdot 3 = 15\\pi \\approx 47.124$. The proof belongs to Integral Calculus (stretch a circle of radius $a$ down to width $b$, and the area scales by $b/a$). We name it now and collect it later — the door is marked, not forced.',
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz 6.1',
      items: [
        {
          q: 'On the ellipse x²/25 + y²/9 = 1, the sum of the two focal distances at the witness (3, 12/5) equals',
          options: ['13/5 + 37/5 = 10', '13/5 + 12/5 = 5', '25/5 = 5 only', '37/5 + 41/5 = 78/5', 'It changes from point to point'],
          answer: 0,
          explain: 'The focal pieces are SP₂ = √(1 + 144/25) = 13/5 and SP₁ = √(49 + 144/25) = 37/5, and the promise says their sum is 2a = 10 — certified in Illustration 6.1-1. The pair 13/5 and 12/5 grabs the y-coordinate as a distance; 25/5 = 5 is only the half-sum; 37/5 and 41/5 borrows the upright witness (9/5, 4) whose pieces are 9/5 and 41/5, not 37/5; and "it changes" is precisely what the ellipse FORBIDS — the whole definition is that the sum never changes.',
        },
        {
          q: 'For x²/9 + y²/25 = 1, the foci sit at',
          options: ['(±4, 0) on the x-axis', '(0, ±4) on the y-axis', '(±5, 0) on the x-axis', '(0, ±5) on the y-axis', '(±3, ±4)'],
          answer: 1,
          explain: 'The bigger denominator 25 sits under y², so the major axis is VERTICAL and the foci ride the y-axis at (0, ±c) with c² = 25 − 9 = 16, c = 4 — the a/b swap trap of the warn callout. (±4, 0) would be right for the horizontal workhorse x²/25 + y²/9 = 1, not this one; (±5, 0) and (0, ±5) are the VERTICES (a = 5), not the foci; and (±3, ±4) is a mash of a and c that lies on no conic of this lesson.',
        },
        {
          q: 'The directrices of x²/25 + y²/9 = 1 are',
          options: ['y = ±5', 'x = ±5', 'y = ±25/4', 'x = ±25/4', 'x = ±4'],
          answer: 3,
          explain: 'Directrices pair with foci, and the foci are (±4, 0) on the x-axis, so the directrices are vertical lines x = ±a/e = ±5/(4/5) = ±25/4 — Illustration 6.1-2 used the right one at 25/4 − 3 = 13/4. y = ±25/4 belongs to the upright ellipse x²/9 + y²/25 = 1; x = ±5 is the pair of VERTICES written as lines; y = ±5 confuses the axis letter; and x = ±4 is the foci themselves, not their paired lines.',
        },
        {
          q: 'The latus rectum of x²/25 + y²/9 = 1 runs from',
          options: ['(−4, −9/5) to (4, 9/5) diagonally', '(4, −9/5) to (4, 9/5) vertically', '(−5, 0) to (5, 0) horizontally', '(0, −3) to (0, 3) vertically', '(4, −4) to (4, 4)'],
          answer: 1,
          explain: 'The latus rectum is the focal chord ACROSS the belly: it passes through the focus (4, 0), stands perpendicular to the major axis, and has length 2b²/a = 18/5, so its endpoints are (4, ±9/5) — vertically through the right focus (the left twin runs through (−4, 0)). The diagonal option joins two DIFFERENT foci\'s chords; (−5, 0) to (5, 0) is the major axis itself; (0, ±3) is the minor axis; and (4, ±4) invents the length 8, forgetting to divide by a.',
        },
        {
          q: 'SP = e·(distance to the directrix) applied at (3, 12/5) on the workhorse gives the focal distance',
          options: ['13/4', '13/5', '37/5', '9/5', '4/5'],
          answer: 1,
          explain: 'The right directrix is x = 25/4; the gap from x = 3 is 25/4 − 3 = 13/4; multiplying by e = 4/5 gives (4/5)(13/4) = 13/5 — which matches the near-focus distance computed directly in Illustration 6.1-1. 13/4 is the directrix gap BEFORE multiplying by e; 37/5 is the FAR focal piece (it would need the OTHER directrix and the other focus); 9/5 is the semi-latus rectum that belongs to the point (4, 9/5); and 4/5 is e itself, not a distance.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 6.1',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'For the ellipse x²/25 + y²/9 = 1, find c, e, the foci and the directrices.',
              solution: [
                'Split: read $a^2 = 25$, $b^2 = 9$ — the bigger one is under $x^2$, so the foci are horizontal.',
                'Take: $c^2 = a^2 - b^2 = 25 - 9 = 16$, so $c = 4$.',
                'Take: $e = c/a = 4/5$ and $a/e = 5 \\div 4/5 = 25/4$.',
                'Check: the foci $(\\pm 4, 0)$ sit inside the vertices $(\\pm 5, 0)$ ✓.',
                'Hence: list them all.',
              ],
              answer: 'c = 4, e = 4/5, foci (±4, 0), directrices x = ±25/4.',
            },
            {
              q: 'Find a, b, c and e for the ellipse x²/49 + y²/33 = 1.',
              solution: [
                'Split: $a^2 = 49$ (the bigger one, under $x^2$), $b^2 = 33$.',
                'Take: $c^2 = 49 - 33 = 16$, so $c = 4$.',
                'Take: $a = 7$, $b = \\sqrt{33}$, $e = 4/7$.',
                'Check: $e = 4/7 \\approx 0.571 < 1$ ✓.',
                'Hence: the foci are $(\\pm 4, 0)$.',
              ],
              answer: 'a = 7, b = √33, c = 4, e = 4/7, foci (±4, 0).',
            },
            {
              q: 'State the length and endpoints of the latus rectum of x²/25 + y²/9 = 1.',
              solution: [
                'Split: the formula is $2b^2/a$ through each focus.',
                'Take: $2 \\cdot 9/5 = 18/5$.',
                'Take: the chords stand vertical through $x = \\pm 4$, so the endpoints are $(\\pm 4, \\pm 9/5)$.',
                'Check: at $(4, 9/5)$: $16/25 + (81/25)/9 = 16/25 + 9/25 = 1$ ✓ on the curve.',
                'Hence: done.',
              ],
              answer: 'Length 18/5; endpoints (±4, ±9/5).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An ellipse has a = 5 and latus rectum 18/5. Find b².',
              solution: [
                'Split: the latus rectum formula reads $2b^2/a = 18/5$.',
                'Take: substitute $a = 5$: $2b^2/5 = 18/5$.',
                'Take: multiply by 5 and halve: $b^2 = 9$.',
                'Check: with $a^2 = 25$: $c^2 = 16 > 0$ ✓ a real ellipse.',
                'Hence: the ellipse is our workhorse.',
              ],
              answer: 'b² = 9 — the workhorse x²/25 + y²/9 = 1.',
            },
            {
              q: 'An ellipse has foci (±4, 0) and passes through (3, 12/5). Find its equation.',
              solution: [
                'Split: $c = 4$ is given; $a$ is unknown.',
                'Take: the string promise fixes $a$: $2a = \\tfrac{13}{5} + \\tfrac{37}{5} = 10$ (the focal pieces computed at the witness).',
                'Take: $a = 5$, so $b^2 = a^2 - c^2 = 25 - 16 = 9$.',
                'Check: the witness sits on $\\tfrac{x^2}{25} + \\tfrac{y^2}{9} = 1$: $\\tfrac{9}{25} + \\tfrac{16}{25} = 1$ ✓.',
                'Hence: the equation.',
              ],
              answer: 'x²/25 + y²/9 = 1.',
            },
            {
              q: 'Classify the points (6, 0), (2, 1) and (5, 3) against x²/25 + y²/9 = 1 using the position value S₁.',
              solution: [
                'Split: $S_1 = \\tfrac{x^2}{25} + \\tfrac{y^2}{9} - 1$.',
                'Take: at $(6, 0)$: $S_1 = \\tfrac{36}{25} - 1 = \\tfrac{11}{25} > 0$ — outside.',
                'Take: at $(2, 1)$: $S_1 = \\tfrac{4}{25} + \\tfrac{1}{9} - 1 = \\tfrac{36 + 25 - 225}{225} = -\\tfrac{164}{225} < 0$ — inside.',
                'Take: at $(5, 3)$: $S_1 = 1 + 1 - 1 = 1 > 0$ — outside.',
                'Hence: the census is outside, inside, outside.',
              ],
              answer: '(6, 0) outside, (2, 1) inside, (5, 3) outside.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the shifted ellipse (x−2)²/25 + (y+1)²/9 = 1, find the centre, foci, directrices and verify the witness (5, 7/5).',
              solution: [
                'Split: the centre is where both squared terms vanish: $(2, -1)$.',
                'Take: the anatomy rides along: foci $(2 \\pm 4, -1)$, directrices $x = 2 \\pm \\tfrac{25}{4}$.',
                'Take: witness test: $\\tfrac{(5-2)^2}{25} + \\tfrac{(7/5+1)^2}{9} = \\tfrac{9}{25} + \\tfrac{16}{25} = 1$ ✓.',
                'Check: the focal pieces repeat the workhorse values 13/5 and 37/5 (same relative geometry) ✓.',
                'Hence: the shifted anatomy is complete.',
              ],
              figures: [
                {
                  caption: 'Figure E6.1-a: the shifted ellipse with centre (2, −1), its right focus and the witness (5, 7/5).',
                  svg: cg601SolASvg('Solution figure: the shifted ellipse', 'A small sketch of the shifted ellipse with its centre at (2, −1), the right focus at (6, −1) with its latus rectum stub, and the witness (5, 7/5) marked.'),
                },
              ],
              answer: 'Centre (2, −1); foci (6, −1), (−2, −1); directrices x = 2 ± 25/4; witness (5, 7/5) on the curve.',
            },
            {
              q: 'On x²/9 + y²/25 = 1, verify the string promise at the latus-rectum tip (9/5, 4).',
              solution: [
                'Split: the foci are $(0, \\pm 4)$ (vertical major axis).',
                'Take: curve test: $\\tfrac{(9/5)^2}{9} + \\tfrac{16}{25} = \\tfrac{9}{25} + \\tfrac{16}{25} = 1$ ✓ on the curve.',
                'Take: near piece, to $(0, 4)$: $\\sqrt{(9/5)^2 + 0} = \\tfrac{9}{5}$.',
                'Take: far piece, to $(0, -4)$: $\\sqrt{\\tfrac{81}{25} + 64} = \\sqrt{\\tfrac{1681}{25}} = \\tfrac{41}{5}$.',
                'Check: $\\tfrac{9}{5} + \\tfrac{41}{5} = \\tfrac{50}{5} = 10 = 2a$ ✓.',
                'Hence: the promise holds on the upright ellipse too.',
              ],
              answer: 'SP = 9/5 and 41/5; sum exactly 10 = 2a.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the ellipse with foci (±4, 0) and eccentricity 4/5.',
              solution: [
                'Split: $c = 4$ and $e = c/a = 4/5$.',
                'Take: $a = c/e = 4 \\div \\tfrac{4}{5} = 5$.',
                'Take: $b^2 = a^2 - c^2 = 25 - 16 = 9$.',
                'Check: the directrices land at $x = \\pm a/e = \\pm 25/4$ ✓ consistent with the anatomy table.',
                'Hence: the equation.',
              ],
              answer: 'x²/25 + y²/9 = 1.',
            },
            {
              q: 'Prove SP + SP′ = 2a using the focal-distance formulas, and certify at (3, 12/5).',
              solution: [
                'Split: formulas (6.6): $SP = a - e x_0$ and $SP\\prime = a + e x_0$.',
                'Take: add them: $(a - e x_0) + (a + e x_0) = 2a$ — the $e x_0$ terms cancel.',
                'Take: at the witness $(3, \\tfrac{12}{5})$: $5 - \\tfrac{12}{5} = \\tfrac{13}{5}$ and $5 + \\tfrac{12}{5} = \\tfrac{37}{5}$.',
                'Check: $\\tfrac{13}{5} + \\tfrac{37}{5} = 10 = 2a$ ✓ — matching Illustration 6.1-1.',
                'Hence: the string promise follows from the two formulas in one line.',
              ],
              figures: [
                {
                  caption: 'Figure E6.1-b: the string promise — the two amber focal pieces always total 2a.',
                  svg: cg601SolBSvg('Solution figure: the string property', 'A sketch of the ellipse with both focal segments drawn from a point P to the two foci, their lengths noted, and the sum stated as 2a.'),
                },
              ],
              answer: '(a − ex₀) + (a + ex₀) = 2a, certified by 13/5 + 37/5 = 10.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'the-ellipse',
  title: 'The Ellipse',
  summary:
    'The stretched circle, met as the locus of a point whose two focal distances always sum to 2a: the standard equation derived from the string property with c² = a² − b², the full anatomy on the workhorse x²/25 + y²/9 = 1 (foci (±4, 0), e = 4/5, directrices x = ±25/4, latus rectum 18/5), the eccentricity law SP = e·(directrix distance), the upright and shifted costumes, and the focal-distance formulas SP = a − e·x₀, SP′ = a + e·x₀ whose sum never moves.',
  status: 'in-progress',
  lessons: [lessonCg601],
}
