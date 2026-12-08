import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 9: General Equilibrium and Welfare
 *
 * LESSONS WRITTEN: 9.1 The Edgeworth Box, 9.2 The Contract Curve, 9.3 The Welfare Theorems, 9.4 Efficiency versus Equity
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-edgeworth-box',
  number: '9.1',
  title: 'The Edgeworth Box',
  concepts: [
    'General equilibrium',
    'Edgeworth box',
    'Contract curve',
    'Pareto efficiency',
    'Marginal rate of substitution',
    'Lens of mutual gains',
    'Pure exchange economy',
  ],
  objectives: [
    'Explain why partial equilibrium analysis is incomplete when markets are interlinked, and state what a general equilibrium theory must determine',
    'Construct the 10 kg rice by 6 m cloth Edgeworth box and read any point as a complete allocation from either origin',
    'Compute MRS readings from stated utility functions and test the tangency condition at candidate allocations',
    'Locate the contract curve and exhibit a Pareto-improving trade with both utilities checked',
  ],
  prerequisites: ['micro-indifference-geometry'],
  blocks: [
    {
      kind: 'para',
      text: 'From the first chapter to the eighth, this book solved markets one at a time. We drew a demand curve and a supply curve for a single good, found their crossing, and called the result the price. The method carried a quiet promise: everything else in the economy stays frozen while we study this one market. Economists name this **partial equilibrium** analysis, and the freeze is exactly what this chapter now learns to do without.',
    },
    {
      kind: 'para',
      text: 'The freeze is a fiction, and honesty requires saying so. Markets are interlocked. Let the price of fuel rise: bus fares and trucking rates follow, because transport burns fuel. Costlier trucking makes vegetables dearer in the city, because vegetables travel from the farm to the market. Dearer vegetables squeeze household budgets, so families cut back on other purchases — cloth, say — and the cloth market shifts in turn, feeding back into the demand for fuel. The equilibrium of each market is an input to the equilibrium of every other. A theory that determines them all together — every price depending on every other — is a **general equilibrium** theory, and we now build the smallest one that still teaches something.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One diagram, the whole economy',
      text: 'The Edgeworth box strips an economy to its irreducible core: two consumers, two goods, fixed totals, no production. Yet everything that makes general equilibrium hard — interdependence, simultaneity, the possibility that trade helps everyone — is already present in full. Master the box, and the large models of later economics become pictures you have already understood.',
    },
    { kind: 'heading', text: 'From Partial to General Equilibrium' },
    {
      kind: 'para',
      text: 'Partial equilibrium asks a single question — when does one market clear? — and holds other prices, other quantities and incomes constant. It is trustworthy when the market under study is small: the market for candles will not move the wages of engineers. It fails precisely when the links are strong, as the fuel–transport–vegetable chain shows. Léon Walras saw the problem in 1874 and proposed the harder programme: write the demand and supply of every good as functions of all prices together, then solve for the whole system at once. Full generality is mathematically heavy, so we shrink the economy until its interdependence fits in a single picture.',
    },
    {
      kind: 'para',
      text: 'Shrink it to two consumers — call them **Asha** and **Bimal** — and two goods, rice and cloth, with the totals fixed: 10 kilograms of rice and 6 metres of cloth, and no production, so the totals never change. Trading rice for cloth is the only economic act available. An economy of this shape is a **pure exchange economy**, and the bundle each person starts with is called an **endowment**. Even this tiny world is genuinely general: the two markets are the two faces of a single relative price, and neither can be understood alone. The diagram that contains it — two consumers, two goods, two origins — is the Edgeworth box.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Partial equilibrium', def: 'Analysis of a single market, holding all other prices, quantities and incomes fixed.' },
        { term: 'General equilibrium', def: 'Analysis in which all markets are solved together, every price depending on every other.' },
        { term: 'Pure exchange economy', def: 'An economy with fixed total supplies and no production, in which the only economic act is trade between consumers.' },
        { term: 'Endowment', def: 'The bundle of goods a consumer holds before any trade takes place.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The box and its names',
      text: 'Francis Ysidro Edgeworth introduced indifference curves and the contract curve in Mathematical Psychics (1881). Vilfredo Pareto redrew the construction with a corner origin for each consumer, and Arthur Bowley carried the diagram into English-language teaching, which is why it is also called the Edgeworth–Bowley box. Pareto\'s name, meanwhile, attached itself to the efficiency idea the box makes visible.',
    },
    { kind: 'heading', text: 'Building the Box' },
    {
      kind: 'para',
      text: 'Draw a rectangle 10 units wide and 6 units tall: width for rice in kilograms, height for cloth in metres. Pin Asha\'s origin $O_A$ to the bottom-left corner. Measured from $O_A$, any point reads as an ordinary coordinate pair — so far across, so far up — and the numbers are Asha\'s bundle: the point 6 across and 4 up is Asha holding 6 kg of rice and 4 m of cloth. Nothing new so far; this is the indifference-curve diagram you already command.',
    },
    {
      kind: 'para',
      text: 'Now the move that gives the box its power. Whatever Asha does not hold, Bimal must hold, because the totals are fixed. So pin Bimal\'s origin $O_B$ to the top-right corner and let him read the very same point backwards: his rice is measured leftward from the right edge, his cloth downward from the top edge. The point Asha reads as (6, 4), Bimal reads as (4, 2) — 4 kg of rice left of his corner, 2 m of cloth below it. One diagram, two consumers, and not a grain of rice unaccounted for.',
    },
    {
      kind: 'equation',
      latex: 'R_A + R_B = 10 \\quad \\text{and} \\quad C_A + C_B = 6',
      note: 'The box identities: at every point, Asha\'s and Bimal\'s holdings of each good sum to the fixed total.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Edgeworth box',
      text: 'An **Edgeworth box** is said to be a rectangle whose width is the total endowment of the first good and whose height is the total endowment of the second, equipped with a corner origin for each consumer, such that every point of the rectangle names exactly one complete allocation of the two goods between them. Thus every point $x$ of our box is a pair of bundles $(R_A, C_A)$ for Asha and $(R_B, C_B) = (10 - R_A,\\ 6 - C_A)$ for Bimal.',
    },
    {
      kind: 'para',
      text: 'For example, verify three named points by summing each good\'s coordinates and checking the totals:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Asha at (6, 4): Bimal must hold $(10 - 6,\\ 6 - 4) = (4, 2)$, and indeed rice sums to $6 + 4 = 10$ kg and cloth to $4 + 2 = 6$ m.',
        'Asha at (2, 1): Bimal holds $(8, 5)$, since $2 + 8 = 10$ and $1 + 5 = 6$. Asha is poor in both goods here; Bimal holds nearly everything.',
        'Asha at (7.5, 3): Bimal holds $(2.5, 3)$, since $7.5 + 2.5 = 10$ and $3 + 3 = 6$. Asha has three-quarters of the rice but only half the cloth — the box makes such asymmetries visible at a glance.',
      ],
    },
    {
      kind: 'example',
      title: 'An endowment and its readings',
      steps: [
        'Take the endowment $\\omega = (7, 2)$ for Asha: 7 kg of rice and 2 m of cloth.',
        'Check the totals: Bimal holds $(10 - 7,\\ 6 - 2) = (3, 4)$ — 3 kg of rice and 4 m of cloth, and the sums are 10 and 6 as required.',
        'Compute utilities with $U_A = R_A \\times C_A$ and $U_B = R_B \\times C_B$: Asha gets $7 \\times 2 = 14$ and Bimal gets $3 \\times 4 = 12$.',
        'Read the marginal rates of substitution: $MRS_A = C_A / R_A = 2/7 \\approx 0.29$ m of cloth per kg of rice, while $MRS_B = 4/3 \\approx 1.33$ m per kg.',
        'Hence the two MRS readings at the endowment differ — Asha values a kilogram of rice at under a third of a metre of cloth, Bimal at four-thirds of a metre — so a mutually beneficial trade exists, and the rest of the lesson finds it.',
      ],
      answer: 'At $\\omega$, Asha holds (7, 2) with $U_A = 14$ and $MRS_A \\approx 0.29$; Bimal holds (3, 4) with $U_B = 12$ and $MRS_B \\approx 1.33$; trade is possible.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Edgeworth box', def: 'A rectangle of fixed totals with a corner origin for each of two consumers; every point of it is one complete allocation.' },
        { term: 'Allocation', def: 'A complete specification of how much of each good each consumer holds; in the box, a single point.' },
      ],
    },
    { kind: 'heading', text: 'Two Preference Maps in One Diagram' },
    {
      kind: 'para',
      text: 'Asha\'s indifference curves are drawn exactly as the prerequisite lesson taught: downward sloping, convex, bowed toward her origin $O_A$, higher curves meaning more utility. Take her preferences to be $U_A = R_A \\times C_A$ — utility equals rice times cloth. Her curve through (6, 4) is the level $U_A = 24$, and it also passes through (4, 6) and (8, 3), since each of those products equals 24. The prerequisite lesson built the geometry; here we need only its arithmetic.',
    },
    {
      kind: 'para',
      text: 'Bimal\'s curves are the same objects drawn inverted, because his origin is the top-right corner. For him, more rice means moving left and more cloth means moving down, so a curve convex toward his own origin appears in the box as an arc bulging toward the top-right. Give him the same form of preferences, $U_B = R_B \\times C_B$. His curve through his (4, 2) — the point Asha reads as (6, 4) — is the level $U_B = 8$, and it also passes through his (2, 4) and his (8, 1), which Asha reads as (8, 2) and (2, 5). This is the box\'s cleverness: a single diagram carries two full preference maps, and every place where an Asha curve and a Bimal curve might touch is visible at a glance.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Bimal\'s curves are not misprinted',
      text: 'The commonest beginner error is to read Bimal\'s indifference curves as if his origin were also the bottom-left corner. It is not. His origin is the top-right: his rice axis runs right to left along the top, his cloth axis runs top to bottom along the right edge. An arc bulging toward the top-right is, for Bimal, ordinary convexity toward his own origin — merely upside down from your chair.',
    },
    {
      kind: 'derivation',
      title: 'Marginal rate of substitution for the stated preferences',
      statement: 'For a consumer whose utility is rice times cloth, derive the rate at which cloth replaces rice along an indifference curve.',
      steps: [
        {
          label: 'Write the utility function',
          formula: 'U = R \\times C',
          explanation: 'R is rice in kg and C is cloth in m; the consumer likes more of both, and indifference curves are level curves of this product.',
        },
        {
          label: 'Differentiate',
          formula: 'MU_R = C, \\quad MU_C = R',
          explanation: 'One more kilogram of rice adds C utils; one more metre of cloth adds R utils.',
        },
        {
          label: 'Take the ratio',
          formula: 'MRS = \\frac{MU_R}{MU_C} = \\frac{C}{R}',
          explanation: 'This is the cloth the consumer gives up per extra kilogram of rice while staying indifferent — metres of cloth per kg of rice.',
        },
        {
          label: 'Watch it fall',
          formula: 'MRS = \\frac{C}{R} \\text{ falls as } R \\text{ rises}',
          explanation: 'Along a level curve the product is fixed, so as R grows C must shrink and the ratio declines: the more rice you already hold, the less cloth you pay for more.',
        },
      ],
      result: 'For $U = R \\times C$, the MRS of rice for cloth is $C/R$ — metres of cloth per kilogram of rice, falling as rice accumulates.',
    },
    {
      kind: 'formula',
      name: 'MRS for utility U = R × C',
      latex: 'MRS = \\frac{C}{R}',
      note: 'Metres of cloth the consumer will give up for one more kilogram of rice; it falls as rice accumulates along an indifference curve.',
    },
    {
      kind: 'example',
      title: 'MRS readings on one indifference curve',
      steps: [
        'Take Asha\'s curve through (6, 4), which is the level $U_A = 6 \\times 4 = 24$.',
        'At (4, 6): $MRS_A = 6/4 = 1.5$ — rice-scarce, she would trade a kilogram of it for a metre and a half of cloth.',
        'At (6, 4): $MRS_A = 4/6 \\approx 0.67$ — a kilogram of rice is now worth only two-thirds of a metre.',
        'At (8, 3): $MRS_A = 3/8 = 0.375$ — rice-rich, she surrenders a kilogram for barely a third of a metre.',
        'Hence the MRS falls from 1.5 through 0.67 to 0.375 as rice accumulates: diminishing MRS, the curvature of the curve, made numerical.',
      ],
      answer: 'Along $U_A = 24$ the MRS falls from 1.5 at (4, 6) to 0.67 at (6, 4) to 0.375 at (8, 3) m of cloth per kg of rice.',
    },
    {
      kind: 'para',
      text: 'Bimal\'s readings mirror hers exactly. On his level $U_B = 8$, his MRS at his (2, 4) is $4/2 = 2.0$ m of cloth per kg of rice, at his (4, 2) it is $2/4 = 0.5$, and at his (8, 1) it is $1/8 = 0.125$ — the same falling pattern, read from the opposite corner, as his own rice grows at the expense of cloth.',
    },
    { kind: 'heading', text: 'The Contract Curve' },
    {
      kind: 'para',
      text: 'Where an Asha curve and a Bimal curve are tangent — touching without crossing — something remarkable holds: no feasible trade from that point makes both consumers strictly better off. The reason is the lens. Where two curves cross, there is a region on the better side of both, a set of allocations both prefer; at a tangency the curves touch at a single point and that region collapses to nothing. The set of all tangency points is called the **contract curve**, and it is the first fundamental object of welfare economics.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Pareto efficiency in exchange',
      text: 'An allocation is said to be **Pareto efficient** if no feasible reallocation makes at least one consumer strictly better off without making the other strictly worse off. Thus, in the interior of an Edgeworth box with smoothly convex preferences, the Pareto-efficient allocations are exactly the tangencies $MRS_A = MRS_B$ — the contract curve.',
    },
    {
      kind: 'table',
      caption: 'Three candidate points tested for tangency (MRS in metres of cloth per kg of rice)',
      head: ['Point', 'Asha holds', 'Bimal holds', 'MRS of Asha', 'MRS of Bimal', 'Verdict'],
      rows: [
        ['P (5, 3)', '(5, 3)', '(5, 3)', '0.60', '0.60', 'tangent — on the contract curve'],
        ['Q (6, 4)', '(6, 4)', '(4, 2)', '0.67', '0.50', 'not tangent'],
        ['S (7, 2)', '(7, 2)', '(3, 4)', '0.29', '1.33', 'not tangent — far off'],
      ],
    },
    {
      kind: 'para',
      text: 'Walk down the table. At P, the centre of the box, both consumers hold (5, 3) and both MRS readings equal $3/5 = 0.60$: the curves are tangent, and P lies on the contract curve. At Q = (6, 4), Asha\'s reading is $4/6 \\approx 0.67$ against Bimal\'s $2/4 = 0.50$ — the curves cross, they are not tangent, and the gap of about 0.17 m per kg is the room for trade. At the endowment S = (7, 2), the gap is enormous — 0.29 against 1.33 — so S sits far from the contract curve and the gains from trade are large. The figure below shows the two candidate points P and Q with all four MRS values written beside them.',
    },
    {
      kind: 'figure',
      caption: 'Reading the marginal rates of substitution at two candidate allocations in the same 10 × 6 box. In (a), the curves through P = (5, 3) share one tangent line and both MRS readings equal 3/5 = 0.60 m of cloth per kg of rice, so P is a tangency on the contract curve. In (b), the curves through Q = (6, 4) cross with different slopes — Asha\'s MRS is 4/6 ≈ 0.67 while Bimal\'s is 2/4 = 0.50 — so Q is not a tangency and a mutually beneficial trade is available. Notice that the curves in (b) cross a second time just right of Q, enclosing a thin lens of allocations better for both.',
      svg: '<svg viewBox="0 0 640 520" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Edgeworth box panels: at P the curves share a tangent and both MRS equal 0.60; at Q the curves cross with MRS 0.67 versus 0.50" font-family="sans-serif"><rect x="90" y="40" width="480" height="180" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><path d="M210,40 L234,70 L270,100 L282,107.5 L306,120 L330,130 L378,145 L426,155.7 L474,163.8 L570,175" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><path d="M90,85 L138,90 L186,96.3 L234,104.3 L282,115 L330,130 L378,152.5 L426,190 L450,220" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><line x1="186" y1="76" x2="474" y2="184" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="330" cy="130" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><text x="340" y="120" font-size="12" font-weight="600" fill="#166534">P (5, 3)</text><text x="240" y="58" font-size="11" fill="#0f766e">Asha U = 15</text><text x="100" y="110" font-size="11" fill="#d97706">Bimal U = 15</text><text x="108" y="64" font-size="11" fill="#dc2626">common tangent</text><text x="98" y="165" font-size="11.5" fill="#166534">At P the slopes match:</text><text x="98" y="185" font-size="11.5" fill="#0f766e">Asha: MRS = 3/5 = 0.60 m/kg</text><text x="98" y="205" font-size="11.5" fill="#d97706">Bimal: MRS = 3/5 = 0.60 m/kg</text><text x="90" y="28" font-size="12" font-weight="600" fill="#166534">(a) Tangency at P: the curves share one tangent</text><text x="90" y="238" font-size="11" fill="#166534">O<tspan dy="3" font-size="8.5">A</tspan><tspan dy="-3"> (Asha)</tspan></text><text x="570" y="32" font-size="11" fill="#166534" text-anchor="end">O<tspan dy="3" font-size="8.5">B</tspan><tspan dy="-3"> (Bimal)</tspan></text><text x="330" y="240" font-size="11" fill="#65a30d" text-anchor="middle">Asha\'s rice (kg) →</text><text x="40" y="130" font-size="11" fill="#65a30d" text-anchor="middle" transform="rotate(-90 40 130)">Asha\'s cloth (m) →</text><rect x="90" y="300" width="480" height="180" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><path d="M282,300 L306,320 L330,336 L354,349.1 L378,360 L426,377.1 L474,390 L570,398" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><path d="M90,324 L138,326.7 L186,330 L234,334.3 L282,340 L330,348 L378,360 L426,390 L474,420 L504,480" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><line x1="260" y1="311" x2="500" y2="411" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="260" y1="323.5" x2="540" y2="414" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="378" cy="360" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><text x="392" y="352" font-size="12" font-weight="600" fill="#166534">Q (6, 4)</text><text x="500" y="384" font-size="11" fill="#0f766e">Asha U = 24</text><text x="100" y="348" font-size="11" fill="#d97706">Bimal U = 8</text><text x="98" y="425" font-size="11.5" fill="#166534">At Q the slopes differ:</text><text x="98" y="445" font-size="11.5" fill="#0f766e">Asha: MRS = 4/6 ≈ 0.67 m/kg</text><text x="98" y="465" font-size="11.5" fill="#d97706">Bimal: MRS = 2/4 = 0.50 m/kg</text><text x="90" y="288" font-size="12" font-weight="600" fill="#166534">(b) Crossing at Q: two different tangents</text><text x="90" y="496" font-size="11" fill="#166534">O<tspan dy="3" font-size="8.5">A</tspan><tspan dy="-3"> (Asha)</tspan></text><text x="570" y="292" font-size="11" fill="#166534" text-anchor="end">O<tspan dy="3" font-size="8.5">B</tspan><tspan dy="-3"> (Bimal)</tspan></text><text x="330" y="498" font-size="11" fill="#65a30d" text-anchor="middle">Asha\'s rice (kg) →</text><text x="40" y="390" font-size="11" fill="#65a30d" text-anchor="middle" transform="rotate(-90 40 390)">Asha\'s cloth (m) →</text></svg>',
    },
    {
      kind: 'para',
      text: 'In panel (a) the curves through P kiss: one tangent line serves both, and the slopes — the two MRS readings — coincide at 0.60. In panel (b) the curves through Q cross, and the dashed tangent directions differ: Asha\'s curve falls at 0.67 m of cloth per kg of rice, Bimal\'s at only 0.50. Wherever the readings differ, as at Q and still more at S, the box has something to say next: trade.',
    },
    {
      kind: 'derivation',
      title: 'The contract curve of the rice-and-cloth box',
      statement: 'With both consumers having utility of the form rice times cloth, find every allocation at which their indifference curves are tangent.',
      steps: [
        {
          label: 'Write the tangency condition',
          formula: 'MRS_A = MRS_B',
          explanation: 'Curves tangent means equal slopes, and each consumer\'s MRS is the slope of their own indifference curve.',
        },
        {
          label: 'Substitute the readings',
          formula: '\\frac{C_A}{R_A} = \\frac{C_B}{R_B}',
          explanation: 'Each MRS is cloth over rice, read in the consumer\'s own bundle.',
        },
        {
          label: 'Use the box identities',
          formula: 'R_B = 10 - R_A, \\quad C_B = 6 - C_A',
          explanation: 'Whatever one consumer does not hold, the other does: the totals are 10 kg and 6 m.',
        },
        {
          label: 'Clear and solve',
          formula: 'C_A (10 - R_A) = R_A (6 - C_A) \\Rightarrow 10 C_A = 6 R_A',
          explanation: 'Expand both sides: the product term $R_A C_A$ cancels, leaving a linear relation.',
        },
      ],
      result: 'The contract curve is $C_A = 0.6\\,R_A$ — the diagonal running from Asha\'s origin to Bimal\'s. For these two identical preferences, every tangency lies on it.',
    },
    {
      kind: 'formula',
      name: 'Exchange efficiency condition',
      latex: 'MRS_A = MRS_B',
      note: 'Test this at any candidate allocation; equality places it on the contract curve of the box.',
    },
    {
      kind: 'formula',
      name: 'Contract curve for identical rice-times-cloth preferences',
      latex: 'C_A = \\frac{\\bar{C}}{\\bar{R}}\\, R_A',
      note: 'With totals of rice $\\bar{R}$ and cloth $\\bar{C}$ and both consumers having utility rice times cloth, the contract curve is the diagonal between the two origins; here $C_A = 0.6\\,R_A$.',
    },
    {
      kind: 'para',
      text: 'Check the three candidates against the diagonal. At P = (5, 3): $0.6 \\times 5 = 3$, so P lies on the contract curve, exactly as the equal MRS readings promised. At Q = (6, 4): the diagonal at 6 kg of rice sits at $0.6 \\times 6 = 3.6$ m of cloth, but Asha holds 4 — Q floats above the curve. At the endowment S = (7, 2): the diagonal at 7 kg sits at 4.2 m, and Asha holds only 2 — S hangs far below. Off the contract curve, on either side, the MRS readings differ, and differing readings are an invitation.',
    },
    { kind: 'heading', text: 'The Lens of Mutual Gains' },
    {
      kind: 'para',
      text: 'Here is the core intuition of general equilibrium in miniature. Away from the contract curve the two MRS readings differ, and any difference is an invitation to trade. At S, Asha values a kilogram of rice at 0.29 m of cloth while Bimal values the same kilogram at 1.33 m. Let rice move from the consumer who values it less to the consumer who values it more — at any exchange rate strictly between the two readings — and both utilities rise. The set of allocations that both prefer to the endowment, the region on the better side of both curves through S, is the **lens of mutual gains**.',
    },
    {
      kind: 'example',
      title: 'A trade both consumers prefer',
      steps: [
        'Start from the endowment S: Asha (7, 2) with $U_A = 14$, Bimal (3, 4) with $U_B = 12$, and MRS readings 0.29 against 1.33 m of cloth per kg of rice.',
        'Choose an exchange rate inside the gap: 0.8 m of cloth per kg of rice, with Asha giving 1.5 kg of rice and receiving $0.8 \\times 1.5 = 1.2$ m of cloth.',
        'Check Asha: she moves to $(7 - 1.5,\\ 2 + 1.2) = (5.5,\\ 3.2)$, so $U_A = 5.5 \\times 3.2 = 17.6$, up from 14.',
        'Check Bimal: he moves to $(3 + 1.5,\\ 4 - 1.2) = (4.5,\\ 2.8)$, so $U_B = 4.5 \\times 2.8 = 12.6$, up from 12.',
        'Hence both utilities rise — from 14 to 17.6 and from 12 to 12.6 — although not a single new good was produced: 1.5 kg of rice and 1.2 m of cloth simply changed hands between fixed totals.',
      ],
      answer: 'Trading 1.5 kg of rice for 1.2 m of cloth at the rate 0.8 m per kg takes utilities from (14, 12) to (17.6, 12.6); both consumers strictly gain.',
    },
    {
      kind: 'figure',
      caption: 'The complete Edgeworth box for total rice 10 kg and cloth 6 m. Asha\'s origin O-A is the bottom-left corner and Bimal\'s origin O-B the top-right, so every point is a complete allocation read two ways. Two of Asha\'s indifference curves (teal) and two of Bimal\'s (orange, inverted from the top-right) are drawn. The red dashed diagonal is the contract curve, carrying the tangency point P. At the interior non-tangency point S = (7, 2) the shaded lens between the two curves through S contains every allocation both consumers prefer to S — including the post-trade point T = (5.5, 3.2) and the stretch of the diagonal that efficient trades from S can reach.',
      svg: '<svg viewBox="0 0 700 475" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full Edgeworth box with both origins labelled, two indifference curves for each consumer, the diagonal contract curve, the tangency point P, and the endowment S with the shaded lens of mutual gains containing the post-trade point T" font-family="sans-serif"><rect x="90" y="60" width="520" height="300" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><polygon points="263.3,150 272,160 298,185 324,204.4 350,220 376,232.7 402,243.3 428,252.3 454,260 415,220 402,210 360.4,185 350,180 298,160" fill="#fef3c7" fill-opacity="0.85"/><path d="M263.3,150 L272,160 L298,185 L324,204.4 L350,220 L376,232.7 L402,243.3 L428,252.3 L454,260 L480,266.7 L506,272.5 L532,277.7 L558,282.2 L584,286.3 L610,290" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><path d="M298,60 L324,93.3 L350,120 L376,141.8 L402,160 L428,175.4 L454,188.6 L480,200 L506,210 L558,226.7 L610,240" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><path d="M90,100 L142,104.4 L194,110 L246,117.1 L298,126.7 L350,140 L402,160 L454,193.3 L506,260 L540.7,360" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><path d="M90,120 L142,126.7 L194,135 L246,145.7 L298,160 L350,180 L360.4,185 L402,210 L415,220 L454,260 L485.2,310 L506,360" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="360" x2="610" y2="60" stroke="#dc2626" stroke-width="2" stroke-dasharray="8 5"/><line x1="374" y1="279" x2="374" y2="240" stroke="#65a30d" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="350" cy="210" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><circle cx="454" cy="260" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><circle cx="376" cy="200" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><text x="335" y="201" font-size="12.5" font-weight="600" fill="#166534">P</text><text x="442" y="278" font-size="12.5" font-weight="600" fill="#166534">S</text><text x="381" y="213" font-size="12.5" font-weight="600" fill="#166534">T</text><text x="545" y="308" font-size="11" fill="#0f766e">Asha U = 14</text><text x="532" y="208" font-size="11" fill="#0f766e">Asha U = 24</text><text x="100" y="92" font-size="11" fill="#d97706">Bimal U = 8</text><text x="138" y="155" font-size="11" fill="#d97706">Bimal U = 12</text><text x="374" y="287" font-size="11" fill="#166534" text-anchor="middle">lens of mutual gains</text><text x="400" y="80" font-size="11" fill="#65a30d" text-anchor="middle">← Bimal\'s rice (kg)</text><text x="350" y="404" font-size="11" fill="#65a30d" text-anchor="middle">Asha\'s rice (kg) →</text><text x="38" y="210" font-size="11" fill="#65a30d" text-anchor="middle" transform="rotate(-90 38 210)">Asha\'s cloth (m) →</text><text x="655" y="210" font-size="11" fill="#65a30d" text-anchor="middle" transform="rotate(90 655 210)">Bimal\'s cloth (m) ↓</text><line x1="194" y1="360" x2="194" y2="367" stroke="#166534" stroke-width="1.4"/><line x1="298" y1="360" x2="298" y2="367" stroke="#166534" stroke-width="1.4"/><line x1="402" y1="360" x2="402" y2="367" stroke="#166534" stroke-width="1.4"/><line x1="506" y1="360" x2="506" y2="367" stroke="#166534" stroke-width="1.4"/><line x1="610" y1="360" x2="610" y2="367" stroke="#166534" stroke-width="1.4"/><text x="194" y="380" font-size="10.5" fill="#166534" text-anchor="middle">2</text><text x="298" y="380" font-size="10.5" fill="#166534" text-anchor="middle">4</text><text x="402" y="380" font-size="10.5" fill="#166534" text-anchor="middle">6</text><text x="506" y="380" font-size="10.5" fill="#166534" text-anchor="middle">8</text><text x="610" y="380" font-size="10.5" fill="#166534" text-anchor="middle">10</text><line x1="83" y1="260" x2="90" y2="260" stroke="#166534" stroke-width="1.4"/><line x1="83" y1="160" x2="90" y2="160" stroke="#166534" stroke-width="1.4"/><line x1="83" y1="60" x2="90" y2="60" stroke="#166534" stroke-width="1.4"/><text x="76" y="264" font-size="10.5" fill="#166534" text-anchor="end">2</text><text x="76" y="164" font-size="10.5" fill="#166534" text-anchor="end">4</text><text x="76" y="64" font-size="10.5" fill="#166534" text-anchor="end">6</text><text x="90" y="384" font-size="11" fill="#166534">O<tspan dy="3" font-size="8.5">A</tspan><tspan dy="-3"> (Asha)</tspan></text><text x="610" y="46" font-size="11" fill="#166534" text-anchor="end">O<tspan dy="3" font-size="8.5">B</tspan><tspan dy="-3"> (Bimal)</tspan></text><text x="350" y="430" font-size="11.5" fill="#166534" text-anchor="middle">P (5, 3) is the tangency on the contract curve — it lies inside the lens;</text><text x="350" y="448" font-size="11.5" fill="#166534" text-anchor="middle">S (7, 2) is the endowment off the curve, and T (5.5, 3.2) is the post-trade point.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure in four steps. The frame is the fixed 10 × 6 totals with both origins labelled. The teal curves are two indifference curves of Asha\'s map; the orange ones are two of Bimal\'s, inverted from the top-right corner. The red dashed diagonal is the contract curve $C_A = 0.6\\,R_A$, carrying the tangency point P. And the shaded lens at S contains every allocation both consumers prefer to S — including T = (5.5, 3.2) from the worked example and the stretch of the diagonal that efficient trades from S can reach. Notice that T still lies strictly inside the lens and off the diagonal: the trade captured part of the gains, not all of them, and further mutually beneficial trades remain until the pair reaches the contract curve itself.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Exchange creates value',
      text: 'Nothing was produced in the example above — the rice is the same 10 kg and the cloth the same 6 m — yet both utilities rose. General equilibrium\'s first lesson is that voluntary exchange reallocates fixed goods toward the contract curve, and the MRS gap is the engine. When the gap closes, the gains close with it.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style patterns',
      text: 'University and UGC NET questions on this unit reduce to four moves, all practised above: verify an allocation in a box, compute MRS readings from stated utility functions, test the tangency condition, and exhibit a Pareto-improving trade with utilities checked. The numbers change from paper to paper; the four moves never do.',
    },
    { kind: 'heading', text: 'Where This Leads' },
    {
      kind: 'para',
      text: 'The Edgeworth box answers the chapter\'s opening question in miniature. One diagram holds the whole economy: totals fixed, two preference maps overlaid, every allocation a single point, and every candidate for equilibrium a place where curves touch or cross. The contract curve is the set of efficient allocations — the tangencies where the lens of gains vanishes — and the lens is the set of trades both parties want. Partial equilibrium froze the rest of the economy to study one market; the box unfreezes everything and still fits on a page.',
    },
    {
      kind: 'para',
      text: 'Two questions are deliberately still open, and the rest of this chapter takes them in turn. Where on the contract curve will the two consumers actually end up? That depends on their bargaining power, which is why the contract curve is a whole curve and not a single point. And what happens when each consumer treats prices as given and trades at a market price rather than bargaining? The answer — the competitive equilibrium of the box — turns out to land on the contract curve, and it is the first hint of the welfare theorems that give welfare economics its structure.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Contract curve', def: 'The set of allocations in an Edgeworth box at which the two consumers\' indifference curves are tangent; the set of Pareto-efficient allocations.' },
        { term: 'Pareto efficiency', def: 'An allocation is Pareto efficient if no feasible reallocation helps one consumer without hurting the other.' },
        { term: 'Lens of mutual gains', def: 'The set of allocations both consumers prefer to a given non-efficient allocation; bounded by the two indifference curves through it.' },
        { term: 'Diminishing MRS', def: 'The property that the marginal rate of substitution falls as the consumer holds more of the good being received.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In a 10 kg rice and 6 m cloth Edgeworth box, Asha holds (6, 4). What does Bimal hold?',
          options: ['(4, 2)', '(6, 2)', '(4, 4)', '(6, 4)'],
          answer: 0,
          explain: 'Subtract coordinate by coordinate from the totals: rice $10 - 6 = 4$ kg and cloth $6 - 4 = 2$ m, so Bimal holds (4, 2). (6, 2) gets the rice wrong... the cloth right only by luck; (4, 4) gets the cloth wrong; (6, 4) would require totals of 12 kg and 8 m, which this box does not have.',
        },
        {
          q: 'Why do Bimal\'s indifference curves look inverted inside the box?',
          options: [
            'His origin is the top-right corner, so more for him means left and down',
            'He dislikes both goods, so his curves slope upward',
            'His preferences are concave while Asha\'s are convex',
            'The rice axis is reversed for him but the cloth axis is not',
          ],
          answer: 0,
          explain: 'Both consumers like more of both goods; Bimal simply measures his holdings from $O_B$ at the top-right, so his rice axis runs right to left and his cloth axis top to bottom, turning ordinary convex curves upside down. Upward slopes would violate monotonicity, concavity contradicts the stated preferences, and a full reversal of both axes is exactly what produces his map.',
        },
        {
          q: 'The contract curve of an Edgeworth box is the set of allocations where:',
          options: [
            'the two consumers\' MRS readings are equal',
            'the two consumers\' utilities are equal',
            'Asha\'s MRS exceeds Bimal\'s',
            'the total quantity traded is largest',
          ],
          answer: 0,
          explain: 'Tangency of the two indifference curves means equal slopes, and each slope is the owner\'s MRS, so the contract curve is exactly $MRS_A = MRS_B$. Equal utilities is a fairness idea, not an efficiency one; if $MRS_A$ exceeded $MRS_B$ the curves would cross and a beneficial trade would remain; the totals are fixed at 10 kg and 6 m everywhere in the box, so nothing is largest anywhere.',
        },
        {
          q: 'At the endowment S, Asha\'s MRS is 0.29 and Bimal\'s is 1.33 m of cloth per kg of rice. Which exchange can benefit both?',
          options: [
            'Asha gives rice and receives cloth at a rate between 0.29 and 1.33',
            'Asha gives cloth and receives rice at a rate between 0.29 and 1.33',
            'No trade from S can raise both utilities',
            'Only Asha can gain, since her MRS is lower',
          ],
          answer: 0,
          explain: 'Bimal values rice far more than Asha does, so rice should flow to Bimal and cloth to Asha; any price strictly between the two MRS readings leaves both strictly better off. The reverse direction makes at least one of them worse off; S is off the contract curve, so gains do exist; and a rate inside the gap always lets both sides gain, not just one.',
        },
        {
          q: 'With $U = R \\times C$ for both consumers in the 10 × 6 box, the contract curve is:',
          options: [
            '$C_A = 0.6\\,R_A$, the diagonal from $O_A$ to $O_B$',
            'the bottom edge of the box',
            'every point of the box interior',
            '$C_A = R_A$, the 45-degree line',
          ],
          answer: 0,
          explain: 'Tangency gives $C_A/R_A = C_B/R_B$, and with $R_B = 10 - R_A$ and $C_B = 6 - C_A$ this simplifies to $10\\,C_A = 6\\,R_A$, the diagonal. The bottom edge leaves Bimal no cloth; most interior points have unequal MRS readings; and $C_A = R_A$ ignores that the cloth total (6) is smaller than the rice total (10).',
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
              q: 'A 10 kg × 6 m box has the endowment Asha (8, 1), Bimal (2, 5). With $U = R \\times C$ for both, compute both MRS readings and say whether the endowment lies on the contract curve.',
              solution: [
                'Check the allocation first: rice $8 + 2 = 10$ and cloth $1 + 5 = 6$, so the point is feasible.',
                'Take Asha\'s reading: $MRS_A = C_A/R_A = 1/8 = 0.125$ m of cloth per kg of rice.',
                'Take Bimal\'s reading: $MRS_B = C_B/R_B = 5/2 = 2.5$ m per kg.',
                'Compare: $0.125 \\ne 2.5$, so the curves through the endowment cross rather than touch.',
                'Hence the endowment is off the contract curve — far off, since the diagonal at 8 kg of rice sits at $0.6 \\times 8 = 4.8$ m of cloth while Asha holds only 1.',
              ],
              answer: 'MRS of Asha = 0.125 and MRS of Bimal = 2.5 m per kg; not a tangency, so the endowment is off the contract curve.',
            },
            {
              q: 'From that endowment, Asha (8, 1) and Bimal (2, 5), find one trade that raises both utilities and verify the arithmetic.',
              solution: [
                'Note the direction: Bimal values rice at 2.5 m of cloth per kg and Asha at only 0.125, so rice should move to Bimal and cloth to Asha.',
                'Choose a rate inside the gap, say 1.2 m of cloth per kg of rice, and a size: Asha gives 2 kg of rice.',
                'Compute Asha after trade: she receives $1.2 \\times 2 = 2.4$ m of cloth, so she holds $(6,\\ 3.4)$ and $U_A = 6 \\times 3.4 = 20.4$, up from $8 \\times 1 = 8$.',
                'Compute Bimal after trade: he holds $(4,\\ 2.6)$ and $U_B = 4 \\times 2.6 = 10.4$, up from $2 \\times 5 = 10$.',
                'Hence both utilities rise — 8 to 20.4 and 10 to 10.4 — at the rate 1.2, which lies strictly between 0.125 and 2.5.',
              ],
              answer: 'For example, Asha gives 2 kg of rice for 2.4 m of cloth at 1.2 m per kg: utilities rise from 8 to 20.4 and from 10 to 10.4.',
            },
            {
              q: 'Two candidate allocations in the same box: X = Asha (6, 3.6) and Y = Asha (6, 3). Test each for tangency.',
              solution: [
                'Test X: $MRS_A = 3.6/6 = 0.6$; Bimal holds $(4,\\ 2.4)$ with $MRS_B = 2.4/4 = 0.6$.',
                'Compare at X: the readings match, so X is a tangency — indeed $C_A = 0.6 \\times 6 = 3.6$ puts X on the diagonal.',
                'Test Y: $MRS_A = 3/6 = 0.5$; Bimal holds $(4,\\ 3)$ with $MRS_B = 3/4 = 0.75$.',
                'Compare at Y: $0.5 \\ne 0.75$, so the curves cross and Y is not a tangency.',
                'Hence X is on the contract curve and Y is not, although both give Asha exactly 6 kg of rice — efficiency is about the MRS match, not the size of the bundle.',
              ],
              answer: 'X is a tangency (both readings 0.6, on the diagonal); Y is not (0.5 against 0.75).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A box has totals of 8 kg of rice and 4 m of cloth, with $U = R \\times C$ for both consumers. Derive the contract curve and verify one point on it.',
              solution: [
                'Write the tangency condition: $C_A/R_A = C_B/R_B$.',
                'Substitute the identities $R_B = 8 - R_A$ and $C_B = 4 - C_A$: $C_A (8 - R_A) = R_A (4 - C_A)$.',
                'Expand and cancel: $8 C_A - R_A C_A = 4 R_A - R_A C_A$, so $8 C_A = 4 R_A$.',
                'Solve: $C_A = 0.5\\,R_A$ — again the diagonal, now of the 8 × 4 rectangle.',
                'Check the midpoint: at $(4,\\ 2)$, Asha reads $MRS_A = 2/4 = 0.5$ and Bimal, holding $(4,\\ 2)$, also reads $0.5$ — tangency confirmed.',
              ],
              answer: 'The contract curve is $C_A = 0.5\\,R_A$, the diagonal; (4, 2) lies on it.',
            },
            {
              q: 'Exam-style. Now let Asha keep $U_A = R_A \\times C_A$ but give Bimal $U_B = R_B \\times C_B^2$, whose MRS works out to $C_B/(2 R_B)$. With totals 10 and 6 as in the lesson, derive the contract curve and test both (5, 2) and (5, 3).',
              solution: [
                'Set the slopes equal: $C_A/R_A = C_B/(2 R_B)$.',
                'Substitute $R_B = 10 - R_A$ and $C_B = 6 - C_A$: $2 C_A (10 - R_A) = R_A (6 - C_A)$.',
                'Expand: $20 C_A - 2 R_A C_A = 6 R_A - R_A C_A$, hence $20 C_A - R_A C_A = 6 R_A$.',
                'Factor the left side: $C_A (20 - R_A) = 6 R_A$, so $C_A = 6 R_A/(20 - R_A)$ — a bowed curve, no longer the diagonal.',
                'Test (5, 2): $MRS_A = 2/5 = 0.4$ and Bimal holds $(5,\\ 4)$ with $MRS_B = 4/(2 \\times 5) = 0.4$ — equal, and indeed $6 \\times 5/15 = 2$, so (5, 2) is on the curve.',
                'Test (5, 3): $MRS_A = 3/5 = 0.6$ while Bimal holds $(5,\\ 3)$ with $MRS_B = 3/10 = 0.3$ — unequal, and $6 \\times 5/15 = 2 \\ne 3$, so (5, 3) is off it.',
              ],
              answer: 'The contract curve is $C_A = 6 R_A/(20 - R_A)$; (5, 2) lies on it, (5, 3) does not.',
              figures: [
                {
                  caption: 'The contract curve when Asha has $U_A = R_A \\times C_A$ and Bimal has $U_B = R_B \\times C_B^2$: the tangency locus bows below the main diagonal of the 10 × 6 box, and the point E = (5, 2) lies on it.',
                  svg: '<svg viewBox="0 0 480 288" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mini Edgeworth box showing the bowed contract curve below the diagonal, with the tangency point E at five rice and two cloth" font-family="sans-serif"><rect x="50" y="35" width="400" height="200" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><line x1="50" y1="235" x2="450" y2="35" stroke="#65a30d" stroke-width="1.6" stroke-dasharray="6 4"/><path d="M50,235 L90,224.5 L130,212.8 L170,199.7 L210,185 L250,168.3 L290,149.4 L330,127.3 L370,101.3 L410,81 L450,35" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><circle cx="250" cy="168.3" r="4" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/><text x="264" y="180" font-size="11" fill="#166534">E (5, 2)</text><text x="296" y="56" font-size="11" fill="#0f766e">C = 6R/(20 - R)</text><text x="140" y="118" font-size="11" fill="#65a30d">main diagonal</text><text x="50" y="254" font-size="10.5" fill="#166534">O<tspan dy="3" font-size="8.5">A</tspan></text><text x="450" y="28" font-size="10.5" fill="#166534" text-anchor="end">O<tspan dy="3" font-size="8.5">B</tspan></text><text x="250" y="266" font-size="10.5" fill="#65a30d" text-anchor="middle">rice (kg) →</text><text x="22" y="135" font-size="10.5" fill="#65a30d" text-anchor="middle" transform="rotate(-90 22 135)">cloth (m) →</text></svg>',
                },
              ],
            },
            {
              q: 'From the lesson\'s endowment S — Asha (7, 2) with $U_A = 14$, Bimal (3, 4) with $U_B = 12$ — decide which of these allocations Pareto-dominate S: (i) Asha (5.5, 3.2); (ii) Asha (8, 1); (iii) Asha (5, 4).',
              solution: [
                'Recall the test: an allocation Pareto-dominates S only if both consumers end at least as well and at least one strictly better.',
                'Check (i): $U_A = 5.5 \\times 3.2 = 17.6 > 14$ and Bimal holds $(4.5,\\ 2.8)$ with $U_B = 4.5 \\times 2.8 = 12.6 > 12$ — both rise, so (i) dominates.',
                'Check (ii): $U_A = 8 \\times 1 = 8 < 14$ and Bimal holds $(2,\\ 5)$ with $U_B = 10 < 12$ — both fall, so (ii) fails outright.',
                'Check (iii): $U_A = 5 \\times 4 = 20 > 14$, but Bimal holds $(5,\\ 2)$ with $U_B = 10 < 12$ — Bimal loses, so (iii) fails.',
                'Hence only (i) Pareto-dominates S; it is exactly the post-trade point T of the lesson.',
              ],
              answer: 'Only (i), Asha (5.5, 3.2) with Bimal (4.5, 2.8), dominates S; (ii) hurts both consumers and (iii) hurts Bimal.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-the-contract-curve',
  number: '9.2',
  title: 'The Contract Curve',
  concepts: [
    'Contract curve',
    'Pareto efficiency',
    'Pareto improvement',
    'Marginal rate of substitution',
    'Tangency condition',
    'The core',
    'Gains from trade',
    'Efficiency versus fairness',
  ],
  objectives: [
    'Define Pareto efficiency precisely and test any allocation in the Edgeworth box for it using MRS readings',
    'Derive the contract curve for two traders with U = R times C and verify candidate points on and off it',
    'Compute the core from a stated endowment and explain why it is a clipped segment of the contract curve',
    'Construct two distinct Pareto-improving trades from an endowment and compare the utility pairs they deliver',
    'Separate the positive claim that an allocation is efficient from the normative claim that it is fair',
  ],
  prerequisites: ['micro-the-edgeworth-box'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 9.1 built the box: ten kilograms of rice along the width, six metres of cloth up the side, Asha measuring from the bottom-left origin and Bimal from the top-right. Every point of the box is a complete allocation of the two goods between the two people. We drew the **lens of mutual gains** around an endowment and argued that voluntary trade pushes the allocation towards the edge of that lens. This lesson names the destination.',
    },
    {
      kind: 'para',
      text: 'The name is the **contract curve**. It is the set of allocations at which the two indifference curves are tangent, so that the last mutually beneficial trade has already been made: off the curve the lens of gains is still open, on the curve it has closed to a point. We define the curve precisely, solve for it completely in the rice-and-cloth economy, clip it down to what voluntary trade can actually reach, and then face the question it leaves open — efficient for whom?',
    },
    { kind: 'heading', text: 'When No Mutually Beneficial Trade Remains' },
    {
      kind: 'para',
      text: 'Formality first, because the phrase "no further mutually beneficial trade" must be pinned down before it can be solved for. The concept economics uses entered with Vilfredo Pareto in the early twentieth century, and the whole of welfare economics stands on it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pareto efficiency',
      text: 'An allocation is said to be **Pareto efficient** (Pareto optimal) if no feasible reallocation can make at least one consumer better off without making any other consumer worse off. Equivalently, the allocation admits no **Pareto improvement** — a reallocation that helps someone and harms no one. Thus, an allocation fails to be efficient exactly when some feasible change would hurt nobody yet please somebody.',
    },
    {
      kind: 'para',
      text: 'In the box the definition turns geometric. If the two indifference curves through the current allocation cross, the crossing encloses a lens in which both consumers are strictly better off — a Pareto improvement is waiting inside. Only when the curves are tangent does the lens vanish: every movement away helps one consumer only by hurting the other. The **contract curve** is therefore the set of all tangency allocations, and it coincides with the Pareto-efficient set of the exchange economy. A **mutually beneficial trade** is simply a Pareto improvement executed through exchange.',
    },
    {
      kind: 'para',
      text: 'For example, take the endowment $\\omega = (4, 4)$ that this lesson keeps as its running start:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Asha holds 4 kg of rice and 4 m of cloth, so $U_A = 4 \\times 4 = 16$; Bimal holds the rest, $(6, 2)$, so $U_B = 6 \\times 2 = 12$.',
        'The allocation $(5.5, 3.3)$, constructed later in this lesson, delivers $U_A = 18.15$ and $U_B = 12.15$ — both rise, so moving there is a Pareto improvement.',
        'The allocation $(6, 3.6)$ delivers $U_A = 21.6$ but only $U_B = 9.6$ — Bimal falls, so that move is not a Pareto improvement even though its destination is efficient.',
      ],
    },
    {
      kind: 'para',
      text: 'Tangency also has an algebraic face. Curves are tangent when they share a slope, and the slope of an indifference curve is the **marginal rate of substitution**. So the contract curve is the solution set of a single equation imposed across the whole box: $MRS_A = MRS_B$. Everything in this lesson is that equation, solved, tested and interpreted.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Pareto efficient allocation', def: 'A feasible allocation at which no reallocation can make one consumer better off without making another worse off.' },
        { term: 'Pareto improvement', def: 'A reallocation that makes at least one consumer strictly better off and no consumer worse off.' },
        { term: 'Mutually beneficial trade', def: 'An exchange that leaves every participating consumer at least as well off as before, and at least one strictly better off.' },
        { term: 'Contract curve', def: 'The set of all tangency allocations in the Edgeworth box; the Pareto-efficient set of the exchange economy.' },
        { term: 'Exchange efficiency', def: 'The condition, in a pure exchange economy, that the two consumers have equal marginal rates of substitution.' },
      ],
    },
    { kind: 'heading', text: 'Solving The Tangency Condition' },
    {
      kind: 'para',
      text: 'Both consumers keep the simple preferences of Lesson 9.1: $U_A = R_A \\times C_A$ and $U_B = R_B \\times C_B$, utility being the bundle\'s kilograms of rice multiplied by its metres of cloth. The arithmetic of the MRS under this utility is worth isolating first, because it makes the entire contract curve computable by hand.',
    },
    {
      kind: 'derivation',
      title: 'The MRS Of Multiplicative Utility',
      statement: 'For a consumer whose utility is U = R × C, the marginal rate of substitution of rice for cloth collapses to a ratio of the bundle itself.',
      steps: [
        {
          label: 'Marginal utility of rice',
          formula: 'MU_R = \\frac{\\partial U}{\\partial R} = C',
          explanation: 'Holding cloth fixed, one extra kilogram of rice raises the product by exactly the cloth already held.',
        },
        {
          label: 'Marginal utility of cloth',
          formula: 'MU_C = \\frac{\\partial U}{\\partial C} = R',
          explanation: 'By the same logic, one extra metre of cloth raises utility by the rice already held.',
        },
        {
          label: 'Take the ratio',
          formula: 'MRS = \\frac{MU_R}{MU_C} = \\frac{C}{R}',
          explanation: 'The MRS of rice for cloth is marginal utility of rice over marginal utility of cloth: the metres of cloth the consumer will give up for one more kilogram of rice.',
        },
        {
          label: 'Read it off the indifference curve',
          formula: 'R\\,C = \\bar{U} \\Rightarrow \\frac{dC}{dR} = -\\frac{C}{R}',
          explanation: 'Along a level curve the change in utility is zero, so the curve slopes downward with exactly this magnitude — the same reading, now as a slope.',
        },
      ],
      result: 'For $U = R \\times C$ the MRS at any bundle is simply $MRS = C/R$: cloth held over rice held.',
    },
    {
      kind: 'para',
      text: 'Now impose tangency. If the two curves touch without crossing, the two consumers value rice in cloth at the same internal rate, so no swap of cloth for rice can please them both. That coincidence of rates is the whole content of exchange efficiency.',
    },
    {
      kind: 'equation',
      latex: 'MRS_A = MRS_B',
      note: 'The tangency condition: mutually beneficial trade is exhausted exactly when the two internal exchange rates coincide.',
    },
    {
      kind: 'derivation',
      title: 'Solving For The Contract Curve',
      statement: 'Imposing the tangency condition across the whole box, with rice totalling 10 kg and cloth totalling 6 m, yields the complete set of efficient allocations.',
      steps: [
        {
          label: 'Impose tangency',
          formula: '\\frac{C_A}{R_A} = \\frac{C_B}{R_B}',
          explanation: 'Each MRS is the C-over-R reading of its own bundle, from the derivation above.',
        },
        {
          label: 'Substitute the resource constraints',
          formula: '\\frac{C_A}{R_A} = \\frac{6 - C_A}{10 - R_A}',
          explanation: 'Whatever cloth Asha does not hold, Bimal holds; likewise for rice, because the totals 10 kg and 6 m are fixed.',
        },
        {
          label: 'Cross-multiply',
          formula: 'C_A\\,(10 - R_A) = R_A\\,(6 - C_A)',
          explanation: 'Denominators are safely positive at any interior allocation.',
        },
        {
          label: 'Watch the mixed product cancel',
          formula: '10\\,C_A - C_A R_A = 6\\,R_A - C_A R_A',
          explanation: 'The product $C_A R_A$ appears on both sides and drops out — the algebraic signature of this Cobb–Douglas tangency.',
        },
        {
          label: 'Solve',
          formula: '10\\,C_A = 6\\,R_A \\quad\\Rightarrow\\quad C_A = 0.6\\,R_A',
          explanation: 'A straight ray through Asha\'s origin with slope 0.6; at $R_A = 10$ it gives $C_A = 6$, Bimal\'s origin, so the ray runs corner to corner.',
        },
      ],
      result: 'The contract curve is the diagonal ray $C_A = 0.6\\,R_A$ for $0 \\le R_A \\le 10$ — the set of every tangency allocation in the box.',
    },
    {
      kind: 'para',
      text: 'The answer is remarkably clean, and the 0.6 is no accident. Re-running the same algebra with general totals $\\bar{R}$ and $\\bar{C}$ gives $C_A = (\\bar{C}/\\bar{R})\\,R_A$: with identical multiplicative preferences, the contract curve is always the diagonal through both origins, its slope the economy-wide cloth-to-rice ratio. Here that ratio is $6/10 = 0.6$.',
    },
    {
      kind: 'equation',
      latex: '\\frac{C_A}{R_A} = \\frac{6 - C_A}{10 - R_A} \\;\\Rightarrow\\; 10\\,C_A = 6\\,R_A \\;\\Rightarrow\\; C_A = 0.6\\,R_A',
      note: 'The tangency condition solved for the 10 kg rice, 6 m cloth economy.',
    },
    {
      kind: 'para',
      text: 'Claims deserve audits. The figure below tests five candidate allocations — three chosen on the diagonal, two off it — by computing the MRS reading on each side at each point. Wherever the two readings agree, the point is on the curve; wherever they differ, the indifference curves cross there, a lens of gains remains open, and the allocation is not efficient.',
    },
    {
      kind: 'figure',
      caption:
        'Auditing five allocations against the tangency condition. The green points lie on the contract curve: at (2, 1.2), (5, 3) and (7.5, 4.5) both MRS readings equal 0.6, so indifference curves touch and no mutually beneficial trade remains. The red points fail: at the endowment (4, 4) the readings are 1 against 0.33, and at (2, 4) they are 2 against 0.25 — the curves cross, a lens of gains stays open, and neither point is Pareto efficient.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 380" width="100%" role="img" aria-label="Edgeworth box with the contract curve diagonal and five marked allocations, three with equal MRS readings and two with unequal readings"><rect x="90" y="60" width="460" height="274" fill="#fef3c7" stroke="#166534" stroke-width="1.5"/><line x1="90" y1="334" x2="550" y2="60" stroke="#16a34a" stroke-width="2.5"/><g stroke="#166534" stroke-width="1.2"><line x1="90" y1="334" x2="90" y2="340"/><line x1="182" y1="334" x2="182" y2="340"/><line x1="274" y1="334" x2="274" y2="340"/><line x1="366" y1="334" x2="366" y2="340"/><line x1="458" y1="334" x2="458" y2="340"/><line x1="550" y1="334" x2="550" y2="340"/><line x1="90" y1="60" x2="84" y2="60"/><line x1="90" y1="150" x2="84" y2="150"/><line x1="90" y1="242" x2="84" y2="242"/><line x1="90" y1="334" x2="84" y2="334"/><line x1="90" y1="60" x2="90" y2="54"/><line x1="182" y1="60" x2="182" y2="54"/><line x1="274" y1="60" x2="274" y2="54"/><line x1="366" y1="60" x2="366" y2="54"/><line x1="458" y1="60" x2="458" y2="54"/><line x1="550" y1="60" x2="550" y2="54"/><line x1="550" y1="60" x2="556" y2="60"/><line x1="550" y1="150" x2="556" y2="150"/><line x1="550" y1="242" x2="556" y2="242"/><line x1="550" y1="334" x2="556" y2="334"/></g><g font-family="inherit" font-size="10.5" fill="#166534"><text x="90" y="352" text-anchor="middle">0</text><text x="182" y="352" text-anchor="middle">2</text><text x="274" y="352" text-anchor="middle">4</text><text x="366" y="352" text-anchor="middle">6</text><text x="458" y="352" text-anchor="middle">8</text><text x="550" y="352" text-anchor="middle">10</text><text x="78" y="64" text-anchor="end">6</text><text x="78" y="154" text-anchor="end">4</text><text x="78" y="246" text-anchor="end">2</text><text x="78" y="338" text-anchor="end">0</text><text x="90" y="48" text-anchor="middle">10</text><text x="182" y="48" text-anchor="middle">8</text><text x="274" y="48" text-anchor="middle">6</text><text x="366" y="48" text-anchor="middle">4</text><text x="458" y="48" text-anchor="middle">2</text><text x="550" y="48" text-anchor="middle">0</text><text x="561" y="64">0</text><text x="561" y="154">2</text><text x="561" y="246">4</text><text x="561" y="338">6</text></g><g font-family="inherit" font-size="11.5" fill="#166534" font-weight="600"><text x="320" y="368" text-anchor="middle">Rice for Asha (kg) →</text><text x="320" y="32" text-anchor="middle">← Rice for Bimal (kg)</text><text x="42" y="197" text-anchor="middle" transform="rotate(-90 42 197)">Cloth for Asha (m) ↑</text><text x="577" y="270" text-anchor="middle" transform="rotate(90 577 270)">Cloth for Bimal (m) ↓</text></g><text x="98" y="78" font-family="inherit" font-size="10.5" fill="#65a30d" font-weight="600">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = C</tspan><tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> / R</tspan><tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> · MRS</tspan><tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = C</tspan><tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> / R</tspan><tspan font-size="9" dy="3">B</tspan></text><text transform="translate(215 283) rotate(-31)" font-family="inherit" font-size="11" fill="#16a34a" font-weight="600">contract curve</text><g><line x1="188" y1="283" x2="243" y2="301" stroke="#166534" stroke-width="1.2"/><line x1="326" y1="201" x2="333" y2="232" stroke="#166534" stroke-width="1.2"/><line x1="443" y1="130" x2="552" y2="138" stroke="#166534" stroke-width="1.2"/><line x1="274" y1="144" x2="274" y2="122" stroke="#166534" stroke-width="1.2"/><line x1="178" y1="155" x2="170" y2="163" stroke="#166534" stroke-width="1.2"/></g><g font-family="inherit" font-size="11" fill="#166534"><text x="250" y="310">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 1.2/2 = 0.6</tspan></text><text x="250" y="324">MRS<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 4.8/8 = 0.6</tspan><tspan fill="#16a34a" font-weight="700"> ✓</tspan></text><text x="340" y="240">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 3/5 = 0.6</tspan></text><text x="340" y="254">MRS<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 3/5 = 0.6</tspan><tspan fill="#16a34a" font-weight="700"> ✓</tspan></text><text x="560" y="140">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 4.5/7.5 = 0.6</tspan></text><text x="560" y="154">MRS<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 1.5/2.5 = 0.6</tspan><tspan fill="#16a34a" font-weight="700"> ✓</tspan></text><text x="246" y="100" text-anchor="middle">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 4/4 = 1</tspan></text><text x="246" y="114" text-anchor="middle">MRS<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 2/6 ≈ 0.33</tspan><tspan fill="#dc2626" font-weight="700"> ✗</tspan></text><text x="100" y="172">MRS<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 4/2 = 2</tspan></text><text x="100" y="186">MRS<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 2/8 = 0.25</tspan><tspan fill="#dc2626" font-weight="700"> ✗</tspan></text></g><g><circle cx="182" cy="279" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.2"/><circle cx="320" cy="196" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.2"/><circle cx="435" cy="127" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.2"/><circle cx="274" cy="150" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="182" cy="150" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/></g><text x="62" y="352" font-family="inherit" font-size="11" fill="#166534" font-weight="600">O<tspan font-size="9" dy="3">A</tspan></text><text x="556" y="48" font-family="inherit" font-size="11" fill="#166534" font-weight="600">O<tspan font-size="9" dy="3">B</tspan></text></svg>',
    },
    {
      kind: 'example',
      title: 'Verifying five candidate allocations against the contract curve',
      steps: [
        'Test $(5, 3)$: Asha\'s reading is $3/5 = 0.6$; Bimal holds $(10-5, 6-3) = (5, 3)$, so his reading is also $3/5 = 0.6$. Equal — the point is on the curve.',
        'Test $(2, 1.2)$: Asha reads $1.2/2 = 0.6$; Bimal holds $(8, 4.8)$ and reads $4.8/8 = 0.6$. Equal — on the curve.',
        'Test $(7.5, 4.5)$: Asha reads $4.5/7.5 = 0.6$; Bimal holds $(2.5, 1.5)$ and reads $1.5/2.5 = 0.6$. Equal — on the curve.',
        'Test the endowment $(4, 4)$: Asha reads $4/4 = 1$; Bimal holds $(6, 2)$ and reads $2/6 \\approx 0.33$. Unequal — off the curve.',
        'Test $(2, 4)$: Asha reads $4/2 = 2$; Bimal holds $(8, 2)$ and reads $2/8 = 0.25$. Unequal — off the curve.',
        'Hence the diagonal passes the audit at every point tested on it and fails at every point tested off it.',
      ],
      answer: 'On the curve: (5, 3), (2, 1.2), (7.5, 4.5), each with MRS readings of 0.6 on both sides. Off it: (4, 4) with 1 against 0.33, and (2, 4) with 2 against 0.25.',
    },
    {
      kind: 'table',
      caption: 'The five-point audit of the contract curve C_A = 0.6 R_A. Bimal\'s bundle is always the complement of Asha\'s in the 10 kg and 6 m totals.',
      head: ['Point (rice, cloth for Asha)', 'Asha: MRS = cloth / rice', 'Bimal: MRS = cloth / rice', 'Verdict'],
      rows: [
        ['(5, 3)', '3/5 = 0.6', '3/5 = 0.6', 'on the curve'],
        ['(2, 1.2)', '1.2/2 = 0.6', '4.8/8 = 0.6', 'on the curve'],
        ['(7.5, 4.5)', '4.5/7.5 = 0.6', '1.5/2.5 = 0.6', 'on the curve'],
        ['(4, 4)', '4/4 = 1', '2/6 ≈ 0.33', 'off: 1 > 0.33'],
        ['(2, 4)', '4/2 = 2', '2/8 = 0.25', 'off: 2 > 0.25'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the two failures closely, because they carry the economics of trade. At the endowment Asha\'s MRS is 1 while Bimal\'s is about 0.33: Asha would surrender up to a full metre of cloth for another kilogram of rice, Bimal would part with only a third of a metre. Any rate of cloth per kilogram of rice between those two numbers leaves both strictly better off — that is the interior of the lens of Lesson 9.1. At $(2, 4)$ the gap widens to 2 against 0.25, and so does the scope for mutually beneficial exchange.',
    },
    { kind: 'heading', text: 'The Core: Efficiency Meets The Endowment' },
    {
      kind: 'para',
      text: 'Efficiency does not decide where the pair will land, and it says nothing about where they start. Voluntary trade obeys a second rule: nobody signs a deal that leaves them worse off than their endowment. Asha trades only if $U_A \\ge 16$; Bimal only if $U_B \\ge 12$. Each carries a **participation constraint** — a utility floor below which the answer is simply no.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The core',
      text: 'The **core** of an exchange economy is the set of Pareto-efficient allocations that no consumer can improve upon by refusing to trade and keeping the endowment. In the two-person box, the core is the segment of the contract curve on which **neither** consumer falls below the endowment utility. Thus, the core is the part of the contract curve lying between the two indifference curves drawn through the endowment point.',
    },
    {
      kind: 'para',
      text: 'So the core is the contract curve clipped by two utility floors. Finding it is pure arithmetic: run along the diagonal from Asha\'s origin until Asha\'s utility first reaches 16 — her floor — and stop where Bimal\'s utility falls to 12 — his ceiling. The derivation does this, and the figure below displays the result.',
    },
    {
      kind: 'derivation',
      title: 'Endpoints Of The Core',
      statement: 'From the endowment (4, 4), find the two points where the contract curve crosses the indifference curves drawn through the endowment.',
      steps: [
        {
          label: 'Record the endowment utilities',
          formula: 'U_A = 4 \\times 4 = 16, \\qquad U_B = 6 \\times 2 = 12',
          explanation: 'Asha starts at $(4, 4)$; Bimal holds everything else, $(6, 2)$.',
        },
        {
          label: 'Asha utility on the curve',
          formula: 'U_A = R_A \\times 0.6\\,R_A = 0.6\\,R_A^2',
          explanation: 'On the contract curve cloth is $C_A = 0.6 R_A$, so utility becomes a function of rice alone.',
        },
        {
          label: 'Asha floor',
          formula: '0.6\\,R_A^2 = 16 \\;\\Rightarrow\\; R_A = \\sqrt{80/3} \\approx 5.16',
          explanation: 'Below this rice holding Asha would be worse off than at the endowment, so she refuses to trade there.',
        },
        {
          label: 'Bimal utility on the curve',
          formula: 'U_B = (10 - R_A)(6 - 0.6\\,R_A) = 12',
          explanation: 'Bimal\'s utility along the diagonal, written in Asha coordinates; it falls as $R_A$ rises, since more rice for Asha is less for him.',
        },
        {
          label: 'Bimal ceiling',
          formula: '0.6\\,R_A^2 - 12\\,R_A + 48 = 0 \\;\\Rightarrow\\; R_A = 10 - 2\\sqrt{5} \\approx 5.53',
          explanation: 'Above this holding Bimal would fall below his endowment utility of 12 and vetoes the trade.',
        },
      ],
      result: 'The core is the segment $C_A = 0.6 R_A$ with $5.16 \\le R_A \\le 5.53$ — from $(5.16, 3.10)$ up to $(5.53, 3.32)$, both endpoints included.',
    },
    {
      kind: 'equation',
      latex: 'U_B = (10 - R_A)(6 - 0.6\\,R_A)',
      note: 'Bimal utility along the contract curve, in Asha coordinates — the expression behind his core endpoint.',
    },
    {
      kind: 'para',
      text: 'The figure below assembles the whole story. The box carries the full diagonal contract curve, the endowment $\\omega = (4, 4)$, and the two through-endowment indifference curves; where those curves cut the diagonal, the core begins and ends. The zoom panel magnifies the lens, because the core segment — from $(5.16, 3.10)$ to $(5.53, 3.32)$ — spans barely a third of a kilogram of rice. The two amber dots inside it are the trades constructed next.',
    },
    {
      kind: 'figure',
      caption:
        'The full Edgeworth box with the contract curve and the core. The diagonal C = 0.6R is the contract curve; the endowment ω = (4, 4) carries Asha\'s indifference curve (red, U_A = 16) and Bimal\'s (teal, U_B = 12). Where the two curves cut the diagonal, the core (orange) begins at (5.16, 3.10) and ends at (5.53, 3.32). The zoom panel magnifies the lens: the amber dots are the trades T₁ = (5.2, 3.12) and T₂ = (5.5, 3.3), both on the core. Notice how small the core is — every allocation the pair can reach by voluntary trade lies inside a third of a kilogram of rice.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 370" width="100%" role="img" aria-label="Edgeworth box with contract curve diagonal, core segment, endowment, indifference curves, and a zoom panel showing the core and two traded points"><rect x="70" y="110" width="300" height="180" fill="#fef3c7" stroke="#166534" stroke-width="1.5"/><rect x="420" y="130" width="310" height="200" fill="#fef3c7" stroke="#166534" stroke-width="1.5"/><g stroke="#166534" stroke-width="1.2"><line x1="70" y1="290" x2="70" y2="296"/><line x1="130" y1="290" x2="130" y2="296"/><line x1="190" y1="290" x2="190" y2="296"/><line x1="250" y1="290" x2="250" y2="296"/><line x1="310" y1="290" x2="310" y2="296"/><line x1="70" y1="110" x2="64" y2="110"/><line x1="70" y1="170" x2="64" y2="170"/><line x1="70" y1="230" x2="64" y2="230"/><line x1="70" y1="290" x2="64" y2="290"/><line x1="70" y1="110" x2="70" y2="104"/><line x1="130" y1="110" x2="130" y2="104"/><line x1="190" y1="110" x2="190" y2="104"/><line x1="250" y1="110" x2="250" y2="104"/><line x1="310" y1="110" x2="310" y2="104"/><line x1="370" y1="110" x2="370" y2="104"/><line x1="370" y1="110" x2="376" y2="110"/><line x1="370" y1="170" x2="376" y2="170"/><line x1="370" y1="230" x2="376" y2="230"/><line x1="370" y1="290" x2="376" y2="290"/></g><g font-family="inherit" font-size="10.5" fill="#166534"><text x="70" y="308" text-anchor="middle">0</text><text x="130" y="308" text-anchor="middle">2</text><text x="190" y="308" text-anchor="middle">4</text><text x="250" y="308" text-anchor="middle">6</text><text x="310" y="308" text-anchor="middle">8</text><text x="58" y="114" text-anchor="end">6</text><text x="58" y="174" text-anchor="end">4</text><text x="58" y="234" text-anchor="end">2</text><text x="58" y="294" text-anchor="end">0</text><text x="70" y="100" text-anchor="middle">10</text><text x="130" y="100" text-anchor="middle">8</text><text x="190" y="100" text-anchor="middle">6</text><text x="250" y="100" text-anchor="middle">4</text><text x="310" y="100" text-anchor="middle">2</text><text x="370" y="100" text-anchor="middle">0</text><text x="381" y="114">0</text><text x="381" y="174">2</text><text x="381" y="234">4</text><text x="381" y="294">6</text></g><g font-family="inherit" font-size="11.5" fill="#166534" font-weight="600"><text x="220" y="326" text-anchor="middle">Rice for Asha (kg) →</text><text x="220" y="84" text-anchor="middle">← Rice for Bimal (kg)</text><text x="36" y="200" text-anchor="middle" transform="rotate(-90 36 200)">Cloth for Asha (m) ↑</text><text x="407" y="200" text-anchor="middle" transform="rotate(90 407 200)">Cloth for Bimal (m) ↓</text></g><text x="64" y="348" font-family="inherit" font-size="11" fill="#166534" font-weight="600">O<tspan font-size="9" dy="3">A</tspan></text><text x="376" y="126" font-family="inherit" font-size="11" fill="#166534" font-weight="600">O<tspan font-size="9" dy="3">B</tspan></text><polyline points="70,146 100,150 130,155 160,158 190,170 205,177 220,182 235,190 250,200 260,208 270,218 280,230 290,245 300,264 310,290" fill="none" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/><polyline points="150,110 160,130 170,146 180,159 190,170 200,179 210,187 220,194 230,200 240,205 250,210 260,214 270,218 280,222 290,225 300,227 310,230 320,232 330,234 340,236 350,239 360,240 370,242" fill="none" stroke="#dc2626" stroke-width="2" stroke-linejoin="round"/><line x1="70" y1="290" x2="370" y2="110" stroke="#16a34a" stroke-width="2.5"/><text transform="translate(95 250) rotate(-31)" font-family="inherit" font-size="11" fill="#16a34a" font-weight="600">contract curve</text><line x1="225" y1="197" x2="236" y2="190.5" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/><circle cx="190" cy="170" r="4" fill="#1c1917"/><line x1="200" y1="156" x2="193" y2="164" stroke="#1c1917" stroke-width="1.2"/><text x="202" y="152" font-family="inherit" font-size="10.5" fill="#1c1917">ω (4, 4)</text><text x="82" y="136" font-family="inherit" font-size="10.5" fill="#0f766e" font-weight="600">U<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 12</tspan></text><text x="215" y="242" font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600">U<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 16</tspan></text><rect x="184" y="162" width="95" height="63" rx="6" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="279" y1="162" x2="420" y2="130" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 3"/><line x1="279" y1="225" x2="420" y2="330" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 3"/><text x="575" y="122" text-anchor="middle" font-family="inherit" font-size="11.5" fill="#166534" font-weight="600">Zoom on the core and the two trades</text><polyline points="420,144 440,150 460,157 480,164 500,172 520,181 540,190 560,200 580,211 593,218 620,236 640,250 660,266 680,283 700,303 724,330" fill="none" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/><polyline points="421,130 440,150 460,169 480,186 500,202 520,217 540,230 556,240 580,254 600,264 620,274 640,283 660,292 680,300 707,310 730,318" fill="none" stroke="#dc2626" stroke-width="2" stroke-linejoin="round"/><line x1="420" y1="322" x2="730" y2="136" stroke="#16a34a" stroke-width="2.5"/><line x1="556.4" y1="240.2" x2="592.8" y2="218.3" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/><circle cx="440" cy="150" r="4" fill="#1c1917"/><text x="447" y="143" font-family="inherit" font-size="10.5" fill="#1c1917">ω (4,4)</text><circle cx="560" cy="238" r="3.5" fill="#d97706" stroke="#ffffff" stroke-width="1"/><circle cx="590" cy="220" r="3.5" fill="#d97706" stroke="#ffffff" stroke-width="1"/><text x="497" y="146" font-family="inherit" font-size="10.5" fill="#0f766e" font-weight="600">Bimal U<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> = 12</tspan></text><text x="510" y="292" font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600">Asha U<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> = 16</tspan></text><text x="696" y="146" text-anchor="end" font-family="inherit" font-size="11" fill="#16a34a" font-weight="600">C = 0.6R</text><text x="598" y="256" font-family="inherit" font-size="11" fill="#ea580c" font-weight="700">core</text><line x1="581" y1="228" x2="593" y2="249" stroke="#ea580c" stroke-width="1.2"/><text x="468" y="242" font-family="inherit" font-size="10.5" fill="#166534">(5.16, 3.10)</text><line x1="543" y1="242" x2="552" y2="241" stroke="#166534" stroke-width="1.2"/><text x="636" y="206" font-family="inherit" font-size="10.5" fill="#166534">(5.53, 3.32)</text><line x1="632" y1="209" x2="600" y2="218" stroke="#166534" stroke-width="1.2"/><text x="578" y="244" font-family="inherit" font-size="11" fill="#d97706" font-weight="700">T₁</text><line x1="565" y1="240" x2="574" y2="242" stroke="#d97706" stroke-width="1.2"/><text x="598" y="246" font-family="inherit" font-size="11" fill="#d97706" font-weight="700">T₂</text><line x1="593" y1="225" x2="598" y2="234" stroke="#d97706" stroke-width="1.2"/><g font-family="inherit" font-size="10.5" fill="#166534"><text x="472" y="310">T₁ (5.2, 3.12)</text><text x="472" y="324">T₂ (5.5, 3.3)</text></g><g stroke="#166534" stroke-width="1.2"><line x1="440" y1="330" x2="440" y2="336"/><line x1="540" y1="330" x2="540" y2="336"/><line x1="640" y1="330" x2="640" y2="336"/><line x1="420" y1="200" x2="426" y2="200"/><line x1="420" y1="250" x2="426" y2="250"/></g><g font-family="inherit" font-size="10.5" fill="#166534"><text x="440" y="348" text-anchor="middle">4</text><text x="540" y="348" text-anchor="middle">5</text><text x="640" y="348" text-anchor="middle">6</text><text x="429" y="204">3.5</text><text x="429" y="254">3</text></g><text x="575" y="360" text-anchor="middle" font-family="inherit" font-size="11" fill="#166534" font-weight="600">Rice for Asha (kg)</text></svg>',
    },
    {
      kind: 'example',
      title: 'An efficient allocation that voluntary trade can never reach',
      steps: [
        'Test $(6, 3.6)$ against the curve: Asha reads $3.6/6 = 0.6$; Bimal holds $(4, 2.4)$ and reads $2.4/4 = 0.6$. The point is on the contract curve, hence Pareto efficient.',
        'Compute the utilities: $U_A = 6 \\times 3.6 = 21.6$ and $U_B = 4 \\times 2.4 = 9.6$.',
        'Compare with the endowment floors: Asha\'s $21.6$ clears her floor of 16, but Bimal\'s $9.6$ is below his floor of 12.',
        'Bimal therefore vetoes any proposal to move there from $\\omega = (4, 4)$: the move is not a Pareto improvement.',
        'Hence the point is efficient yet unreachable through voluntary trade from this endowment — it lies beyond Bimal\'s end of the core.',
      ],
      answer: '(6, 3.6) is Pareto efficient, with MRS = 0.6 on both sides, but it lies outside the core because U_B = 9.6 < 12; Bimal refuses to trade to it.',
    },
    { kind: 'heading', text: 'Trading To The Curve' },
    {
      kind: 'para',
      text: 'Any trade from $\\omega = (4, 4)$ that both parties accept must end on the core segment: stopping short of the curve would waste gains still available, and overshooting past the segment would break a participation constraint. Every point of the segment is in fact reachable — it only takes the right rate of cloth per kilogram of rice. Two trades make this concrete: the same start, the same efficient landing zone, two very different distributions of the gains.',
    },
    {
      kind: 'example',
      title: 'Two voluntary trades from the endowment (4, 4) — one favouring each trader',
      steps: [
        'Trade one favours Asha: she gives Bimal 0.7 m of cloth for 1.5 kg of rice, ending at $T_1 = (5.5, 3.3)$.',
        'Check efficiency: $3.3/5.5 = 0.6$ and Bimal\'s bundle $(4.5, 2.7)$ gives $2.7/4.5 = 0.6$ — on the core.',
        'Compute utilities: $U_A = 5.5 \\times 3.3 = 18.15$, up from 16; $U_B = 4.5 \\times 2.7 = 12.15$, up from 12. Both strictly gain.',
        'Trade two favours Bimal: Asha gives 0.88 m of cloth for 1.2 kg of rice, ending at $T_2 = (5.2, 3.12)$.',
        'Check efficiency: $3.12/5.2 = 0.6$ and Bimal\'s bundle $(4.8, 2.88)$ gives $2.88/4.8 = 0.6$ — on the core.',
        'Compute utilities: $U_A = 5.2 \\times 3.12 = 16.22$ and $U_B = 4.8 \\times 2.88 = 13.82$. Again both strictly gain.',
        'Hence both deals are Pareto improvements over the endowment and both land on the core, yet they split the gains very differently.',
      ],
      answer: 'T₁ = (5.5, 3.3) gives utilities (18.15, 12.15) and favours Asha; T₂ = (5.2, 3.12) gives (16.22, 13.82) and favours Bimal. Both are on the core; both beat the endowment (16, 12).',
    },
    {
      kind: 'table',
      caption: 'The same endowment, two efficient deals. The exchange rate of cloth per kilogram of rice is 0.7/1.5 ≈ 0.47 in trade one and 0.88/1.2 ≈ 0.73 in trade two — both inside the bargaining range set by the endowment MRS readings of 1 and 0.33.',
      head: ['Deal', 'Asha gives → receives', 'Final bundle', 'Utility pair', 'Gain over (16, 12)'],
      rows: [
        ['T₁, favouring Asha', '0.7 m cloth → 1.5 kg rice', '(5.5, 3.3)', '(18.15, 12.15)', 'Asha +2.15, Bimal +0.15'],
        ['T₂, favouring Bimal', '0.88 m cloth → 1.2 kg rice', '(5.2, 3.12)', '(16.22, 13.82)', 'Asha +0.22, Bimal +1.82'],
      ],
    },
    {
      kind: 'para',
      text: 'Both trades are Pareto improvements, both are efficient, and yet they are different deals: after $T_1$ the utility pair is $(18.15, 12.15)$, after $T_2$ it is $(16.22, 13.82)$. Nothing in the machinery of efficiency chooses between them. Where on the core the pair lands depends on bargaining power, patience and prices — on everything, in short, except the definition of efficiency itself.',
    },
    { kind: 'heading', text: 'What Efficiency Cannot Tell Us' },
    {
      kind: 'para',
      text: 'Walk the contract curve and watch the distributions pass by. At $(2, 1.2)$ the utilities are $2.4$ and $38.4$. At the midpoint $(5, 3)$ they are $15$ and $15$. At $(7.5, 4.5)$ they are $33.75$ and $3.75$. Every single one of these points is Pareto efficient. A theory that certifies all of them "optimal" is not using the everyday meaning of the word: it is only reporting that no further mutual gain is available at each of them, nothing more.',
    },
    {
      kind: 'para',
      text: 'Which efficient point is *fair* is a **value judgement** — a normative claim about what ought to be, which arithmetic cannot settle. The foundation book on economic method drew exactly this line as the distinction between positive statements, about what is, and normative statements, about what should be; the contract curve is where that distinction earns its keep in microeconomics. Efficiency is a positive, checkable property of an allocation. Fairness is a moral position about it, and the Pareto criterion is deliberately silent on distribution.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Efficiency is silent on distribution',
      text: 'Every point of the contract curve — from the allocations that favour Asha to those that favour Bimal — is equally "optimal" in the Pareto sense. The criterion ranks nothing; it certifies only that the gains from trade are exhausted. Ranking among efficient points requires an additional, normative standard, such as equality of utilities or the maximin rule.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two classic confusions',
      text: 'First, "Pareto efficient" does not mean fair, equal or good for society: an allocation giving one consumer nearly everything can be perfectly efficient. Second, the contract curve does not pass through every reasonable-looking point: the endowment (4, 4) splits the goods evenly yet fails the MRS test. Always audit with the tangency condition, never with the eye.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From Edgeworth\'s bargaining to the core',
      text: 'Francis Ysidro Edgeworth studied exactly this object in Mathematical Psychics (1881): the set of deals that no coalition of traders can better by going it alone. He conjectured his famous limit theorem — as the number of traders grows, this set shrinks towards the competitive allocations. The name "core" itself came later, from cooperative game theory in the 1950s through Donald Gillies. The two-person segment you have just computed is the smallest instance of the idea.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination relevance',
      text: 'University and exam-style welfare questions lean on this lesson\'s machinery in a fixed order: compute each MRS from the stated utility, test the tangency condition, derive the contract curve, then clip it into the core using the two endowment utilities. Practise until the five-point audit of the figure above runs in under two minutes by hand, and always state the endowment utilities before locating a core.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Core', def: 'The set of Pareto-efficient allocations at which no consumer falls below the endowment utility; in the box, the contract curve clipped by the two through-endowment indifference curves.' },
        { term: 'Participation constraint', def: 'The requirement that a consumer\'s utility after trading be at least the utility of the endowment; the floor below which a deal is refused.' },
        { term: 'Gains from trade', def: 'The utility increases available to the parties from moving an inefficient allocation to the contract curve.' },
        { term: 'Value judgement', def: 'A normative claim about what ought to be, which factual or mathematical analysis alone cannot settle.' },
      ],
    },
    {
      kind: 'formula',
      name: 'MRS for multiplicative utility',
      latex: 'MRS = \\frac{MU_R}{MU_C} = \\frac{C}{R}',
      note: 'For U = R × C: the metres of cloth a consumer will give up for one more kilogram of rice.',
    },
    {
      kind: 'formula',
      name: 'Exchange efficiency (tangency)',
      latex: 'MRS_A = MRS_B',
      note: 'The test for any candidate allocation: efficient exactly when the two MRS readings are equal.',
    },
    {
      kind: 'formula',
      name: 'Contract curve for two identical multiplicative traders',
      latex: 'C_A = \\frac{\\bar{C}}{\\bar{R}}\\,R_A',
      note: 'The diagonal ray through both origins; with rice totalling 10 kg and cloth 6 m this is C_A = 0.6 R_A.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'An allocation in the Edgeworth box is Pareto efficient when:',
          options: [
            'the two consumers enjoy equal utility',
            'no reallocation can make one consumer better off without making the other worse off',
            'it lies on the diagonal of the box',
            'both consumers sit on their highest possible indifference curves',
          ],
          answer: 1,
          explain:
            'This is the definition, and it is about feasibility, not equality. Equal utilities characterises at most one point of the curve here — (5, 3) — and can also hold at wasteful points, so it is neither necessary nor sufficient. The diagonal is this economy\'s contract curve only because both traders share the U = R × C form; it is a result, not the definition. And an indifference map has no highest curve, so the last option is meaningless as stated.',
        },
        {
          q: 'Asha holds 2 kg of rice and 4 m of cloth. Under U = R × C her MRS of rice for cloth is:',
          options: [
            '0.5 metres of cloth per kilogram of rice',
            '4 metres of cloth per kilogram of rice',
            '2 metres of cloth per kilogram of rice',
            '6 metres of cloth per kilogram of rice',
          ],
          answer: 2,
          explain:
            'MRS = cloth over rice = 4/2 = 2 metres per kilogram. 0.5 merely inverts the ratio (rice over cloth), 4 is the cloth quantity itself rather than a rate, and 6 is the economy\'s total cloth — none of these is Asha\'s willingness to exchange.',
        },
        {
          q: 'The contract curve of this lesson is C_A = 0.6 R_A because:',
          options: [
            'Asha and Bimal must end up with equal utilities',
            'the endowment (4, 4) happens to lie on it',
            'the tangency condition MRS_A = MRS_B simplifies, for U = R × C on both sides, to C_A/R_A = C_B/R_B and then to the diagonal',
            'the core must pass through both origins',
          ],
          answer: 2,
          explain:
            'The tangency condition is the entire derivation: equal MRS readings force C_A/R_A = C_B/R_B, the mixed products cancel, and 10 C_A = 6 R_A remains. Equal utilities hold only at (5, 3), one point among infinitely many efficient ones. The endowment (4, 4) fails the MRS test (1 against 0.33) and lies off the curve. The curve does pass through the origins, but that is a consequence of the tangency algebra, not a reason for it.',
        },
        {
          q: 'The core of this exchange economy is best described as:',
          options: [
            'the entire contract curve',
            'the set of allocations giving equal utility to both consumers',
            'the lens of mutual gains around the endowment',
            'the segment of the contract curve on which neither consumer falls below the endowment utility',
          ],
          answer: 3,
          explain:
            'The core is the efficient set clipped by the two participation constraints — here from (5.16, 3.10) to (5.53, 3.32). The whole contract curve includes points such as (6, 3.6) that Bimal would veto. Equal utility pins down at most the single point (5, 3). The lens is the set of Pareto improvements over the endowment, most of which are still inefficient, so it is not the core either.',
        },
        {
          q: 'The point (6, 3.6) lies on the contract curve, yet from the endowment (4, 4) it cannot be reached by voluntary trade because:',
          options: [
            'it is not Pareto efficient',
            'Asha would end below her endowment utility of 16',
            'Bimal would end at (4, 2.4) with U_B = 9.6, below his endowment utility of 12',
            'the core ends at (7.5, 4.5)',
          ],
          answer: 2,
          explain:
            'Bimal holds the complement (4, 2.4), so his utility is 4 × 2.4 = 9.6 < 12 and he refuses. The point is efficient — both MRS readings are 0.6 — so confusing it with inefficiency misses the lesson that efficiency and reachability differ. Asha gains hugely there (21.6 > 16). And the core ends near R_A ≈ 5.53, far short of both 6 and 7.5.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L3',
          questions: [
            {
              q: 'In the rice-and-cloth economy of this lesson (totals 10 kg and 6 m, U = R × C on both sides), test whether (3, 1.8) and (6, 4) lie on the contract curve.',
              solution: [
                'Take Asha\'s reading at (3, 1.8): cloth over rice gives 1.8/3 = 0.6.',
                'Now Bimal holds the complement (7, 4.2), and 4.2/7 = 0.6, so MRS_A = MRS_B and (3, 1.8) is on the curve.',
                'Check (6, 4) next: Asha reads 4/6 ≈ 0.67, while Bimal holds (4, 2) and reads 2/4 = 0.5.',
                'So the readings differ, the indifference curves cross at (6, 4), and a lens of gains remains open there.',
                'Hence (3, 1.8) is efficient and (6, 4) is not.',
              ],
              answer: '(3, 1.8) is on the contract curve (0.6 = 0.6); (6, 4) is not (0.67 ≠ 0.5).',
            },
            {
              q: 'Suppose instead the endowment gives Asha (6, 3) and Bimal (4, 3). Find the core on the contract curve C_A = 0.6 R_A.',
              solution: [
                'Split the endowment utilities first: $U_A = 6 \\times 3 = 18$ and $U_B = 4 \\times 3 = 12$.',
                'Take Asha\'s floor on the curve: $0.6 R^2 = 18$ gives $R = \\sqrt{30} \\approx 5.48$, the point (5.48, 3.29).',
                'Take Bimal\'s ceiling: $(10 - R)(6 - 0.6R) = 12$ simplifies to $R^2 - 20R + 80 = 0$, so $R = 10 - 2\\sqrt{5} \\approx 5.53$, the point (5.53, 3.32).',
                'Check a middle candidate: at R = 5.5 the utilities are 18.15 and 12.15, both above the floors.',
                'Hence the core runs from (5.48, 3.29) to (5.53, 3.32) — Asha\'s richer start has pushed her floor up from this lesson\'s 5.16.',
              ],
              answer: 'The core is the diagonal segment from (5.48, 3.29) to (5.53, 3.32).',
            },
            {
              q: 'From the endowment (4, 4) of this lesson, decide for the allocation (5.8, 3.48): (a) is it on the contract curve? (b) is it in the core? (c) is it a Pareto improvement over the endowment?',
              solution: [
                'Test the curve: Asha reads 3.48/5.8 = 0.6 and Bimal holds (4.2, 2.52) with 2.52/4.2 = 0.6.',
                'So (a) yes — the point is on the contract curve and is Pareto efficient.',
                'Compute utilities: $U_A = 5.8 \\times 3.48 \\approx 20.18$ and $U_B = 4.2 \\times 2.52 \\approx 10.58$.',
                'Compare with the floors (16 and 12): Asha clears hers, Bimal falls below his, so (b) the point is outside the core and Bimal vetoes it.',
                'Since Bimal drops from 12 to about 10.58, (c) the move is not a Pareto improvement either.',
              ],
              answer: 'On the curve yes; in the core no; Pareto improvement no — U_A ≈ 20.2 rises but U_B ≈ 10.6 falls below 12.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An examiner asserts: every allocation in the core is Pareto efficient, but not every Pareto-efficient allocation is in the core. Justify both halves with the numbers of this lesson.',
              solution: [
                'Take the first half: core allocations are defined as a segment of the contract curve, and every contract-curve point has MRS_A = MRS_B, so no further mutually beneficial trade exists there.',
                'So the core is a subset of the efficient set.',
                'Now the second half: test (6, 3.6), which is on the curve since 3.6/6 = 0.6 and Bimal\'s (4, 2.4) also reads 0.6.',
                'From the endowment (4, 4), however, Bimal\'s utility there is 4 × 2.4 = 9.6, below his endowment utility of 12.',
                'So Bimal refuses the move, and (6, 3.6) is efficient yet unreachable by voluntary trade.',
                'Hence the inclusion is strict whenever the endowment lies off the curve.',
              ],
              answer: 'The core is always a subset of the contract curve; the efficient point (6, 3.6) lies outside it because Bimal vetoes the move (9.6 < 12).',
            },
            {
              q: 'Two consumers both have U = R × C. The economy totals are R-bar kilograms of rice and C-bar metres of cloth. Show that the contract curve is C_A = (C-bar / R-bar) R_A for any totals whatsoever.',
              solution: [
                'Split the tangency condition into its two readings: $C_A/R_A = C_B/R_B$.',
                'Substitute the resource constraints $R_B = \\bar{R} - R_A$ and $C_B = \\bar{C} - C_A$.',
                'Check the cross-multiplication: $C_A(\\bar{R} - R_A) = R_A(\\bar{C} - C_A)$.',
                'Now expand both sides: $C_A\\bar{R} - C_A R_A = R_A\\bar{C} - R_A C_A$, and the mixed product appears identically on both sides.',
                'So it cancels, leaving $C_A \\bar{R} = R_A \\bar{C}$, or $C_A = (\\bar{C}/\\bar{R}) R_A$.',
                'Hence the contract curve is always the diagonal ray through both origins, with slope equal to total cloth over total rice.',
              ],
              answer: 'The contract curve is the ray from Asha\'s origin through Bimal\'s origin, with slope equal to total cloth divided by total rice — 0.6 when the totals are 10 kg and 6 m.',
            },
            {
              q: 'Bimal complains that trade never happens. The endowment is Asha (5, 3), Bimal (5, 3), with the usual U = R × C and totals 10 kg and 6 m. Find the core and explain his complaint.',
              solution: [
                'Split the endowment utilities: both equal $5 \\times 3 = 15$.',
                'Check the endowment against the curve: Asha reads 3/5 = 0.6 and Bimal reads 3/5 = 0.6, so the endowment already lies on the contract curve.',
                'Take Asha\'s floor on the curve: $0.6 R^2 = 15$ gives R = 5, since 0.6 × 25 = 15.',
                'Take Bimal\'s ceiling: $(10 - R)(6 - 0.6R) = 15$ simplifies to $R^2 - 20R + 75 = 0$, whose roots are 5 and 15.',
                'So $U_A \\ge 15$ forces R ≥ 5 while $U_B \\ge 15$ forces R ≤ 5, and both bind only at R = 5.',
                'Hence the core is the single allocation (5, 3) — the endowment itself — so no voluntary trade can occur, which is exactly Bimal\'s complaint.',
              ],
              answer: 'The core collapses to the single point (5, 3): the endowment is already efficient, so no mutually beneficial trade exists.',
              figures: [
                {
                  caption:
                    'The symmetric endowment (5, 3) gives each trader utility 15 and already sits on the contract curve, so the two through-endowment indifference curves touch the diagonal only there — the core is the single point ω itself.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 252" width="100%" role="img" aria-label="Small Edgeworth box where the endowment lies on the contract curve and the core is a single point"><rect x="50" y="50" width="260" height="156" fill="#fef3c7" stroke="#166534" stroke-width="1.5"/><line x1="50" y1="206" x2="310" y2="50" stroke="#16a34a" stroke-width="2.5"/><g stroke="#166534" stroke-width="1.2"><line x1="50" y1="206" x2="50" y2="212"/><line x1="102" y1="206" x2="102" y2="212"/><line x1="154" y1="206" x2="154" y2="212"/><line x1="206" y1="206" x2="206" y2="212"/><line x1="258" y1="206" x2="258" y2="212"/><line x1="310" y1="206" x2="310" y2="212"/><line x1="50" y1="50" x2="44" y2="50"/><line x1="50" y1="102" x2="44" y2="102"/><line x1="50" y1="154" x2="44" y2="154"/><line x1="50" y1="206" x2="44" y2="206"/></g><g font-family="inherit" font-size="10.5" fill="#166534"><text x="50" y="224" text-anchor="middle">0</text><text x="102" y="224" text-anchor="middle">2</text><text x="154" y="224" text-anchor="middle">4</text><text x="206" y="224" text-anchor="middle">6</text><text x="258" y="224" text-anchor="middle">8</text><text x="310" y="224" text-anchor="middle">10</text><text x="40" y="54" text-anchor="end">6</text><text x="40" y="106" text-anchor="end">4</text><text x="40" y="158" text-anchor="end">2</text><text x="40" y="210" text-anchor="end">0</text></g><g font-family="inherit" font-size="11.5" fill="#166534" font-weight="600"><text x="180" y="240" text-anchor="middle">Rice for Asha (kg)</text><text x="180" y="40" text-anchor="middle">Rice for Bimal (kg)</text><text x="24" y="128" text-anchor="middle" transform="rotate(-90 24 128)">Cloth for Asha (m)</text><text x="328" y="128" text-anchor="middle" transform="rotate(90 328 128)">Cloth for Bimal (m)</text></g><circle cx="180" cy="128" r="8" fill="none" stroke="#ea580c" stroke-width="2"/><circle cx="180" cy="128" r="4" fill="#1c1917"/><line x1="172" y1="108" x2="175" y2="119" stroke="#166534" stroke-width="1.2"/><text x="118" y="112" font-family="inherit" font-size="10.5" fill="#166534">ω = (5, 3)</text><line x1="189" y1="132" x2="196" y2="136" stroke="#ea580c" stroke-width="1.2"/><text x="198" y="140" font-family="inherit" font-size="10.5" fill="#ea580c" font-weight="700">core = this one point</text><text x="198" y="156" font-family="inherit" font-size="10.5" fill="#65a30d">no trade helps both</text></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-welfare-theorems',
  number: '9.3',
  title: 'The Welfare Theorems',
  concepts: [
    'First Welfare Theorem',
    'Second Welfare Theorem',
    'classical assumptions',
    'lump-sum transfer',
    'invisible hand',
    'separability of efficiency and distribution',
    'endowments as the policy handle',
    'diagnostic use of the theorems',
  ],
  objectives: [
    'State both welfare theorems precisely and name the four classical assumptions they rest on',
    'Verify a competitive equilibrium in the box economy and confirm that it lands on the contract curve',
    'Show, with numbers, two endowment redistributions steering the same market to different efficient points',
    'Explain in words why lump-sum transfers are ideal in theory and rare in practice',
    'Use the first theorem diagnostically to locate which assumption a given market failure breaks',
  ],
  prerequisites: ['micro-the-contract-curve'],
  blocks: [
    { kind: 'para', text: 'Lesson 9.2 ended with a curve and two open questions. The contract curve of the rice-and-cloth box lists every Pareto-efficient split of the economy\'s goods, and the core showed which of those splits a given endowment can reach by unanimous consent. But nothing yet says that the market will find the curve — or that a policymaker with a distributional conscience can choose the landing point. The two welfare theorems answer exactly these two questions, and they are the crown of general equilibrium theory.' },
    { kind: 'para', text: 'The theorems also complete an arc the book began in chapter 5. There the competitive benchmark was partial: one market, its price taken as given, the rest of the economy frozen. General equilibrium melts the ice — all markets at once, every price endogenous, every budget tied to every other. The surprise is how much of the partial story survives, and how precisely it survives.' },

    { kind: 'heading', text: 'The First Theorem: The Invisible Hand, Made Precise' },
    { kind: 'para', text: 'Recall what competitive equilibrium means in this chapter\'s box: rice 10, cloth 6, Asha and Bimal each with utility $U = R \\times C$. Each trader treats the two prices as given — numbers announced from outside, not levers to pull — and buys the best affordable bundle. An equilibrium is a price pair at which both markets clear: the chosen bundles add up exactly to the economy\'s 10 rice and 6 cloth.' },
    { kind: 'para', text: 'The **First Welfare Theorem** claims that this mundane, self-interested procedure never misses the contract curve. It is Adam Smith\'s invisible hand compressed into a provable sentence. But the theorem is a conditional: its power flows from four classical assumptions, and each deserves to be read honestly — for what it delivers and for when it breaks.' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) Price-taking: every trader is too small to move the prices they face — no buyer or seller has market power.',
      '(ii) Complete markets: a market — and so a price — exists for every good, risk and date; everything that matters can be traded.',
      '(iii) No externalities: one trader\'s consumption or production enters nobody else\'s wellbeing; all costs and benefits flow through prices.',
      '(iv) Full information: traders know the prices and the qualities of what they trade; nothing hidden distorts a deal.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'First Welfare Theorem', text: 'If all markets are competitive — price-taking, complete markets, no externalities, full information — then every competitive equilibrium allocation is Pareto efficient: no feasible reallocation can make one consumer better off without making another worse off. In the box: the equilibrium always lands on the contract curve.' },
    { kind: 'para', text: 'Each assumption does real work. Price-taking makes prices common signals rather than strategic tools — chapter 6 showed what a monopolist does to a price it controls. Complete markets puts every value on one ledger — if clean air cannot be bought, no price registers how much anyone values it. No externalities keeps every cost inside somebody\'s budget constraint. Full information keeps every trade voluntary in the fullest sense: informed, not merely willing.' },
    { kind: 'callout', tone: 'insight', title: 'Why Prices Are the Message', text: 'The theorem\'s deep point: prices condense everything everyone wants into one number per market. A trader needs no knowledge of anyone else\'s preferences — the price ratio does the coordinating. That is why interfering with prices interferes with the coordination itself, a theme the second theorem will exploit.' },
    { kind: 'derivation', title: 'The Equilibrium Price Ratio in the Box', statement: 'In the rice-and-cloth box with $U = R \\times C$ for both traders, find the price ratio at which both markets clear, whatever the split of endowments.', steps: [
      { label: 'Halve the budgets', formula: 'R_i = \\frac{m_i}{2 p_R}, \\qquad C_i = \\frac{m_i}{2 p_C}', explanation: 'With $U = R \\times C$, each consumer spends half of income on each good — the Cobb-Douglas property the box inherits.' },
      { label: 'Value the whole box', formula: 'm_A + m_B = 10 p_R + 6 p_C', explanation: 'Every rupee of income is the value of somebody\'s endowment, and the box holds 10 rice and 6 cloth in all.' },
      { label: 'Clear the rice market', formula: '\\frac{10 p_R + 6 p_C}{2 p_R} = 10', explanation: 'Total rice demanded must equal the 10 units the box contains.' },
      { label: 'Solve', formula: '10 p_R + 6 p_C = 20 p_R \\quad \\Rightarrow \\quad \\frac{p_R}{p_C} = \\frac{6}{10} = 0.6', explanation: 'The cloth market clears at the same prices automatically: total cloth demand comes to exactly 6 units.' },
    ], result: 'The competitive price ratio is $p_R / p_C = 0.6$ — exactly the common MRS at every point of the contract curve, whatever the endowment split.' },
    { kind: 'example', title: 'Check that the equal split (5, 3) each is efficient, and find prices that support it', steps: [
      'Set up the split: Asha (5, 3), Bimal (5, 3) — feasible, since $5 + 5 = 10$ rice and $3 + 3 = 6$ cloth, and each enjoys $U = 5 \\times 3 = 15$.',
      'Check efficiency: $MRS = C/R = 3/5 = 0.6$ for both — equal, so the split sits on the contract curve $C = 0.6R$.',
      'Take supporting prices in ratio 0.6: $p_R = 3$, $p_C = 5$. The bundle (5, 3) costs each consumer $3 \\times 5 + 5 \\times 3 = 30$.',
      'Check the choice: with income 30 and $U = R \\times C$, each consumer spends 15 on rice (5 units) and 15 on cloth (3 units) — (5, 3) is what each freely buys.',
      'Hence the equal split is efficient, and it is exactly what both consumers choose at prices 3 and 5 when each holds wealth 30.',
    ], answer: 'The equal split is on the contract curve (MRS 0.6 both, U = 15 each) and is supported by prices 3 : 5 with wealth 30 apiece.' },
    { kind: 'example', title: 'From the endowment (7, 3) and (3, 3), find where competitive trade lands', steps: [
      'Set up: endowment Asha (7, 3), Bimal (3, 3) — the totals are 10 rice and 6 cloth, as required.',
      'Check the start is off the curve: $MRS_A = 3/7 \\approx 0.43$ against $MRS_B = 3/3 = 1$ — unequal, so gains from trade exist.',
      'Take the market-clearing prices from the derivation above: ratio 0.6, so $p_R = 3$ and $p_C = 5$.',
      'Compute wealth: Asha holds $3 \\times 7 + 5 \\times 3 = 36$; Bimal holds $3 \\times 3 + 5 \\times 3 = 24$.',
      'Halve the budgets: Asha buys 6 rice and 3.6 cloth; Bimal buys 4 rice and 2.4 cloth — totals 10 and 6, so both markets clear.',
      'Check the landing: $3.6/6 = 2.4/4 = 0.6$, so the equilibrium (6, 3.6) and (4, 2.4) lies on the contract curve, with utilities 21.6 and 9.6 — up from 21 and 9, so both traders gain.',
      'Hence self-interested trade from an arbitrary start lands on the efficient set — the first theorem in numbers.',
    ], answer: 'Competitive equilibrium: Asha (6, 3.6), Bimal (4, 2.4) at prices 3 : 5 — on the contract curve, both strictly better off.' },
    { kind: 'equation', latex: '3R + 5C = 36', note: 'Asha\'s budget line through the endowment (7, 3) at prices 3 and 5 — the dashed trade path in the figure below.' },
    { kind: 'figure', caption: 'Panel (a) — the first theorem\'s message. The box of this chapter (rice 10, cloth 6, $U = R \\times C$ for both) with its contract curve $C = 0.6R$. The endowment (7, 3) starts off the curve, with MRS $3/7 \\approx 0.43$ against $1$ — gains unexploited. At the equilibrium prices 3 : 5 both traders move along the budget line to $E^1 = (6, 3.6)$, exactly on the curve. Notice the move: Asha sells 1 rice and buys 0.6 cloth, and at the landing MRS $= 0.6$ for both.', svg: '<svg viewBox="0 0 560 344" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Edgeworth box: an endowment off the contract curve trades along the budget line to an equilibrium point on the curve" style="width:100%;height:auto;font-family:sans-serif"><defs><marker id="m1t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker></defs><rect x="90" y="60" width="360" height="216" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/><text x="90" y="294" font-size="11" fill="#1c1917" text-anchor="middle">0</text><text x="162" y="294" font-size="11" fill="#1c1917" text-anchor="middle">2</text><text x="234" y="294" font-size="11" fill="#1c1917" text-anchor="middle">4</text><text x="306" y="294" font-size="11" fill="#1c1917" text-anchor="middle">6</text><text x="378" y="294" font-size="11" fill="#1c1917" text-anchor="middle">8</text><text x="450" y="294" font-size="11" fill="#1c1917" text-anchor="middle">10</text><text x="82" y="279" font-size="11" fill="#1c1917" text-anchor="end">0</text><text x="82" y="207" font-size="11" fill="#1c1917" text-anchor="end">2</text><text x="82" y="135" font-size="11" fill="#1c1917" text-anchor="end">4</text><text x="82" y="63" font-size="11" fill="#1c1917" text-anchor="end">6</text><line x1="90" y1="276" x2="450" y2="60" stroke="#16a34a" stroke-width="2.6"/><line x1="162" y1="60" x2="450" y2="232.8" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/><line x1="342" y1="168" x2="311" y2="149.5" stroke="#ea580c" stroke-width="2.6" marker-end="url(#m1t)"/><circle cx="342" cy="168" r="5" fill="#ffffff" stroke="#1c1917" stroke-width="1.6"/><circle cx="306" cy="146.4" r="5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/><text x="140" y="266" font-size="12" fill="#166534">contract curve (C = 0.6R)</text><text x="266" y="154" font-size="11.5" fill="#ea580c" text-anchor="end">budget line (3 : 5)</text><text x="334" y="190" font-size="11.5" fill="#1c1917" text-anchor="end">ω¹ (7, 3)</text><text x="316" y="130" font-size="11.5" fill="#166534" text-anchor="middle">E¹ (6, 3.6)</text><text x="270" y="316" font-size="12" fill="#166534" text-anchor="middle">Asha\'s rice (10 in all) →</text><text x="34" y="168" font-size="12" fill="#166534" text-anchor="middle" transform="rotate(-90 34 168)">Asha\'s cloth (6 in all) ↑</text><text x="94" y="330" font-size="11" fill="#0f766e">Asha\'s origin (0, 0)</text><text x="450" y="48" font-size="11" fill="#0f766e" text-anchor="end">Bimal\'s origin (10, 6)</text></svg>' },
    { kind: 'derivation', title: 'Why the First Theorem Holds', statement: 'In an exchange economy with two consumers, show that no feasible allocation can make both strictly better off than a competitive equilibrium allocation.', steps: [
      { label: 'Assume a rival', formula: 'u_A(y_A) > u_A(x_A) \\quad \\text{and} \\quad u_B(y_B) > u_B(x_B)', explanation: 'Let $x$ be the equilibrium allocation at prices $p$, and suppose some feasible allocation $y$ beats it for both traders.' },
      { label: 'Price out the preference', formula: 'p \\cdot y_A > p \\cdot e_A \\quad \\text{and} \\quad p \\cdot y_B > p \\cdot e_B', explanation: 'Trader $i$ chose $x_i$ as the best affordable bundle, where affordable means costing no more than the endowment $e_i$. A strictly better bundle must cost strictly more.' },
      { label: 'Add the two budgets', formula: 'p \\cdot (y_A + y_B) > p \\cdot (e_A + e_B)', explanation: 'Strict inequalities survive addition: the rival plan costs society strictly more than its endowment is worth.' },
      { label: 'Meet feasibility', formula: 'y_A + y_B \\le e_A + e_B \\quad \\Rightarrow \\quad p \\cdot (y_A + y_B) \\le p \\cdot (e_A + e_B)', explanation: 'But $y$ is feasible — it uses no more of any good than the economy has — and with positive prices a smaller bundle cannot cost more.' },
    ], result: 'The last two lines contradict each other, so no such rival exists: the equilibrium $x$ is Pareto efficient. One more line — non-satiated preferences, assumed throughout — extends the argument to rivals that help one trader at no one\'s expense.' },
    { kind: 'para', text: 'The same four lines are the theorem\'s fine print, and honesty requires reading them that way. Externalities arrive in chapter 10 with their own price tags. Market power — price-taking failed — is chapter 6\'s monopoly deadweight loss. Missing markets are why future generations cannot bid for the climate. Information failures leave prices carrying the wrong message. The figure below maps the four doors to failure.' },
    { kind: 'figure', caption: 'The fine-print map. Each classical assumption of the first theorem, and the failure mode that breaks it. The theorem\'s practical power is diagnostic: when an economy misbehaves, check which door was left open — market power (chapter 6), externalities (chapter 10), a missing market, or hidden information — and the remedy\'s chapter follows.', svg: '<svg viewBox="0 0 640 464" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A map of the four classical assumptions and the failure mode that breaks each" style="width:100%;height:auto;font-family:sans-serif"><defs><marker id="m3a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><text x="188" y="34" font-size="13" font-weight="600" fill="#166534" text-anchor="middle">The classical assumptions</text><text x="502" y="34" font-size="13" font-weight="600" fill="#dc2626" text-anchor="middle">If it fails</text><rect x="56" y="56" width="264" height="64" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/><text x="188" y="81" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Price-taking</text><text x="188" y="101" font-size="11" fill="#1c1917" text-anchor="middle">every trader too small to move prices</text><line x1="328" y1="88" x2="392" y2="88" stroke="#d97706" stroke-width="2.4" marker-end="url(#m3a)"/><rect x="404" y="56" width="196" height="64" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/><text x="502" y="81" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle">Market power</text><text x="502" y="101" font-size="11" fill="#1c1917" text-anchor="middle">monopoly pricing (chapter 6)</text><rect x="56" y="144" width="264" height="64" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/><text x="188" y="169" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Complete markets</text><text x="188" y="189" font-size="11" fill="#1c1917" text-anchor="middle">a price for every good, risk, date</text><line x1="328" y1="176" x2="392" y2="176" stroke="#d97706" stroke-width="2.4" marker-end="url(#m3a)"/><rect x="404" y="144" width="196" height="64" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/><text x="502" y="169" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle">Missing markets</text><text x="502" y="189" font-size="11" fill="#1c1917" text-anchor="middle">no price for clean air, the future</text><rect x="56" y="232" width="264" height="64" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/><text x="188" y="257" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">No externalities</text><text x="188" y="277" font-size="11" fill="#1c1917" text-anchor="middle">costs and benefits flow through prices</text><line x1="328" y1="264" x2="392" y2="264" stroke="#d97706" stroke-width="2.4" marker-end="url(#m3a)"/><rect x="404" y="232" width="196" height="64" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/><text x="502" y="257" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle">Externalities</text><text x="502" y="277" font-size="11" fill="#1c1917" text-anchor="middle">pollution, congestion (chapter 10)</text><rect x="56" y="320" width="264" height="64" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/><text x="188" y="345" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Full information</text><text x="188" y="365" font-size="11" fill="#1c1917" text-anchor="middle">prices and qualities known to all</text><line x1="328" y1="352" x2="392" y2="352" stroke="#d97706" stroke-width="2.4" marker-end="url(#m3a)"/><rect x="404" y="320" width="196" height="64" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/><text x="502" y="345" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle">Asymmetric information</text><text x="502" y="365" font-size="11" fill="#1c1917" text-anchor="middle">lemons, hidden risk</text><rect x="56" y="404" width="544" height="44" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.8"/><text x="328" y="421" font-size="12" fill="#166534" text-anchor="middle">Break any one assumption and the efficiency guarantee lapses —</text><text x="328" y="439" font-size="12" fill="#166534" text-anchor="middle">the first theorem becomes a diagnostic checklist (chapter 10 prices the failures)</text></svg>' },
    { kind: 'para', text: 'So the first theorem answers the first question: the market does find the curve. It says nothing about which point — an equilibrium handing Asha utility 21.6 and Bimal 9.6 is exactly as efficient as the equal split of 15 each. If society wants a different landing, must it abandon the market? The second theorem says no, and that is its audacity.' },

    { kind: 'heading', text: 'The Second Theorem: Efficiency and Distribution Are Separate Jobs' },
    { kind: 'para', text: 'Stated plainly: any Pareto-efficient allocation whatsoever — any point on the contract curve — can be reached as a competitive equilibrium, provided the economy starts from a suitably redistributed endowment. Efficiency is delivered by prices; distribution is decided by the starting point. The two jobs are separable, and society need not choose between using the market and caring about who gets what.' },
    { kind: 'para', text: 'The policy meaning is easy to state and hard to overstate. Compare the two instruments. Interfering in prices — ceilings, floors, taxes on trades — blurs the signals that deliver efficiency; chapter 6 quantified the deadweight. Moving the endowment leaves every price intact: after the transfer, the same competitive machinery runs and lands on the curve, at a different point. **The endowment, not the price, is the handle.**' },
    { kind: 'callout', tone: 'theorem', title: 'Second Welfare Theorem', text: 'Any Pareto-efficient allocation can be achieved as a competitive equilibrium from a suitable redistribution of initial endowments (given convex preferences). The market need not be abandoned to change the distribution: redistribute the starting point, and price-taking trade does the rest.' },
    { kind: 'callout', tone: 'definition', title: 'Lump-Sum Transfer', text: 'A transfer of endowments is said to be lump-sum if its size depends only on the recipient\'s given holdings and on nothing the recipient does or chooses. Thus the transfer is a function of the starting point alone, never of the choices made from it.' },
    { kind: 'para', text: 'For example, in the box economy:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) Moving 4 rice from Asha to Bimal before trade opens is lump-sum: it taxes what they hold, not what they do.',
      '(ii) Taxing each metre of cloth Bimal sells is not: he can sell less, and will.',
      '(iii) A transfer that shrinks as earned income rises is not either: it taxes work at the margin, and work is a choice.',
    ] },
    { kind: 'para', text: 'In the box the handle works almost mechanically, because the derivation above pinned the price ratio at 0.6 whatever the split. Start the economy at different endowments and the same market lands at different efficient points. The example below runs the experiment twice — one start favouring Asha, one favouring Bimal — then once more for the equal split; the figure that follows draws both starts side by side.' },
    { kind: 'example', title: 'Two starting lines, two landings — and a third to order', steps: [
      'Start I favours Asha: endowment (7, 3) and (3, 3). By the worked example above, trade at 3 : 5 lands at Asha (6, 3.6), Bimal (4, 2.4) — utilities 21.6 and 9.6.',
      'Start II favours Bimal: endowment (3, 3) and (7, 3). The same arithmetic swaps roles: Asha\'s wealth is 24, so she buys (4, 2.4); Bimal\'s 36 buys (6, 3.6) — utilities 9.6 and 21.6.',
      'Check both landings: $0.6 \\times 6 = 3.6$ and $0.6 \\times 4 = 2.4$ — both on the contract curve, MRS 0.6 all round. The market is efficient from either start; only the distribution differs.',
      'Now order the equal split (5, 3) each: it is supported at 3 : 5 with wealth 30 apiece, so any endowment giving each trader wealth 30 decentralises it.',
      'Take the corner redistribution: Asha (10, 0), Bimal (0, 6) — each holds exactly 30, so each halves into (5, 3): Asha sells 5 rice for 15 and buys 3 cloth for 15; Bimal mirrors her.',
      'Hence moving the starting point — no price control, no rationing — steers the same market to the chosen efficient landing: the endowment is the policy handle.',
    ], answer: 'Start I lands at (6, 3.6) and (4, 2.4); start II at (4, 2.4) and (6, 3.6); the corner split (10, 0) and (0, 6) lands exactly on (5, 3) each.' },
    { kind: 'figure', caption: 'Panel (b) — the second theorem\'s message. Same box, same contract curve, two starting lines. Start I — endowment (7, 3) and (3, 3), favouring Asha — trades at 3 : 5 to $E^1 = (6, 3.6)$, utilities 21.6 against 9.6. Start II — (3, 3) and (7, 3), favouring Bimal — trades to $E^2 = (4, 2.4)$, utilities reversed. Redistributing 4 rice between the starts slides the landing along the curve (dashed arrow): both landings efficient, differently distributed. The endowment is the policy handle.', svg: '<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Edgeworth boxes side by side: an Asha-favoured endowment trades to one efficient point, and after redistributing four rice, a Bimal-favoured endowment trades to another; both land on the same contract curve" style="width:100%;height:auto;font-family:sans-serif"><defs><marker id="m2t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker><marker id="m2r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/></marker></defs><text x="190" y="60" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Start I — Asha favoured</text><rect x="60" y="110" width="260" height="156" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/><line x1="60" y1="266" x2="320" y2="110" stroke="#16a34a" stroke-width="2.4"/><text x="96" y="130" font-size="11.5" fill="#166534">contract curve</text><line x1="242" y1="188" x2="221" y2="175.5" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2t)"/><circle cx="242" cy="188" r="5" fill="#ffffff" stroke="#1c1917" stroke-width="1.6"/><circle cx="216" cy="172.4" r="5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/><text x="250" y="204" font-size="11.5" fill="#1c1917">ω¹ (7, 3)</text><text x="212" y="150" font-size="11.5" fill="#166534" text-anchor="middle">E¹ (6, 3.6)</text><text x="56" y="282" font-size="10.5" fill="#1c1917" text-anchor="middle">0</text><text x="316" y="104" font-size="10.5" fill="#1c1917" text-anchor="middle">10</text><text x="56" y="104" font-size="10.5" fill="#1c1917" text-anchor="end">6 cloth</text><text x="190" y="288" font-size="11.5" fill="#0f766e" text-anchor="middle">Asha U = 21.6 · Bimal U = 9.6</text><text x="190" y="306" font-size="11" fill="#65a30d" text-anchor="middle">Asha sells 1 rice, buys 0.6 cloth</text><text x="190" y="326" font-size="11" fill="#0f766e" text-anchor="middle">Asha\'s rice (10 in all) →</text><text x="34" y="188" font-size="11" fill="#0f766e" text-anchor="middle" transform="rotate(-90 34 188)">↑ Asha\'s cloth (6 in all)</text><text x="358" y="174" font-size="11.5" font-weight="600" fill="#dc2626" text-anchor="middle">redistribute</text><line x1="328" y1="190" x2="388" y2="190" stroke="#dc2626" stroke-width="2.6" marker-end="url(#m2r)"/><text x="358" y="208" font-size="11.5" fill="#dc2626" text-anchor="middle">4 rice</text><text x="526" y="60" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Start II — Bimal favoured</text><rect x="396" y="110" width="260" height="156" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/><line x1="396" y1="266" x2="656" y2="110" stroke="#16a34a" stroke-width="2.4"/><text x="432" y="130" font-size="11.5" fill="#166534">contract curve</text><path d="M 552 172.4 Q 531 197 500 203.6" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#m2r)"/><line x1="474" y1="188" x2="494.8" y2="200.5" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2t)"/><circle cx="474" cy="188" r="5" fill="#ffffff" stroke="#1c1917" stroke-width="1.6"/><circle cx="500" cy="203.6" r="5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/><circle cx="552" cy="172.4" r="5" fill="none" stroke="#65a30d" stroke-width="1.8" stroke-dasharray="4 3"/><text x="558" y="166" font-size="11.5" fill="#65a30d">E¹</text><text x="466" y="206" font-size="11.5" fill="#1c1917" text-anchor="end">ω² (3, 3)</text><text x="510" y="230" font-size="11.5" fill="#166534">E² (4, 2.4)</text><text x="526" y="288" font-size="11.5" fill="#0f766e" text-anchor="middle">Asha U = 9.6 · Bimal U = 21.6</text><text x="526" y="306" font-size="11" fill="#65a30d" text-anchor="middle">Asha buys 1 rice, sells 0.6 cloth</text><text x="526" y="326" font-size="11" fill="#0f766e" text-anchor="middle">Asha\'s rice (10 in all) →</text></svg>' },

    { kind: 'heading', text: 'The Honest Limits: Reading the Fine Print as a Research Programme' },
    { kind: 'para', text: 'The second theorem\'s fine print is heavier than the first\'s. Its redistribution must be lump-sum — levied on who people are at the start, not on what they do — and real governments largely cannot manage that, for two reasons. Information: a lump-sum transfer must be calibrated to true endowments and abilities, precisely what people know and the tax office does not. Incentives: the moment a transfer responds to anything observable — income, purchases, work — people change that observable, and the transfer stops being lump-sum.' },
    { kind: 'para', text: 'The first theorem\'s assumptions, meanwhile, fail often enough that its main practical use is diagnostic. Read it backwards: efficiency is guaranteed only under the four assumptions, so when an economy looks sick, check them. Market power? Chapter 6\'s tools. A cost flowing through someone\'s chimney instead of a price? Chapter 10 will price it. A market missing altogether? Create it, or approximate it. The theorem converts "the market fails" from a slogan into a checklist with remedies attached.' },
    { kind: 'para', text: 'Told fairly, then: the theorems do not say markets are perfect, or fair, or self-correcting everywhere. They say something sharper — exactly when the invisible hand works, and exactly what to fix when it does not. That is why chapter 10\'s failure census is not a refutation of this chapter but its continuation: every policy there begins by naming the assumption that broke here.' },
    { kind: 'callout', tone: 'warn', title: 'What the Theorems Do Not Say', text: 'Neither theorem says markets are equitable: the first is silent on distribution, and the second needs transfers no real government can implement. Neither promises stability or uniqueness of equilibrium. And the first is strictly conditional — drop one assumption and the efficiency guarantee lapses.' },
    { kind: 'callout', tone: 'historical', title: 'From Metaphor to Mathematics', text: 'Adam Smith\'s "invisible hand" was a paragraph of moral philosophy in 1776. The mathematics took 175 years: in the 1950s Kenneth Arrow and Gérard Debreu proved that competitive equilibria exist in complete markets, and the efficiency theorems took their modern general form. A metaphor became a theorem — checkable, teachable, and breakable by assumption.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Pointer', text: 'University and NET-style papers test the theorems\' direction: the first runs market → efficiency; the second runs efficiency → market with endowments redistributed first. Watch the trap item claiming efficiency implies equity, and the classic ask: why lump-sum transfers are ideal in theory and rare in practice. The exercises rehearse both.' },
    { kind: 'table', caption: 'The two welfare theorems at a glance', head: ['', 'First theorem', 'Second theorem'], rows: [
      ['Claim', 'Every competitive equilibrium is Pareto efficient', 'Any efficient allocation is reachable from a redistributed endowment'],
      ['Direction', 'Market → efficiency', 'Efficiency → market'],
      ['Needs', 'Price-taking, complete markets, no externalities, full information', 'The same four, plus convex preferences and lump-sum transfers'],
      ['Policy reading', 'Where the assumptions hold, let prices work', 'Set the starting line, then let prices work'],
      ['Main limit', 'Assumptions fail often — use as a diagnostic', 'Real transfers are not lump-sum: information and incentive limits'],
    ] },
    { kind: 'terms', items: [
      { term: 'First Welfare Theorem', def: 'Under price-taking, complete markets, no externalities and full information, every competitive equilibrium is Pareto efficient.' },
      { term: 'Second Welfare Theorem', def: 'Any Pareto-efficient allocation can be reached as a competitive equilibrium after a suitable lump-sum redistribution of endowments.' },
      { term: 'Classical assumptions', def: 'The four conditions behind the welfare theorems: price-taking, complete markets, no externalities, full information.' },
      { term: 'Price-taking', def: 'Treating market prices as fixed numbers outside one\'s influence — the behavioural core of perfect competition.' },
      { term: 'Complete markets', def: 'A market and a price exist for every good, risk and date, so every value can be traded.' },
      { term: 'Missing market', def: 'A good or risk that cannot be traded, so no price registers anyone\'s valuation of it.' },
      { term: 'Externality', def: 'A direct effect of one agent\'s consumption or production on another\'s wellbeing that bypasses prices; the subject of chapter 10.' },
      { term: 'Lump-sum transfer', def: 'A redistribution that depends only on given endowments, not on any choice the recipient makes.' },
      { term: 'Decentralisation', def: 'Achieving a chosen allocation through traders\' own price-taking choices from a designed starting point, rather than by command.' },
      { term: 'Separability of efficiency and distribution', def: 'The second theorem\'s message: the market can deliver any efficient point; the endowment chooses which.' },
      { term: 'Diagnostic use', def: 'Reading the first theorem backwards: when an assumption fails, efficiency is not guaranteed — check the assumptions to locate the failure.' },
    ] },
    { kind: 'formula', name: 'Tangency at a competitive equilibrium', latex: 'MRS_A = MRS_B = \\frac{p_R}{p_C}', note: 'Check any claimed exchange equilibrium: all MRS equal, each equal to the common price ratio.' },
    { kind: 'formula', name: 'Cobb-Douglas budget halves', latex: 'R = \\frac{m}{2 p_R}, \\qquad C = \\frac{m}{2 p_C}', note: 'For $U = R \\times C$, each good takes half of income — the workhorse of every box calculation here.' },
    { kind: 'formula', name: 'Box-economy equilibrium price ratio', latex: '\\frac{p_R}{p_C} = \\frac{6}{10} = 0.6', note: 'Rice 10 and cloth 6 with $U = R \\times C$ on both sides; the ratio does not depend on the endowment split.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'Under the classical assumptions, the First Welfare Theorem states that:', options: ['every Pareto-efficient allocation is a competitive equilibrium', 'every competitive equilibrium is Pareto efficient', 'every competitive equilibrium is equitable', 'redistribution raises efficiency'], answer: 1, explain: 'The theorem runs market → efficiency: competitive trade lands on the contract curve. The reverse direction is the second theorem, and it needs a redistribution first. Neither theorem concerns equity, and redistribution targets distribution, not efficiency.' },
      { q: 'A mill\'s smoke harms its neighbours, and no price is paid. Which classical assumption fails, and what follows?', options: ['Price-taking fails, so prices carry strategic bias', 'No externalities fails, so the equilibrium need not be efficient', 'Complete markets fails, so goods go untraded', 'Full information fails, so trades are uninformed'], answer: 1, explain: 'The harm bypasses prices — a direct effect of production on others, which is what an externality is; chapter 10 prices such spillovers. The other options name failure modes that the question does not describe.' },
      { q: 'To reach a particular Pareto-efficient allocation, the Second Welfare Theorem instructs the planner to:', options: ['fix the market prices directly', 'redistribute endowments lump-sum, then let competitive trade run', 'abolish markets and allocate by command', 'tax the trades that occur at equilibrium'], answer: 1, explain: 'Efficiency and distribution are separable: set the starting line, then let prices allocate. Fixing prices destroys the signal (chapter 6\'s deadweight), command abandons the mechanism, and taxing trades distorts the choices that produce efficiency.' },
      { q: 'In the box (rice 10, cloth 6, U = R × C for both) with prices 3 and 5, the endowment is Asha (3, 3), Bimal (7, 3). Competitive trade leaves Asha with:', options: ['(4, 2.4)', '(6, 3.6)', '(5, 3)', '(3, 3)'], answer: 0, explain: 'Asha\'s wealth is 3 × 3 + 5 × 3 = 24, so she buys 24/6 = 4 rice and 24/10 = 2.4 cloth. The landing (6, 3.6) belongs to the Asha-favoured start; (5, 3) requires wealth 30; and (3, 3) leaves MRS at 1, off the price ratio 0.6.' },
      { q: 'Why do real governments rarely implement the second theorem\'s redistribution?', options: ['Lump-sum transfers are prohibited by most constitutions', 'Calibrating them needs information governments lack, and behaviour-based transfers distort behaviour', 'The second theorem holds only for two traders', 'Lump-sum transfers always destroy efficiency'], answer: 1, explain: 'In the model a lump-sum transfer is free of distortion; in the world it must be based on observables — income, purchases, work — and taxing those changes them. The theorem is true as stated; constitutions and trader counts are not the binding issues.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L3', questions: [
        { q: 'In the rice-and-cloth box (rice 10, cloth 6, U = R × C for both), the endowment is Asha (8, 3), Bimal (2, 3). Find the competitive equilibrium allocation and verify that it lies on the contract curve.', solution: [
          'Take the market-clearing ratio: with $U = R \\times C$ on both sides, $p_R / p_C = 0.6$, so use $p_R = 3$, $p_C = 5$.',
          'Check the start: $MRS_A = 3/8 = 0.375$ against $MRS_B = 3/2 = 1.5$ — far apart, so trade has room.',
          'Compute wealth: Asha $3 \\times 8 + 5 \\times 3 = 39$; Bimal $3 \\times 2 + 5 \\times 3 = 21$.',
          'Halve each budget: Asha buys $39/6 = 6.5$ rice and $39/10 = 3.9$ cloth; Bimal buys $21/6 = 3.5$ and $21/10 = 2.1$.',
          'Check clearing: $6.5 + 3.5 = 10$ rice and $3.9 + 2.1 = 6$ cloth.',
          'Check the curve: $0.6 \\times 6.5 = 3.9$, and MRS $= 3.9/6.5 = 2.1/3.5 = 0.6$ on both sides.',
          'Hence Asha (6.5, 3.9), Bimal (3.5, 2.1) — an efficient landing, as the first theorem promises.',
        ], answer: 'Asha (6.5, 3.9), Bimal (3.5, 2.1) at prices 3 : 5 — on the contract curve.' },
        { q: 'Show that the equal split — Asha (5, 3), Bimal (5, 3) — can be decentralised from the corner endowment Asha (10, 0), Bimal (0, 6).', solution: [
          'Take supporting prices: at (5, 3) each, MRS $= 3/5 = 0.6$ for both, so use $p_R = 3$, $p_C = 5$.',
          'Value the corner endowment: Asha holds $3 \\times 10 = 30$; Bimal holds $5 \\times 6 = 30$ — equal wealth, by design.',
          'Halve each budget: 15 buys 5 rice and 15 buys 3 cloth, for each trader.',
          'Check clearing: $5 + 5 = 10$ rice and $3 + 3 = 6$ cloth.',
          'Check the trade: Asha sells 5 rice for 15 and buys 3 cloth for 15; Bimal mirrors exactly.',
          'Hence a pure redistribution — all rice to Asha, all cloth to Bimal — plus free trade delivers the equal split, with no price ever controlled.',
        ], answer: 'From (10, 0) and (0, 6) at prices 3 : 5, both freely choose (5, 3).', figures: [
          { caption: 'The corner redistribution: Asha starts with all 10 rice, Bimal with all 6 cloth (one corner of the box). The dashed budget line runs corner to corner, and trade carries Asha along it to the equal split (5, 3), where it crosses the contract curve.', svg: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corner endowment: one consumer holds all rice, the other all cloth; trade along the budget line reaches the equal split on the contract curve" style="width:100%;height:auto;font-family:sans-serif"><defs><marker id="sf1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker></defs><rect x="50" y="50" width="240" height="144" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/><line x1="50" y1="194" x2="290" y2="50" stroke="#16a34a" stroke-width="2.4"/><line x1="290" y1="194" x2="50" y2="50" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/><line x1="280" y1="188" x2="182" y2="129.2" stroke="#ea580c" stroke-width="2.2" marker-end="url(#sf1)"/><circle cx="290" cy="194" r="4.5" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/><circle cx="170" cy="122" r="4.5" fill="#16a34a" stroke="#166534" stroke-width="1.2"/><text x="288" y="208" font-size="10.5" fill="#1c1917" text-anchor="end">start (10, 0)</text><text x="196" y="96" font-size="10.5" fill="#166534" text-anchor="middle">equilibrium</text><text x="196" y="110" font-size="10.5" fill="#166534" text-anchor="middle">(5, 3)</text><text x="75" y="168" font-size="10.5" fill="#166534" transform="rotate(-31 75 168)">contract curve</text><text x="170" y="228" font-size="10.5" fill="#0f766e" text-anchor="middle">rice (10 in all) →</text><text x="30" y="122" font-size="10.5" fill="#0f766e" text-anchor="middle" transform="rotate(-90 30 122)">↑ cloth (6 in all)</text><text x="46" y="210" font-size="10.5" fill="#1c1917" text-anchor="middle">0</text><text x="288" y="44" font-size="10.5" fill="#1c1917" text-anchor="middle">10</text><text x="44" y="44" font-size="10.5" fill="#1c1917" text-anchor="end">6</text></svg>' },
        ] },
        { q: 'Find an endowment distribution whose competitive equilibrium gives Asha exactly the bundle (2, 1.2), and verify it.', solution: [
          'Check the target: $0.6 \\times 2 = 1.2$, so (2, 1.2) is on the contract curve with MRS $= 1.2/2 = 0.6$.',
          'Price it: at 3 and 5 the target costs Asha $3 \\times 2 + 5 \\times 1.2 = 12$, so her endowment must be worth 12.',
          'Give Bimal the rest: wealth 48 buys him (8, 4.8), and indeed $0.6 \\times 8 = 4.8$.',
          'Choose the split: Asha (4, 0) and Bimal (6, 6) — totals 10 rice and 6 cloth, and Asha\'s wealth is $3 \\times 4 = 12$.',
          'Verify: Asha\'s 12 buys $12/6 = 2$ rice and $12/10 = 1.2$ cloth; Bimal\'s 48 buys (8, 4.8); both markets clear.',
          'Hence the same market, steered only by the endowment, lands wherever on the curve the planner points.',
        ], answer: 'One example: Asha (4, 0), Bimal (6, 6) — equilibrium Asha (2, 1.2), Bimal (8, 4.8) at prices 3 : 5.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style: judge each claim. (i) Every Pareto-efficient allocation is a competitive equilibrium from some endowment. (ii) From a given endowment, every Pareto-efficient allocation is a competitive equilibrium. (iii) Every competitive equilibrium is Pareto efficient under the classical assumptions.', solution: [
          'Take (i): true — the second theorem; with convex preferences, redistribute endowments suitably and prices support the chosen efficient point.',
          'Take (ii): false — from (7, 3) and (3, 3) the only competitive landing is (6, 3.6) and (4, 2.4); the equal split needs wealth 30 each, which that start does not give.',
          'Take (iii): true — the first theorem, whose four assumptions hold here.',
          'Hence (i) and (iii) stand; (ii) confuses the two theorems by freezing the endowment.',
        ], answer: '(i) true, (ii) false, (iii) true.' },
        { q: 'Exam-style: a city\'s ride market is dominated by one platform with pricing power; separately, its river carries untreated effluent. For each case, name the failed assumption and what the first theorem no longer guarantees.', solution: [
          'Take the ride platform: it sets prices rather than takes them, so price-taking fails — market power, the chapter 6 story — and the equilibrium need not be efficient.',
          'Take the river: the harm never passes through a price, so no externalities fails — chapter 10\'s census — and too much of the dirty activity gets done.',
          'So in each case the efficiency guarantee lapses, but for different reasons calling for different tools: competition policy for the first, pricing the spillover for the second.',
          'Hence the theorem works as a diagnostic — name the broken assumption, and the remedy\'s chapter follows.',
        ], answer: 'Rides: price-taking fails (chapter 6). River: no externalities fails (chapter 10). Efficiency is no longer guaranteed in either.' },
        { q: 'Exam-style: why must the second theorem\'s redistribution be lump-sum, and why is that word optimistic in practice? Answer in words.', solution: [
          'Take the definition: lump-sum means the transfer depends only on starting holdings, never on anything the recipient does.',
          'Check why it matters: a transfer that respects choices leaves every price and every marginal decision untouched, so efficiency survives the redistribution.',
          'Now the practice: governments observe behaviour — income, sales, work — not endowments and abilities, and taxing behaviour changes behaviour.',
          'So real redistribution distorts, and the second theorem stands as a benchmark of what ideal transfers could achieve.',
          'Hence the fine print: the price of separability is information no tax office has.',
        ], answer: 'Lump-sum keeps choices untaxed; in practice transfers must be behaviour-based, so they distort.' },
      ] },
    ] },
  ],
}

const lesson4: Lesson = {
  id: 'micro-efficiency-versus-equity',
  number: '9.4',
  title: 'Efficiency versus Equity',
  concepts: [
    'Pareto efficiency and equity as distinct criteria',
    'social welfare function',
    'utilitarian rule',
    'Rawlsian maximin rule',
    'utility-possibility frontier',
    'equity-efficiency trade-off',
    'lump-sum versus distortionary transfers',
    'Lorenz curve and Gini coefficient',
  ],
  objectives: [
    'Separate the efficiency criterion from the equity criterion and state what each can rank',
    'Rank utility pairs under the utilitarian and Rawlsian maximin rules, including a case where the two rules disagree',
    'Locate the utilitarian pick and the Rawlsian pick on a utility-possibility frontier',
    'Show with tax-transfer arithmetic why redistribution blunts incentives at the margin',
    'Compute a Gini coefficient from a small income distribution and place India\'s equity instruments on the trade-off',
  ],
  prerequisites: ['micro-the-welfare-theorems'],
  blocks: [
    {
      kind: 'para',
      text: 'The last three lessons built a machine and then exposed its silence. The Edgeworth box showed two traders and two goods; the contract curve collected every allocation from which no further mutually profitable trade was possible; the welfare theorems tied that curve to competitive markets. Yet the machine cannot say which point on the contract curve society should occupy: every point on the curve is efficient, and the theorems treat them all alike.',
    },
    {
      kind: 'para',
      text: 'This lesson names the missing criterion. **Efficiency** — the absence of wasted gains — is one test. **Equity** — who gets how much — is a second, separate test. We separate the two, bring in the social welfare function to rank efficient points, price the trade-off between the criteria honestly, and close with India\'s instruments.',
    },
    { kind: 'heading', text: 'Two Criteria, Two Different Questions' },
    {
      kind: 'para',
      text: 'Efficiency is said to be achieved when no reallocation of resources can make one person better off without making another worse off. Thus, an efficient allocation leaves no mutually profitable rearrangement unexploited. This is Pareto efficiency, the test used since the Edgeworth box. Notice what the test never mentions: how much each person holds. A division in which one trader takes nearly everything can pass it without strain.',
    },
    {
      kind: 'para',
      text: '**Equity** is a judgement about distribution: who gets how much, and whether that pattern is acceptable. It is not a test about waste. Two allocations can be equally efficient — both on the contract curve — while one gives A almost everything and the other splits evenly. Efficiency is silent between them; equity is the criterion that speaks.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Pie, Two Questions',
      text: 'Efficiency asks whether the pie is produced without waste; equity asks how the pie is divided. The Edgeworth box answered the first question and has no voice on the second. Complete welfare economics needs both criteria — and then a way to weigh them.',
    },
    {
      kind: 'para',
      text: 'The chapter\'s box made this concrete. The whole continuum of contract-curve points is Pareto-efficient, so the live question is not efficiency versus inefficiency but: which efficient point? At an efficient point where A holds almost everything, no free deal can rescue B. A rule that ranks utility pairs is needed — the social welfare function.',
    },
    { kind: 'heading', text: 'The Social Welfare Function' },
    {
      kind: 'para',
      text: 'A social welfare function is said to be a rule that attaches a single number to every utility profile, so that one profile ranks above another whenever its number is higher. Thus, $W = W(u_A, u_B)$, and society prefers $(10, 10)$ to $(16, 3)$ exactly when $W(10, 10) > W(16, 3)$. Abram Bergson formalised the idea in the late 1930s and Paul Samuelson carried it into the textbooks.',
    },
    {
      kind: 'para',
      text: 'Writing a specific $W$ down forces a society to state what it cares about — whose utilities count, and with what weights. Shouting matches about fairness become comparable tables of numbers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Social Welfare Function',
      text: 'A social welfare function is a rule $W$ attaching a value to every utility profile, ranking one profile above another whenever its value is higher. In a two-person economy it is written $W(u_A, u_B)$; the optimum is the feasible profile with the highest value.',
    },
    {
      kind: 'equation',
      latex: 'W = W(u_A, u_B)',
      note: 'one number for each utility pair; the higher number wins the ranking',
    },
    {
      kind: 'para',
      text: 'For example, here are three candidate rules, each a legitimate $W$:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'The utilitarian rule, $W = u_A + u_B$: count everyone equally and pursue the largest total.',
        'The maximin rule, $W = \\min(u_A, u_B)$: count only the worst-off and pursue the best worst case.',
        'A weighted rule, $W = 2u_A + u_B$: count one citizen twice — legal arithmetic, indefensible ethics, and a reminder that $W$ encodes values.',
      ],
    },
    {
      kind: 'para',
      text: 'Work the **utilitarian rule** first: it reads a profile by one number, the sum, and prefers the larger. Take $(10, 10)$ against $(16, 3)$: the sums are $10 + 10 = 20$ and $16 + 3 = 19$, so the utilitarian rule crowns $(10, 10)$. It wins because its total is larger — not because it is more equal. Totals are what this rule sees; splits are invisible.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Bentham, Mill and Rawls',
      text: 'The utilitarian rule descends from Jeremy Bentham, whose 1789 Introduction to the Principles of Morals and Legislation made \'the greatest happiness of the greatest number\' the test of institutions; John Stuart Mill refined the doctrine. The maximin rule is John Rawls\'s: A Theory of Justice (1971) measures a society by its worst-off member.',
    },
    {
      kind: 'para',
      text: 'Now work the **Rawlsian rule**, born of Rawls\'s veil of ignorance: design society\'s rules before knowing which position in it will be yours — rich or poor, A or B. Behind the veil, Rawls argued, a rational person insures against the worst case, and the policy is the **maximin rule**: rank profiles by the worst-off position. Formally, $W_R = \\min(u_A, u_B)$. Re-read the two pairs: the minima are $\\min(10, 10) = 10$ and $\\min(16, 3) = 3$, so maximin also crowns $(10, 10)$ — because its worst-off member does better, not because its total is larger.',
    },
    {
      kind: 'para',
      text: 'So far the rules agree, and a cynic might expect they always do. They do not, and the disagreement is the point of having rules. Add a third pair, $(9, 12)$: its sum is $9 + 12 = 21$, beating $(10, 10)$\'s 20; its minimum is $\\min(9, 12) = 9$, losing to $(10, 10)$\'s 10. The utilitarian rule prefers $(9, 12)$; the maximin rule prefers $(10, 10)$. The figure below marks each rule\'s crown.',
    },
    {
      kind: 'figure',
      caption: 'The two rules read the same three pairs: the sum crowns (9, 12) with 21, the minimum crowns (10, 10) with 10, and both rank (16, 3) last. The disagreement at the top is about what should count, not about what is true.',
      svg: '<svg viewBox="0 0 740 412" width="100%" style="height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Table comparing how the utilitarian sum rule and the Rawlsian minimum rule rank three utility pairs"><text x="370" y="26" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="bold" fill="#166534">Two rules read the same three pairs</text><rect x="50" y="52" width="640" height="44" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/><rect x="50" y="96" width="640" height="80" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/><rect x="50" y="176" width="640" height="80" fill="#ffedd5" stroke="#16a34a" stroke-width="1.4"/><rect x="50" y="256" width="640" height="80" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/><line x1="200" y1="52" x2="200" y2="336" stroke="#16a34a" stroke-width="1.2"/><line x1="390" y1="52" x2="390" y2="336" stroke="#16a34a" stroke-width="1.2"/><line x1="580" y1="52" x2="580" y2="336" stroke="#16a34a" stroke-width="1.2"/><text x="125" y="79" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#166534">Utility pair</text><text x="295" y="79" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#166534">Utilitarian reading (sum)</text><text x="485" y="79" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#166534">Rawlsian reading (minimum)</text><text x="635" y="79" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#166534">Verdict</text><text x="125" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#166534">(9, 12)</text><text x="125" y="152" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">A gets 9, B gets 12</text><text x="295" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">9 + 12 = 21</text><text x="295" y="152" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#ea580c">highest sum of the three</text><text x="485" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">min(9, 12) = 9</text><text x="485" y="152" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">second-highest minimum</text><rect x="586" y="123" width="98" height="26" rx="6" fill="#ea580c"/><text x="635" y="140" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#ffffff">utilitarian pick</text><text x="125" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#166534">(10, 10)</text><text x="125" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">A gets 10, B gets 10</text><text x="295" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">10 + 10 = 20</text><text x="295" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">second-highest sum</text><text x="485" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">min(10, 10) = 10</text><text x="485" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">highest minimum of the three</text><rect x="586" y="203" width="98" height="26" rx="6" fill="#dc2626"/><text x="635" y="220" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#ffffff">Rawlsian pick</text><text x="125" y="290" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#166534">(16, 3)</text><text x="125" y="312" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">A gets 16, B gets 3</text><text x="295" y="290" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">16 + 3 = 19</text><text x="295" y="312" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">lowest sum</text><text x="485" y="290" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#166534">min(16, 3) = 3</text><text x="485" y="312" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">lowest minimum</text><rect x="586" y="283" width="98" height="26" rx="6" fill="#ffffff" stroke="#166534" stroke-width="1.4" stroke-dasharray="5 4"/><text x="635" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#166534">neither picks</text><text x="370" y="364" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#0d9488">Both rules put (16, 3) last.</text><text x="370" y="386" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#0d9488">At the top they disagree: the sum crowns (9, 12); the minimum crowns (10, 10).</text></svg>',
    },
    {
      kind: 'example',
      title: 'Rank (9, 12), (10, 10) and (16, 3) under each rule',
      steps: [
        'Take the three pairs and compute each sum: $9 + 12 = 21$, $10 + 10 = 20$, $16 + 3 = 19$.',
        'Now take each minimum: $\\min(9, 12) = 9$, $\\min(10, 10) = 10$, $\\min(16, 3) = 3$.',
        'So, the utilitarian order is $(9, 12)$, then $(10, 10)$, then $(16, 3)$.',
        'Hence maximin reverses the top two: $(10, 10)$, then $(9, 12)$, then $(16, 3)$.',
      ],
      answer: 'The utilitarian rule crowns (9, 12); the maximin rule crowns (10, 10); both put (16, 3) last.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Utilitarian Does Not Mean Egalitarian',
      text: 'The sum rule cares about totals, not splits. It prefers $(10, 10)$ to $(16, 3)$ by the slimmest margin, 20 against 19, and flips the moment the total does: against $(17, 4)$, with sum 21, it calmly chooses the very unequal pair. Egalitarian looks are a coincidence of arithmetic, never a goal.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Pareto efficiency', def: 'The criterion of no wasted gains: no reallocation can make one person better off without making another worse off.' },
        { term: 'Equity', def: 'The criterion of distribution — who gets how much — judged independently of waste.' },
        { term: 'Social welfare function', def: 'A rule $W$ attaching a number to every utility profile; the higher number is preferred.' },
        { term: 'Utilitarian rule', def: 'Ranks profiles by the sum of utilities: $W = u_A + u_B$ for two persons.' },
        { term: 'Maximin rule', def: 'Ranks profiles by the worst-off position: $W = \\min(u_A, u_B)$ for two persons.' },
        { term: 'Veil of ignorance', def: 'Rawls\'s device: choose society\'s rules not knowing which position in it will be yours.' },
        { term: 'Difference principle', def: 'Rawls\'s principle that inequalities are acceptable only when they improve the worst-off position.' },
        { term: 'Utility-possibility frontier', def: 'The set of Pareto-efficient utility pairs — the utility image of the contract curve.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Utilitarian social welfare',
      latex: 'W_U = u_A + u_B',
      note: 'rank profiles by their total; for n people, add all n utilities.',
    },
    {
      kind: 'formula',
      name: 'Rawlsian maximin social welfare',
      latex: 'W_R = \\min(u_A, u_B)',
      note: 'rank profiles by the worst-off entry; for n people, take the smallest utility.',
    },
    { kind: 'heading', text: 'Choosing on the Utility-Possibility Frontier' },
    {
      kind: 'para',
      text: 'The rules were introduced on free-standing pairs; now aim them at the chapter\'s real menu. Map each allocation on the contract curve to the utilities it delivers, and the image is the **utility-possibility frontier**: the set of utility pairs beyond which no feasible allocation can push. Points on the frontier are efficient; points inside are feasible but wasteful; points beyond it are unattainable.',
    },
    {
      kind: 'para',
      text: 'The figure below draws a deliberately simple frontier — two straight segments meeting at a kink — so every claim can be checked by arithmetic. It runs from $(2, 20)$ through the kink $(10, 16)$ down to $(17, 2)$. The utilitarian rule hunts the largest sum: the sum rises along the left segment and falls along the right, so it peaks at the kink, $U = (10, 16)$, with sum 26 — the dashed line $u_A + u_B = 26$ touches the frontier there. The maximin rule climbs the equal-utility ray $u_A = u_B$ as far as the frontier permits, reaching $R = (12, 12)$ with minimum 12. A third point, $N = (15, 6)$, offers sum 21 and minimum 6; both rules walk past it.',
    },
    {
      kind: 'figure',
      caption: 'A kinked utility-possibility frontier. The green boundary from (2, 20) through the kink (10, 16) to (17, 2) collects the efficient pairs; the interior point (6, 5) is feasible but wasteful, since the frontier offers (6, 18) with B better off and A no worse. The utilitarian crowns U (10, 16), where the dashed iso-welfare line uA + uB = 26 touches; the Rawlsian crowns R (12, 12), the farthest reach of the dashed equal-utility ray; both pass over N (15, 6).',
      svg: '<svg viewBox="0 0 720 500" width="100%" style="height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kinked utility-possibility frontier showing the utilitarian pick at the kink, the Rawlsian pick on the equal-utility ray, a point neither rule picks, and an interior inefficient point"><text x="387" y="26" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="bold" fill="#166534">The utility-possibility frontier: a kinked example</text><line x1="90" y1="420" x2="690" y2="420" stroke="#166534" stroke-width="1.8"/><line x1="90" y1="420" x2="90" y2="52" stroke="#166534" stroke-width="1.8"/><polygon points="690,420 677,414.5 677,425.5" fill="#166534"/><polygon points="90,52 84.5,65 95.5,65" fill="#166534"/><line x1="156" y1="420" x2="156" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="222" y1="420" x2="222" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="288" y1="420" x2="288" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="354" y1="420" x2="354" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="420" y1="420" x2="420" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="486" y1="420" x2="486" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="552" y1="420" x2="552" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="618" y1="420" x2="618" y2="426" stroke="#166534" stroke-width="1.2"/><line x1="684" y1="420" x2="684" y2="426" stroke="#166534" stroke-width="1.2"/><text x="82" y="440" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">0</text><text x="156" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">2</text><text x="222" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">4</text><text x="288" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">6</text><text x="354" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">8</text><text x="420" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">10</text><text x="486" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">12</text><text x="552" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">14</text><text x="618" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">16</text><text x="684" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">18</text><line x1="84" y1="348" x2="90" y2="348" stroke="#166534" stroke-width="1.2"/><line x1="84" y1="276" x2="90" y2="276" stroke="#166534" stroke-width="1.2"/><line x1="84" y1="204" x2="90" y2="204" stroke="#166534" stroke-width="1.2"/><line x1="84" y1="132" x2="90" y2="132" stroke="#166534" stroke-width="1.2"/><line x1="84" y1="60" x2="90" y2="60" stroke="#166534" stroke-width="1.2"/><text x="80" y="352" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">4</text><text x="80" y="280" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">8</text><text x="80" y="208" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">12</text><text x="80" y="140" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">16</text><text x="80" y="64" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">20</text><line x1="90" y1="420" x2="618" y2="132" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="288" y1="60" x2="618" y2="240" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="7 5"/><text x="612" y="126" text-anchor="end" font-family="Georgia, serif" font-size="11.5" fill="#d97706">uA = uB</text><text x="280" y="44" text-anchor="end" font-family="Georgia, serif" font-size="11.5" fill="#0f766e">uA + uB = 26</text><polyline points="156,60 420,132 651,384" fill="none" stroke="#16a34a" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="420" cy="132" r="5.5" fill="#ea580c"/><circle cx="486" cy="204" r="5.5" fill="#dc2626"/><circle cx="585" cy="312" r="5.5" fill="#166534"/><circle cx="288" cy="330" r="4" fill="#65a30d"/><text x="432" y="106" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#ea580c">U (10, 16)</text><text x="432" y="120" font-family="Georgia, serif" font-size="11" fill="#ea580c">utilitarian pick</text><text x="462" y="204" text-anchor="end" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#dc2626">R (12, 12)</text><text x="455" y="190" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#dc2626">Rawlsian pick</text><text x="597" y="306" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#166534">N (15, 6)</text><text x="597" y="320" font-family="Georgia, serif" font-size="11" fill="#166534">neither picks</text><text x="300" y="334" font-family="Georgia, serif" font-size="11" fill="#65a30d">(6, 5)</text><text x="300" y="348" font-family="Georgia, serif" font-size="10.5" fill="#65a30d">feasible, not efficient</text><text x="390" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" fill="#166534">Utility of A (uA), units</text><text transform="translate(26,236) rotate(-90)" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" fill="#166534">Utility of B (uB), units</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the two crowns against each other. U delivers the larger total, 26 against 24, but leaves its worst-off member at 10; R lifts the worst-off to 12 at a cost of 2 units of total utility. Neither choice is inefficient — both sit on the frontier — so choosing between them is not a technical question; it is what a social welfare function exists to settle. The working compromise of welfare economics: efficiency trims the menu to the frontier, then equity picks from it.',
    },
    {
      kind: 'derivation',
      title: 'Why the Utilitarian Picks the Kink',
      statement: 'On the kinked frontier of the figure, show that the utility sum peaks at the kink (10, 16).',
      steps: [
        { label: 'Write the left segment', formula: 'u_B = 21 - 0.5 u_A', explanation: 'between $(2, 20)$ and $(10, 16)$ the frontier falls with slope one half.' },
        { label: 'Write the right segment', formula: 'u_B = 36 - 2 u_A', explanation: 'between $(10, 16)$ and $(17, 2)$ it falls with slope two.' },
        { label: 'Add on each segment', formula: 'S = u_A + u_B', explanation: 'on the left $S = 21 + 0.5 u_A$, rising; on the right $S = 36 - u_A$, falling.' },
        { label: 'Peak both at the joint', formula: 'S = 26 \\text{ at } (10, 16)', explanation: 'the rising branch peaks at its right end, the falling branch at its left end — both are the kink.' },
      ],
      result: 'the utilitarian pick is the kink $U = (10, 16)$, on the iso-welfare line $u_A + u_B = 26$.',
    },
    {
      kind: 'derivation',
      title: 'Why the Rawlsian Pick Sits on the Ray',
      statement: 'On the same frontier, show that the minimum utility is largest where the equal-utility ray crosses.',
      steps: [
        { label: 'Left of the crossing', formula: '\\min(u_A, u_B) = u_A', explanation: 'the frontier keeps B above A, so the worst-off is A and the minimum rises moving right.' },
        { label: 'Right of the crossing', formula: '\\min(u_A, u_B) = u_B', explanation: 'beyond it B is worst-off, and B\'s utility falls moving right.' },
        { label: 'Locate the peak', formula: 'u_A = 36 - 2 u_A \\Rightarrow u_A = 12', explanation: 'the minimum peaks where the utilities are equal; solve the right segment at $u_A = u_B$.' },
      ],
      result: 'the maximin pick is $R = (12, 12)$, with $W_R = 12$.',
    },
    { kind: 'heading', text: 'The Equity-Efficiency Trade-Off' },
    {
      kind: 'para',
      text: 'The Second Welfare Theorem seemed to settle equity for free: any efficient allocation can be reached by redistributing endowments first and letting competitive markets trade afterwards. If redistribution could be done **lump-sum** — transfers fixed in advance, depending on what people are, not on anything they do — the trade-off would largely vanish: correct the distribution once, and let prices deliver efficiency.',
    },
    {
      kind: 'para',
      text: 'The catch is observability. A lump-sum transfer must rest on facts about persons — talents, endowments, needs — that a government cannot observe; what it can observe is behaviour: incomes, purchases, hours. Taxes tied to behaviour change marginal returns, and changed returns change choices. Real redistribution is financed with **distortionary** tools, and the distortions are the standing price of equity.',
    },
    {
      kind: 'example',
      title: 'A 50 per cent tax funds a transfer: the marginal arithmetic (assumed numbers)',
      steps: [
        'Take a worker whose next hour of effort raises output by 100 units; with no tax the worker keeps all 100, so private and social returns coincide.',
        'Now levy a 50 per cent tax and pay the revenue out as a uniform transfer: the marginal return falls to $(1 - 0.5) \\times 100 = 50$ units, while the social return stays 100.',
        'Suppose — an assumed value for this illustration — the worker values the last hour of leisure at 70 units.',
        'Check the no-tax decision: $100 > 70$, so the hour is worked and society keeps a surplus of $100 - 70 = 30$ units.',
        'Check the taxed decision: $50 < 70$, so the hour is dropped although its social value still exceeds its cost. Hence 30 units of surplus vanish — the deadweight cost at this margin.',
      ],
      answer: 'The tax cuts the private marginal return from 100 to 50; the hour worth 70 (assumed) is dropped, losing 30 units.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Okun\'s Leaky Bucket',
      text: 'Arthur Okun\'s Equality and Efficiency: The Big Tradeoff (1975) gave the trade-off its durable image: money carried from rich to poor in a leaking bucket — the leaks being administrative cost and blunted incentives. How much leakage to tolerate is what a social welfare function decides.',
    },
    {
      kind: 'para',
      text: 'Stated honestly: redistribution dulls incentives at the margin, and the dulling is not a design error — it is the price of using observable handles. A Rawlsian society pours through more leakage before stopping than a utilitarian one. The choice of $W$ is the choice of how much leak to tolerate.',
    },
    { kind: 'heading', text: 'Measuring Equity: The Lorenz Curve and the Gini' },
    {
      kind: 'para',
      text: 'Before a society can equalise anything, somebody must measure how unequal it is, and the standard instruments were built in the foundation book of this shelf — here we need only the arithmetic. The **Lorenz curve** plots cumulative income share against cumulative population share, households ordered from the poorest up; the diagonal is perfect equality, and the farther the curve sags below it, the more concentrated the income.',
    },
    {
      kind: 'para',
      text: 'The **Gini coefficient** compresses that sag into one number: the ratio of the area between the diagonal and the Lorenz curve to the whole area under the diagonal. It runs from 0 at perfect equality toward 1 as one household takes everything.',
    },
    {
      kind: 'derivation',
      title: 'The Gini as Twice the Lorenz Gap',
      statement: 'From the area definition of the Gini coefficient, derive the working trapezoid formula.',
      steps: [
        { label: 'Split the triangle under equality', formula: 'A + B = \\frac{1}{2}', explanation: 'the diagonal halves the unit square; the gap A plus the area B under the Lorenz curve fill the triangle beneath it.' },
        { label: 'Apply the ratio definition', formula: 'G = \\frac{A}{A + B}', explanation: 'the Gini is the gap relative to the area beneath perfect equality.' },
        { label: 'Substitute the half', formula: 'G = \\frac{A}{1/2} = 2A', explanation: 'the denominator is one half, so the gap counts double.' },
        { label: 'Compute B by trapezoids', formula: 'B = \\sum (x_i - x_{i-1}) \\cdot \\frac{y_i + y_{i-1}}{2}', explanation: 'with households sorted from poorest, the Lorenz curve is a chain of straight pieces; x is cumulative population share, y cumulative income share.' },
      ],
      result: '$G = 2A = 1 - 2B = 1 - \\sum (x_i - x_{i-1})(y_i + y_{i-1})$, the two-line working formula.',
    },
    {
      kind: 'example',
      title: 'Recompute a five-household Gini in two lines',
      steps: [
        'Take five households with incomes, ascending, 10, 20, 30, 40 and 100 — assumed values, the exercise shape of the foundation book. Total 200, shares 5, 10, 15, 20, 50 per cent, cumulative at the fifths 5, 15, 30, 50, 100 per cent.',
        'Apply the formula: $G = 1 - 0.2 \\times (0.05 + 0.20 + 0.45 + 0.80 + 1.50) = 0.40$.',
        'Hence the Gini is 0.40, and the Lorenz curve sags well below the diagonal.',
      ],
      answer: 'G = 0.40 on the assumed incomes 10, 20, 30, 40 and 100.',
    },
    {
      kind: 'para',
      text: 'One caution before the number is quoted: the Gini is a summary, and summaries hide shape. Two quite different distributions can share a coefficient — the exercise set below builds one with the same 0.40 — so a careful statistician reads the whole curve when the middle of the distribution matters.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Lump-sum transfer', def: 'A transfer fixed in advance that depends on what a person is, not on what the person does; it changes no marginal incentive.' },
        { term: 'Distortionary tax', def: 'A tax on an activity, which alters the private marginal return to it and so changes behaviour.' },
        { term: 'Equity-efficiency trade-off', def: 'The tension by which redistributive tools blunt incentives at the margin, so more equity can cost some efficiency.' },
        { term: 'Lorenz curve', def: 'Cumulative income share plotted against cumulative population share, households ordered from poorest; the diagonal is perfect equality.' },
        { term: 'Gini coefficient', def: 'The gap between the diagonal and the Lorenz curve relative to the area under the diagonal; 0 is perfect equality, rising toward 1 with concentration.' },
        { term: 'In-kind transfer', def: 'A transfer of a specified good or service — grain, a cooked meal — rather than money.' },
        { term: 'Direct benefit transfer', def: 'A cash transfer paid straight into a beneficiary\'s bank account, leaving the spending choice with the household.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Gini coefficient (trapezoid form)',
      latex: 'G = 1 - \\sum_{i=1}^{n} (x_i - x_{i-1})(y_i + y_{i-1})',
      note: 'x is cumulative population share, y cumulative income share, households sorted from poorest.',
    },
    {
      kind: 'formula',
      name: 'Gini as twice the Lorenz gap',
      latex: 'G = 2A',
      note: 'A is the area between the line of equality and the Lorenz curve inside the unit square.',
    },
    { kind: 'heading', text: 'The Indian Register: Instruments of Equity' },
    {
      kind: 'para',
      text: 'India\'s Constitution states the equity criterion in binding language. The Preamble promises equality of status and of opportunity; Article 14 guarantees equality before the law; and the Directive Principles — Articles 38 and 39 in particular — direct the State to minimise inequalities of income and status and to prevent the concentration of wealth. Equity is a standing constitutional commitment, and a family of instruments carries it into households.',
    },
    {
      kind: 'para',
      text: 'Three instruments do most of the carrying, each through a different channel. The **public distribution system** delivers subsidised foodgrain through fair-price shops — an in-kind transfer, arriving as grain rather than money. The **midday meal** serves a cooked meal at school — in kind again, tied to attendance. **Direct benefit transfers** move money straight into a beneficiary\'s bank account, typically identity-linked — a cash transfer that leaves the spending choice with the household.',
    },
    {
      kind: 'table',
      caption: 'India\'s equity instruments and their trade-off profiles (qualitative)',
      head: ['Instrument', 'Type', 'What it delivers', 'Equity-efficiency profile in one sentence'],
      rows: [
        ['Public distribution system', 'In-kind', 'Subsidised foodgrain through fair-price shops', 'Protects basic consumption where markets and credit are weak, but a controlled-price ration chain is costly to run and blunts production incentives.'],
        ['Midday meal', 'In-kind', 'A cooked meal on every school day', 'Feeds children and draws them into school at a stroke, but is tied to attendance and rides on local delivery quality.'],
        ['Direct benefit transfers', 'Cash', 'Money straight to the beneficiary account', 'Preserves household choice and shortens the money trail, but cash cannot buy what the local market does not stock.'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table through the two criteria: every instrument buys equity at a price in efficiency, and every rupee of that price is an Okun leak — the ration shop\'s delivery chain, the meal\'s attendance tie, the cash transfer\'s market dependence. None dominates; the choice depends on which market failures dominate locally, and on how heavily the society\'s $W$ weights its worst-off.',
    },
    { kind: 'heading', text: 'The Doorway Ahead: The Enemies of Efficiency' },
    {
      kind: 'para',
      text: 'This chapter closes with the two criteria in hand: efficiency trims the menu to the frontier, and a social welfare function picks from it. The next chapter attacks the first criterion by withdrawing the trusts that made it work: that every cost and benefit carries a price, and that information is symmetric. When those trusts fail, allocations stop being efficient even when everyone trades freely.',
    },
    {
      kind: 'para',
      text: 'Three classical failures do the damage, and the next chapter prices each of them:',
    },
    {
      kind: 'list',
      marker: 'disc',
      items: [
        'Externalities — costs or benefits that fall on outsiders and carry no price, from a factory\'s smoke to a vaccination\'s protection.',
        'Public goods — goods from which nobody can be excluded, so no single price ever reveals what they are worth to everyone.',
        'Asymmetric information — one side of a trade knowing more than the other, from used cars to insurance.',
      ],
    },
    {
      kind: 'para',
      text: 'Notice the family resemblance: in each case the private marginal return parts from the social one — the wedge met in the tax arithmetic, now arriving from the market\'s side rather than the treasury\'s. Pricing those wedges is the next chapter\'s business; carrying a $W$ along to judge the repairs is what this lesson prepared.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Notes (exam-style)',
      text: 'UGC NET and university papers test this lesson in three shapes: rank utility pairs under a stated rule — compute sums and minima, never argue in words when the rule is numeric; compute a Gini from a small income distribution; and state the Second Welfare Theorem, then explain why real redistribution cannot be lump-sum.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Two utility pairs are on the table: P = (8, 13) and Q = (10, 10). Which statement is correct?',
          options: [
            'The utilitarian rule prefers P, and the Rawlsian rule prefers Q.',
            'The utilitarian rule prefers Q, and the Rawlsian rule prefers P.',
            'Both rules prefer P.',
            'Both rules prefer Q.',
          ],
          answer: 0,
          explain: 'The sums are 8 + 13 = 21 and 10 + 10 = 20, so the utilitarian rule crowns P; the minima are min(8, 13) = 8 and min(10, 10) = 10, so maximin crowns Q. The second option reverses both readings; the third ignores that 8 is a weaker worst case; the fourth ignores that 21 beats 20.',
        },
        {
          q: 'Why does the Second Welfare Theorem not make redistribution free in practice?',
          options: [
            'Because transfers must always be paid in goods rather than in money',
            'Because the theorem holds only inside a two-person Edgeworth box',
            'Because lump-sum transfers must rest on facts the State cannot observe, so real transfers have to tax behaviour and change marginal returns',
            'Because utility cannot be measured across persons',
          ],
          answer: 2,
          explain: 'The key is the third option: lump-sum transfers must depend on what people are, which the State cannot see; it can only tax what people do, and every behavioural tax moves a margin. The first blames the wrong obstacle; the second is false — the theorem is general under convexity; the fourth is a complaint about the utilitarian rule, not the theorem.',
        },
        {
          q: 'The area between the line of equality and a country\'s Lorenz curve is A = 0.18. The Gini coefficient is:',
          options: [
            '0.18',
            '0.64',
            '0.36',
            '0.82',
          ],
          answer: 2,
          explain: 'The area under the diagonal is one half, so G = 2A = 2 × 0.18 = 0.36. The first option forgets the doubling; the second subtracts 0.36 from 1 as if the square were the yardstick; the fourth doubles twice.',
        },
        {
          q: 'Which statement about the utilitarian rule is true?',
          options: [
            'It always prefers the more equal of two utility pairs',
            'It can prefer a very unequal pair whenever that pair has the larger sum',
            'It ranks profiles by the utility of the worst-off person',
            'It coincides with the maximin rule whenever two pairs share the same minimum',
          ],
          answer: 1,
          explain: 'The rule reads totals only: (17, 4) has sum 21 and beats (10, 10) with sum 20 even though its worst-off member holds 4. The first confuses utilitarianism with egalitarianism; the third describes maximin; the fourth fails because with equal minima the sum still decides.',
        },
        {
          q: 'In India\'s equity toolkit, how does a Direct Benefit Transfer differ from the public distribution system?',
          options: [
            'DBT delivers cash to a beneficiary account; the PDS delivers subsidised grain in kind',
            'DBT delivers subsidised grain; the PDS delivers cash',
            'Both deliver cash through banks',
            'DBT is an in-kind school meal programme',
          ],
          answer: 0,
          explain: 'DBT is the cash instrument — money straight to the account, spending choice with the household — while the PDS is in kind, grain at a controlled price through fair-price shops. The second option swaps the two; the third wrongly makes the PDS a cash programme; the fourth describes the midday meal.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L3',
          questions: [
            {
              q: 'Rank the four utility pairs (5, 5), (9, 3), (6, 7) and (2, 12) under each rule, and state where the two rules disagree.',
              solution: [
                'Split the task: compute each sum and each minimum.',
                'Take the sums: (5, 5) gives 10, (9, 3) gives 12, (6, 7) gives 13, (2, 12) gives 14.',
                'Take the minima: (5, 5) gives 5, (9, 3) gives 3, (6, 7) gives 6, (2, 12) gives 2.',
                'Hence the utilitarian order is (2, 12), (6, 7), (9, 3), (5, 5); the maximin order is (6, 7), (5, 5), (9, 3), (2, 12) — they disagree at both ends.',
              ],
              answer: 'Utilitarian pick (2, 12); maximin pick (6, 7).',
            },
            {
              q: 'A kinked utility-possibility frontier runs from (0, 18) through the kink (8, 14) to (15, 0), with segment slopes one half and two. Identify the utilitarian pick, the Rawlsian pick, and one point neither rule would pick.',
              solution: [
                'Take the segments as equations: on the left $u_B = 18 - 0.5 u_A$, on the right $u_B = 30 - 2 u_A$.',
                'Check the sums: the left sum $18 + 0.5 u_A$ rises to 22 at the kink; the right sum $30 - u_A$ falls from 22. So the utilitarian pick is $(8, 14)$ with sum 22.',
                'Now, chase the minimum: the equal-utility ray meets the right segment where $u_A = 30 - 2 u_A$, so $u_A = 10$ and the Rawlsian pick is $(10, 10)$.',
                'So, any frontier point with sum below 22 and minimum below 10 is passed over by both — for instance $(4, 16)$, with sum 20 and minimum 4.',
              ],
              answer: 'Utilitarian pick (8, 14) with sum 22; Rawlsian pick (10, 10) with minimum 10; (4, 16) is crowned by neither.',
              figures: [
                {
                  caption: 'The exercise frontier: U (8, 14) maximises the sum at the kink, R (10, 10) maximises the minimum on the equal-utility ray, and (4, 16) is passed over by both.',
                  svg: '<svg viewBox="0 0 480 350" width="100%" style="height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kinked frontier for the exercise with the utilitarian pick at the kink, the Rawlsian pick on the equal-utility ray, and a point neither rule picks"><line x1="60" y1="300" x2="434" y2="300" stroke="#166534" stroke-width="1.6"/><line x1="60" y1="300" x2="60" y2="48" stroke="#166534" stroke-width="1.6"/><polygon points="444,300 431,294.5 431,305.5" fill="#166534"/><polygon points="60,42 54.5,55 65.5,55" fill="#166534"/><line x1="180" y1="300" x2="180" y2="306" stroke="#166534" stroke-width="1.2"/><line x1="300" y1="300" x2="300" y2="306" stroke="#166534" stroke-width="1.2"/><line x1="420" y1="300" x2="420" y2="306" stroke="#166534" stroke-width="1.2"/><text x="52" y="322" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">0</text><text x="180" y="322" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">5</text><text x="300" y="322" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">10</text><text x="420" y="322" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">15</text><line x1="54" y1="216" x2="60" y2="216" stroke="#166534" stroke-width="1.2"/><line x1="54" y1="132" x2="60" y2="132" stroke="#166534" stroke-width="1.2"/><line x1="54" y1="48" x2="60" y2="48" stroke="#166534" stroke-width="1.2"/><text x="48" y="220" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">6</text><text x="48" y="136" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">12</text><text x="46" y="52" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">18</text><line x1="60" y1="300" x2="372" y2="118" stroke="#d97706" stroke-width="1.5" stroke-dasharray="6 4"/><polyline points="60,48 252,104 420,300" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="252" cy="104" r="5" fill="#ea580c"/><circle cx="300" cy="160" r="5" fill="#dc2626"/><circle cx="156" cy="76" r="4.5" fill="#166534"/><text x="258" y="92" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#ea580c">U (8, 14)</text><text x="280" y="164" text-anchor="end" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#dc2626">R (10, 10)</text><text x="168" y="70" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#166534">(4, 16)</text><text x="250" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" fill="#166534">Utility of A (uA), units</text><text transform="translate(20,174) rotate(-90)" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" fill="#166534">Utility of B (uB), units</text></svg>',
                },
              ],
            },
            {
              q: 'Five households have incomes, ascending, 10, 10, 10, 10 and 60 (assumed values). Compute the Gini and compare with the lesson example (10, 20, 30, 40, 100).',
              solution: [
                'Take total income: 100, so the shares are 10, 10, 10, 10 and 60 per cent, and the cumulative shares at the fifths are 10, 20, 30, 40 and 100 per cent.',
                'Check with the trapezoid formula: $G = 1 - 0.2 \\times (0.10 + 0.30 + 0.50 + 0.70 + 1.40) = 0.40$.',
                'So, the Gini is 0.40 — the same number the lesson example produced.',
                'Hence one summary hides shape: here four households are equal and one holds six times their income; there, incomes rise steadily. Same Gini, different curves.',
              ],
              answer: 'G = 0.40; the same Gini as the lesson example despite a different distribution shape.',
              figures: [
                {
                  caption: 'Lorenz curve for the assumed incomes 10, 10, 10, 10, 60: cumulative shares 10, 20, 30, 40, 100 per cent at the fifths; the shaded gap gives G = 2A = 0.40.',
                  svg: '<svg viewBox="0 0 460 340" width="100%" style="height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lorenz curve for five households with the shaded gap between the line of equality and the curve"><polygon points="55,285 295,45 247,189 199,213 151,237 103,261" fill="#fef3c7" fill-opacity="0.65"/><line x1="55" y1="285" x2="295" y2="45" stroke="#166534" stroke-width="1.6"/><polyline points="55,285 103,261 151,237 199,213 247,189 295,45" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/><line x1="55" y1="285" x2="301" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="305,285 292,279.5 292,290.5" fill="#166534"/><line x1="55" y1="285" x2="55" y2="46" stroke="#166534" stroke-width="1.6"/><polygon points="55,42 49.5,55 60.5,55" fill="#166534"/><line x1="103" y1="285" x2="103" y2="291" stroke="#166534" stroke-width="1.2"/><line x1="151" y1="285" x2="151" y2="291" stroke="#166534" stroke-width="1.2"/><line x1="199" y1="285" x2="199" y2="291" stroke="#166534" stroke-width="1.2"/><line x1="247" y1="285" x2="247" y2="291" stroke="#166534" stroke-width="1.2"/><line x1="295" y1="285" x2="295" y2="291" stroke="#166534" stroke-width="1.2"/><text x="103" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">20</text><text x="151" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">40</text><text x="199" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">60</text><text x="247" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">80</text><text x="295" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">100</text><line x1="49" y1="237" x2="55" y2="237" stroke="#166534" stroke-width="1.2"/><line x1="49" y1="189" x2="55" y2="189" stroke="#166534" stroke-width="1.2"/><line x1="49" y1="141" x2="55" y2="141" stroke="#166534" stroke-width="1.2"/><line x1="49" y1="93" x2="55" y2="93" stroke="#166534" stroke-width="1.2"/><line x1="49" y1="45" x2="55" y2="45" stroke="#166534" stroke-width="1.2"/><text x="45" y="241" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">20</text><text x="45" y="193" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">40</text><text x="45" y="145" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">60</text><text x="45" y="97" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">80</text><text x="45" y="49" text-anchor="end" font-family="Georgia, serif" font-size="11" fill="#166534">100</text><text transform="rotate(-45 172 154)" x="172" y="154" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">line of equality</text><text transform="rotate(-71.6 263 114)" x="263" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#16a34a">Lorenz curve</text><text x="180" y="200" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#d97706">A</text><text x="175" y="326" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">cumulative population share (%)</text><text transform="translate(16,165) rotate(-90)" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#166534">cumulative income share (%)</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'State the Second Welfare Theorem, and explain why it does not make redistribution free.',
              solution: [
                'Take the statement: under convex preferences, any efficient allocation is reachable as a competitive equilibrium after a lump-sum redistribution of endowments — redistribution first, prices after.',
                'Now, the fine print: the redistribution must be lump-sum, resting on what people are, not on anything they do.',
                'Check what the State observes: endowments and needs are hidden; incomes, purchases and effort are visible.',
                'So, real programmes must tax behaviour, and every behavioural tax moves a marginal return — the wedge the lesson priced at 30 lost units on one assumed hour.',
              ],
              answer: 'Any efficient point is reachable with lump-sum transfers; since the State cannot observe what they must rest on, real redistribution taxes behaviour, distorts margins and is costly.',
            },
            {
              q: 'A worker\'s next hour of effort raises output by 200 units. A 50 per cent proportional tax funds a uniform transfer, and the worker values the last hour of leisure at 130 units (assumed). Is the hour worked with and without the tax, and what is the marginal deadweight loss?',
              solution: [
                'Take the no-tax case: the worker keeps 200, which exceeds the leisure cost 130, so the hour is worked and society nets 200 - 130 = 70 units.',
                'Now, with the tax the private return is $(1 - 0.5) \\times 200 = 100$, while the social return stays 200.',
                'Check the decision: 100 falls short of 130, so the hour is dropped although its social value exceeds its cost.',
                'So, the lost surplus is 70 units — the marginal deadweight loss of the distortionary tax.',
              ],
              answer: 'Without the tax the hour is worked (surplus 70); with the tax it is not, and 70 units are lost.',
            },
            {
              q: 'With C = (10, 10) on the table: (i) construct a pair D the utilitarian rule prefers to C but maximin ranks below C; (ii) construct a pair E both rules prefer to C; (iii) construct a pair F both rank below C even though A does better in F than in C.',
              solution: [
                'Split the requirements: D needs a sum above 20 and a minimum below 10; take D = (14, 8).',
                'Check: the sum 22 beats 20, so utilitarianism prefers D; the minimum 8 loses to 10, so maximin still prefers C.',
                'Now, E must win both readings: take E = (11, 11), with sum 22 above 20 and minimum 11 above 10.',
                'So, for F take (14, 3): A holds 14, above 10, but the sum 17 and the minimum 3 both lose, so both rules reject F.',
              ],
              answer: 'For example D = (14, 8), E = (11, 11), F = (14, 3).',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'general-equilibrium-and-welfare',
  title: 'General Equilibrium and Welfare',
  summary:
    'The Edgeworth box as the exchange economy’s geometry; the contract curve and the core; the welfare theorems stated with their conditions told honestly; the efficiency-equity register; and the competitive equilibrium’s existence named without the proof burden.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
