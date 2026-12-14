import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 2: Optimal Choice and Demand
 *
 * LESSONS WRITTEN: 2.1 The Tangency Derived, 2.2 Demand Extracted, 2.3 Corner Honesty, 2.4 The Engel Classification
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-tangency-derived',
  number: '2.1',
  title: 'The Tangency Derived',
  concepts: [
    'consumer optimum',
    'interior optimum',
    'tangency condition MRS = price ratio',
    'Lagrangian first-order conditions',
    'marginal utility per rupee',
    'marginal utility of money',
    'balancing rule',
    'corner solution',
  ],
  objectives: [
    'Define the consumer optimum and identify it on a budget-indifference diagram as the highest reachable indifference curve',
    'Derive the tangency condition MRS = PF/PE geometrically and via the Lagrangian, stating the economic meaning of each first-order condition',
    'Diagnose any affordable bundle by comparing its MRS with the price ratio and state the utility-raising adjustment',
    'Solve, verify and interpret U = F·E tangency problems on the standing budget data end to end',
  ],
  prerequisites: ['micro-the-budget-line', 'micro-indifference-geometry'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 built the toolkit: ordinal utility with the standing example $U = F \\cdot E$, indifference curves whose slope is the marginal rate of substitution $MRS = MU_F/MU_E$, and the budget line $100F + 50E = 1000$ drawn from an income of ₹1,000 at prices $P_F = ₹100$ and $P_E = ₹50$. The curves say what the consumer prefers; the line says what the market permits. This lesson puts the two together and derives, twice and honestly, the condition that pins down the best affordable bundle.',
    },
    {
      kind: 'para',
      text: 'The question is concrete: among all bundles on or below the budget line, which one gets chosen? The answer must satisfy two masters at once, and everything that follows — the tangency condition, the Lagrangian, the balancing rule — is a single condition seen from three angles. By the end the standing example is solved completely: $F = 5$ and $E = 10$, utility $U = 50$, checked three ways.',
    },
    { kind: 'heading', text: 'The Optimum: The Highest Reachable Indifference Curve' },
    {
      kind: 'para',
      text: 'Two facts locate the optimum before any algebra. First, affordability: with both goods desirable, the consumer never leaves rupees unspent, so the optimum lies on the budget line itself, never strictly below it. Second, preference: utility rises to the north-east, so the chosen bundle must sit on the highest indifference curve the budget line can reach. Combining the two, the optimum is the bundle where the budget line just supports the highest attainable indifference curve.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Consumer Optimum',
      text: 'A bundle $(F^*, E^*)$ is said to be the consumer optimum if it is affordable and no affordable bundle is strictly preferred to it. Thus, $P_F F^* + P_E E^* \\le M$, and no $(F, E)$ with $P_F F + P_E E \\le M$ delivers $U(F, E) > U(F^*, E^*)$.',
    },
    {
      kind: 'para',
      text: 'For example, on the standing data the budget line runs from $(10, 0)$ to $(0, 20)$, and each indifference curve $U = c$ is the hyperbola $F \\cdot E = c$. The optimum is found by pushing the hyperbola outward until it last touches the line:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'affordability: the optimum sits on the budget line $100F + 50E = 1000$;',
        'preference: it sits on the highest indifference curve that still meets the line;',
        'geometry: that meeting is a tangency at $(5, 10)$ — curves that cross the line, like $U = 32$, leave affordable improvements on one side.',
      ],
    },
    {
      kind: 'para',
      text: 'The figure below assembles the whole picture. The budget line is fixed and three indifference curves are drawn. $U = 32$ cuts through the line at A $(8, 4)$ and B $(2, 16)$ — both affordable, both inferior. $U = 50$ just touches the line at T $(5, 10)$. $U = 72$ lies wholly beyond reach. The entire lesson hides in the difference between crossing and touching: a crossing curve leaves affordable improvements on one side; a touching curve leaves none.',
    },
    {
      kind: 'figure',
      caption:
        'The tangency in full. The budget line 100F + 50E = 1000 runs from (10, 0) to (0, 20). The curve U = 32 crosses the line at A (8, 4) and B (2, 16): affordable, but each crossing leaves better affordable bundles on one side. The curve U = 50 just touches the line at T (5, 10), where both slopes equal 2 — the highest reachable curve. The dashed curve U = 72 lies wholly beyond the budget.',
      svg: '<svg viewBox="0 0 660 500" width="100%" role="img" aria-label="Budget line with three indifference curves; the middle curve is tangent to the line at the point (5, 10)"><rect x="0" y="0" width="660" height="500" fill="#ffffff"/><line x1="70" y1="440" x2="600" y2="440" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="440" x2="70" y2="40" stroke="#1e293b" stroke-width="1.6"/><line x1="150" y1="440" x2="150" y2="446" stroke="#1e293b" stroke-width="1.2"/><line x1="230" y1="440" x2="230" y2="446" stroke="#1e293b" stroke-width="1.2"/><line x1="310" y1="440" x2="310" y2="446" stroke="#1e293b" stroke-width="1.2"/><line x1="390" y1="440" x2="390" y2="446" stroke="#1e293b" stroke-width="1.2"/><line x1="470" y1="440" x2="470" y2="446" stroke="#1e293b" stroke-width="1.2"/><text x="62" y="460" font-size="11" fill="#1e293b" text-anchor="end">0</text><text x="150" y="460" font-size="11" fill="#1e293b" text-anchor="middle">2</text><text x="230" y="460" font-size="11" fill="#1e293b" text-anchor="middle">4</text><text x="310" y="460" font-size="11" fill="#1e293b" text-anchor="middle">6</text><text x="390" y="460" font-size="11" fill="#1e293b" text-anchor="middle">8</text><text x="470" y="460" font-size="11" fill="#1e293b" text-anchor="middle">10</text><line x1="64" y1="360" x2="70" y2="360" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="280" x2="70" y2="280" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="200" x2="70" y2="200" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="120" x2="70" y2="120" stroke="#1e293b" stroke-width="1.2"/><text x="58" y="364" font-size="11" fill="#1e293b" text-anchor="end">5</text><text x="58" y="284" font-size="11" fill="#1e293b" text-anchor="end">10</text><text x="58" y="204" font-size="11" fill="#1e293b" text-anchor="end">15</text><text x="58" y="124" font-size="11" fill="#1e293b" text-anchor="end">20</text><line x1="70" y1="120" x2="470" y2="440" stroke="#1e293b" stroke-width="2.6"/><text x="78" y="106" font-size="11.5" fill="#1e293b">Budget line</text><polyline points="190,56 210,111 230,152 250,184 270,210 310,248 350,276 390,296 430,312 470,325 510,335 550,344" fill="none" stroke="#334155" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="170,120 190,173 210,211 230,240 250,262 270,280 290,295 310,307 350,326 390,340 430,351 470,360 510,367 550,373" fill="none" stroke="#7c3aed" stroke-width="2.4"/><polyline points="150,184 170,235 190,269 210,294 230,312 270,338 310,355 350,367 390,376 430,383 470,389 510,394 550,397" fill="none" stroke="#64748b" stroke-width="1.8"/><text x="556" y="348" font-size="11" fill="#334155">U = 72</text><text x="556" y="377" font-size="11" fill="#7c3aed">U = 50</text><text x="556" y="401" font-size="11" fill="#64748b">U = 32</text><line x1="270" y1="280" x2="270" y2="440" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="70" y1="280" x2="270" y2="280" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="270" cy="280" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="390" cy="376" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="150" cy="184" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><text x="306" y="280" font-size="11.5" fill="#dc2626" font-weight="bold" text-anchor="middle">T (5, 10)</text><text x="398" y="370" font-size="11.5" fill="#d97706" font-weight="bold">A</text><text x="134" y="190" font-size="11.5" fill="#d97706" font-weight="bold">B</text><rect x="85" y="380" width="173" height="54" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/><text x="94" y="396" font-size="11" fill="#1e293b" font-weight="bold">Off-tangency bundles</text><text x="94" y="412" font-size="11" fill="#1e293b">A (8, 4): U = 32</text><text x="94" y="427" font-size="11" fill="#1e293b">B (2, 16): U = 32</text><text x="330" y="488" font-size="12" fill="#1e293b" font-weight="bold" text-anchor="middle">F (units)</text><text x="32" y="240" font-size="12" fill="#1e293b" font-weight="bold" text-anchor="middle" transform="rotate(-90 32 240)">E (units)</text></svg>',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Consumer optimum', def: 'The most preferred affordable bundle; it satisfies the budget constraint and beats every other affordable bundle.' },
        { term: 'Interior optimum', def: 'An optimum with strictly positive amounts of both goods, so marginal reasoning and the tangency condition apply.' },
        { term: 'Tangency condition', def: 'At an interior optimum the indifference curve and the budget line share a slope: $MRS = P_F/P_E$.' },
        { term: 'Marginal utility per rupee', def: 'Extra utility from one more rupee spent on a good: marginal utility divided by price.' },
        { term: 'Equal marginal utility per rupee', def: 'The balancing rule $MU_F/P_F = MU_E/P_E$: the last rupee buys the same extra utility in either good.' },
        { term: 'Lagrangian function', def: 'The device $U(F, E) + \\lambda(M - P_F F - P_E E)$ that turns a constrained maximum into ordinary differentiation.' },
        { term: 'First-order conditions', def: 'The zero-derivative equations of the Lagrangian; each carries an economic meaning.' },
        { term: 'Marginal utility of money', def: 'The multiplier $\\lambda$ at the optimum: extra utility from one more rupee of income, equal to $MU_F/P_F = MU_E/P_E$.' },
        { term: 'Corner solution', def: 'An optimum on an axis where one good is unbought; the tangency condition can fail there.' },
      ],
    },
    { kind: 'heading', text: 'The Tangency Condition Derived By Geometry' },
    {
      kind: 'para',
      text: 'Why must the chosen curve touch rather than cross? The slope of the indifference curve at a bundle is the MRS — the rate at which the consumer is **willing** to trade E for F. The slope of the budget line is the price ratio $P_F/P_E$ — the rate at which the market **allows** that trade. At a crossing the two rates disagree, and a disagreement is an opportunity.',
    },
    {
      kind: 'para',
      text: 'Suppose the MRS exceeds the price ratio. Then one more unit of F is worth more E to the consumer than the market demands for it; giving up E to buy F is a bargain, so utility rises by moving along the line toward more F. Suppose instead the MRS falls short. Then F is overpriced relative to its marginal worth, and selling F for E pays. Only when the two rates are equal is neither trade profitable — and equal slopes at a common point is precisely what tangency means.',
    },
    {
      kind: 'derivation',
      title: 'Why The Curves Must Touch',
      statement: 'At an interior optimum the indifference curve cannot cross the budget line; its slope must equal the slope of the line.',
      steps: [
        { label: 'Start from a crossing', formula: '\\text{slope of IC} \\ne -\\frac{P_F}{P_E}', explanation: 'Suppose the chosen bundle sits where the indifference curve crosses the budget line. Then the two slopes differ at that bundle.' },
        { label: 'Translate slopes into trade rates', formula: 'MRS \\ne \\frac{P_F}{P_E}', explanation: 'The curve gives the rate the consumer is willing to trade; the line the rate the market allows. At a crossing they disagree.' },
        { label: 'First case MRS above the ratio', formula: 'MRS > \\frac{P_F}{P_E}', explanation: 'An extra unit of F is worth more E than the market demands for it, so buying F with E raises utility along the line.' },
        { label: 'Second case MRS below the ratio', formula: 'MRS < \\frac{P_F}{P_E}', explanation: 'An extra unit of F is worth less than it costs at market rates, so selling F for E raises utility along the line.' },
        { label: 'Exhaust the gains', formula: 'MRS = \\frac{P_F}{P_E}', explanation: 'While the rates disagree, some affordable direction pays. Gains are exhausted only where the rates coincide — where the curve touches the line.' },
      ],
      result: 'At an interior optimum the indifference curve is tangent to the budget line, so $MRS = P_F/P_E$ — the tangency condition.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Tangency Condition',
      text: 'If the optimum is interior and preferences are smooth and convex, then at the optimum $MRS = P_F/P_E$: the indifference curve is tangent to the budget line. Tangency is necessary for an interior optimum; convexity makes the touching point the best point, not merely a flat one.',
    },
    {
      kind: 'equation',
      latex: 'MRS = \\frac{P_F}{P_E} \\quad \\text{together with} \\quad P_F F + P_E E = M',
      note: 'The interior optimum in two equations: equal slopes plus the budget — two equations, two unknowns.',
    },
    {
      kind: 'formula',
      name: 'Tangency condition (interior optimum)',
      latex: 'MRS = \\frac{P_F}{P_E}',
      note: 'Use whenever the optimum has positive amounts of both goods.',
    },
    {
      kind: 'para',
      text: 'Geometry persuades, but it never writes down what is being maximized. The algebra does, reproducing the same condition plus a bonus: a number $\\lambda$ that prices the budget itself. The tool is the Lagrangian, sketched in words first and then run in full.',
    },
    { kind: 'heading', text: 'The Same Condition By Algebra: The Lagrangian' },
    {
      kind: 'para',
      text: 'The idea of the multiplier comes first. Maximizing $U(F, E)$ under the constraint $P_F F + P_E E = M$ means every rupee spent on F competes with a rupee spent on E. Let $\\lambda$ measure the utility value of a rupee — the marginal utility of money. The constrained problem then reads: choose quantities so that no good offers a bargain and no rupee is wasted.',
    },
    {
      kind: 'equation',
      latex: '\\mathcal{L}(F, E, \\lambda) = U(F, E) + \\lambda\\,(M - P_F F - P_E E)',
      note: 'The Lagrangian: utility plus the multiplier times unspent income, which the optimum drives to zero.',
    },
    {
      kind: 'derivation',
      title: 'The Lagrangian Route To The Same Condition',
      statement: 'Maximize $U(F, E)$ subject to $P_F F + P_E E = M$ by forming the Lagrangian and setting its partial derivatives to zero.',
      steps: [
        { label: 'Write the Lagrangian', formula: '\\mathcal{L}(F, E, \\lambda) = U(F, E) + \\lambda\\,(M - P_F F - P_E E)', explanation: 'The constraint, written as unspent income, is attached to utility with the multiplier $\\lambda$.' },
        { label: 'Differentiate with respect to F', formula: '\\frac{\\partial \\mathcal{L}}{\\partial F} = MU_F - \\lambda P_F = 0', explanation: 'The marginal unit of F must be worth exactly its rupee cost measured in utility: $MU_F = \\lambda P_F$.' },
        { label: 'Differentiate with respect to E', formula: '\\frac{\\partial \\mathcal{L}}{\\partial E} = MU_E - \\lambda P_E = 0', explanation: 'The same discipline for E: $MU_E = \\lambda P_E$, so neither good is a bargain at the margin.' },
        { label: 'Differentiate with respect to the multiplier', formula: '\\frac{\\partial \\mathcal{L}}{\\partial \\lambda} = M - P_F F - P_E E = 0', explanation: 'This recovers the budget itself, so the solution must spend all income.' },
        { label: 'Divide one condition by the other', formula: '\\frac{MU_F}{MU_E} = \\frac{P_F}{P_E}', explanation: 'Eliminating $\\lambda$ leaves the ratio of marginal utilities equal to the ratio of prices.' },
        { label: 'Recognise the MRS', formula: 'MRS = \\frac{MU_F}{MU_E} = \\frac{P_F}{P_E}', explanation: 'The ratio of marginal utilities is the MRS of Chapter 1, so the algebra reproduces the tangency condition.' },
      ],
      result: 'The Lagrangian yields $MRS = P_F/P_E$ together with the budget, plus the reading $\\lambda = MU_F/P_F = MU_E/P_E$.',
    },
    {
      kind: 'para',
      text: 'Each condition translates into one sentence of economics. $MU_F = \\lambda P_F$: the last unit of F is worth exactly what it costs in utility terms. $MU_E = \\lambda P_E$: likewise for E. The multiplier equation: all income is spent, because idle rupees would waste utility. And $\\lambda$ itself: the last rupee buys the same extra utility whichever good it lands on — otherwise shifting a rupee between the goods would raise utility.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Lambda Is The Marginal Utility Of Money',
      text: 'On the standing example $\\lambda = MU_F/P_F = E/P_F = 10/100 = 0.1$ utils per rupee. Test the meaning: raise income to ₹1,020 and the optimum becomes $(5.1, 10.2)$ with $U = 52.02$ — utility up by $2.02 \\approx 0.1 \\times 20$. The multiplier literally prices a rupee in utility units.',
    },
    {
      kind: 'formula',
      name: 'Equal marginal utility per rupee',
      latex: '\\frac{MU_F}{P_F} = \\frac{MU_E}{P_E}',
      note: 'The balancing rule: at the optimum the last rupee buys equal extra utility in either good.',
    },
    {
      kind: 'para',
      text: 'One equation, two readings. In units, $MRS = P_F/P_E$ compares slopes — the geometric view. Per rupee, $MU_F/P_F = MU_E/P_E$ compares the marginal utility of money spent on each good — the accounting view. Both say the consumer balances the two goods until no affordable rearrangement pays. The rest of the lesson turns the condition into a diagnostic tool.',
    },
    { kind: 'heading', text: 'The Balancing Rule: Willing To Trade versus Allowed To Trade' },
    {
      kind: 'para',
      text: 'Read the condition as the consumer would. The MRS answers: how many units of E am I **willing** to give up for one more unit of F? The price ratio answers: how many units of E does the market demand for that unit? The optimum is where the answers coincide — where the rate at which I am willing to trade equals the rate at which the market lets me trade. Anywhere else the two rates disagree, and the sign of the disagreement names the cure.',
    },
    {
      kind: 'para',
      text: 'The disagreement has two signs. If $MRS > P_F/P_E$, an extra unit of F is worth more than it costs — too little F — and buying F by giving up E raises utility. If $MRS < P_F/P_E$, F is worth less than it costs — too much F — and the paying move is to sell F for E. The example below works the too-much-F case numerically; the figure after it shows both cases.',
    },
    {
      kind: 'example',
      title: 'Diagnose the bundle (8, 4): too much F',
      steps: [
        'Set up: the bundle costs $100 \\times 8 + 50 \\times 4 = 800 + 200 = 1000$, so it lies on the budget line.',
        'Compute the MRS: with $U = F \\cdot E$, $MRS = E/F = 4/8 = 0.5$.',
        'Compare: the price ratio is $P_F/P_E = 100/50 = 2$, and $0.5 < 2$.',
        'Read the gap: one more unit of F is worth only 0.5 units of E here, but the market demands 2 for it — F is overstocked.',
        'Adjust: trade F for E along the line; the move to $(7, 6)$, still affordable, raises utility from $8 \\times 4 = 32$ to $7 \\times 6 = 42$.',
        'Hence the consumer keeps trading F for E until the MRS climbs to 2 at $(5, 10)$.',
      ],
      answer: 'At (8, 4) the MRS of 0.5 lies below the price ratio of 2: too much F, so trading F for E along the budget line raises utility.',
    },
    {
      kind: 'figure',
      caption:
        'Two adjustments toward the same tangency. Left: at P (8, 4) the MRS of 0.5 lies below the market rate of 2, so F is overstocked and the arrow trades F for E along the budget line. Right: at Q (2, 16) the MRS of 8 lies above 2, so F is scarce and the arrow trades E for F. Both arrows end at the tangency bundle T (5, 10), where the two rates finally agree.',
      svg: '<svg viewBox="0 0 680 345" width="100%" role="img" aria-label="Two panels: a bundle with too much F and a bundle with too little F, each adjusting along the budget line toward the tangency bundle"><rect x="0" y="0" width="680" height="345" fill="#ffffff"/><text x="175" y="30" font-size="12.5" fill="#1e293b" font-weight="bold" text-anchor="middle">Case 1: too much F</text><line x1="60" y1="240" x2="322" y2="240" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="240" x2="60" y2="48" stroke="#1e293b" stroke-width="1.6"/><text x="191" y="260" font-size="11.5" fill="#1e293b" text-anchor="middle">F (units)</text><text x="40" y="144" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 40 144)">E (units)</text><line x1="60" y1="75" x2="300" y2="240" stroke="#1e293b" stroke-width="2.4"/><polyline points="120,165 150,177 180,186 210,193 240,198.75 270,205 300,213" fill="none" stroke="#64748b" stroke-width="1.8"/><circle cx="165" cy="147" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/><circle cx="240" cy="198.75" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><line x1="230" y1="191.9" x2="190" y2="164.4" stroke="#7c3aed" stroke-width="3"/><polygon points="190,164.4 199.9,165.8 194.9,173.2" fill="#7c3aed"/><text x="173" y="141" font-size="11.5" fill="#dc2626" font-weight="bold">T</text><text x="248" y="192" font-size="11.5" fill="#d97706" font-weight="bold">P</text><text x="60" y="282" font-size="11" fill="#1e293b">At P (8, 4): MRS = E/F = 4/8 = 0.5</text><text x="60" y="298" font-size="11" fill="#1e293b">Price ratio = 100/50 = 2 E per F</text><text x="60" y="314" font-size="11" fill="#7c3aed">0.5 &lt; 2: too much F — swap F for E</text><text x="60" y="330" font-size="11" fill="#7c3aed">Utility rises along the arrow to 50</text><text x="525" y="30" font-size="12.5" fill="#1e293b" font-weight="bold" text-anchor="middle">Case 2: too little F</text><line x1="410" y1="240" x2="672" y2="240" stroke="#1e293b" stroke-width="1.6"/><line x1="410" y1="240" x2="410" y2="48" stroke="#1e293b" stroke-width="1.6"/><text x="541" y="260" font-size="11.5" fill="#1e293b" text-anchor="middle">F (units)</text><text x="390" y="144" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 390 144)">E (units)</text><line x1="410" y1="75" x2="650" y2="240" stroke="#1e293b" stroke-width="2.4"/><polyline points="430,70 445,99 460,125 475,145 495,162 520,176 550,187 580,195 605,200" fill="none" stroke="#64748b" stroke-width="1.8"/><circle cx="445" cy="99" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="515" cy="147" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/><line x1="453" y1="104.9" x2="494" y2="133.1" stroke="#7c3aed" stroke-width="3"/><polygon points="494,133.1 484,131.7 489.2,124.3" fill="#7c3aed"/><text x="453" y="94" font-size="11.5" fill="#d97706" font-weight="bold">Q</text><text x="523" y="141" font-size="11.5" fill="#dc2626" font-weight="bold">T</text><text x="410" y="282" font-size="11" fill="#1e293b">At Q (2, 16): MRS = E/F = 16/2 = 8</text><text x="410" y="298" font-size="11" fill="#1e293b">Price ratio = 100/50 = 2 E per F</text><text x="410" y="314" font-size="11" fill="#7c3aed">8 > 2: too little F — swap E for F</text><text x="410" y="330" font-size="11" fill="#7c3aed">Utility rises along the arrow to 50</text></svg>',
    },
    {
      kind: 'table',
      caption: 'Reading any affordable bundle: compare its MRS with the price ratio.',
      head: ['Comparison at the bundle', 'Diagnosis', 'Utility-raising move'],
      rows: [
        ['MRS above the ratio, e.g. 8 vs 2 at (2, 16)', 'Too little F — an extra unit of F is worth more than it costs', 'Buy F by giving up E along the line'],
        ['MRS equal to the ratio, e.g. 2 at (5, 10)', 'Balanced — the optimum', 'None: no affordable move pays'],
        ['MRS below the ratio, e.g. 0.5 vs 2 at (8, 4)', 'Too much F — an extra unit of F is worth less than it costs', 'Sell F and buy E along the line'],
      ],
    },
    {
      kind: 'para',
      text: 'The mirror case is B $(2, 16)$, also on the line. There $MRS = 16/2 = 8$, far above 2: one more F is worth 8 units of E to this consumer while the market asks only 2 — a bargain. Buying F with E lifts utility from 32 at $(2, 16)$ to 42 at $(3, 14)$ and 48 at $(4, 12)$, and the bargain persists until the MRS falls to 2 at $(5, 10)$. Notice the brake: as F accumulates, the MRS falls — diminishing marginal willingness to trade is what stops the adjustment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Tangency Alone Is Not A Proof',
      text: 'Two cautions. Tangency is necessary, not sufficient: on a non-convex stretch a curve can touch the line at a bad point, so audit with a neighbour or invoke convexity. And tangency can fail at corners: if the MRS never reaches the price ratio along the line, the optimum sits on an axis, one good unbought. The problems here assume smooth convex curves, so tangency plus the budget is decisive.',
    },
    { kind: 'heading', text: 'The Standing Example Solved End To End' },
    {
      kind: 'para',
      text: 'Everything now assembles: maximize $U = F \\cdot E$ subject to $100F + 50E = 1000$. Two equations do the work — tangency and budget — and every arithmetic step is shown below, followed by an audit of neighbouring bundles.',
    },
    {
      kind: 'example',
      title: 'Solve for the optimal bundle on the standing data',
      steps: [
        'Set up: maximize $U = F \\cdot E$ subject to $100F + 50E = 1000$.',
        'Compute the marginal utilities: $MU_F = E$ and $MU_E = F$, so $MRS = MU_F/MU_E = E/F$.',
        'Apply tangency: $E/F = 100/50 = 2$, so $E = 2F$.',
        'Substitute in the budget: $100F + 50(2F) = 1000$, that is $100F + 100F = 200F = 1000$.',
        'Solve: $F = 5$, and then $E = 2 \\times 5 = 10$.',
        'Check the budget: $100 \\times 5 + 50 \\times 10 = 500 + 500 = 1000$ — fully spent.',
        'Hence the optimum is $(5, 10)$ with $U = 5 \\times 10 = 50$.',
      ],
      answer: 'F = 5, E = 10 and U = 50 — the tangency point of the curve U = F·E with the budget line.',
    },
    {
      kind: 'para',
      text: 'Why audit? A tangency could in principle hide a flat spot, and a maximization claim deserves a check. Along the budget line $E = 20 - 2F$, so utility is $U = F(20 - 2F) = 20F - 2F^2$ — a hill in F. The table below walks it, and the figure below plots it with the peak marked.',
    },
    {
      kind: 'example',
      title: 'Verify the maximum with neighbours',
      steps: [
        'Take the left neighbour $(4, 12)$: affordability gives $100 \\times 4 + 50 \\times 12 = 400 + 600 = 1000$.',
        'Its utility is $U = 4 \\times 12 = 48$, below 50.',
        'Take the right neighbour $(6, 8)$: $100 \\times 6 + 50 \\times 8 = 600 + 400 = 1000$, also affordable.',
        'Its utility is $U = 6 \\times 8 = 48$, again below 50.',
        'Hence both one-step neighbours deliver 48 < 50, and the tangency bundle really is the top of the hill.',
      ],
      answer: 'Both neighbours (4, 12) and (6, 8) give U = 48 < 50, so (5, 10) with U = 50 is the maximum.',
    },
    {
      kind: 'table',
      caption: 'Utility along the budget line 100F + 50E = 1000, walked in steps.',
      head: ['F (units)', 'E = 20 − 2F (units)', 'U = F × E'],
      rows: [
        ['2', '16', '32'],
        ['4', '12', '48'],
        ['5', '10', '50'],
        ['6', '8', '48'],
        ['8', '4', '32'],
      ],
    },
    {
      kind: 'figure',
      caption:
        'Utility along the budget line is a hill. Sliding from (10, 0) toward more E, utility follows U = 20F − 2F², peaking at exactly F = 5 with U = 50. The neighbours (4, 12) and (6, 8) sit one step below at U = 48, and (2, 16) and (8, 4) sit at U = 32.',
      svg: '<svg viewBox="0 0 640 400" width="100%" role="img" aria-label="Utility as a hill along the budget line, peaking at F = 5 with utility 50"><rect x="0" y="0" width="640" height="400" fill="#ffffff"/><line x1="70" y1="340" x2="600" y2="340" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="340" x2="70" y2="50" stroke="#1e293b" stroke-width="1.6"/><line x1="176" y1="340" x2="176" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="272" y1="340" x2="272" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="368" y1="340" x2="368" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="464" y1="340" x2="464" y2="346" stroke="#1e293b" stroke-width="1.2"/><line x1="560" y1="340" x2="560" y2="346" stroke="#1e293b" stroke-width="1.2"/><text x="62" y="362" font-size="11" fill="#1e293b" text-anchor="end">0</text><text x="176" y="362" font-size="11" fill="#1e293b" text-anchor="middle">2</text><text x="272" y="362" font-size="11" fill="#1e293b" text-anchor="middle">4</text><text x="368" y="362" font-size="11" fill="#1e293b" text-anchor="middle">6</text><text x="464" y="362" font-size="11" fill="#1e293b" text-anchor="middle">8</text><text x="560" y="362" font-size="11" fill="#1e293b" text-anchor="middle">10</text><line x1="64" y1="290" x2="70" y2="290" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="240" x2="70" y2="240" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="190" x2="70" y2="190" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="140" x2="70" y2="140" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="90" x2="70" y2="90" stroke="#1e293b" stroke-width="1.2"/><text x="58" y="294" font-size="11" fill="#1e293b" text-anchor="end">10</text><text x="58" y="244" font-size="11" fill="#1e293b" text-anchor="end">20</text><text x="58" y="194" font-size="11" fill="#1e293b" text-anchor="end">30</text><text x="58" y="144" font-size="11" fill="#1e293b" text-anchor="end">40</text><text x="58" y="94" font-size="11" fill="#1e293b" text-anchor="end">50</text><line x1="320" y1="90" x2="320" y2="340" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 4"/><polyline points="80,340 104,292.5 128,250 152,212.5 176,180 200,152.5 224,130 248,112.5 272,100 296,92.5 320,90 344,92.5 368,100 392,112.5 416,130 440,152.5 464,180 488,212.5 512,250 536,292.5 560,340" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="176" cy="180" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="464" cy="180" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="272" cy="100" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="368" cy="100" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="320" cy="90" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="330" y="78" font-size="11.5" fill="#dc2626" font-weight="bold">Peak: (5, 10), U = 50</text><text x="264" y="93" font-size="11" fill="#1e293b" text-anchor="end">(4, 12), U = 48</text><text x="376" y="93" font-size="11" fill="#1e293b">(6, 8), U = 48</text><text x="164" y="170" font-size="11" fill="#1e293b" text-anchor="end">(2, 16), U = 32</text><text x="470" y="176" font-size="11" fill="#1e293b">(8, 4), U = 32</text><text x="480" y="120" font-size="11" fill="#334155">U = 20F − 2F²</text><text x="335" y="386" font-size="12" fill="#1e293b" font-weight="bold" text-anchor="middle">F chosen on the budget line (units)</text><text x="28" y="195" font-size="12" fill="#1e293b" font-weight="bold" text-anchor="middle" transform="rotate(-90 28 195)">Utility U = F × E</text></svg>',
    },
    {
      kind: 'para',
      text: 'The numbers reveal a shortcut. At the optimum the consumer spends $100 \\times 5 = 500$ rupees on F and $50 \\times 10 = 500$ rupees on E — exactly half of income on each good. With the product form $U = F \\cdot E$ this is no accident: the tangency condition always splits income into equal halves, whatever the prices. The formula card records the general result.',
    },
    {
      kind: 'formula',
      name: 'Optimal bundle when U = F·E',
      latex: 'F^* = \\frac{M}{2P_F}, \\qquad E^* = \\frac{M}{2P_E}',
      note: 'Product utility: each good takes half of income — here 1000/200 = 5 units of F and 1000/100 = 10 units of E.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Compute the MRS from the utility function (for $U = F \\cdot E$ it is $E/F$).',
        'Set it equal to the price ratio and solve for one good in terms of the other.',
        'Substitute into the budget line and solve for the bundle.',
        'Audit: recheck the budget, and when in doubt compare a neighbouring bundle.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Checklist',
      text: 'Tangency problems are staples of university and competitive papers, and examiners see the same slips. Inverting the ratio ($MRS = P_E/P_F$) — the units give E per F. Dropping the budget equation, which leaves one equation short of a bundle. Reporting the utility when the bundle is asked for. A four-line response — MRS, tangency, budget, audit — earns full marks. The competitive set below is exam-style practice.',
    },
    { kind: 'heading', text: 'Recap Before You Practise' },
    {
      kind: 'para',
      text: 'The optimum is the most preferred affordable bundle: on the budget line, on the highest indifference curve that touches it. At any interior optimum the curve and the line share a slope — $MRS = P_F/P_E$ — derived once from the impossibility of crossing and once from the Lagrangian, which adds the marginal utility of money $\\lambda$. Read as a rule: willingness to trade must equal the market trading rate; any inequality names the direction of improvement.',
    },
    {
      kind: 'para',
      text: 'On the standing data the condition solves to $F = 5$, $E = 10$, $U = 50$, verified against neighbours at 48 and against the whole hill of utility along the budget line. One step remains: let prices and income move, trace the tangency point as it travels, and the demand curve falls out of the diagram — where the chapter picks up next.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At an interior optimum, the tangency condition reads:',
          options: ['MRS = PE / PF', 'MRS = PF / PE', 'MRS = M / PF', 'MRS = 0'],
          answer: 1,
          explain:
            'Slopes must match: the curve contributes the MRS and the line the price ratio, so $MRS = P_F/P_E$. Option A inverts the ratio — the units give E per F. Option C is the F-intercept of the line, not a slope. Option D would mean no willingness to trade.',
        },
        {
          q: 'With $U = F \\cdot E$, prices ₹100 and ₹50, and income ₹1,000, the optimal bundle is:',
          options: ['(4, 12)', '(8, 4)', '(5, 10)', '(2, 16)'],
          answer: 2,
          explain:
            'Tangency gives $E/F = 100/50 = 2$, so $E = 2F$; the budget then reads $200F = 1000$, so $F = 5$, $E = 10$, $U = 50$. The other three all lie on the budget line but yield $U = 48$, $32$ and $32$ — affordable yet strictly worse.',
        },
        {
          q: 'At an affordable bundle the MRS is 4 while the price ratio is 2. The consumer:',
          options: [
            'holds too much F; trading F for E raises utility',
            'is already at the optimum',
            'holds too little F; trading E for F raises utility',
            'cannot raise utility without more income',
          ],
          answer: 2,
          explain:
            'An extra unit of F is worth 4 units of E here but costs only 2 on the market, so buying F with E pays — too little F is held. Option A reverses the inequality. Option B needs the two rates equal. Option D fails because an affordable rearrangement, not extra income, is what is missing.',
        },
        {
          q: 'The condition $MU_F/P_F = MU_E/P_E$ says that:',
          options: [
            'the consumer spends equal amounts on the two goods',
            'total utility from F equals total utility from E',
            'the two prices are equal',
            'the last rupee spent on either good buys the same extra utility',
          ],
          answer: 3,
          explain:
            'Each side is marginal utility per rupee for one good, so equality means the marginal rupee is indifferent between them. Option A confuses marginals with spending shares. Option B compares totals, not marginals. Option C concerns prices alone.',
        },
        {
          q: 'At a bundle where the MRS is below the price ratio, the indifference curve through that bundle is:',
          options: [
            'flatter than the budget line, so it crosses the line and leaves an improvement on one side',
            'steeper than the budget line everywhere',
            'tangent to the budget line',
            'parallel to the horizontal axis',
          ],
          answer: 0,
          explain:
            'The MRS is the absolute slope of the curve, so a smaller MRS means a flatter curve. Different slopes through one point force a crossing, and a crossing leaves affordable improvements on one side. Option C is the equality case; option D would need an MRS of zero.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Practice: Tangency Problems',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'Maximize $U = F \\cdot E$ subject to $30F + 15E = 900$; report the bundle and its utility.',
              solution: [
                'Take the MRS: $MRS = E/F$.',
                'Set the tangency: $E/F = 30/15 = 2$, so $E = 2F$.',
                'Now, substitute: $30F + 15 \\times 2F = 900$, so $60F = 900$.',
                'So, $F = 15$ and $E = 30$.',
                'Check the budget: $30 \\times 15 + 15 \\times 30 = 450 + 450 = 900$, fully spent.',
                'Check a neighbour: $F = 14$ gives $E = 480/15 = 32$ and $U = 448 < 450$.',
                'Hence the optimum is $(15, 30)$ with $U = 450$.',
              ],
              answer: '$(F, E) = (15, 30)$ with $U = 450$',
            },
            {
              q: 'With $U = F \\cdot E$, income ₹640 and equal prices of ₹40 per unit of each good, find the optimal bundle and interpret the pattern.',
              solution: [
                'Take the tangency: $E/F = 40/40 = 1$, so $E = F$.',
                'Now, substitute: $40F + 40F = 640$, so $80F = 640$.',
                'So, $F = 8$ and $E = 8$.',
                'Check the budget: $40 \\times 8 + 40 \\times 8 = 320 + 320 = 640$, fully spent.',
                'Hence $U = 8 \\times 8 = 64$, with income split equally: ₹320 on each good.',
              ],
              answer: '$(F, E) = (8, 8)$ with $U = 64$',
            },
            {
              q: 'A consumer with $U = F \\cdot E$, income ₹720, $P_F = ₹30$ and $P_E = ₹15$ currently buys $(16, 16)$, which lies on the budget line. Diagnose the bundle, state the adjustment, and find the optimum.',
              solution: [
                'Take the MRS at $(16, 16)$: $E/F = 16/16 = 1$, while $P_F/P_E = 30/15 = 2$.',
                'Compare: $1 < 2$, so a unit of F is worth only 1 unit of E here but costs 2 on the market — too much F.',
                'Adjust: trade F for E along the line until the MRS rises to 2.',
                'Now, solve: $E = 2F$ with $30F + 15E = 720$ gives $60F = 720$, so $F = 12$ and $E = 24$.',
                'Check the budget: $30 \\times 12 + 15 \\times 24 = 360 + 360 = 720$, fully spent.',
                'Hence utility rises from $16 \\times 16 = 256$ to $12 \\times 24 = 288$ at $(12, 24)$.',
              ],
              answer: 'MRS = 1 < 2: too much F; trading F for E along the line leads to the optimum (12, 24) with U = 288.',
              figures: [
                {
                  caption:
                    'The bundle (16, 16) lies on the 30F + 15E = 720 budget line with MRS = 1 below the price ratio of 2; the arrow shows the utility-raising slide to the tangency bundle (12, 24).',
                  svg: '<svg viewBox="0 0 420 300" width="100%" role="img" aria-label="Budget line from (0, 48) to (24, 0) with a bundle at (16, 16) adjusting toward the tangency at (12, 24)"><rect x="0" y="0" width="420" height="300" fill="#ffffff"/><line x1="60" y1="260" x2="400" y2="260" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="260" x2="60" y2="40" stroke="#1e293b" stroke-width="1.6"/><text x="230" y="282" font-size="11.5" fill="#1e293b" text-anchor="middle">F (units)</text><text x="36" y="150" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 36 150)">E (units)</text><line x1="60" y1="44" x2="390" y2="260" stroke="#1e293b" stroke-width="2.2"/><circle cx="280" cy="188" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/><circle cx="225" cy="152" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/><line x1="268" y1="179.9" x2="240" y2="161.5" stroke="#7c3aed" stroke-width="3"/><polygon points="240,161.5 249.7,163.1 245.3,169.7" fill="#7c3aed"/><text x="268" y="212" font-size="11" fill="#1e293b" text-anchor="end">(16, 16)</text><text x="213" y="104" font-size="11" fill="#1e293b" text-anchor="end">(12, 24)</text><line x1="220" y1="144" x2="216" y2="112" stroke="#1e293b" stroke-width="1.2"/><text x="288" y="170" font-size="11" fill="#7c3aed">MRS = 1 &lt; 2</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: maximize $U = F \\cdot E$ subject to $60F + 40E = 1200$.',
              solution: [
                'Take the MRS: $MRS = E/F$.',
                'Set the tangency: $E/F = 60/40 = 3/2$, so $E = 1.5F$.',
                'Now, substitute: $60F + 40 \\times 1.5F = 1200$, so $120F = 1200$.',
                'So, $F = 10$ and $E = 15$.',
                'Check a neighbour: $F = 9$ gives $E = 660/40 = 16.5$ and $U = 148.5 < 150$.',
                'Hence the optimum is $(10, 15)$ with $U = 150$.',
              ],
              answer: '$(F, E) = (10, 15)$ with $U = 150$',
            },
            {
              q: 'Exam-style: with $U = F \\cdot E$ and $P_F = ₹50$, a consumer is observed at the tangency bundle $(6, 12)$. Find $P_E$, the income, and the utility level.',
              solution: [
                'Take the tangency at the observed bundle: $MRS = E/F = 12/6 = 2$ must equal $P_F/P_E$.',
                'So, $50/P_E = 2$ gives $P_E = 25$.',
                'Now, the income: $M = 50 \\times 6 + 25 \\times 12 = 300 + 300 = 600$.',
                'Check with the half-and-half rule: $600/(2 \\times 50) = 6$ and $600/(2 \\times 25) = 12$ — the observed bundle.',
                'Hence $U = 6 \\times 12 = 72$.',
              ],
              answer: '$P_E = ₹25$, income ₹600, and $U = 72$',
            },
            {
              q: 'Exam-style: on the standing data ($U = F \\cdot E$, $M = 1000$, $P_F = 100$, $P_E = 50$) the optimum is $(5, 10)$. Compute $\\lambda$ and check that a ₹20 rise in income raises utility by roughly $\\lambda \\times 20$.',
              solution: [
                'Take $\\lambda$ from the F condition: $\\lambda = MU_F/P_F = E/P_F = 10/100 = 0.1$ utils per rupee.',
                'Check with the E condition: $\\lambda = MU_E/P_E = F/P_E = 5/50 = 0.1$ — consistent.',
                'Now, raise income to 1020: the half-and-half rule gives $F = 1020/200 = 5.1$ and $E = 1020/100 = 10.2$.',
                'So, the new utility is $U = 5.1 \\times 10.2 = 52.02$.',
                'Compare: utility rose by $52.02 - 50 = 2.02$, while $\\lambda \\times 20 = 0.1 \\times 20 = 2$ — close, because the change is small.',
                'Hence $\\lambda = 0.1$ is confirmed as the marginal utility of money.',
              ],
              answer: '$\\lambda = 0.1$ utils per rupee; the ₹20 rise lifts U by 2.02 ≈ 2',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-demand-extracted',
  number: '2.2',
  title: 'Demand Extracted',
  concepts: [
    'price-consumption curve',
    'individual demand curve',
    'Cobb-Douglas demand function',
    'inverse demand',
    'willingness to pay',
    'law of demand',
    'horizontal summation',
    'ceteris paribus',
  ],
  objectives: [
    'Extract a demand curve by solving the tangency problem at several prices, holding income, other prices and preferences fixed',
    'Derive the Cobb-Douglas demand function F = M/(2PF) and verify it against computed optima',
    'Read the inverse demand PF = M/(2F) as a willingness-to-pay schedule',
    'Explain why the price-consumption curve of the standing example is horizontal at E = 10',
    'Distinguish a movement along the demand curve from a shift of it, and build a market curve by horizontal summation',
  ],
  prerequisites: ['micro-the-tangency-derived'],
  blocks: [
    { kind: 'heading', text: 'The Experiment Behind Every Demand Curve' },
    {
      kind: 'para',
      text: 'Lesson 2.1 ended on a single pair of numbers: at a food price of ₹100, the tangency optimum of the standing example lands at 5 units of food and 10 units of entertainment. One price went in; one optimum came out. This lesson feeds five different prices into exactly the same machine, lines the five answers up in a table, and watches a familiar object assemble itself: the demand curve. The claim is bold but cheap to verify — the demand curve is not a new object at all. It is the tangency solution, tracked.',
    },
    {
      kind: 'para',
      text: 'Every demand curve ever drawn is the record of one experiment. Hold preferences fixed; hold money income fixed; hold every other price fixed. Then move the price of the good under study, one value at a time, and re-solve the consumer\'s problem at each value. The budget line pivots; the tangency point slides; the quantity chosen changes. Write each price next to the quantity it produces, plot the pairs, and the demand curve appears — not assumed, not surveyed, but extracted from the optimum itself.',
    },
    {
      kind: 'para',
      text: 'The extraction is a loop over the machinery of Lesson 2.1, so the fixed and moving parts deserve exact names. Fixed throughout this lesson: the utility function $U = F \\cdot E$, an income of ₹1,000, and an entertainment price of ₹50. Moving: the food price $P_F$, set successively to ₹100, ₹80, ₹50, ₹40 and ₹25. Nothing else is touched. Economists compress that sentence into **ceteris paribus** — all else equal — and the phrase is doing real work here, as the closing section insists.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Fix preferences, income and the other price; treat the food price as the only input to vary.',
        'At the chosen price, solve the tangency condition together with the budget line for $F$ and $E$.',
        'Record the pair of food price and optimal food quantity.',
        'Repeat at the next price, then plot quantity against price.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Curve Is A Shadow',
      text: 'The demand curve is not drawn from scratch, and no survey is conducted: the curve is the shadow cast by the tangency optimum as the price moves. Change the way the optimum is found — different preferences, a different income — and the shadow changes with it.',
    },
    { kind: 'heading', text: 'Five Prices, Five Optima' },
    {
      kind: 'para',
      text: 'The standing example carries over untouched. The consumer maximises $U = F \\cdot E$ over food $F$ and entertainment $E$, so the marginal utilities are $MU_F = E$ and $MU_E = F$. The tangency condition sets the marginal rate of substitution equal to the price ratio, which here reads $E/F = P_F/P_E$. Together with the budget line $P_F F + P_E E = M$, that is the whole toolkit: two equations, two unknowns, at every price.',
    },
    {
      kind: 'derivation',
      title: 'The Tangency Condition For The Standing Example',
      statement: 'Recover, from the marginal utilities of $U = F \\cdot E$, the single condition that pins the optimum at any food price.',
      steps: [
        {
          label: 'Write the marginal utilities',
          formula: 'MU_F = E \\quad \\text{and} \\quad MU_E = F',
          explanation: 'differentiate the utility function with respect to each good in turn.',
        },
        {
          label: 'Set the MRS equal to the price ratio',
          formula: '\\frac{MU_F}{MU_E} = \\frac{P_F}{P_E}',
          explanation: 'at the tangency the indifference curve and the budget line share a slope, the condition Lesson 2.1 established.',
        },
        {
          label: 'Substitute the marginal utilities',
          formula: '\\frac{E}{F} = \\frac{P_F}{P_E}',
          explanation: 'the condition the extraction uses at every price; with $P_E = 50$ it becomes $E/F = P_F/50$.',
        },
      ],
      result: 'The tangency condition $E/F = P_F/P_E$ which, alongside the budget line $P_F F + P_E E = M$, determines the optimum at any food price.',
    },
    {
      kind: 'para',
      text: 'Two of the five prices are worked in full below; the table collects all five. Watch how the price enters twice — once in the tangency ratio, once in the budget line — and how the two entrances always double the coefficient on $F$.',
    },
    {
      kind: 'example',
      title: 'Extract the optimum when the price of food is ₹80',
      steps: [
        'Setup: $U = F \\cdot E$, $M = 1000$, $P_E = 50$ and $P_F = 80$; tangency gives $E/F = 80/50 = 1.6$.',
        'So $E = 1.6F$; put this into the budget line $80F + 50E = 1000$.',
        'Now $80F + 50(1.6F) = 80F + 80F = 160F = 1000$.',
        'Hence $F = 6.25$, and $E = 1.6 \\times 6.25 = 10$: the bundle $(6.25,\ 10)$.',
      ],
      answer: 'F = 6.25 units of food and E = 10 units of entertainment.',
    },
    {
      kind: 'example',
      title: 'Extract the optimum when the price of food is ₹40',
      steps: [
        'Setup: tangency gives $E/F = 40/50 = 0.8$, so $E = 0.8F$.',
        'Put this into the budget line: $40F + 50(0.8F) = 40F + 40F = 80F = 1000$.',
        'Hence $F = 12.5$, and $E = 0.8 \\times 12.5 = 10$.',
        'Check the budget: $40 \\times 12.5 + 50 \\times 10 = 500 + 500 = 1000$ ✓.',
      ],
      answer: 'F = 12.5 units of food and E = 10 units of entertainment.',
    },
    {
      kind: 'table',
      caption: 'Five tangency optima for U = F·E with income ₹1,000 and entertainment price ₹50 — the demand curve in numbers',
      head: ['Food price PF (₹)', 'Tangency E/F', 'Budget collapses to', 'Optimal F (units)', 'Optimal E (units)'],
      rows: [
        ['100', '2.0', '200F = 1000', '5', '10'],
        ['80', '1.6', '160F = 1000', '6.25', '10'],
        ['50', '1.0', '100F = 1000', '10', '10'],
        ['40', '0.8', '80F = 1000', '12.5', '10'],
        ['25', '0.5', '50F = 1000', '20', '10'],
      ],
    },
    {
      kind: 'para',
      text: 'Read down the first and fourth columns: as the food price falls from ₹100 to ₹25, optimal food rises from 5 to 20 units — never by the same step, but always in the same direction. Read down the last column and something quieter appears: entertainment sits at exactly 10 units at every single price. That is no coincidence, and the algebra below names the force behind it. First, watch the same optima in the picture they came from.',
    },
    {
      kind: 'figure',
      caption:
        'As the food price falls from ₹100 to ₹50 to ₹25, the budget line pivots about the fixed entertainment intercept of 20 units and flattens; each marked tangency point slides to the right, and the price-consumption curve through the three points lies flat at E = 10. The dashed indifference curves U = 50, U = 100 and U = 200 each just touch their budget line at the marked point, exactly as in Lesson 2.1.',
      svg: '<svg viewBox="0 0 640 420" role="img" aria-label="Three budget lines at food prices 100, 50 and 25 rupees pivot from a shared entertainment intercept of 20 units; dashed indifference curves touch each line at a marked tangency point, and a red price-consumption curve runs horizontally through the three points at 10 units of entertainment" style="width:100%;height:auto"><rect x="0" y="0" width="640" height="420" fill="#ffffff"/><text x="340" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Tracking the optimum as the price of food falls</text><line x1="64" y1="356" x2="64" y2="24" stroke="#1e293b" stroke-width="1.8"/><polygon points="64,13 59.5,24 68.5,24" fill="#1e293b"/><line x1="64" y1="356" x2="612" y2="356" stroke="#1e293b" stroke-width="1.8"/><polygon points="620,356 610,351.5 610,360.5" fill="#1e293b"/><line x1="58" y1="24" x2="64" y2="24" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="28" text-anchor="end" font-size="11" fill="#1e293b">20</text><line x1="58" y1="190" x2="64" y2="190" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="194" text-anchor="end" font-size="11" fill="#1e293b">10</text><line x1="199" y1="356" x2="199" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="199" y="374" text-anchor="middle" font-size="11" fill="#1e293b">10</text><line x1="334" y1="356" x2="334" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="334" y="374" text-anchor="middle" font-size="11" fill="#1e293b">20</text><line x1="604" y1="356" x2="604" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="604" y="374" text-anchor="middle" font-size="11" fill="#1e293b">40</text><text x="334" y="398" text-anchor="middle" font-size="11.5" fill="#1e293b">Quantity of food F (units)</text><text x="26" y="190" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 26 190)">Entertainment E (units)</text><polyline points="111.25,118.9 118,148.5 124.75,171.4 131.5,190 138.25,205.1 145,217.7 151.75,228.3 158.5,237.5 165.25,245.3 172,252.3 178.75,258.4" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="158.5,118.9 172,148.5 185.5,171.4 199,190 212.5,205.1 226,217.7 239.5,228.3 253,237.5 266.5,245.3 280,252.3 293.5,258.4" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="253,118.9 280,148.5 307,171.4 334,190 361,205.1 388,217.7 415,228.3 442,237.5 469,245.3 496,252.3 523,258.4" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/><text x="185" y="262" font-size="11" fill="#64748b">U = 50</text><text x="300" y="262" font-size="11" fill="#64748b">U = 100</text><text x="530" y="262" font-size="11" fill="#64748b">U = 200</text><line x1="64" y1="24" x2="199" y2="356" stroke="#334155" stroke-width="2.4"/><text x="180" y="302" font-size="11.5" font-weight="bold" fill="#334155">₹100</text><line x1="64" y1="24" x2="334" y2="356" stroke="#2563eb" stroke-width="2.4"/><text x="339" y="346" font-size="11.5" font-weight="bold" fill="#2563eb">₹50</text><line x1="64" y1="24" x2="604" y2="356" stroke="#d97706" stroke-width="2.4"/><text x="598" y="344" font-size="11.5" font-weight="bold" fill="#d97706">₹25</text><line x1="118" y1="190" x2="548" y2="190" stroke="#dc2626" stroke-width="2.6"/><polygon points="556,190 546,185.5 546,194.5" fill="#dc2626"/><text x="390" y="183" font-size="11.5" font-weight="bold" fill="#dc2626">price-consumption curve</text><circle cx="131.5" cy="190" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="199" cy="190" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="334" cy="190" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="133" y="178" font-size="11.5" fill="#1e293b">(5, 10)</text><text x="203" y="178" font-size="11.5" fill="#1e293b">(10, 10)</text><text x="338" y="178" font-size="11.5" fill="#1e293b">(20, 10)</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure below shows three of the five experiments. All three budget lines share the entertainment intercept $M/P_E = 1000/50 = 20$, because income and the entertainment price never move — only the food end swings outward as food becomes cheaper. Joining the marked optima traces the **price-consumption curve**: the path of the tangency point as the food price alone varies. For this utility the path is horizontal at $E = 10$ — cheaper food buys more food and leaves entertainment where it stood.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Price-Consumption Curve',
      text: 'The **price-consumption curve** is said to be the locus of tangency optima traced in the quantity plane as the good\'s own price varies, with income, other prices and preferences held fixed. Thus, for the standing example, the curve is the set of bundles $(F(P_F),\ 10)$ — a horizontal line at 10 units of entertainment.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Individual demand curve',
          def: 'The plot of one consumer\'s optimal quantity of a good against that good\'s own price, drawn with income, other prices and preferences held fixed.',
        },
        {
          term: 'Price-consumption curve',
          def: 'The path traced by the tangency optimum in the (F, E) plane as the good\'s own price varies, with money income, the other price and preferences frozen.',
        },
        {
          term: 'Demand function',
          def: 'The formula giving optimal quantity as a function of the good\'s own price under the frozen conditions; here $F = M/(2P_F)$.',
        },
        {
          term: 'Tangency optimum',
          def: 'The bundle where an indifference curve just touches the budget line, so the marginal rate of substitution equals the price ratio; the demand curve is this optimum tracked as price changes.',
        },
      ],
    },
    { kind: 'heading', text: 'The Demand Function In Symbols' },
    {
      kind: 'para',
      text: 'The table\'s third column hides a pattern: the budget line always collapses to $2P_F$ times $F$ — $200F$ at ₹100, $160F$ at ₹80, $100F$ at ₹50, $80F$ at ₹40, $50F$ at ₹25. The price enters the calculation twice, once in the tangency condition and once in the budget line, and the two entrances always add up to a doubling. One line of algebra turns the pattern into a formula valid at every price: the demand function.',
    },
    {
      kind: 'derivation',
      title: 'The Demand Function For Food Under The Standing Utility',
      statement: 'For $U = F \\cdot E$ with income $M$ and prices $P_F$ and $P_E$, derive the optimal food purchase as a function of the food price alone.',
      steps: [
        {
          label: 'Write the tangency condition',
          formula: 'E = \\frac{P_F}{P_E} F',
          explanation: 'the optimum condition of Lesson 2.1, rearranged to express entertainment in terms of food.',
        },
        {
          label: 'Substitute into the budget line',
          formula: 'P_F F + P_E \\cdot \\frac{P_F}{P_E} F = M',
          explanation: 'entertainment is eliminated; the second term sheds its $P_E$ and becomes $P_F F$.',
        },
        {
          label: 'Collect the identical terms',
          formula: '2 P_F F = M',
          explanation: 'this is the doubling pattern the table displayed row by row.',
        },
        {
          label: 'Solve for food',
          formula: 'F^{*} = \\frac{M}{2 P_F}',
          explanation: 'optimal quantity as a function of the good\'s own price — the individual demand function.',
        },
        {
          label: 'Swap the roles for entertainment',
          formula: 'E^{*} = \\frac{M}{2 P_E}',
          explanation: 'the same steps with the goods exchanged explain the constant final column of the table.',
        },
      ],
      result: '$F^{*} = M/(2P_F)$ and $E^{*} = M/(2P_E)$: with income ₹1,000 and $P_E = 50$, the standing consumer demands $F = 500/P_F$ units of food and always 10 units of entertainment.',
    },
    {
      kind: 'equation',
      latex: 'F^{*} = \\frac{M}{2 P_F}',
      note: 'the individual demand function for food under U = F·E: money income over twice the good\'s own price.',
    },
    {
      kind: 'formula',
      name: 'Demand under U = F·E',
      latex: 'F^{*} = \\frac{M}{2 P_F}',
      note: 'Symmetric Cobb-Douglas demands: half of income goes to each good, so quantity equals income over twice the own price.',
    },
    {
      kind: 'para',
      text: 'For example, check every tabulated point against the formula:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'At $P_F = 100$: $M/(2P_F) = 1000/200 = 5$ ✓ — the first row.',
        'At $P_F = 80$: $1000/160 = 6.25$ ✓ — the second row.',
        'At $P_F = 50$: $1000/100 = 10$ ✓ — the middle row.',
        'At $P_F = 40$: $1000/80 = 12.5$ ✓ — the fourth row.',
        'At $P_F = 25$: $1000/50 = 20$ ✓ — the last row.',
      ],
    },
    {
      kind: 'para',
      text: 'The companion result $E^{*} = M/(2P_E) = 1000/100 = 10$ names the force behind the flat price-consumption curve: under $U = F \\cdot E$ the consumer always splits the budget in half: ₹500 of food and ₹500 of entertainment. The entertainment half is untouched by the food price, so its quantity never moves. The same equal split hands the demand curve its exact shape, as the next callout records.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Curve Of Constant Expenditure',
      text: 'Multiply price by quantity at any of the five points and ₹500 appears: $100 \\times 5$, $80 \\times 6.25$, $50 \\times 10$, $40 \\times 12.5$, $25 \\times 20$. The extracted curve is a rectangular hyperbola — the path of constant food spending. That is a property of this utility function, not of demand curves in general.',
    },
    { kind: 'heading', text: 'Reading The Curve Both Ways' },
    {
      kind: 'para',
      text: 'The table serves two readers. Asked how much food is bought at ₹40, look up the row: 12.5 units. Asked the most this consumer would pay per unit to end up buying 12.5 units, read the same row backwards: ₹40. The first reading is the demand function $F = 500/P_F$; the second solves the same equation for price: the **inverse demand**.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inverse Demand',
      text: 'The **inverse demand function** is said to be the demand relation solved for price as a function of quantity: the maximum per-unit price at which the consumer would still choose $F$ units. Thus, for the standing example, $P_F = M/(2F) = 500/F$.',
    },
    {
      kind: 'equation',
      latex: 'P_F = \\frac{M}{2 F}',
      note: 'inverse demand for the standing consumer: the rupee price at which F units of food are the tangency choice.',
    },
    {
      kind: 'formula',
      name: 'Inverse demand (standing example)',
      latex: 'P_F = \\frac{500}{F}',
      note: 'Price as a function of quantity; the same five table points read from quantity to price.',
    },
    {
      kind: 'para',
      text: 'For example, read three quantities through the inverse lens:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'At $F = 10$: $P_F = 1000/20 = 50$ — the middle row, ₹50 a unit.',
        'At $F = 20$: $P_F = 1000/40 = 25$ — the last row, ₹25 a unit.',
        'At $F = 8$, a quantity the table never computed: $P_F = 1000/16 = 62.5$ — ₹62.50 a unit, and the tangency check gives $E = (62.5/50) \\times 8 = 10$ once again.',
      ],
    },
    {
      kind: 'para',
      text: 'Economists read the inverse demand as a marginal-value schedule: the height of the curve at a quantity is what that unit is worth at the margin, given the frozen income and entertainment price. That is the reading the foundation book on this shelf used when it first drew a demand curve; this lesson adds that the schedule is a computed consequence of preferences, not a behavioural assumption.',
    },
    {
      kind: 'para',
      text: 'The figure below plots the five extracted pairs — quantity of food on the horizontal axis, price on the vertical — and joins them with the smooth curve $P_F = 500/F$. Nothing new was drawn: every point on the ink is a tangency solution, and the five marked points are the table\'s rows standing on end.',
    },
    {
      kind: 'figure',
      caption:
        'The demand curve extracted from the five tangency optima: quantity of food on the horizontal axis, rupee price on the vertical. Each marked point is one row of the table — (5, ₹100), (6.25, ₹80), (10, ₹50), (12.5, ₹40) and (20, ₹25) — and the curve through them is the inverse demand PF = 500/F. As the price falls, quantity rises: the law of demand, computed rather than assumed.',
      svg: '<svg viewBox="0 0 640 420" role="img" aria-label="A downward-sloping demand curve through five marked points, with food quantity on the horizontal axis and rupee price on the vertical axis" style="width:100%;height:auto"><rect x="0" y="0" width="640" height="420" fill="#ffffff"/><text x="340" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">The demand curve extracted from the tangency optima</text><line x1="64" y1="356" x2="64" y2="34" stroke="#1e293b" stroke-width="1.8"/><polygon points="64,25 59.5,36 68.5,36" fill="#1e293b"/><line x1="64" y1="356" x2="614" y2="356" stroke="#1e293b" stroke-width="1.8"/><polygon points="622,356 612,351.5 612,360.5" fill="#1e293b"/><line x1="58" y1="89.3" x2="64" y2="89.3" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="93" text-anchor="end" font-size="11" fill="#1e293b">100</text><line x1="58" y1="142.7" x2="64" y2="142.7" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="146.5" text-anchor="end" font-size="11" fill="#1e293b">80</text><line x1="58" y1="222.7" x2="64" y2="222.7" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="226.5" text-anchor="end" font-size="11" fill="#1e293b">50</text><line x1="58" y1="249.3" x2="64" y2="249.3" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="253" text-anchor="end" font-size="11" fill="#1e293b">40</text><line x1="58" y1="289.3" x2="64" y2="289.3" stroke="#1e293b" stroke-width="1.2"/><text x="56" y="293" text-anchor="end" font-size="11" fill="#1e293b">25</text><line x1="176.5" y1="356" x2="176.5" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="176.5" y="374" text-anchor="middle" font-size="11" fill="#1e293b">5</text><line x1="204.6" y1="356" x2="204.6" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="204.6" y="374" text-anchor="middle" font-size="11" fill="#1e293b">6.25</text><line x1="289" y1="356" x2="289" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="289" y="374" text-anchor="middle" font-size="11" fill="#1e293b">10</text><line x1="345.25" y1="356" x2="345.25" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="345.25" y="374" text-anchor="middle" font-size="11" fill="#1e293b">12.5</text><line x1="514" y1="356" x2="514" y2="362" stroke="#1e293b" stroke-width="1.2"/><text x="514" y="374" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="334" y="398" text-anchor="middle" font-size="11.5" fill="#1e293b">Quantity of food F (units)</text><text x="22" y="196" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 22 196)">Price of food PF (₹ per unit)</text><polyline points="160.75,45.9 167.5,66.1 176.5,89.3 187.75,113.6 199,133.8 210.25,150.9 221.5,165.5 232.75,178.2 244,189.3 255.25,199.2 266.5,207.9 277.75,215.7 289,222.7 311.5,234.8 334,244.9 356.5,253.4 379,260.8 401.5,267.1 424,272.7 446.5,277.6 469,281.9 491.5,285.8 514,289.3 536.5,292.5 559,295.4 581.5,298" fill="none" stroke="#2563eb" stroke-width="2.8"/><text x="475" y="262" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563eb">demand curve: P = 500/F</text><circle cx="176.5" cy="89.3" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="204.6" cy="142.7" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="289" cy="222.7" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="345.25" cy="249.3" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="514" cy="289.3" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="192" y="108" font-size="11.5" fill="#1e293b">(5, ₹100)</text><text x="212" y="140" font-size="11.5" fill="#1e293b">(6.25, ₹80)</text><text x="297" y="220" font-size="11.5" fill="#1e293b">(10, ₹50)</text><text x="353" y="247" font-size="11.5" fill="#1e293b">(12.5, ₹40)</text><text x="526" y="288" font-size="11.5" fill="#1e293b">(20, ₹25)</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Law Of Demand, Computed',
      text: 'Along the curve extracted from $U = F \\cdot E$ with income fixed, a lower food price always goes with a larger quantity of food: $F = 500/P_F$ rises whenever $P_F$ falls. The five computed points show it; the formula guarantees it at every price in between.',
    },
    {
      kind: 'para',
      text: 'Why does the arithmetic always move that way? A lower food price does two things at once: it makes food cheaper relative to entertainment, a push toward food; and it raises what the ₹1,000 can buy, a second push whose direction preferences decide. The extracted curve records only their sum. The next chapter takes the sum apart — the substitution effect and the income effect — and this lesson deliberately stops at that boundary, the two forces still fused.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Price On The Vertical Axis',
      text: 'The experiment varied price and recorded quantity, yet the plot carries price on the vertical axis. That is the convention of the inverse-demand reading: the curve drawn is $P_F = 500/F$. Plotting the same pairs with price horizontal displays the same data, but it is not the demand curve an examiner expects to see.',
    },
    { kind: 'heading', text: 'One Consumer Or Many' },
    {
      kind: 'para',
      text: 'Everything above belongs to one consumer: this is the **individual demand curve**. The market demand curve that the foundation book met in its first pass over demand is built from copies of this object. Fix a price, add the quantities that every consumer\'s tangency solution yields at that common price, and repeat across prices — **horizontal summation**, adding along the quantity axis. The geometry belongs to the foundation book, so one sentence must do; the exercises rebuild a two-consumer market to make the arithmetic concrete.',
    },
    {
      kind: 'formula',
      name: 'Market demand by horizontal summation',
      latex: 'F_M(P) = F_A(P) + F_B(P)',
      note: 'Add the quantities every consumer demands at each common price; valid because all consumers face the same price.',
    },
    {
      kind: 'para',
      text: 'One caveat carries over from that first pass. Summing horizontally is legitimate precisely because every consumer faces the same price tag. And the market curve inherits the same freeze: preferences, incomes and the entertainment price are held fixed along it — the market curve is the individual curve\'s arithmetic cousin, not a different species.',
    },
    { kind: 'heading', text: 'What This Curve Is — And What It Is Not' },
    {
      kind: 'para',
      text: 'The extraction froze three things: the preferences $U = F \\cdot E$, the income of ₹1,000, and the entertainment price of ₹50. The demand curve answers one question only — how does the optimal food purchase respond to the food price, all else equal? It is not the answer to what happens if income rises or tastes change. Those are different experiments: they shift or reshape the curve rather than move the consumer along it.',
    },
    {
      kind: 'para',
      text: 'The formula makes the boundary exact. Raise income to ₹1,200 and the demand function becomes $F = 600/P_F$: at ₹50 the consumer buys 12 units where the old curve said 10 — the whole curve has shifted outward, and reading the new optimum off the old curve is the classic slip. Change preferences to $U = F \\cdot E^{2}$ and the equal split breaks: food would claim a third of income, $F = M/(3P_F)$. Same experiment, different frozen background, different shadow.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Frozen At One Income',
      text: 'The extracted curve is pinned to an income of ₹1,000. A change in income does not create a new point on this curve; it creates a different curve, $F = M/(2P_F)$ with the new income. Movement along the curve has exactly one cause: the good\'s own price.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Extraction Questions',
      text: 'University and UGC NET unit 1 papers regularly hand over a utility function, an income and prices, then ask for the demand function or for a pair of demand-curve points. The route is always two moves: write the tangency condition, substitute into the budget line. For $U = F \\cdot E$ the answer has the fixed shape $F = M/(2P_F)$; whatever point is claimed, verify it against the tangency ratio and the budget line.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Inverse demand',
          def: 'The demand relation solved for price as a function of quantity, $P_F = M/(2F)$: the highest price at which the consumer would buy $F$ units.',
        },
        {
          term: 'Willingness to pay',
          def: 'The maximum per-unit price the consumer would accept to end up buying a given quantity, read off the inverse demand curve.',
        },
        {
          term: 'Law of demand',
          def: 'The inverse relation between a good\'s own price and the quantity demanded, all else equal; here it falls out of $F = 500/P_F$.',
        },
        {
          term: 'Ceteris paribus',
          def: 'All else equal — the extraction freezes preferences, income and the entertainment price while the food price alone moves.',
        },
        {
          term: 'Horizontal summation',
          def: 'Building market demand by adding the quantities that every consumer demands at each common price.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'How is the individual demand curve of this lesson obtained?',
          options: [
            'By asking the consumer to state a willingness to pay for each unit',
            'By solving the tangency problem at each of several prices, with income, other prices and preferences fixed',
            'By adding up every consumer\'s demand at each price',
            'By varying income and recording the quantity chosen at each level',
          ],
          answer: 1,
          explain:
            'The extraction re-solves the optimum as the own price alone moves; that record is the curve. Option A describes survey methods, which this lesson never uses. Option C builds the market curve from individual curves — one step later. Option D varies income rather than price and would trace an income-consumption path instead.',
        },
        {
          q: 'A consumer with U = F·E, income ₹1,200 and PE = ₹50 faces a food price of ₹60. How much food is demanded?',
          options: ['5 units', '20 units', '10 units', '12 units'],
          answer: 2,
          explain:
            'The demand function is F = M/(2PF) = 1200/120 = 10 units. 5 keeps the standing income of ₹1,000 instead of ₹1,200; 20 forgets the factor 2 and computes M/PF; 12 substitutes the entertainment price ₹50 into the food price\'s slot.',
        },
        {
          q: 'The price-consumption curve of the standing example is horizontal at E = 10 because:',
          options: [
            'entertainment is an inferior good',
            'with U = F·E the consumer spends half of income on each good, so E = M/(2PE) whatever the food price is',
            'the entertainment price rises whenever the food price falls',
            'entertainment is measured on the horizontal axis',
          ],
          answer: 1,
          explain:
            'The equal split fixes E at M/(2PE) = 1000/100 = 10 at every food price, which is exactly a level path. Inferiority is never established here and is beside the point. The entertainment price is held fixed at ₹50 throughout. And entertainment is on the vertical axis in the figure, not the horizontal.',
        },
        {
          q: 'At what maximum price per unit does the standing consumer, with income ₹1,000, buy 20 units of food?',
          options: ['₹25', '₹50', '₹20', '₹40'],
          answer: 0,
          explain:
            'Inverse demand: PF = M/(2F) = 1000/40 = ₹25. ₹50 is the price at which 10 units are bought — the middle row of the table; ₹40 belongs to 12.5 units; ₹20 merely copies the quantity into the price slot.',
        },
        {
          q: 'Income rises from ₹1,000 to ₹1,600; preferences and prices stay put. The food demand curve F = 500/PF now:',
          options: [
            'is unchanged',
            'shifts inward',
            'rotates through the same point at ₹50',
            'shifts outward: at every price the quantity is 1.6 times larger',
          ],
          answer: 3,
          explain:
            'The new function is F = 800/PF, and 800/500 = 1.6: every price now commands 1.6 times the quantity, so the whole curve moves outward. Income sits in the numerator, so the curve cannot be unchanged; inward is the wrong direction; and at ₹50 the quantity moves from 10 to 16, so no point is shared with the old curve.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'For U = F·E with income ₹800 and PE = ₹40, extract the demand function for food and the quantities demanded at PF = ₹50, ₹40 and ₹20.',
              solution: [
                'Setup: the tangency condition reads $E/F = P_F/P_E$, so $E = (P_F/P_E)F$.',
                'Substitute into the budget line: $P_F F + P_E(P_F/P_E)F = 2P_F F = M$.',
                'Hence $F = M/(2P_F) = 800/(2P_F) = 400/P_F$.',
                'Now, at $P_F = 50$: $F = 400/50 = 8$; at $40$: $F = 10$; at $20$: $F = 20$.',
                'Check the first: $E = (50/40) \\times 8 = 10$ and $50 \\times 8 + 40 \\times 10 = 400 + 400 = 800$ ✓.',
              ],
              answer: 'F = 400/PF, so 8, 10 and 20 units at ₹50, ₹40 and ₹20.',
            },
            {
              q: 'The standing consumer (U = F·E, income ₹1,000, PE = ₹50) is observed buying 8 units of food. What food price produced this, and how much entertainment is bought?',
              solution: [
                'Take the inverse demand: $P_F = M/(2F) = 1000/(2 \\times 8) = 62.5$, that is ₹62.50.',
                'Now, tangency at that price: $E/F = 62.5/50 = 1.25$, so $E = 1.25 \\times 8 = 10$.',
                'Check the budget: $62.5 \\times 8 + 50 \\times 10 = 500 + 500 = 1000$ ✓.',
              ],
              answer: 'PF = ₹62.50, with E = 10 units of entertainment.',
            },
            {
              q: 'Consumers A and B share the tastes U = F·E and both face PE = ₹50; A has income ₹1,000, B has income ₹600. Build the market demand curve for food.',
              solution: [
                'Split the problem: each demands $F_i = M_i/(2P_F)$, so $F_A = 500/P_F$ and $F_B = 300/P_F$.',
                'Take the common price $P_F = 40$: $F_A = 500/40 = 12.5$ and $F_B = 300/40 = 7.5$.',
                'Sum horizontally: $12.5 + 7.5 = 20$; in general $F_M = 800/P_F$.',
                'Check at $P_F = 25$: $20 + 12 = 32 = 800/25$ ✓, as the figure shows.',
              ],
              answer: 'FM = 800/PF; at ₹40 the market buys 20 units — 12.5 from A and 7.5 from B.',
              figures: [
                {
                  caption:
                    'At the common price ₹40, A demands 12.5 units and B demands 7.5; the market point at 20 units lies on the summed curve F = 800/P, drawn to the right of both individual curves.',
                  svg: '<svg viewBox="0 0 420 300" role="img" aria-label="Two individual demand curves A and B and their horizontal sum, the market curve, with the quantities at a price of forty rupees marked" style="width:100%;height:auto"><rect x="0" y="0" width="420" height="300" fill="#ffffff"/><line x1="48" y1="252" x2="48" y2="34" stroke="#1e293b" stroke-width="1.6"/><polygon points="48,25 43.5,36 52.5,36" fill="#1e293b"/><line x1="48" y1="252" x2="404" y2="252" stroke="#1e293b" stroke-width="1.6"/><polygon points="411,252 401,247.5 401,256.5" fill="#1e293b"/><line x1="43" y1="79.2" x2="48" y2="79.2" stroke="#1e293b" stroke-width="1.2"/><text x="41" y="83" text-anchor="end" font-size="10.5" fill="#1e293b">80</text><line x1="43" y1="165.6" x2="48" y2="165.6" stroke="#1e293b" stroke-width="1.2"/><text x="41" y="169.5" text-anchor="end" font-size="10.5" fill="#1e293b">40</text><line x1="43" y1="208.8" x2="48" y2="208.8" stroke="#1e293b" stroke-width="1.2"/><text x="41" y="212.5" text-anchor="end" font-size="10.5" fill="#1e293b">20</text><line x1="194.7" y1="252" x2="194.7" y2="257" stroke="#1e293b" stroke-width="1.2"/><text x="194.7" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><line x1="341.4" y1="252" x2="341.4" y2="257" stroke="#1e293b" stroke-width="1.2"/><text x="341.4" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="226" y="284" text-anchor="middle" font-size="11" fill="#1e293b">Quantity of F (units)</text><text x="16" y="142" text-anchor="middle" font-size="11" fill="#1e293b" transform="rotate(-90 16 142)">Price (₹)</text><line x1="48" y1="165.6" x2="400" y2="165.6" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="128.7,55.7 136,72.1 150.7,97.6 165.4,117 194.7,144 224,162 268.1,180.1 312.1,191.9 356.1,200.6 392.7,206" fill="none" stroke="#2563eb" stroke-width="2.2"/><polyline points="99.3,66.9 106.7,90 114,108 121.3,122.4 136,144 165.4,171 194.7,187.2 238.7,202.1 282.7,211.5 326.7,217.9 392.7,224.4" fill="none" stroke="#334155" stroke-width="2.2"/><polyline points="172.7,48.7 180,59.9 194.7,79.2 224,108 253.4,128.7 282.7,144 341.4,165.6 392.7,178.6" fill="none" stroke="#dc2626" stroke-width="2.4"/><text x="180" y="44" font-size="11" font-weight="bold" fill="#dc2626">Market: F = 800/P</text><text x="330" y="148" font-size="11" font-weight="bold" fill="#2563eb">A: F = 500/P</text><text x="306" y="240" font-size="11" font-weight="bold" fill="#334155">B: F = 300/P</text><circle cx="231.4" cy="165.6" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="158" cy="165.6" r="4.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><circle cx="341.4" cy="165.6" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><text x="231.4" y="156" text-anchor="middle" font-size="10.5" fill="#1e293b">12.5</text><text x="162" y="156" text-anchor="middle" font-size="10.5" fill="#1e293b">7.5</text><text x="341.4" y="156" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'U = X·Y with income ₹1,200, PX = ₹40 and PY = ₹30. Find the optimal bundle.',
              solution: [
                'Setup: tangency gives $Y/X = P_X/P_Y = 40/30 = 4/3$, so $Y = (4/3)X$.',
                'Substitute into the budget line: $40X + 30(4/3)X = 40X + 40X = 80X = 1200$.',
                'Hence $X = 15$ and $Y = (4/3) \\times 15 = 20$.',
                'Check the budget: $40 \\times 15 + 30 \\times 20 = 600 + 600 = 1200$ ✓.',
              ],
              answer: 'X = 15, Y = 20.',
            },
            {
              q: 'The price of X now falls to ₹30 while income ₹1,200 and PY = ₹30 stay fixed. Find the new optimum, and state the two points of X\'s demand curve that the two experiments deliver.',
              solution: [
                'Now the tangency ratio is $Y/X = 30/30 = 1$, so $Y = X$.',
                'Substitute: $30X + 30X = 60X = 1200$, so $X = 20$ and $Y = 20$.',
                'So the demand curve for X passes through $(15, 40)$ and $(20, 30)$ — ₹40 and ₹30 per unit.',
                'Check with the shortcut $X = M/(2P_X)$: $1200/80 = 15$ and $1200/60 = 20$ ✓.',
              ],
              answer: 'X = 20, Y = 20; the demand points are (15, ₹40) and (20, ₹30).',
            },
            {
              q: 'For the standing consumer, say with a reason whether each event shifts the food demand curve F = 500/PF or moves the consumer along it: (i) PF falls from ₹50 to ₹40; (ii) income rises to ₹1,200; (iii) PE rises to ₹60.',
              solution: [
                'Split the three events. (i) A fall in the good\'s own price is a movement along the curve: $F$ rises from $10$ to $12.5$.',
                '(ii) A change in income shifts the curve to $F = 600/P_F$; at $₹50$ the quantity rises from $10$ to $12$.',
                '(iii) For $U = F \\cdot E$ the food demand contains no $P_E$ term, so the curve for food is unchanged — though $E$ falls to $1000/120 \\approx 8.33$ units.',
                'Hence only (ii) shifts the curve; (i) slides along it; (iii) leaves it in place.',
              ],
              answer: '(i) movement along the curve; (ii) outward shift to F = 600/PF; (iii) no change in the food curve.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-corner-honesty',
  number: '2.3',
  title: 'Corner Honesty',
  concepts: [
    'corner solution',
    'interior optimum',
    'perfect substitutes',
    'Kuhn–Tucker inequality',
    'knife-edge case',
    'demand discontinuity',
    'Cobb-Douglas interior demand',
  ],
  objectives: [
    'State exactly when the tangency condition $MRS = P_F/P_E$ is valid and when it relaxes to an inequality',
    'Decide between interior and corner optima for linear and Cobb-Douglas utilities by comparing utility at candidate bundles',
    'Check the Kuhn–Tucker inequality at a boundary bundle and read it as the compensation the consumer would demand',
    'Explain why smooth convex preferences stay interior at any finite price while near-linear maps corner',
  ],
  prerequisites: ['micro-the-tangency-derived'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 2.1 derived the tangency optimum of the standing example $U = F \\cdot E$ — income ₹1,000, food at ₹100 a basket, outings at ₹50: five baskets, ten outings. Lesson 2.2 slid the price line and read off the demand curve. Both lessons leaned on one assumption — that the consumer buys positive amounts of both goods. That assumption is the fine print on the tangency condition, and this lesson reads it. When the optimum sits on an axis, the equality $MRS = P_F/P_E$ turns into an inequality, the optimum is called a **corner**, and skipping the check is the classic slip.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Tangency Fine Print',
      text: 'At an **interior** optimum — both goods bought in positive amounts — the indifference curve is tangent to the budget line: $MRS = P_F/P_E$. At a **corner** optimum the equality relaxes to an inequality: at $F^* = 0$ we get $MRS \\le P_F/P_E$; at $E^* = 0$ we get $MRS \\ge P_F/P_E$. Tangency is a test to run, not a property that every optimum has.',
    },
    {
      kind: 'heading',
      text: 'The Fine Print On The Tangency Condition',
    },
    {
      kind: 'para',
      text: 'An optimum is **interior** when the consumer buys positive amounts of both goods, so the bundle sits strictly inside the budget segment. Lesson 2.1 built the tangency argument exactly there: at an interior optimum the rate the consumer is willing to swap E for F must equal the rate the market demands, $MRS = P_F/P_E$. If they differed, she could slide a little along the budget line to a higher indifference curve, so the point could not be best. That argument hides a premise: she must be able to slide in **both** directions.',
    },
    {
      kind: 'para',
      text: 'The premise fails at the edge of the feasible set. Quantities cannot go negative — $F \\ge 0$ and $E \\ge 0$ are always there — so once she has slid all the way to the E axis she cannot slide further in that direction. At such a boundary bundle the market rate and her willingness to trade need not match. She declines every affordable move away from the axis: the first unit of the missing good is worth less than it costs. The equality therefore relaxes to an inequality, and the bundle is called a corner.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Corner Solution',
      text: 'A bundle is said to be a **corner solution** if it is optimal and contains none of at least one good. Thus, at a corner, $F^* = 0$ or $E^* = 0$, and the bundle sits on an axis of the budget set rather than in its interior.',
    },
    {
      kind: 'para',
      text: 'For example, with straight-line preferences corners come in three shapes:',
    },
    {
      kind: 'list',
      items: [
        '(i) all of one good: the whole budget goes to E, as with $U = F + E$ whenever $P_F > P_E$;',
        '(ii) all of the other: the mirror corner on the F axis whenever $P_F < P_E$;',
        '(iii) all of everything on the line: the knife-edge at $P_F = P_E$, where every affordable bundle ties.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Interior optimum',
          def: 'An optimal bundle at which the consumer buys strictly positive amounts of every good, so the tangency condition holds with equality.',
        },
        {
          term: 'Corner solution',
          def: 'An optimal bundle at which the consumer buys none of at least one good; the tangency equality relaxes to an inequality at the axis.',
        },
        {
          term: 'Boundary bundle',
          def: 'A bundle with at least one coordinate equal to zero, on an axis of the budget set rather than in its interior.',
        },
        {
          term: 'Non-negativity constraint',
          def: 'The restriction $F \\ge 0$ and $E \\ge 0$: quantities cannot be negative, which is what makes corners possible.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Worked Case 1: Perfect Substitutes Run To The Corner',
    },
    {
      kind: 'para',
      text: 'Worked case 1 keeps the budget of the standing example — income ₹1,000, $P_F = 100$, $P_E = 50$ — and swaps the preference map for the flattest possible one: perfect substitutes, $U = F + E$. One basket always stands in for exactly one outing, so the MRS is pinned at 1 and the indifference curves are straight parallel lines of slope −1. The tangency test demands a bundle where $1 = P_F/P_E = 2$. No such bundle exists: the test fails at every interior point — the first signal that the optimum is not interior.',
    },
    {
      kind: 'para',
      text: 'The figure below shows why. The budget line runs from (0, 20) to (10, 0) with slope −2; every indifference line has slope −1. The line of slope −1 through the corner A = (0, 20) climbs above the budget line and stays there, so no affordable bundle to the right of A reaches the U = 20 level. The utility comparison at the two candidates settles it: the corner A delivers $0 + 20 = 20$, the interior candidate B = (5, 10) only $5 + 10 = 15$, and the all-food corner C = (10, 0) only 10.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 1 — Perfect substitutes with income ₹1,000, PF = ₹100, PE = ₹50. The budget line (green, slope −2) is steeper than every indifference line (teal, slope −1), so the tangency test 1 = 2 fails at every interior bundle. The optimum is the corner A = (0, 20) with U = 20; the interior candidate B = (5, 10) manages only 15 and the all-food corner C = (10, 0) only 10. Notice the U = 20 line through A stays above the budget line for every F > 0 — no affordable bundle reaches it.',
      svg: '<svg viewBox="0 0 700 480" width="100%" role="img" aria-label="Perfect substitutes corner optimum diagram"><rect x="0" y="0" width="700" height="480" fill="#ffffff"/><line x1="340" y1="200" x2="340" y2="400" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="80" y1="260" x2="340" y2="260" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="80" y1="400" x2="648" y2="400" stroke="#1e293b" stroke-width="2"/><polygon points="656,400 644,395 644,405" fill="#1e293b"/><line x1="80" y1="400" x2="80" y2="58" stroke="#1e293b" stroke-width="2"/><polygon points="80,50 75,62 85,62" fill="#1e293b"/><line x1="80" y1="120" x2="600" y2="400" stroke="#2563eb" stroke-width="3"/><line x1="80" y1="120" x2="660" y2="276" stroke="#334155" stroke-width="2.5"/><line x1="80" y1="190" x2="660" y2="346" stroke="#334155" stroke-width="2.5"/><text x="112" y="90" font-size="12" fill="#1e293b">Indifference lines: slope −1, so MRS = 1</text><text x="112" y="108" font-size="12" fill="#1e293b">Budget: slope −2, so PF/PE = 2</text><text x="300" y="160" font-size="12.5" fill="#334155" transform="rotate(16.26 300 160)">U = 20 (slope −1)</text><text x="630" y="316" font-size="12.5" fill="#334155" text-anchor="end">U = 15</text><text x="360" y="305" font-size="12.5" fill="#1e293b" transform="rotate(28.3 360 305)">Budget (slope −2)</text><circle cx="80" cy="120" r="9" fill="none" stroke="#dc2626" stroke-width="1.6"/><circle cx="80" cy="120" r="4.5" fill="#dc2626"/><text x="92" y="112" font-size="12.5" fill="#dc2626">A</text><circle cx="340" cy="260" r="4.5" fill="#7c3aed"/><text x="352" y="254" font-size="12.5" fill="#7c3aed">B</text><circle cx="600" cy="400" r="4.5" fill="#7c3aed"/><text x="612" y="391" font-size="12.5" fill="#7c3aed">C</text><text x="68" y="124" font-size="11.5" fill="#1e293b" text-anchor="end">20</text><text x="68" y="264" font-size="11.5" fill="#1e293b" text-anchor="end">10</text><text x="68" y="418" font-size="11.5" fill="#1e293b" text-anchor="end">0</text><text x="340" y="418" font-size="11.5" fill="#1e293b" text-anchor="middle">5</text><text x="600" y="418" font-size="11.5" fill="#1e293b" text-anchor="middle">10</text><text x="340" y="444" font-size="12.5" fill="#1e293b" text-anchor="middle">F (food baskets, ₹100 each)</text><text x="34" y="260" font-size="12.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 34 260)">E (outings, ₹50 each)</text><rect x="472" y="56" width="222" height="140" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><text x="583" y="78" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle">Utility check: U = F + E</text><text x="484" y="100" font-size="11.5" fill="#1e293b">A (0, 20): U = 20 — corner wins</text><text x="484" y="122" font-size="11.5" fill="#1e293b">B (5, 10): U = 15</text><text x="484" y="144" font-size="11.5" fill="#1e293b">C (10, 0): U = 10</text><text x="484" y="166" font-size="11.5" fill="#1e293b">Tangency test: 1 ≠ 2 everywhere</text></svg>',
    },
    {
      kind: 'example',
      title: 'Locate the optimum for U = F + E with income ₹1,000, PF = ₹100, PE = ₹50',
      steps: [
        'Set up the test: tangency needs $MRS = P_F/P_E$, here $1 = 2$ — impossible, since the MRS is 1 at every bundle.',
        'So, compare candidates on the budget line $100F + 50E = 1000$.',
        'Corner A, all outings: $(0, 20)$ gives $U = 0 + 20 = 20$.',
        'Interior candidate B, an even split: $(5, 10)$ gives $U = 5 + 10 = 15$.',
        'Corner C, all food: $(10, 0)$ gives $U = 10$.',
        'Hence the corner A wins with $U^* = 20$ — she buys only the cheaper good per unit of service.',
      ],
      answer: 'The optimum is the corner $F^* = 0$, $E^* = M/P_E = 20$, with $U^* = 20$.',
    },
    {
      kind: 'derivation',
      title: 'Why Linear Utility Always Corners',
      statement:
        'For $U = F + E$ on the budget $P_F F + P_E E = M$, utility along the budget line is linear in F, so its maximum sits at an endpoint, never at an interior tangency.',
      steps: [
        {
          label: 'Solve the budget for E',
          formula: 'E = \\frac{M - P_F F}{P_E}',
          explanation: 'Every affordable bundle is pinned down by the amount F of food chosen.',
        },
        {
          label: 'Substitute into utility',
          formula: 'U(F) = F + \\frac{M - P_F F}{P_E} = \\frac{M}{P_E} + F\\left(1 - \\frac{P_F}{P_E}\\right)',
          explanation: 'Utility becomes linear in F with slope $1 - P_F/P_E$.',
        },
        {
          label: 'Read the slope',
          formula: '\\frac{dU}{dF} = 1 - \\frac{P_F}{P_E}',
          explanation: 'The slope never changes, so a linear objective on a segment peaks at an endpoint, not at an interior tangency.',
        },
        {
          label: 'Locate the endpoint',
          formula: 'P_F > P_E \\Rightarrow F^* = 0; \\quad P_F < P_E \\Rightarrow F^* = \\frac{M}{P_F}',
          explanation: 'A negative slope slides her to F = 0; a positive slope slides her to F = M/P_F; a zero slope is the knife-edge.',
        },
      ],
      result:
        'With $P_F = 100 > 50 = P_E$ the slope is $1 - 2 = -1 < 0$, so $F^* = 0$ and $E^* = M/P_E = 20$: the corner is forced by linearity, not by bad luck.',
    },
    {
      kind: 'para',
      text: 'Now let the prices move. If food becomes cheaper than outings, the corner flips to the other axis; if the prices tie exactly, the whole budget line becomes indifferent. The table collects the three regimes.',
    },
    {
      kind: 'table',
      caption: 'The three price regimes for U = F + E (M = ₹1,000, PE = ₹50)',
      head: ['PF', 'PF/PE', 'MRS', 'Best bundle', 'Utility', 'Verdict'],
      rows: [
        ['₹100', '2', '1', '(0, 20) — all E', '20', 'corner'],
        ['₹40', '0.8', '1', '(25, 0) — all F', '25', 'corner, other axis'],
        ['₹50', '1', '1', 'any bundle on the line', '20', 'knife-edge'],
      ],
    },
    {
      kind: 'example',
      title: 'Same consumer, new prices: PF = ₹40 and then PF = ₹50',
      steps: [
        'Take $P_F = 40$ first: utility along the budget is $U(F) = 20 + F(1 - 40/50) = 20 + 0.2F$, which rises in F.',
        'So, spend everything on food: $F^* = 1000/40 = 25$, $E^* = 0$, and $U^* = 25$ — the corner has flipped to the other axis.',
        'Now, take $P_F = 50$: $U(F) = 20 + F(1 - 50/50) = 20$, the same at every affordable bundle.',
        'Hence every bundle on the line $F + E = 20$ is optimal — the knife-edge.',
      ],
      answer:
        'At PF = ₹40: F* = 25, E* = 0, U* = 25. At PF = ₹50: any bundle on the budget line, U* = 20.',
    },
    {
      kind: 'para',
      text: 'The demand side inherits the violence. Lesson 2.2 traced a smooth demand curve for the Cobb-Douglas consumer; for the perfect-substitutes consumer the demand for F is a step: $F^* = 0$ whenever $P_F > 50$, anything from 0 to 20 at exactly ₹50, and the whole budget $M/P_F$ below that. As $P_F$ rises through ₹50 the quantity jumps from just above 20 to exactly 0 — a **discontinuity**, with effectively infinite elasticity at the switch point.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Corners Come From The Map, Not The Wallet',
      text: 'The same prices — ₹100 against ₹50 — that corner the perfect-substitutes consumer leave the Cobb-Douglas consumer of Lesson 2.1 buying both goods. What decides is the shape of the map: a near-linear map pins the MRS in a narrow range, and a very unequal price ratio can step outside it; a smooth convex map lets the MRS sweep the whole positive range and always meet the price ratio.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Perfect substitutes',
          def: 'Goods the consumer values at a constant rate, as in $U = aF + bE$: indifference curves are straight lines with a constant MRS.',
        },
        {
          term: 'Knife-edge case',
          def: 'The boundary situation in which the MRS equals the price ratio everywhere along the budget line, so every affordable bundle is optimal.',
        },
        {
          term: 'Demand discontinuity',
          def: 'The jump in demanded quantity when a corner switches sides: perfect-substitute demand leaps from the whole budget to zero as the price crosses the rival price.',
        },
        {
          term: 'Tangency test',
          def: 'The attempt to solve $MRS = P_F/P_E$; its failure at every interior bundle is the signal that the optimum is a corner.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Worked Case 2: A Corner That Refuses To Happen',
    },
    {
      kind: 'para',
      text: 'Worked case 2 runs the experiment in reverse. Intuition says very unequal prices should force a corner — food at ₹800 a basket against outings at ₹50 sounds prohibitive — so take the standing Cobb-Douglas $U = F \\cdot E$ and push the price of food up until the tangency breaks. It never does.',
    },
    {
      kind: 'example',
      title: 'Does the standing Cobb-Douglas corner as food gets dearer? Test PF = ₹400, ₹800, ₹2,000',
      steps: [
        'Take the interior demand: $F^* = M/(2P_F)$ and $E^* = M/(2P_E) = 10$ throughout, because Cobb-Douglas always sends half the budget to each good.',
        'At $P_F = 400$: $F^* = 1000/800 = 1.25$; check the budget: $400(1.25) + 50(10) = 500 + 500 = 1000$ — interior.',
        'At $P_F = 800$: $F^* = 1000/1600 = 0.625$, again with $E^* = 10$ and the budget splitting evenly — still interior.',
        'At $P_F = 2000$: $F^* = 1000/4000 = 0.25$ — smaller, but strictly positive.',
        'Hence the family never corners: $F^* = M/(2P_F) > 0$ at every finite price, approaching zero only as $P_F$ grows without bound.',
      ],
      answer:
        'No corner ever binds: the optimum stays interior at (1.25, 10), (0.625, 10) and (0.25, 10) respectively.',
    },
    {
      kind: 'para',
      text: 'The pattern is clear: as $P_F$ rises the food basket shrinks — 1.25, then 0.625, then 0.25 — but never vanishes. The reason lives in the map, not the arithmetic.',
    },
    {
      kind: 'derivation',
      title: 'Cobb-Douglas Never Corners',
      statement:
        'For $U = F \\cdot E$, the tangency equation always has a solution with both quantities positive, at any finite prices.',
      steps: [
        {
          label: 'Write the MRS along the budget',
          formula: 'MRS = \\frac{E}{F} = \\frac{(M - P_F F)/P_E}{F}',
          explanation: 'Move along the budget line and watch the MRS vary with F.',
        },
        {
          label: 'Take the two ends',
          formula: 'F \\to 0^+: MRS \\to \\infty; \\quad F \\to \\frac{M}{P_F}: MRS \\to 0',
          explanation: 'Near the E axis the indifference curve turns vertical; near the F axis it turns flat.',
        },
        {
          label: 'Cross the price ratio',
          formula: '\\frac{E}{F} = \\frac{P_F}{P_E}',
          explanation:
            'The MRS falls continuously from infinity to zero, so it crosses any finite price ratio exactly once — an interior tangency always exists.',
        },
      ],
      result:
        'Hence $F^* = M/(2P_F) > 0$ for every finite $P_F$: as food grows dearer the basket shrinks toward zero but never reaches it.',
    },
    {
      kind: 'para',
      text: 'That is the honest statement: **smooth, strictly convex preferences give interior optima**. The Cobb-Douglas indifference curves are hyperbolas that approach both axes without ever touching them, and their MRS sweeps every value from infinity down to zero, so any finite price ratio is met somewhere inside the budget segment. Corners come from near-linearity in the map: a nearly linear utility pins the MRS in a narrow range, and a price ratio outside that range dumps the consumer onto an axis. Very unequal prices corner the near-linear consumer; they merely slim the Cobb-Douglas one.',
    },
    {
      kind: 'heading',
      text: 'The Kuhn–Tucker Reading In Words',
    },
    {
      kind: 'para',
      text: 'Return to the corner A = (0, 20) of case 1 and ask the smallest question: would she take one basket of food? One basket delivers utility equal to one outing — the MRS is 1 — which at $P_E = 50$ rupees is worth ₹50. The market demands ₹100 for it — two outings. The first basket is worth half of what it costs, so she declines it — and to make her accept it you would have to pay her about ₹50. That is the Kuhn–Tucker reading in words: at a corner the consumer would need to be **paid** to take the first unit of the good she buys none of.',
    },
    {
      kind: 'equation',
      latex:
        '\\text{interior optimum: } MRS = \\frac{P_F}{P_E} \\qquad \\text{corner on the } F = 0 \\text{ axis: } MRS \\le \\frac{P_F}{P_E}',
      note: 'The equality holds only when both goods are bought; the inequality is the fine print at the axis.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the reading. At the axis point A the indifference line leaves with slope −1, the budget line with slope −2: her willingness to trade (one outing per basket) sits below the market requirement (two outings per basket), and the gap between the slopes is exactly the ₹50 compensation she would demand. Because the indifference line stays above the budget line for every $F > 0$, no affordable move to the right matches U = 20, and the corner stands.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 2 — The Kuhn–Tucker reading at the corner A = (0, 20). The indifference line (teal) leaves the axis with slope −1 — one outing per basket — while the budget line (green) leaves with slope −2 — two outings per basket. Since MRS = 1 < 2 = PF/PE, the first basket of food is worth ₹50 but costs ₹100, so the consumer would need to be paid to take it. The U = 20 line stays out of reach for every F > 0, so the corner is confirmed.',
      svg: '<svg viewBox="0 0 720 500" width="100%" role="img" aria-label="Kuhn-Tucker inequality at the corner bundle"><rect x="0" y="0" width="720" height="500" fill="#ffffff"/><line x1="100" y1="420" x2="612" y2="420" stroke="#1e293b" stroke-width="2"/><polygon points="624,420 612,415 612,425" fill="#1e293b"/><line x1="100" y1="420" x2="100" y2="64" stroke="#1e293b" stroke-width="2"/><polygon points="100,52 95,64 105,64" fill="#1e293b"/><polygon points="100,140 460,245 460,350" fill="#e2e8f0" opacity="0.55"/><line x1="100" y1="140" x2="580" y2="420" stroke="#2563eb" stroke-width="3"/><line x1="100" y1="140" x2="460" y2="245" stroke="#334155" stroke-width="2.5"/><circle cx="100" cy="140" r="9" fill="none" stroke="#dc2626" stroke-width="1.6"/><circle cx="100" cy="140" r="4.5" fill="#dc2626"/><text x="112" y="116" font-size="12.5" fill="#dc2626">A (0, 20): the optimum</text><text x="176" y="138" font-size="12.5" fill="#334155" transform="rotate(16.26 176 138)">MRS = 1 — one E per F</text><text x="176" y="216" font-size="12.5" fill="#1e293b" transform="rotate(30.27 176 216)">PF/PE = 2 — two E per F</text><text x="468" y="249" font-size="12.5" fill="#334155">U = 20</text><text x="350" y="256" font-size="12" fill="#64748b" text-anchor="middle">U = 20 out of reach</text><rect x="170" y="330" width="240" height="78" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><text x="182" y="350" font-size="12.5" font-weight="600" fill="#1e293b">The reading at A:</text><text x="182" y="368" font-size="11.5" fill="#1e293b">MRS = 1 ≤ PF/PE = 2</text><text x="182" y="384" font-size="11.5" fill="#1e293b">first F worth ₹50, costs ₹100</text><text x="182" y="400" font-size="11.5" fill="#1e293b">she must be paid to take it</text><text x="88" y="144" font-size="11.5" fill="#1e293b" text-anchor="end">20</text><text x="88" y="284" font-size="11.5" fill="#1e293b" text-anchor="end">10</text><text x="88" y="424" font-size="11.5" fill="#1e293b" text-anchor="end">0</text><text x="340" y="438" font-size="11.5" fill="#1e293b" text-anchor="middle">5</text><text x="580" y="438" font-size="11.5" fill="#1e293b" text-anchor="middle">10</text><text x="340" y="466" font-size="12.5" fill="#1e293b" text-anchor="middle">F (food baskets)</text><text x="36" y="270" font-size="12.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 36 270)">E (outings, ₹50 each)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Checking the inequality is now a one-line ritual. At the all-outings corner of case 1, $MRS = 1 \\le 2 = P_F/P_E$ — confirmed. Flip the prices to $P_F = 40$ and the optimum moves to the all-food corner (25, 0), where the reading reverses: $MRS = 1 \\ge 0.8 = P_F/P_E$. In words, she values the first outing at one basket while the market wants 1.25, so she buys none. Each corner satisfies its own inequality — that is the test.',
    },
    {
      kind: 'derivation',
      title: 'The Inequality A Corner Obeys',
      statement:
        'At a candidate corner with $F = 0$, compare what the first unit of F is worth with what it costs.',
      steps: [
        {
          label: 'Value the first unit',
          formula: '\\text{worth} = MRS \\text{ units of E}',
          explanation:
            'She would give up MRS units of E for one unit of F — the meaning of the MRS.',
        },
        {
          label: 'Price the first unit',
          formula: '\\text{cost} = \\frac{P_F}{P_E} \\text{ units of E}',
          explanation: 'Buying one F means giving up $P_F/P_E$ units of E at the market rate.',
        },
        {
          label: 'Compare',
          formula: 'MRS < \\frac{P_F}{P_E} \\Rightarrow F^* = 0',
          explanation:
            'If the first unit is worth less than it costs, she stays at the axis — and would need to be paid to take it.',
        },
      ],
      result:
        'The corner condition is the inequality $MRS \\le P_F/P_E$ at $F^* = 0$; equality is the knife-edge, where she is exactly indifferent to the first unit.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kuhn, Tucker — And Karush',
      text: 'The inequality conditions for optima on a boundary were published by Harold Kuhn and Albert Tucker in the proceedings of a 1950 Princeton conference, printed in 1951. William Karush had already found them in a 1939 thesis, which is why the result often carries all three names. For the smooth, concave problems of this course the conditions are both necessary and sufficient.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Kuhn–Tucker condition',
          def: 'The inequality form of the marginal condition valid at a boundary optimum: at $F^* = 0$, $MRS \\le P_F/P_E$.',
        },
        {
          term: 'Marginal utility per rupee',
          def: 'The extra utility from spending one more rupee on a good, $MU/P$; the corner rule compares these across goods.',
        },
        {
          term: 'Compensation reading',
          def: 'The reading of the Kuhn–Tucker gap as the payment the consumer would need to accept the first unit of the good she buys none of.',
        },
        {
          term: 'Interior demand (Cobb-Douglas)',
          def: 'For $U = F \\cdot E$, the demands $F^* = M/(2P_F)$ and $E^* = M/(2P_E)$, which stay positive at any finite prices.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Honesty Checklist',
    },
    {
      kind: 'para',
      text: 'Why spend a whole lesson on fine print? Because assuming interior solutions without checking is the classic slip, and examiners know it. A utility like $U = F + E$ handed to a mechanical solver produces a false tangency "solved" as $P_F = P_E$, or worse, a negative quantity smuggled in as if quantities could go below zero. The five-step ritual below catches every case in this family.',
    },
    {
      kind: 'list',
      items: [
        'Write the budget line with the non-negativity constraints $F \\ge 0$ and $E \\ge 0$ — the feasible set is a segment, not an endless line.',
        'Attempt the tangency: solve $MRS = P_F/P_E$ and check that both quantities come out positive.',
        'If the MRS is constant or pinned in a narrow range, test the two corners directly: compare $U$ at $(M/P_F, 0)$ and at $(0, M/P_E)$.',
        'At the winning corner, confirm the Kuhn–Tucker inequality: $MRS \\le P_F/P_E$ at $F^* = 0$, or the reverse inequality at $E^* = 0$.',
        'If the MRS ties with the price ratio everywhere, report the whole budget line — the knife-edge — rather than a single bundle.',
      ],
      ordered: true,
      marker: 'decimal',
    },
    {
      kind: 'para',
      text: 'The ritual also pays off beyond exams. Real corners are everywhere: a household that buys no car because the first one is not worth its price, a commuter who never takes the bus, a firm that hires no workers at a high wage. In each case the economics is the same inequality — the marginal benefit of the first unit below its price — and tangency is the special case, not the rule.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Corner Traps In Exams',
      text: 'Exam-style papers deliberately set perfect-substitute and near-linear utilities where the tangency equation has no solution, to catch solvers who differentiate mechanically. The safe ritual: write the non-negativity constraints, attempt the tangency, and if it fails compare utility at the corners — then state the Kuhn–Tucker inequality to confirm the winner.',
    },
    {
      kind: 'formula',
      name: 'Corner rule for perfect substitutes',
      latex:
        'F^* = \\frac{M}{P_F} \\text{ if } \\frac{MU_F}{P_F} > \\frac{MU_E}{P_E}, \\quad F^* = 0 \\text{ if } \\frac{MU_F}{P_F} < \\frac{MU_E}{P_E}',
      note: 'Linear utility: buy only the good with the higher marginal utility per rupee; a tie is the knife-edge.',
    },
    {
      kind: 'formula',
      name: 'Kuhn–Tucker corner condition',
      latex:
        'F^* = 0 \\Rightarrow MRS(0, E^*) \\le \\frac{P_F}{P_E}; \\quad E^* = 0 \\Rightarrow MRS(F^*, 0) \\ge \\frac{P_F}{P_E}',
      note: 'The inequality form of tangency at the axes; check it at any suspected corner.',
    },
    {
      kind: 'formula',
      name: 'Interior demand for U = F·E',
      latex: 'F^* = \\frac{M}{2P_F}, \\quad E^* = \\frac{M}{2P_E}',
      note: 'Positive at every finite price — smooth convex preferences never corner.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The tangency condition $MRS = P_F/P_E$ is guaranteed to hold at:',
          options: [
            'every optimal bundle, corner or interior',
            'interior optima only',
            'corner optima only',
            'no optimal bundle — it is only a first guess',
          ],
          answer: 1,
          explain:
            'Tangency needs both goods in positive amounts, so the consumer can marginally trade either way. At a corner the condition relaxes to an inequality: $MRS \\le P_F/P_E$ at $F^* = 0$. Option (a) ignores this fine print, (c) inverts it, and (d) understates it — at interior optima the equality genuinely holds.',
        },
        {
          q: 'With $U = F + E$, income ₹1,000, $P_E = 50$ and $P_F = 60$ rupees, the consumer buys:',
          options: [
            'only food: $F = 16.7$, $E = 0$',
            'only outings: $F = 0$, $E = 20$',
            'an interior tangency bundle',
            'nothing at all',
          ],
          answer: 1,
          explain:
            'The MRS is 1 everywhere while the price ratio is $60/50 = 1.2$, so no interior bundle passes the test and the better buy per rupee wins: a rupee buys $1/50$ of utility from E but only $1/60$ from F. All outings gives $U = 20$; all food gives $1000/60 \\approx 16.7$; hence (b).',
        },
        {
          q: 'At a corner optimum on the $F = 0$ axis, the Kuhn–Tucker condition reads:',
          options: ['$MRS > P_F/P_E$', '$MRS = P_F/P_E$', '$MRS \\le P_F/P_E$', '$MRS \\ge P_E/P_F$'],
          answer: 2,
          explain:
            'At $F = 0$ she cannot slide toward less food, so she stays put as long as the first unit of F is worth no more than it costs: $MRS \\le P_F/P_E$. Equality is the knife-edge; (a) would pull her into the interior, and (d) inverts the ratio.',
        },
        {
          q: 'For $U = F \\cdot E$ with income ₹1,000, $P_E = 50$, $P_F = 800$ rupees, the optimal bundle is:',
          options: [
            'a corner: $F = 0$, $E = 20$',
            'interior: $F = 0.625$, $E = 10$',
            'a corner: $F = 1.25$, $E = 0$',
            'the entire budget line',
          ],
          answer: 1,
          explain:
            'Cobb-Douglas demands are $F^* = M/(2P_F) = 0.625$ and $E^* = M/(2P_E) = 10$, both positive, and the budget checks: $800 \\times 0.625 + 50 \\times 10 = 500 + 500 = 1000$. Smooth convex preferences stay interior at any finite price — (a) and (c) are the corner traps this lesson teaches you to reject.',
        },
        {
          q: 'If $P_F$ falls to exactly $P_E$ under $U = F + E$, the optimum is:',
          options: ['all food', 'all outings', 'every bundle on the budget line', 'undefined — she cannot choose'],
          answer: 2,
          explain:
            'With $P_F = P_E$ the budget line and every indifference line share the same slope, so $U = F + E$ is constant along the budget — the whole line is optimal. Both corners deliver the same utility, so (a) and (b) are each only half right, and (d) mistakes multiplicity for failure.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the optimal bundle for $U = 2F + E$ when income is ₹600, $P_F = 60$ and $P_E = 30$ rupees.',
              solution: [
                'Take the MRS: $MU_F/MU_E = 2/1 = 2$, constant at every bundle.',
                'Compare with the price ratio $60/30 = 2$: the two are equal, so every bundle on the line satisfies the tangency equation.',
                'Check utility along the budget: $60F + 30E = 600$ gives $E = 20 - 2F$, so $U = 2F + E = 2F + 20 - 2F = 20$ at every affordable bundle.',
                'So, both corners and every interior point deliver the same utility — the knife-edge.',
              ],
              answer: 'Every bundle on the budget line is optimal — the knife-edge case, with U* = 20.',
            },
            {
              q: 'Find the optimal bundle for $U = F + 2E$ when income is ₹900, $P_F = 80$ and $P_E = 40$ rupees, and verify the Kuhn–Tucker inequality at it.',
              solution: [
                'Take the MRS: $MU_F/MU_E = 1/2 = 0.5$, constant.',
                'Compare with the price ratio $80/40 = 2$: since $0.5 < 2$, no interior bundle passes the tangency test, so try corners.',
                'Check the all-outings corner: $F = 0$, $E = 900/40 = 22.5$, giving $U = 45$.',
                'Check the all-food corner: $F = 900/80 = 11.25$, $E = 0$, giving $U = 11.25$.',
                'Now, verify the inequality at $(0, 22.5)$: $MRS = 0.5 \\le 2 = P_F/P_E$, which confirms the corner.',
              ],
              answer: 'The corner F* = 0, E* = 22.5, with U* = 45.',
            },
            {
              q: 'Find the optimal bundle for $U = 3F + E$ when income is ₹1,200, $P_F = 60$ and $P_E = 45$ rupees.',
              solution: [
                'Take the MRS: $MU_F/MU_E = 3/1 = 3$.',
                'Compare with the price ratio $60/45 = 4/3 \\approx 1.33$: since $3 > 4/3$, food is the better buy per rupee and the optimum corners on the food axis.',
                'Check the all-food corner: $F = 1200/60 = 20$, $E = 0$, giving $U = 60$.',
                'Check the all-outings corner: $E = 1200/45 \\approx 26.7$, giving $U \\approx 26.7$.',
                'Hence the corner on the food axis wins.',
              ],
              answer: 'F* = 20, E* = 0, with U* = 60.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'For $U = F + E$ with income ₹1,000 and $P_E = 50$ rupees, find the demand for F when $P_F = 25$, $50$ and $100$, and describe what happens as $P_F$ passes through ₹50.',
              solution: [
                'Take each price in turn and compare the MRS of 1 with the price ratio $P_F/50$.',
                'At $P_F = 25$: the ratio is $0.5 < 1$, so all food: $F = 1000/25 = 40$ and $U = 40$.',
                'At $P_F = 50$: the ratio equals the MRS, so every bundle on the line $F + E = 20$ is optimal — any F from 0 to 20.',
                'At $P_F = 100$: the ratio is $2 > 1$, so no food: $F = 0$ and $E = 20$.',
                'Hence the demand jumps from 40 to 0 as $P_F$ rises through ₹50 — a discontinuity, shown below.',
              ],
              answer:
                'F = 40 at PF = ₹25; any F from 0 to 20 at PF = ₹50; F = 0 at PF = ₹100 — the demand correspondence jumps at PF = ₹50.',
              figures: [
                {
                  caption:
                    'The demand correspondence for F under U = F + E with PE = ₹50 and income ₹1,000: F = 1000/PF below ₹50, any quantity from 0 to 20 at exactly ₹50, and F = 0 beyond — the quantity jumps from 20 to 0 as PF crosses ₹50.',
                  svg: '<svg viewBox="0 0 380 280" width="100%" role="img" aria-label="Demand jump for perfect substitutes"><rect x="0" y="0" width="380" height="280" fill="#ffffff"/><line x1="56" y1="232" x2="56" y2="54" stroke="#1e293b" stroke-width="2"/><polygon points="56,46 51,58 61,58" fill="#1e293b"/><line x1="56" y1="232" x2="352" y2="232" stroke="#1e293b" stroke-width="2"/><polygon points="362,232 350,227 350,237" fill="#1e293b"/><line x1="56" y1="150" x2="186" y2="150" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/><polyline points="121,68 134,96 147,115 160,130 173,141 186,150" fill="none" stroke="#dc2626" stroke-width="2.5"/><line x1="186" y1="150" x2="186" y2="228" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/><line x1="186" y1="228" x2="348" y2="228" stroke="#dc2626" stroke-width="2.2"/><circle cx="186" cy="150" r="4" fill="#dc2626"/><circle cx="186" cy="228" r="4" fill="#dc2626"/><text x="128" y="56" font-size="11.5" fill="#dc2626">F = 1000/PF for PF &lt; ₹50</text><text x="265" y="214" font-size="11.5" fill="#dc2626" text-anchor="middle">F = 0 while PF &gt; ₹50</text><text x="204" y="166" font-size="11" fill="#64748b" text-anchor="middle" transform="rotate(-90 204 166)">0 to 20 at PF = ₹50</text><text x="52" y="154" font-size="11.5" fill="#1e293b" text-anchor="end">F = 20</text><text x="121" y="246" font-size="11.5" fill="#1e293b" text-anchor="middle">25</text><text x="186" y="246" font-size="11.5" fill="#1e293b" text-anchor="middle">50</text><text x="316" y="246" font-size="11.5" fill="#1e293b" text-anchor="middle">100</text><text x="50" y="246" font-size="11.5" fill="#1e293b" text-anchor="end">0</text><text x="206" y="268" font-size="12" fill="#1e293b" text-anchor="middle">PF (₹ per basket)</text><text x="20" y="150" font-size="12" fill="#1e293b" text-anchor="middle" transform="rotate(-90 20 150)">F demanded</text></svg>',
                },
              ],
            },
            {
              q: 'A classmate claims that at $P_F = 500$ rupees the consumer of $U = F \\cdot E$ (income ₹1,000, $P_E = 50$) must be at a corner because food is far too expensive. Settle the claim.',
              solution: [
                'Take the Cobb-Douglas demands from the tangency: $F^* = M/(2P_F) = 1000/1000 = 1$ and $E^* = M/(2P_E) = 10$.',
                'Check the budget: $500(1) + 50(10) = 500 + 500 = 1000$ — affordable.',
                'Check the tangency: at $(1, 10)$ the MRS is $E/F = 10$, which equals the price ratio $500/50 = 10$ — the equality holds at an interior bundle.',
                'So, the claim confuses a small quantity with a zero quantity: smooth convex preferences stay interior at any finite price.',
              ],
              answer: 'The claim is false: the optimum is the interior bundle F* = 1, E* = 10.',
            },
            {
              q: 'Find the optimal bundle for $U = 4F + 2E$ when income is ₹240, $P_F = 30$ and $P_E = 20$ rupees, and confirm it with the marginal-utility-per-rupee test.',
              solution: [
                'Take the MRS: $MU_F/MU_E = 4/2 = 2$.',
                'Compare with the price ratio $30/20 = 1.5$: since $2 > 1.5$, the map is steeper than the market and the optimum corners on the food axis.',
                'Check the all-food corner: $F = 240/30 = 8$, $E = 0$, giving $U = 32$.',
                'Check the all-outings corner: $E = 240/20 = 12$, giving $U = 24$.',
                'Now, confirm per rupee: $MU_F/P_F = 4/30 \\approx 0.13$ beats $MU_E/P_E = 2/20 = 0.10$, so every rupee is better spent on food.',
              ],
              answer: 'F* = 8, E* = 0, with U* = 32.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-engel-classification',
  number: '2.4',
  title: 'The Engel Classification',
  concepts: [
    'Engel curve',
    'income-consumption curve',
    'normal good',
    'inferior good',
    'budget share rule',
    'luxury versus necessity',
    'Engel\'s law',
    'income shift of demand',
  ],
  objectives: [
    'Construct an Engel curve by solving the tangency at several incomes with prices fixed',
    'Classify a good as normal or inferior from the sign of its Engel slope',
    'Classify a normal good as luxury or necessity by the movement of its budget share',
    'State Engel\'s law and connect the aggregate fact to individual classifications',
    'Predict the direction of an income-induced shift of a demand curve',
  ],
  prerequisites: ['micro-demand-extracted'],
  blocks: [
    { kind: 'para', text: 'In lesson 2.2 we varied the price of food while holding income fixed at ₹1,000, and the optimum slid along the indifference map; projecting quantity against price produced the demand curve. Lesson 2.3 then read the corner fine print of that curve. This lesson runs the twin experiment. Both prices stay fixed at $P_F = ₹100$ and $P_E = ₹50$, income climbs through ₹500, ₹1,000, ₹1,500 and ₹2,000, and the optimum travels outward instead of sideways. The trace of quantity against income, drawn on its own pair of axes, is the **Engel curve**, and the classification it supports — normal or inferior, necessity or luxury — is one of the most durable ideas in demand theory.' },
    { kind: 'para', text: 'The standing example carries over unchanged: preferences $U = F \\cdot E$ over food and entertainment, tangency condition $E = 2F$, demand $F = M/200$. Only the experiment changes, so the arithmetic is already familiar from lesson 2.2; we can spend our attention on what the numbers mean.' },
    { kind: 'heading', text: 'The Income Path and the Engel Curve' },
    { kind: 'para', text: 'Fix the prices and raise the income. The budget line $100F + 50E = M$ keeps its slope — the price ratio $P_F/P_E = 2$ never moves — but its intercepts $M/100$ on the food axis and $M/50$ on the entertainment axis grow in step with $M$. Each richer budget line is therefore a parallel outward shift of the previous one, and each touches a higher indifference curve. The figure below shows three of these budget lines, at incomes of ₹500, ₹1,000 and ₹1,500, together with the indifference curves they select.' },
    { kind: 'para', text: 'The three tangency points are $T_1 = (2.5, 5)$, $T_2 = (5, 10)$ and $T_3 = (7.5, 15)$. Joining them to the origin traces the **income-consumption curve** — here exactly the ray $E = 2F$, because tangency pins the mix at every income. The income-consumption curve lives in commodity space, the space of the figure above. To build the Engel curve we keep only one coordinate: plot the food quantity of each tangency against the income that produced it, and four points line up on a single straight ray.' },
    { kind: 'figure', caption: 'Figure 1 — Tracking income instead of price. Prices fixed at ₹100 and ₹50, so the three budget lines (M = ₹500, ₹1,000, ₹1,500) are parallel; each touches a higher indifference curve (U = 12.5, 50, 112.5) at the tangency points T₁ (2.5, 5), T₂ (5, 10) and T₃ (7.5, 15). The ray through the tangencies is the income-consumption curve E = 2F.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 440" width="100%" style="height:auto" role="img" aria-label="Income tracking: three parallel budget lines at incomes 500, 1,000 and 1,500 rupees, tangency points on three indifference curves, joined by the income-consumption curve"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.45"><line x1="255" y1="50" x2="255" y2="350"/><line x1="420" y1="50" x2="420" y2="350"/><line x1="90" y1="150" x2="620" y2="150"/><line x1="90" y1="200" x2="620" y2="200"/><line x1="90" y1="250" x2="620" y2="250"/><line x1="90" y1="300" x2="620" y2="300"/></g><line x1="90" y1="350" x2="622" y2="350" stroke="#1e293b" stroke-width="2"/><polygon points="632,350 620,344.6 620,355.4" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="50" stroke="#1e293b" stroke-width="2"/><polygon points="90,40 84.6,52 95.4,52" fill="#1e293b"/><g stroke="#d97706" stroke-width="2.2"><line x1="90" y1="250" x2="255" y2="350"/><line x1="90" y1="150" x2="420" y2="350"/><line x1="90" y1="50" x2="585" y2="350"/></g><g stroke="#334155" stroke-width="1.8" fill="none"><polyline points="123,225 131.3,250 139.5,266.7 147.8,278.6 156,287.5 172.5,300 189,308.3 205.5,314.3 222,318.8 255,325 288,329.2"/><polyline points="162.6,122.7 172.5,150 189,183.3 205.5,207.1 222,225 255,250 288,266.7 354,287.5 420,300 486,308.3"/><polyline points="222,68.8 238.5,100 255,125 288,162.5 321,189.3 337.5,200 387,225 453,247.7 519,263.5 585,275"/></g><line x1="90" y1="350" x2="446" y2="134" stroke="#7c3aed" stroke-width="2.6"/><polygon points="446,134 438.7,143.1 434.5,136.3" fill="#7c3aed"/><g fill="#ffffff" stroke="#dc2626" stroke-width="2"><circle cx="172.5" cy="300" r="4.5"/><circle cx="255" cy="250" r="4.5"/><circle cx="337.5" cy="200" r="4.5"/></g><g font-family="sans-serif" font-size="11" fill="#d97706"><text x="98" y="42">M = ₹1,500</text><text x="96" y="142">M = ₹1,000</text><text x="96" y="242">M = ₹500</text></g><g font-family="sans-serif" font-size="10.5" fill="#334155"><text x="296" y="322">U = 12.5</text><text x="478" y="324">U = 50</text><text x="591" y="281">U = 112.5</text></g><g font-family="sans-serif" font-size="10.5" fill="#7c3aed"><text x="452" y="128">Income-consumption</text><text x="452" y="142">curve: E = 2F</text></g><g font-family="sans-serif" font-size="10.5" fill="#dc2626"><text x="190" y="335">T₁</text><text x="270" y="290">T₂</text><text x="355" y="240">T₃</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="90" y="366">0</text><text x="172.5" y="366">2.5</text><text x="255" y="366">5</text><text x="337.5" y="366">7.5</text><text x="420" y="366">10</text><text x="585" y="366">15</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="84" y="304">5</text><text x="84" y="254">10</text><text x="84" y="204">15</text><text x="84" y="154">20</text><text x="84" y="104">25</text><text x="84" y="54">30</text></g><text x="356" y="390" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Food F (units)</text><text x="28" y="200" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle" transform="rotate(-90 28 200)">Entertainment E (units)</text></svg>' },
    { kind: 'derivation', title: 'Demand as a Function of Income', statement: 'For the household with $U = F \\cdot E$ and prices fixed at ₹100 and ₹50, derive food demand as a function of income and show it is linear in $M$.', steps: [{ label: 'Set up the tangency', formula: '\\frac{E}{F} = \\frac{MU_F}{MU_E} = \\frac{P_F}{P_E} = \\frac{100}{50} = 2', explanation: 'Marginal utilities are $E$ for food and $F$ for entertainment, so the marginal rate of substitution is the ratio $E/F$; tangency equates it to the fixed price ratio.' }, { label: 'Solve the mix', formula: 'E = 2F', explanation: 'The tangency pins the ratio, not the level: at every income the consumer buys entertainment and food two to one.' }, { label: 'Substitute into the budget', formula: '100F + 50(2F) = M', explanation: 'With the mix known, the budget line fixes the level, because spending must exhaust income.' }, { label: 'Collect terms', formula: '200F = M \\quad\\Rightarrow\\quad F = \\frac{M}{200} = \\frac{M}{2P_F}', explanation: 'Food demand is income divided by twice the food price — a linear function of $M$ through the origin.' }], result: 'Thus, $F = \\frac{M}{2P_F}$ and likewise $E = \\frac{M}{2P_E}$: both Engel curves are straight rays from the origin, and the income-consumption curve is the ray $E = 2F$.' },
    { kind: 'equation', latex: 'F = \\frac{M}{2P_F}, \\qquad E = \\frac{M}{2P_E}', note: 'The standing household at any income: each demand is income divided by twice the own price, with prices ₹100 and ₹50.' },
    { kind: 'para', text: 'The table below evaluates the income path at the four incomes. Every ₹200 of extra income buys exactly one more unit of food, and every ₹100 buys one more unit of entertainment. The last column computes the **budget share** of food, which the third section of this lesson will put to work.' },
    { kind: 'table', caption: 'The income path for the standing example, prices fixed at ₹100 and ₹50', head: ['Income M (₹)', 'Food F = M/200', 'Entertainment E = 2F', 'Spending on food (₹)', 'Food share'], rows: [['500', '2.5', '5', '250', '0.50'], ['1,000', '5', '10', '500', '0.50'], ['1,500', '7.5', '15', '750', '0.50'], ['2,000', '10', '20', '1,000', '0.50']] },
    { kind: 'example', title: 'Compute the food tangency at an income of ₹1,500 and verify the budget.', steps: ['Setup: prices $P_F = ₹100$ and $P_E = ₹50$, preferences $U = F \\cdot E$, income $M = ₹1{,}500$.', 'Tangency: the mix condition is $E = 2F$.', 'Budget: $100F + 50E = 1{,}500$, and substituting the mix gives $100F + 100F = 1{,}500$.', 'So, $200F = 1{,}500$, hence $F = 7.5$ and $E = 15$.', 'Check: $100 \\times 7.5 + 50 \\times 15 = 750 + 750 = ₹1{,}500$, as required.', 'Hence the point $(M, F) = (1{,}500, 7.5)$ sits on the Engel curve, exactly midway between $(1{,}000, 5)$ and $(2{,}000, 10)$.'], answer: 'F = 7.5 units of food and E = 15 units of entertainment at M = ₹1,500.' },
    { kind: 'para', text: 'The Engel curve of food — quantity against income — is the straight ray $F = M/200$ plotted in the figure below. It is straight because the demand function itself is linear in $M$; it passes through the origin because a consumer with no money buys nothing. Nothing in the tangency machinery forced this: linearity is a gift of the preference family. Preferences whose income-consumption curve is a ray through the origin, so that budget shares never move, are called **homothetic**, and the Cobb-Douglas family is the leading example.' },
    { kind: 'figure', caption: 'Figure 2 — The Engel curve of food. The four computed points (₹500, 2.5), (₹1,000, 5), (₹1,500, 7.5) and (₹2,000, 10) lie on the straight ray F = M/200: the slope is positive, so food is normal, and the annotated budget share of food equals 0.5 at every point. The dashed red arc sketches what an inferior good\'s Engel curve would look like on these axes.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 440" width="100%" style="height:auto" role="img" aria-label="Engel curve of food: four points on a straight ray from the origin, with a falling dashed arc illustrating an inferior good"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.45"><line x1="222.5" y1="50" x2="222.5" y2="350"/><line x1="355" y1="50" x2="355" y2="350"/><line x1="487.5" y1="50" x2="487.5" y2="350"/><line x1="620" y1="50" x2="620" y2="350"/><line x1="90" y1="287.5" x2="620" y2="287.5"/><line x1="90" y1="225" x2="620" y2="225"/><line x1="90" y1="162.5" x2="620" y2="162.5"/><line x1="90" y1="100" x2="620" y2="100"/></g><line x1="90" y1="350" x2="622" y2="350" stroke="#1e293b" stroke-width="2"/><polygon points="632,350 620,344.6 620,355.4" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="50" stroke="#1e293b" stroke-width="2"/><polygon points="90,40 84.6,52 95.4,52" fill="#1e293b"/><path d="M 100 110 Q 170 128 260 175" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 5" fill="none"/><polygon points="260,175 248.3,173.4 252.1,166.4" fill="#dc2626"/><line x1="90" y1="350" x2="620" y2="100" stroke="#2563eb" stroke-width="2.4"/><g fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"><circle cx="222.5" cy="287.5" r="4.5"/><circle cx="355" cy="225" r="4.5"/><circle cx="487.5" cy="162.5" r="4.5"/><circle cx="620" cy="100" r="4.5"/></g><g font-family="sans-serif" font-size="11" fill="#1e293b"><text x="240" y="316">Engel curve of F:</text><text x="240" y="332">F = M/200, slope &gt; 0</text></g><g font-family="sans-serif" font-size="11" fill="#334155"><text x="96" y="336">s<tspan dy="2.5" font-size="8.5">F</tspan><tspan dy="-2.5"> = 0.5 at every point</tspan></text></g><g font-family="sans-serif" font-size="11" fill="#2563eb"><text x="400" y="120">normal:</text><text x="400" y="136">F rises with M</text></g><g font-family="sans-serif" font-size="11" fill="#dc2626"><text x="100" y="76">inferior good:</text><text x="100" y="92">quantity falls with M</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="90" y="366">0</text><text x="222.5" y="366">500</text><text x="355" y="366">1,000</text><text x="487.5" y="366">1,500</text><text x="620" y="366">2,000</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="84" y="291.5">2.5</text><text x="84" y="229">5</text><text x="84" y="166.5">7.5</text><text x="84" y="104">10</text></g><text x="355" y="390" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Income M (₹)</text><text x="26" y="195" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 195)">Quantity of food F (units)</text></svg>' },
    { kind: 'callout', tone: 'insight', title: 'Twin experiments, twin curves', text: 'The demand curve and the Engel curve are the same optimisation read along two different dials. The demand curve plots quantity against the good\'s own price with income fixed; the Engel curve plots quantity against income with prices fixed. Every point of a demand curve hides an assumed income, and every point of an Engel curve hides an assumed price vector — examiners love to swap the dials.' },
    { kind: 'terms', items: [{ term: 'Engel curve', def: 'A plot of a good\'s optimal quantity against the consumer\'s income, all prices held fixed; its slope classifies the good as normal or inferior over each income range.' }, { term: 'Income-consumption curve', def: 'The path of the utility-maximising bundle in commodity space as income rises with prices fixed; projecting one coordinate against income gives that good\'s Engel curve.' }, { term: 'Homothetic preferences', def: 'Preferences whose income-consumption curve is a ray through the origin, so budget shares stay constant as income grows; Cobb-Douglas tastes are the leading example.' }] },
    { kind: 'heading', text: 'Normal or Inferior: The Sign of the Engel Slope' },
    { kind: 'para', text: 'The first classification reads only the sign of the Engel curve\'s slope. Ask a single question: as income grows, does the chosen quantity of the good grow with it, shrink, or hold still? The answer sorts every good into one of two boxes at each income level, and the boxes have names every economist uses daily.' },
    { kind: 'para', text: 'The sign is a coarse instrument, and that is deliberate: it asks only whether the consumer moves toward the good or away from it as the budget grows, not how fast. The how-fast question belongs to the next section. First, the two boxes need formal definitions.' },
    { kind: 'callout', tone: 'definition', title: 'Normal and inferior goods', text: 'A good is said to be **normal** for a consumer over a range of income if its optimal quantity rises when income rises over that range, and **inferior** if the quantity falls. Thus, $\\frac{dF}{dM} > 0$ marks food normal for this household, and $\\frac{dF}{dM} < 0$ would mark it inferior, with prices held fixed.' },
    { kind: 'para', text: 'For example,' },
    { kind: 'list', ordered: true, marker: 'roman', items: ['The standing household has $\\frac{dF}{dM} = \\frac{1}{200} > 0$: food is normal, and so is entertainment with $\\frac{dE}{dM} = \\frac{1}{100} > 0$.', 'Doubling income from ₹500 to ₹1,000 doubles food from 2.5 to 5 units — a proportionate response, the signature of a normal good under homothetic tastes.', 'The label is local: a good can be normal across one income range and inferior across another, so always state the range you are classifying over.'] },
    { kind: 'para', text: 'The Cobb-Douglas family is always normal — worth saying plainly, because it means no example built from $U = F \\cdot E$ can ever display an inferior good. The derivation below shows why in one line of algebra; afterwards we leave the family to meet an inferior good honestly.' },
    { kind: 'derivation', title: 'Every Cobb-Douglas Good Is Normal', statement: 'For $U = F^a E^{1-a}$ with $0 < a < 1$, show that both demands rise with income at every income level.', steps: [{ label: 'Write the demands', formula: 'F = \\frac{aM}{P_F}, \\qquad E = \\frac{(1-a)M}{P_E}', explanation: 'Tangency gives each good a fixed fraction of income: the budget share of food is $a$ and of entertainment is $1-a$.' }, { label: 'Differentiate with respect to income', formula: '\\frac{dF}{dM} = \\frac{a}{P_F} > 0, \\qquad \\frac{dE}{dM} = \\frac{1-a}{P_E} > 0', explanation: 'Both slopes are strictly positive because $a$ lies strictly between zero and one.' }], result: 'Thus, every Cobb-Douglas good is normal, with a linear Engel curve through the origin; the standing example is the case $a = 0.5$.' },
    { kind: 'para', text: 'To meet an inferior good we leave smooth Cobb-Douglas tastes and enter a subsistence budget. A household buys a coarse grain at $P_B = ₹20$ per kilogram and rice at $P_R = ₹40$ per kilogram. We take its grain demand as given — an observed regularity of poor households, not something derived from a smooth utility function: $B = 14 - \\frac{M}{500}$ kilograms per month, valid for incomes between ₹2,000 and ₹5,000. Rice absorbs whatever budget remains, so every rupee is spent by construction and the numbers stay consistent.' },
    { kind: 'table', caption: 'A coarse-grain household: grain demand taken as given, rice the budget residual', head: ['Income M (₹)', 'Coarse grain B (kg)', 'Spending on B (₹)', 'Rice R (kg)', 'Grain share of M'], rows: [['2,000', '10', '200', '45', '0.100'], ['3,000', '8', '160', '71', '0.053'], ['4,000', '6', '120', '97', '0.030'], ['5,000', '4', '80', '123', '0.016']] },
    { kind: 'para', text: 'Every row exhausts the budget: at ₹3,000, for instance, $20 \\times 8 + 40 \\times 71 = 160 + 2{,}840 = ₹3{,}000$. The grain column falls as income rises — ten kilograms down to four — so $\\frac{dB}{dM} = -\\frac{1}{500} < 0$: the coarse grain is inferior. Rice is the normal twin, and the example below derives its demand from the residual.' },
    { kind: 'example', title: 'Derive the rice demand implied by the coarse-grain table and confirm rice is normal.', steps: ['Setup: rice spending is the budget left over after the grain, so $40R = M - 20B$.', 'Take the given grain demand $B = 14 - \\frac{M}{500}$ and substitute: $40R = M - 20\\left(14 - \\frac{M}{500}\\right)$.', 'So, $40R = M - 280 + \\frac{M}{25} = \\frac{26M}{25} - 280$.', 'Hence $R = \\frac{26M}{1{,}000} - 7 = \\frac{13M}{500} - 7$ kilograms per month.', 'Check at $M = ₹5{,}000$: $R = 130 - 7 = 123$ kilograms, matching the table.', 'Also, $\\frac{dR}{dM} = \\frac{13}{500} > 0$, so rice is normal while the grain is inferior.'], answer: 'R = 13M/500 - 7 kg, rising in income: rice is normal, the coarse grain inferior.' },
    { kind: 'callout', tone: 'warn', title: 'Inferior does not mean undesirable', text: 'An inferior good is still a good: at any given income the consumer prefers more of it to less. Inferiority records how demand responds to income — the grain loses ground because extra income is spent escaping it, not because anyone dislikes it. And the label is local: the same household may treat the grain as normal below ₹2,000, where the staple cannot yet be replaced.' },
    { kind: 'terms', items: [{ term: 'Normal good', def: 'A good whose optimal quantity rises with income over the range considered, prices unchanged; its Engel curve slopes upward over that range.' }, { term: 'Inferior good', def: 'A good whose optimal quantity falls as income rises over the range considered, prices unchanged; its Engel curve slopes downward there.' }] },
    { kind: 'heading', text: 'Necessity or Luxury: The Share Test' },
    { kind: 'para', text: 'Food and entertainment are both normal for the standing household, and by symmetry both keep exactly half the budget at every income — a very special arrangement. The second classification watches the **budget share**, the fraction of income spent on a good, and asks how that share moves as income grows. The share, not the quantity, is what separates luxuries from necessities.' },
    { kind: 'para', text: 'The rule is a benchmark against one. If the share rises with income, the good is a **luxury** — quantity grows faster than income, income elasticity above one. If the share falls while quantity still rises, the good is a **necessity** — elasticity between zero and one. If the share is exactly constant, the good sits on the border between the two, with income elasticity exactly one.' },
    { kind: 'formula', name: 'Budget share of a good', latex: 's_F = \\frac{P_F \\, F}{M}', note: 'Compute it at each income: the share, not the quantity, separates luxuries from necessities.' },
    { kind: 'derivation', title: 'Income Elasticity and the Share', statement: 'Show that a good\'s budget share is constant exactly when its income elasticity equals one.', steps: [{ label: 'Write the share', formula: 's_F = \\frac{P_F F}{M}', explanation: 'Prices are fixed along an Engel curve, so the share can only move through $F$ and $M$.' }, { label: 'Log-differentiate', formula: '\\frac{d \\ln s_F}{d \\ln M} = \\frac{d \\ln F}{d \\ln M} - 1', explanation: 'The price term vanishes, leaving the income elasticity of demand minus one.' }, { label: 'Name the elasticity', formula: '\\eta_F = \\frac{dF}{dM} \\cdot \\frac{M}{F}', explanation: 'This is the percentage rise in quantity per one percent rise in income.' }], result: 'Thus, $\\frac{d \\ln s_F}{d \\ln M} = \\eta_F - 1$: the share rises, holds or falls exactly as the income elasticity exceeds, equals or falls short of one. For $F = \\frac{M}{200}$, $\\eta_F = \\frac{1}{200} \\cdot \\frac{M}{M/200} = 1$ — the constant-share borderline.' },
    { kind: 'para', text: 'So for the standing household $s_F = \\frac{100 \\times M/200}{M} = 0.5$ at ₹500, ₹1,000, ₹1,500 and ₹2,000 alike: exactly half the budget goes to food at every income — neither luxury nor necessity, the borderline case. The figure below draws the share itself against income for three goods: our food, flat at exactly 0.5 with the four computed points dotted on the line; a luxury whose share climbs; and a necessity whose share slides.' },
    { kind: 'figure', caption: 'Figure 3 — The share test. For the U = F·E household the food share is the flat dashed line at exactly 0.5, dotted at the four computed incomes. A luxury\'s share rises with income; a necessity\'s share falls. Engel\'s law is the claim that real food behaves like the falling line.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 400" width="100%" style="height:auto" role="img" aria-label="Budget share of food against income: a flat dashed line at share 0.5, a rising luxury share curve and a falling necessity share curve"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.45"><line x1="207.5" y1="50" x2="207.5" y2="330"/><line x1="325" y1="50" x2="325" y2="330"/><line x1="442.5" y1="50" x2="442.5" y2="330"/><line x1="90" y1="260" x2="560" y2="260"/><line x1="90" y1="190" x2="560" y2="190"/><line x1="90" y1="120" x2="560" y2="120"/><line x1="90" y1="50" x2="560" y2="50"/></g><line x1="90" y1="330" x2="562" y2="330" stroke="#1e293b" stroke-width="2"/><polygon points="572,330 560,324.6 560,335.4" fill="#1e293b"/><line x1="90" y1="330" x2="90" y2="50" stroke="#1e293b" stroke-width="2"/><polygon points="90,40 84.6,52 95.4,52" fill="#1e293b"/><line x1="90" y1="155" x2="560" y2="155" stroke="#334155" stroke-width="2" stroke-dasharray="7 5"/><polyline points="90,137.5 207.5,120 325,102.5 442.5,85 560,67.5" stroke="#7c3aed" stroke-width="2.2" fill="none"/><polyline points="90,183 207.5,196.1 325,209.3 442.5,222.4 560,235.5" stroke="#d97706" stroke-width="2.2" fill="none"/><g fill="#334155"><circle cx="207.5" cy="155" r="3.5"/><circle cx="325" cy="155" r="3.5"/><circle cx="442.5" cy="155" r="3.5"/><circle cx="560" cy="155" r="3.5"/></g><g font-family="sans-serif" font-size="11"><text x="566" y="71.5" fill="#7c3aed">luxury: share rises</text><text x="566" y="159" fill="#334155">U = F·E: s<tspan dy="2.5" font-size="8.5">F</tspan><tspan dy="-2.5"> = 0.5</tspan></text><text x="566" y="239.5" fill="#d97706">necessity: share falls</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="90" y="354">0</text><text x="207.5" y="354">500</text><text x="325" y="354">1,000</text><text x="442.5" y="354">1,500</text><text x="560" y="354">2,000</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="84" y="334">0</text><text x="84" y="264">0.2</text><text x="84" y="194">0.4</text><text x="84" y="159">0.5</text><text x="84" y="124">0.6</text><text x="84" y="54">0.8</text></g><text x="325" y="382" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Income M (₹)</text><text x="26" y="190" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 190)">Budget share of food, s<tspan dy="2.5" font-size="8.5">F</tspan></text></svg>' },
    { kind: 'example', title: 'Compute the coarse grain\'s budget share at each income and describe the pattern.', steps: ['Setup: the share is $s_B = \\frac{20B}{M}$ with $B = 14 - \\frac{M}{500}$.', 'At $M = ₹2{,}000$: $B = 10$, so $s_B = \\frac{200}{2{,}000} = 0.10$.', 'At $M = ₹3{,}000$: $B = 8$, so $s_B = \\frac{160}{3{,}000} \\approx 0.053$.', 'At $M = ₹5{,}000$: $B = 4$, so $s_B = \\frac{80}{5{,}000} = 0.016$.', 'So, the share collapses from a tenth of the budget to less than a fiftieth as income grows.', 'Hence the grain is inferior in quantity and shrinking to a sliver of the budget — the staple is being left behind on both margins.'], answer: 'The share falls from 0.10 at ₹2,000 to 0.016 at ₹5,000: inferior in quantity, and a vanishing sliver of the budget.' },
    { kind: 'formula', name: 'Income elasticity of demand', latex: '\\eta_F = \\frac{dF}{dM} \\cdot \\frac{M}{F}', note: 'Negative for inferior goods; above one for luxuries; between zero and one for necessities.' },
    { kind: 'formula', name: 'Engel\'s law in share form', latex: '\\frac{d\\, s_{\\text{food}}}{d M} < 0', note: 'As income rises, the budget share of food falls — the aggregate regularity behind the individual classification.' },
    { kind: 'terms', items: [{ term: 'Budget share', def: 'The fraction of income spent on a good: price times quantity divided by income. Its movement with income separates luxuries from necessities.' }, { term: 'Luxury good', def: 'A normal good whose budget share rises with income; its income elasticity exceeds one, so spending on it outgrows income.' }, { term: 'Necessity good', def: 'A normal good whose budget share falls with income while quantity still rises; its income elasticity lies between zero and one.' }, { term: 'Income elasticity of demand', def: 'The percentage change in quantity demanded divided by the percentage change in income, prices fixed; its sign marks normal versus inferior.' }] },
    { kind: 'heading', text: 'Engel\'s Law: The Aggregate Fact' },
    { kind: 'para', text: 'The foundation book met Engel\'s law as a fact about household surveys: the richer the household, the smaller the share of its income spent on food. At the intermediate register the law can be restated with the machinery of this chapter: it is the claim that for most households food behaves as a necessity — quantity rising with income, share falling — so that averaging over households of rising income must produce a falling average food share.' },
    { kind: 'para', text: 'Our two households bracket the aggregate fact. The Cobb-Douglas household is the boundary case — its food share is pinned at 0.5 at every income, so it neither obeys nor violates the law; it sits exactly on the edge. The coarse-grain household obeys a strengthened version: not only does the staple\'s share fall, its quantity falls too. Real survey households sit between the poles: food quantity rises with income but less than in proportion, so the share drifts down — the pattern sketched in the illustrative table below.' },
    { kind: 'callout', tone: 'historical', title: 'Ernst Engel (1821–1896)', text: 'The law is named for the Prussian statistician Ernst Engel, who published a study of Belgian household budgets in 1857 and noticed the regularity that now carries his name. Students confuse him with Friedrich Engels of Manifesto fame — a different nineteenth-century German, with a different spelling and no share in the law. Engel\'s finding was empirical: tabulate budgets, and the food share falls as income rises.' },
    { kind: 'table', caption: 'An illustrative (constructed) pattern, not data from any single survey: food shares across monthly income classes', head: ['Monthly income class', 'Food budget share'], rows: [['₹5,000', '0.45'], ['₹15,000', '0.33'], ['₹40,000', '0.25'], ['₹1,00,000', '0.18']] },
    { kind: 'para', text: 'Read the table as a stack of Engel classifications: each row is a different household running its own constant-or-falling share, and the aggregate share falls across the rows because food is a necessity for most of them. Engel\'s law is thousands of individual classifications, added up.' },
    { kind: 'terms', items: [{ term: 'Engel\'s law', def: 'The empirical regularity that a household\'s food budget share falls as its income rises; stated by Ernst Engel from household survey data.' }] },
    { kind: 'heading', text: 'The Doorway: Income Shifts and the Next Chapter' },
    { kind: 'para', text: 'Chapter 1 drew the line between movements and shifts: an own-price change moves a consumer along a demand curve, while an income change shifts the entire curve. This lesson\'s classification supplies the direction. For a normal good, higher income shifts demand rightward — more demanded at every price; for an inferior good, higher income shifts it leftward. Our household\'s food is normal, so its demand curve shifts right whenever income rises.' },
    { kind: 'para', text: 'For the standing household the shift is exactly proportionate. The demand curve of food is $F = \\frac{M}{2P_F}$: income enters as a pure multiplier, so moving $M$ rescales the whole curve rather than bending it. The example below works one shift in numbers.' },
    { kind: 'example', title: 'Shift the food demand curve when income falls from ₹1,000 to ₹600.', steps: ['Setup: from the tangency $E = 2F$, the demand curve of food is $F = \\frac{M}{2P_F}$ with $P_E = ₹50$ fixed.', 'Before: at $M = ₹1{,}000$, $F = \\frac{500}{P_F}$, so at $P_F = ₹100$ the quantity is 5 units.', 'After: at $M = ₹600$, $F = \\frac{300}{P_F}$, so at $P_F = ₹100$ the quantity is 3 units.', 'So, at every price the new quantity is $\\frac{300}{500} = 0.6$ of the old — the whole curve scales toward the origin.', 'Hence a fall in income shifts a normal good\'s demand curve leftward, here from $F = 500/P_F$ to $F = 300/P_F$.'], answer: 'Leftward shift, from F = 500/P_F to F = 300/P_F; at a price of ₹100 the quantity falls from 5 units to 3.' },
    { kind: 'formula', name: 'Cobb-Douglas income demands', latex: 'F = \\frac{aM}{P_F}, \\qquad E = \\frac{(1-a)M}{P_E}', note: 'For Cobb-Douglas tastes each good takes a fixed budget share, so Engel curves are rays through the origin and every good is normal.' },
    { kind: 'para', text: 'Now the caution that sets up the next chapter. When a price changes, the consumer\'s real income changes with it — the same rupee budget buys less when food becomes dearer. Every observed price response therefore bundles two effects: a substitution effect as relative prices turn, and an income effect as purchasing power moves. For normal goods the two reinforce; for inferior goods they oppose. Splitting the bundle cleanly — the Slutsky decomposition — is the business of chapter 3, not of this lesson, so we stop at the doorway. What we can already carry through it is the classification: the Engel slope of this chapter is the sign of the income effect, waiting to be decomposed.' },
    { kind: 'callout', tone: 'exam', title: 'Exam pointers', text: 'UGC NET and competitive papers probe this lesson in three ways: reading a normal-or-inferior classification off an Engel curve or a demand table; computing a budget share and naming the elasticity range it implies; and stating Engel\'s law precisely — the share of food falls with income, not the absolute spending on it. The share-versus-level trap is the classic error, so read every option twice.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [{ q: 'For the household with $U = F \\cdot E$, $P_F = ₹100$ and $P_E = ₹50$, the Engel curve of food as income rises is:', options: ['A downward-sloping curve, because food is inferior', 'A straight line through the origin, $F = M/200$', 'A straight line starting at 2.5 units when $M = 0$', 'Backward-bending beyond $M = ₹1{,}000$'], answer: 1, explain: 'Tangency gives $F = \\frac{M}{2P_F} = \\frac{M}{200}$, linear in $M$ and zero at zero income, so the Engel curve is a ray through the origin. A downward slope would mark an inferior good, which the Cobb-Douglas family cannot produce. A curve starting at 2.5 units when $M = 0$ fails because zero income buys zero food. And $F = M/200$ never bends back at any income.' }, { q: 'The budget share of food for the same household equals:', options: ['0.25 at every income', '0.5 at ₹500 but rising with income', '0.5 at every income', '0.5 at ₹500 but falling with income'], answer: 2, explain: 'The share rule gives $s_F = \\frac{P_F F}{M} = \\frac{100 \\times M/200}{M} = 0.5$ at ₹500, ₹1,000, ₹1,500 and ₹2,000 alike — constant, so the rising and falling options fail. A share of 0.25 would require the Cobb-Douglas weight $a = 0.25$ instead of $a = 0.5$.' }, { q: 'The coarse-grain household has $B = 14 - M/500$ kg, $P_B = ₹20$ and $P_R = ₹40$. At $M = ₹4{,}000$ it buys:', options: ['6 kg of grain and 94 kg of rice', '8 kg of grain and 97 kg of rice', '6 kg of grain and 97 kg of rice', '4 kg of grain and 123 kg of rice'], answer: 2, explain: 'At ₹4,000 the grain demand is $14 - 8 = 6$ kg, costing ₹120 and leaving ₹3,880 for rice at ₹40, which is 97 kg. The 94 kg option leaves ₹120 unspent, since $20 \\times 6 + 40 \\times 94 = ₹3{,}880$. The 8 kg row belongs to ₹3,000, and the 4 kg row to ₹5,000.' }, { q: 'Engel\'s law, correctly stated, says that:', options: ['As household income rises, the absolute amount spent on food falls', 'As household income rises, the share of income spent on food falls', 'As household income rises, the quantity of food consumed falls', 'Every good\'s Engel curve slopes upward'], answer: 1, explain: 'The law concerns the budget share: it falls with income even though absolute food spending and food quantity typically rise, so the spending and quantity options confuse share with level. The upward-slope option fails because inferior goods have downward-sloping Engel curves.' }, { q: 'Income rises from ₹1,000 to ₹2,000 for the $U = F \\cdot E$ household, prices unchanged. The demand curve for food:', options: ['Shifts right, quantity doubling at every price', 'Shifts left, quantity halving at every price', 'Does not shift; the consumer moves along it', 'Becomes vertical at 10 units'], answer: 0, explain: 'Demand is $F = \\frac{M}{2P_F}$, so doubling $M$ doubles quantity at every price — the whole curve shifts outward, because income is a shifter and not the own price, so the movement-along option fails. A leftward shift would require an inferior good, and Cobb-Douglas goods are never inferior. A vertical curve has no basis in the tangency.' }] },
    { kind: 'exercises', title: 'Exercises', sets: [{ level: 'L2', questions: [{ q: 'For the standing household ($U = F \\cdot E$, $P_F = ₹100$, $P_E = ₹50$), construct the Engel curve of entertainment and evaluate it at $M = ₹600$ and $M = ₹1{,}800$.', solution: ['Setup: the tangency mix is $E = 2F$ and the budget is $100F + 50E = M$.', 'Substitute the mix into the budget: $100F + 100F = M$, so $F = M/200$ and $E = 2F = M/100$.', 'So, the Engel curve of entertainment is the ray $E = M/100$ through the origin.', 'At $M = ₹600$: $E = 6$ units, with $F = 3$.', 'At $M = ₹1{,}800$: $E = 18$ units, with $F = 9$.', 'Check the richer point: $100 \\times 9 + 50 \\times 18 = 900 + 900 = ₹1{,}800$.', 'Hence entertainment is normal, with $\\frac{dE}{dM} = \\frac{1}{100} > 0$ and a constant share of 0.5.'], answer: 'E = M/100: six units at ₹600 and eighteen at ₹1,800 — normal throughout.' }, { q: 'A household buys a coarse grain at ₹20 per kg and rice at ₹40 per kg. Its grain demand is $B = 14 - M/500$ kg per month (take this as given, valid for ₹2,000 to ₹5,000), and rice absorbs the rest of the budget. Verify that the budget is exhausted at $M = ₹2{,}000$ and $M = ₹5{,}000$, and classify both goods.', solution: ['Setup: at $M = ₹2{,}000$ the grain demand is $B = 14 - 4 = 10$ kg, costing $20 \\times 10 = ₹200$.', 'So, rice gets $2{,}000 - 200 = ₹1{,}800$, i.e. $R = 1{,}800/40 = 45$ kg, and $200 + 1{,}800 = ₹2{,}000$ — exhausted.', 'Now, at $M = ₹5{,}000$: $B = 14 - 10 = 4$ kg costing ₹80, so $R = 4{,}920/40 = 123$ kg, and $80 + 4{,}920 = ₹5{,}000$ — exhausted.', 'Grain: $\\frac{dB}{dM} = -\\frac{1}{500} < 0$, and the quantity falls from 10 kg to 4 kg — inferior.', 'Rice: $R = \\frac{13M}{500} - 7$, so $\\frac{dR}{dM} = \\frac{13}{500} > 0$ — normal.', 'See the figure beneath the solution: the grain\'s Engel curve slopes downward.', 'Hence the coarse grain is inferior and rice is its normal complement.'], answer: 'Both budgets exhaust; the coarse grain is inferior and rice is normal.', figures: [{ caption: 'The coarse grain\'s Engel curve: quantity falls from 10 kg to 4 kg as income rises from ₹2,000 to ₹5,000 — a negatively sloped Engel curve.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 330" width="100%" style="height:auto" role="img" aria-label="Engel curve of the coarse grain: quantity falls from ten to four kilograms as income rises"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.45"><line x1="214" y1="40" x2="214" y2="280"/><line x1="286" y1="40" x2="286" y2="280"/><line x1="358" y1="40" x2="358" y2="280"/><line x1="430" y1="40" x2="430" y2="280"/><line x1="70" y1="200" x2="430" y2="200"/><line x1="70" y1="120" x2="430" y2="120"/></g><line x1="70" y1="280" x2="432" y2="280" stroke="#1e293b" stroke-width="2"/><polygon points="442,280 430,274.6 430,285.4" fill="#1e293b"/><line x1="70" y1="280" x2="70" y2="44" stroke="#1e293b" stroke-width="2"/><polygon points="70,34 64.6,46 75.4,46" fill="#1e293b"/><line x1="196" y1="70" x2="430" y2="200" stroke="#dc2626" stroke-width="2.2"/><g fill="#dc2626" stroke="#ffffff" stroke-width="1.2"><circle cx="214" cy="80" r="3.5"/><circle cx="286" cy="120" r="3.5"/><circle cx="358" cy="160" r="3.5"/><circle cx="430" cy="200" r="3.5"/></g><g font-family="sans-serif" font-size="10.5" fill="#1e293b"><text x="224" y="68">10</text><text x="294" y="108">8</text><text x="366" y="148">6</text><text x="438" y="188">4</text></g><g font-family="sans-serif" font-size="10.5" fill="#dc2626"><text x="100" y="52">slope &lt; 0</text><text x="100" y="68">⇒ inferior good</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="70" y="296">0</text><text x="214" y="296">2,000</text><text x="286" y="296">3,000</text><text x="358" y="296">4,000</text><text x="430" y="296">5,000</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="64" y="204">4</text><text x="64" y="124">8</text><text x="64" y="48">12</text></g><text x="250" y="320" font-family="sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">Income M (₹)</text><text x="20" y="160" font-family="sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 20 160)">Coarse grain B (kg)</text></svg>' }] }, { q: 'At a food price of ₹100 per unit, a household\'s monthly food demand is $F = M^2/10^6$ units (take this as given; the rest of the budget goes to other goods). Compute the food budget share at $M = ₹1{,}000$, $₹2{,}000$ and $₹3{,}000$, and classify the good.', solution: ['Setup: the share is $s_F = \\frac{100F}{M}$ with $F = \\frac{M^2}{10^6}$.', 'At ₹1,000: $F = 1$ unit, so $s_F = \\frac{100}{1{,}000} = 0.10$.', 'At ₹2,000: $F = 4$ units, so $s_F = \\frac{400}{2{,}000} = 0.20$.', 'At ₹3,000: $F = 9$ units, so $s_F = \\frac{900}{3{,}000} = 0.30$.', 'So, the share rises with income — quantity is normal and outgrows income.', 'Check the elasticity: $\\eta_F = \\frac{dF}{dM} \\cdot \\frac{M}{F} = \\frac{2M}{10^6} \\cdot \\frac{10^6}{M} = 2 > 1$.', 'Hence food is a luxury for this household: share rising, income elasticity two.'], answer: 'Shares 0.10, 0.20, 0.30 — rising, so the good is a luxury with income elasticity 2.' }] }, { level: 'L4', questions: [{ q: 'Exam-style: a consumer\'s preferences are $U = \\sqrt{F \\cdot E}$ with $P_F = ₹100$, $P_E = ₹50$ and $M = ₹1{,}800$. Find the optimal bundle, and explain why it matches the bundle of the $U = F \\cdot E$ household.', solution: ['Setup: $U = (FE)^{1/2}$ is a strictly increasing transformation of $FE$, so it preserves the marginal rate of substitution.', 'Take marginal utilities: $MU_F = \\frac{E}{2\\sqrt{FE}}$ and $MU_E = \\frac{F}{2\\sqrt{FE}}$, so $MRS = \\frac{E}{F}$ — identical to $U = F \\cdot E$.', 'Tangency: $\\frac{E}{F} = \\frac{100}{50} = 2$, so $E = 2F$.', 'Budget: $100F + 50(2F) = 1{,}800$, so $200F = 1{,}800$ and $F = 9$, $E = 18$.', 'Check: $100 \\times 9 + 50 \\times 18 = 900 + 900 = ₹1{,}800$, and utility is $\\sqrt{162} = 9\\sqrt{2}$.', 'Hence the same bundle serves both households: square-rooting utility leaves every Engel curve intact.'], answer: 'F = 9 and E = 18 — identical to the U = F·E household, since the transformation preserves the MRS.' }, { q: 'Exam-style: a good\'s Engel curve passes through (₹1,000, 20 units) and (₹2,000, 25 units), and its price is ₹25 per unit. Classify the good by slope and by budget share, and approximate its income elasticity at the midpoint.', solution: ['Slope: $\\frac{\\Delta Q}{\\Delta M} = \\frac{25 - 20}{2{,}000 - 1{,}000} = \\frac{5}{1{,}000} > 0$, so the good is normal.', 'Share at ₹1,000: $s = \\frac{25 \\times 20}{1{,}000} = \\frac{500}{1{,}000} = 0.5$.', 'Share at ₹2,000: $s = \\frac{25 \\times 25}{2{,}000} = \\frac{625}{2{,}000} = 0.3125$.', 'So, quantity rises while the share falls — a necessity, with elasticity between zero and one.', 'Take the midpoint $(M, Q) = (₹1{,}500, 22.5)$: $\\eta = \\frac{1}{200} \\times \\frac{1{,}500}{22.5} = \\frac{1}{3}$.', 'Check: $\\eta = \\frac{1}{3}$ lies between zero and one, consistent with the falling share.', 'Hence the good is normal and a necessity, with income elasticity about one-third.'], answer: 'Normal and a necessity: quantity up from 20 to 25, share down from 0.5 to 0.3125, elasticity about 1/3.' }, { q: 'Exam-style: for the $U = F \\cdot E$ household with $P_E = ₹50$, income falls from ₹1,000 to ₹600. Write the food demand curve before and after, and state the direction and size of the shift at $P_F = ₹100$.', solution: ['Setup: from the tangency $E = 2F$, the food demand curve is $F = \\frac{M}{2P_F}$.', 'Before: at $M = ₹1{,}000$, $F = \\frac{500}{P_F}$; at $P_F = ₹100$ this gives 5 units.', 'After: at $M = ₹600$, $F = \\frac{300}{P_F}$; at $P_F = ₹100$ this gives 3 units.', 'So, at every price the new quantity is $\\frac{300}{500} = 0.6$ of the old — a uniform leftward shift.', 'See the figure beneath the solution: the inner hyperbola is the new demand curve.', 'Hence the demand curve shifts left from $F = 500/P_F$ to $F = 300/P_F$: food is normal, so lower income means less demand at every price.'], answer: 'From F = 500/P_F to F = 300/P_F — a leftward shift; at ₹100, quantity falls from 5 units to 3.', figures: [{ caption: 'The demand curve shifts left from D₁ (M = ₹1,000) to D₂ (M = ₹600): at the price of ₹100 the quantity falls from 5 units to 3.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 340" width="100%" style="height:auto" role="img" aria-label="Two demand curves for food: at the higher income the curve lies further from the origin; an arrow marks the leftward shift when income falls"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.45"><line x1="160" y1="30" x2="160" y2="290"/><line x1="250" y1="30" x2="250" y2="290"/><line x1="340" y1="30" x2="340" y2="290"/><line x1="70" y1="238" x2="430" y2="238"/><line x1="70" y1="186" x2="430" y2="186"/><line x1="70" y1="82" x2="430" y2="82"/></g><line x1="70" y1="290" x2="432" y2="290" stroke="#1e293b" stroke-width="2"/><polygon points="442,290 430,284.6 430,295.4" fill="#1e293b"/><line x1="70" y1="290" x2="70" y2="34" stroke="#1e293b" stroke-width="2"/><polygon points="70,24 64.6,36 75.4,36" fill="#1e293b"/><polyline points="160,30 182.5,82 219.9,134 295,186 370,212 430,225" stroke="#2563eb" stroke-width="2.2" fill="none"/><polyline points="124,30 137.5,82 160,134 205,186 250,212 295,227.6 340,238 430,251" stroke="#7c3aed" stroke-width="2.2" fill="none"/><line x1="212" y1="134" x2="176" y2="134" stroke="#d97706" stroke-width="2"/><polygon points="168,134 179,129.5 179,138.5" fill="#d97706"/><g fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"><circle cx="295" cy="186" r="3.5"/><circle cx="205" cy="186" r="3.5"/></g><g stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"><line x1="295" y1="190" x2="295" y2="294"/><line x1="205" y1="190" x2="205" y2="294"/></g><g font-family="sans-serif" font-size="10.5" fill="#2563eb"><text x="262" y="66">D<tspan dy="2.5" font-size="8.5">1</tspan><tspan dy="-2.5">: M = ₹1,000</tspan></text></g><g font-family="sans-serif" font-size="10.5" fill="#7c3aed"><text x="348" y="275">D<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">: M = ₹600</tspan></text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle"><text x="70" y="306">0</text><text x="160" y="306">2</text><text x="250" y="306">4</text><text x="340" y="306">6</text><text x="430" y="306">8</text></g><g font-family="sans-serif" font-size="11" fill="#7c3aed" text-anchor="middle" font-weight="bold"><text x="205" y="306">3</text><text x="295" y="306">5</text></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="64" y="294">0</text><text x="64" y="242">50</text><text x="64" y="190">100</text><text x="64" y="138">150</text><text x="64" y="86">200</text><text x="64" y="34">250</text></g><text x="250" y="326" font-family="sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">Food F (units)</text><text x="22" y="160" font-family="sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 22 160)">Price P<tspan dy="2.5" font-size="8.5">F</tspan><tspan dy="-2.5"> (₹ per unit)</tspan></text></svg>' }] }] }] },
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'optimal-choice-and-demand',
  title: 'Optimal Choice and Demand',
  summary:
    'The tangency condition as the consumer’s optimum derived; the demand curve extracted from the geometry; corner solutions told honestly; and the Engel curve’s normal-inferior classification with the demand-function arithmetic carried forward.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
